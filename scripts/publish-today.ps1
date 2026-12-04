param([switch]$Supplement)
$ErrorActionPreference = 'Stop'
$repo = 'https://github.com/pennypan980818-crypto/Daily-News-Report.git'
$base = 'https://pennypan980818-crypto.github.io/Daily-News-Report/'
$today = [DateTimeOffset]::UtcNow.ToOffset([TimeSpan]::FromHours(8)).ToString('yyyy-MM-dd')
$site = Split-Path $PSScriptRoot -Parent
$draft = Join-Path (Split-Path $site -Parent) "work/briefings/$today.json"
$checkout = Join-Path ([IO.Path]::GetTempPath()) ('daily-publish-' + [guid]::NewGuid().ToString('N'))
$env:GIT_TERMINAL_PROMPT = '0'
$env:GCM_INTERACTIVE = 'never'
$gitOptions = @('-c','http.version=HTTP/1.1','-c','http.sslBackend=openssl','-c','credential.username=pennypan980818-crypto')
function Run-Git {
    & git @gitOptions @args
    if ($LASTEXITCODE -ne 0) { throw "Git failed during $($args -join ' ')" }
}
Run-Git clone --quiet --depth 1 --branch main $repo $checkout
Push-Location $checkout
try {
    $exists = Select-String -LiteralPath issues.js -Pattern ('^  "' + $today + '": \[') -Quiet
    if (!$exists -or $Supplement) {
        $issue = Get-Content -Raw -LiteralPath $draft -Encoding utf8 | ConvertFrom-Json
        if ($issue.date -ne $today) { throw "Expected a draft for $today" }
        $options = @()
        $reference = Join-Path $checkout 'showinway-reference.md'
        $source = "https://raw.githubusercontent.com/Showinway/Daily-News-Report/HEAD/daily/$today.README.md"
        $response = Invoke-WebRequest $source -SkipHttpErrorCheck -TimeoutSec 30 -MaximumRetryCount 2
        if ($response.StatusCode -eq 200) {
            [IO.File]::WriteAllBytes($reference,$response.RawContentStream.ToArray())
            $options += @('--reference', $reference)
        } elseif ($response.StatusCode -ne 404) {
            throw "Reference request failed: HTTP $($response.StatusCode)"
        }
        if ($Supplement) { $options += '--supplement' }
        & python -I scripts/add-edition.py $draft @options
        if ($LASTEXITCODE -ne 0) { throw 'Issue validation failed' }
        & node --check issues.js
        if ($LASTEXITCODE -ne 0) { throw 'Issue syntax check failed' }
        Run-Git add -- issues.js index.html
        if (Run-Git diff --cached --name-only) {
            Run-Git -c user.name=pennypan980818-crypto -c user.email=pennypan980818-crypto@users.noreply.github.com commit -qm "Publish verified daily briefing for $today"
            Run-Git push origin HEAD:main
        }
    }
    foreach ($file in 'index.html','issues.js') {
        $expected = (Run-Git rev-parse "HEAD:$file").Trim()
        $verified = $false
        for ($attempt=0; $attempt -lt 18; $attempt++) {
            try {
                $r = Invoke-WebRequest ($base + $file + '?verify=' + $expected + '-' + $attempt) -TimeoutSec 15
                [byte[]]$bytes = $r.RawContentStream.ToArray()
                $header = [Text.Encoding]::ASCII.GetBytes("blob " + $bytes.Length + [char]0)
                $hash = [Convert]::ToHexString([Security.Cryptography.SHA1]::HashData([byte[]]($header + $bytes)))
                if ($hash -eq $expected) { $verified=$true; break }
            } catch { Write-Host "Retrying public $file" }
            Start-Sleep -Seconds 8
        }
        if (!$verified) { throw "Public deployment pending for $file; retry without duplicating the edition" }
    }
    Write-Output "Verified $today at $base"
} finally {
    Pop-Location
    $resolved = (Resolve-Path -LiteralPath $checkout).Path
    if ((Split-Path $resolved -Parent) -eq [IO.Path]::GetTempPath().TrimEnd('\','/') -and (Split-Path $resolved -Leaf) -match '^daily-publish-[a-f0-9]{32}$') {
        Remove-Item -Recurse -Force -LiteralPath $resolved
    }
}

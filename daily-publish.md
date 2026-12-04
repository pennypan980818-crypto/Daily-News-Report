# 每日情报简报发稿

北京时间 09:00 启动采编，18:00 复查同日期号。如线上已完整覆盖 Showinway 同期来源清单且无新增缺项，直接结束。原站迟发时，早间可先刊出本站研究和已核实的新闻，晚间将同日内容补入原期。

AI 发展、半导体、世界金融市场和超快光学以 Showinway 的 `daily/YYYY-MM-DD.js` 和同目录 `YYYY-MM-DD.README.md` 为当期选题清单。稿件逐条保留来源、报道时间、补充链接和具名观点出处，并覆盖原站的重点信号及趋势。核实原文后用本站文字概述，文末署名并链接同期清单。两站报道同一事件时合并出处，每个事件只出现一次。原站尚未发布时优先检索过去 24 小时的来源并标记待补。PEEM 和钙钛矿光伏独立检索近期正式在线论文，最远回看 90 天，按 DOI 与历史期号去重。钙钛矿光伏分别检索两个子栏：

- **太空光伏**（`space`）：轨道试验、辐照、热循环、AM0、空间任务与封装。说明实测环境。以空间工况为主要研究问题的叠层或模组归入这里。
- **器件与模组**（`devices`）：单结、叠层、大面积模组、涂布放大、效率、稳定性和户外运行。用标签标明器件类型。分组内优先新论文，每篇仅刊登一次。

核实来源后用中文撰写。区分事实、具名观点和编者判断；没有新增结果的栏目保留为空。信号和趋势只引用本期确实收录的条目。

## 草稿格式

在本机项目工作区的 `work/briefings/YYYY-MM-DD.json` 保存 UTF-8 JSON。顶层为 `date`、`articles` 和 `edition`。已发布的 `issues.js` 给出正文与编辑卡的实际例子。

- `articles[]` 共用字段：`id, section, title, fact, source, url, date, rank, tags, analysis`。新闻另含 `reported, opinions, moreSources`。具名观点用 `{who,quote,url}`，补充来源用 `{name,url}`。新闻时间保留已知精度，论文用期刊首次在线日期和规范 DOI 链接。
- `section` 取 `ai, semi, fin, opt, peem, solar`。每条 `solar` 记录必填 `topic`，取 `space` 或 `devices`。单结、叠层和大面积模组等关键词放入 `tags`。
- 对应 Showinway 选题的新闻须填原站条目 ID（`showinwayId`），原站主来源 URL 放在 `url` 或 `moreSources`。发布脚本逐条对照当日清单。原站确实未出当期时在 `edition` 设置 `referencePending: true`，补齐时移除。
- `edition` 含 `cutoff, tzLabel, sectors, researchNotes, cover, signals, trends, disclaimer`。截稿时间使用实际北京时间。`sectors` 沿用前一期四个新闻栏目的 id、num、name、en，分别填写当天的 core。`researchNotes` 填 peem 和 solar 两条当期导语。
- `cover` 依次是当期标题、导读、一个或多个本期文章 ID。`signals[]` 含 `title,text,refs`，`trends[]` 含 `title,basis,counter,watch,refs`。

## 发布与核验

在现有 Windows 工作区运行 `pwsh -NoProfile -File "pennypan980818-crypto-daily/scripts/publish-today.ps1"`。脚本使用 Git Credential Manager 中已有的 GitHub 授权，读取北京时间当天草稿，获取远端最新 main，运行校验器，仅提交当期数据与缓存版本号，普通推送并校验公网。若同日已有一期，直接核对部署。网络或部署失败时重跑同一命令。

已上线当期需要增补时，先从线上当期数据恢复完整草稿，保留原有条目 ID 和主来源，更新截稿时间，再在同一发布命令末尾加 -Supplement。相同草稿重复执行不会产生新提交。

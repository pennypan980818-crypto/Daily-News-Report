const issues = {
  "2026-12-03": [
    {
      "id": "ai1",
      "section": "ai",
      "title": "Nvidia 与 SpaceX 推轨道 AI 计算平台",
      "source": "NVIDIA",
      "date": "2026-12-02",
      "url": "https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex",
      "tags": [
        "AI × 半导体",
        "轨道计算",
        "数据中心"
      ],
      "rank": 1,
      "fact": "Nvidia 与 SpaceX 公布 Kyber Galaxy 轨道数据中心参考架构，连接 72 颗 Rubin GPU 与 36 颗 Vera CPU，目标是在约三分之一体积内提供与地面系统相当的算力密度。官方将其定位为前向路线图，产品可用性仍取决于研发、监管和部署条件，不能视为已经发射或投入运营。",
      "analysis": "编者判断：战略意义大于近期收入意义。轨道数据中心更适合作为长期选项观察，关键不是单颗 GPU 性能，而是发射成本、散热、维护和空间碎片治理能否同时成立。",
      "opinions": [
        {
          "who": "Elon Musk（SpaceX）",
          "when": "2026-12-01 官方公告",
          "quote": "最具经济吸引力的计算部署地点将是太空。",
          "url": "https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex"
        },
        {
          "who": "Ian Buck（NVIDIA 超大规模与高性能计算副总裁）",
          "when": "2026-12-01 官方公告",
          "quote": "太空是加速计算的下一个前沿，为计算基础设施的构建方式带来新可能。",
          "url": "https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-02（美东 12 月 1 日发布，日期级）"
    },
    {
      "id": "ai2",
      "section": "ai",
      "title": "Gemini 4 Live 将语音延迟降至 0.39 秒",
      "source": "Google",
      "date": "2026-12-03T01:00+08:00",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/",
      "tags": [
        "实时语音",
        "多语言",
        "Google"
      ],
      "rank": 2,
      "fact": "Google 发布 Gemini 4 Live 与 Gemini 4 Live Translate。官方称，Gemini 4 Live 相比 Gemini 3.8 Live 将首次音频时间缩短超过 3 倍至 0.39 秒；Translate 将实时翻译启动时间近乎减半，覆盖 70 多种语言。开发者可在 Google AI Studio 与 Gemini Live API 使用 2,000 多种预设声音，Gemini 4 Live 已进入 Gemini 应用并逐步上线 Search，Translate 正在 Google Translate 与 Google Meet 推出。",
      "analysis": "编者判断：竞争已从静态问答转向“对话不中断”。0.39 秒是官方实验条件下的首音频指标，真正决定体验的是弱网、打断、噪声和多轮工具调用中的一致性。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-03 01:00"
    },
    {
      "id": "ai3",
      "section": "ai",
      "title": "OpenAI 代理接入 Salesforce 企业工作流",
      "source": "OpenAI",
      "date": "2026-12-03",
      "url": "https://openai.com/index/expanding-our-salesforce-partnership/",
      "tags": [
        "企业代理",
        "CRM",
        "OpenAI"
      ],
      "rank": 3,
      "fact": "OpenAI 与 Salesforce 扩大合作：增强后的 Salesforce 插件在 ChatGPT 中进入 beta，新增 Sales Cloud、Marketing Cloud 与 Revenue Cloud 工作流，可支持持续跟进、资料准备和任务执行。Salesforce 将向全部开发者和知识工作者提供 ChatGPT Enterprise 与 Codex，既有权限、业务规则和审批继续适用，相关更新需经用户批准。",
      "analysis": "编者判断：这是分发与流程绑定的进展，不是自主执行能力已经成熟。企业采购应重点验证操作留痕、权限边界、错误回滚和人工复核，而非只看演示任务是否连贯。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-03（美东 12 月 2 日发布，日期级）"
    },
    {
      "id": "ai4",
      "section": "ai",
      "title": "美国参议员质询英伟达会计与芯片流向",
      "source": "CNBC",
      "date": "2026-12-03T02:57:56+08:00",
      "url": "https://www.cnbc.com/2026/12/02/warren-wyden-nvidia-accounting-china-chip-smuggling.html",
      "tags": [
        "AI × 金融",
        "出口管制",
        "公司治理"
      ],
      "rank": 4,
      "fact": "据 CNBC 获得的信件，参议员 Elizabeth Warren 与 Ron Wyden 质疑 Nvidia 是否改变会计做法以掩盖与可疑芯片走私有关的交易，并要求提供联邦税务文件、说明高管是否获知自己成为刑事调查对象。信中提到 Nvidia 后来改用客户总部而非账单所在地报告收入；CNBC 发稿时 Nvidia 未立即回应。这里记录的是议员质疑与调查诉求，不代表违规事实已经成立。",
      "analysis": "编者判断：需要区分三个层次：会计口径变更、客户流向调查、具体违法认定。目前可确认的是国会审查升级，不能把议员疑问写成公司违规结论。",
      "opinions": [
        {
          "who": "Elizabeth Warren 与 Ron Wyden（美国参议员）",
          "when": "2026-12-02 CNBC 获得信件",
          "quote": "这一变更的时点让人质疑，其动机是否可能是为了向投资者隐瞒公司与 Megaspeed 关系的范围。",
          "url": "https://www.cnbc.com/2026/12/02/warren-wyden-nvidia-accounting-china-chip-smuggling.html"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-03 02:57:56"
    },
    {
      "id": "s1",
      "section": "semi",
      "title": "High NA EUV 在奥尔巴尼完成首次曝光",
      "source": "IBM Research",
      "date": "2026-12-02T21:00+08:00",
      "url": "https://research.ibm.com/blog/first-light-brings-high-na-euv-research-to-albany",
      "tags": [
        "EUV",
        "先进制程",
        "IBM"
      ],
      "rank": 1,
      "fact": "IBM 宣布，NY Creates Albany NanoTech 的 ASML High NA EUV 系统已完成首次光束和首次晶圆曝光，数值孔径由 0.33 提升至 0.55。团队仍需持续校准并验证分辨率、保真度和套刻精度；更大的光学系统也带来更小视场、更浅焦深和更多随机效应。",
      "analysis": "编者判断：真正的里程碑是后续稳定曝光、缺陷控制和工艺窗口。High NA 的经济性最终取决于是否减少多重图形化步骤，而不是单次分辨率数字。",
      "opinions": [
        {
          "who": "Luciana Meli（IBM Research）",
          "when": "2026-12-02 IBM 公告",
          "quote": "整个系统首次在本地完整经历光束穿过不同模块，证明等离子光源、光学系统、掩模台与晶圆台正在协同工作。",
          "url": "https://research.ibm.com/blog/first-light-brings-high-na-euv-research-to-albany"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-02 21:00"
    },
    {
      "id": "s2",
      "section": "semi",
      "title": "台积电将在 IEDM 公开 A14 细节",
      "source": "ETNews",
      "date": "2026-12-02T08:17:50+08:00",
      "url": "https://www.etnews.com/20261202000030",
      "tags": [
        "台积电",
        "A14",
        "先进制程"
      ],
      "rank": 2,
      "fact": "据 ETNews 报道，台积电将在 IEDM 2026 首次公开 A14 CMOS NanoFlex Pro 细节：SRAM 单元面积低于 0.017 平方微米，相比 N2 速度提升 10%–15%、功耗降低 25%–30%、密度约提高 20%，量产目标为 2028 年。这是会议预告，尚不是已完成发布或独立良率验证。",
      "analysis": "编者判断：应把会议披露、风险试产和量产分开跟踪。相比参数提升，更值得看的是设计规则成熟度、IP 生态和首批客户流片时间。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-02 08:17:50"
    },
    {
      "id": "s3",
      "section": "semi",
      "title": "英伟达扩大美国制造与人才合作",
      "source": "Manufacturing Dive",
      "date": "2026-12-02T00:11+08:00",
      "url": "https://www.manufacturingdive.com/news/nvidia-data-center-course-work-training-supply-chain-jobs/875965/",
      "tags": [
        "本地化制造",
        "AI 基础设施",
        "人才"
      ],
      "rank": 3,
      "fact": "据 Manufacturing Dive 与 Nvidia 官方公告，双方将与社区学院、大学和工会合作，培训覆盖供电、冷却、机架安装与布线的人才，并在六所高校开展试点。Nvidia 提出在美国生产至多 5,000 亿美元先进计算基础设施的计划；富士康休斯顿工厂预计 2027 年初制造 DSX POD。相关投资、岗位和未来收益属于前瞻性目标，并非已经完成。",
      "analysis": "编者判断：培训计划比单纯宣布建厂更接近真实瓶颈，但“最高 5,000 亿美元”是规模上限而非确定资本开支。应跟踪实际招生、毕业、用工和设备交付。",
      "opinions": [
        {
          "who": "Nick Parker（NVIDIA 全球制造与供应链高级副总裁）",
          "when": "2026-12-01 官方公告",
          "quote": "从为新工厂供电的电工，到组装首套系统的技术员，美国工人正在推动新的工业革命。",
          "url": "https://nvidianews.nvidia.com/news/nvidia-and-partners-expand-us-manufacturing-create-jobs-and-invest-in-american-workers"
        }
      ],
      "moreSources": [
        {
          "name": "NVIDIA 官方公告",
          "url": "https://nvidianews.nvidia.com/news/nvidia-and-partners-expand-us-manufacturing-create-jobs-and-invest-in-american-workers"
        }
      ],
      "reported": "2026-12-02 00:11"
    },
    {
      "id": "s4",
      "section": "semi",
      "title": "鲁比奥称英伟达将配合芯片流向调查",
      "source": "CBS News",
      "date": "2026-12-02T04:11+08:00",
      "url": "https://www.cbsnews.com/news/marco-rubio-jensen-huang-nvidia-ceo/",
      "tags": [
        "出口管制",
        "AI × 金融",
        "供应链合规"
      ],
      "rank": 4,
      "fact": "据 CBS News 报道，美国国务卿鲁比奥表示，Nvidia 向前一天到访的美国官员表示将全面配合任何调查，核心问题是芯片是否以伤害美国国家利益的方式被转移。联邦当局正调查涉及 Megaspeed 与 Super Micro Computer 的两起潜在出口管制违法案件；黄仁勋当日在国会山闭门作证。",
      "analysis": "编者判断：配合调查不等于违规事实成立，也不等于风险解除。接下来要看执法机关是否形成正式指控、企业是否调整客户准入与流向追踪。",
      "opinions": [
        {
          "who": "Marco Rubio（美国国务卿）",
          "when": "2026-12-01 CBS News 报道",
          "quote": "芯片是否以伤害美国国家利益的方式被转移，我有信心我们会得到答案。",
          "url": "https://www.cbsnews.com/news/marco-rubio-jensen-huang-nvidia-ceo/"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-02 04:11"
    },
    {
      "id": "f1",
      "section": "fin",
      "title": "美股收盘分化，英伟达拖累纳指",
      "source": "Reuters",
      "date": "2026-12-03T05:24:05+08:00",
      "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203022",
      "tags": [
        "美股",
        "纳斯达克",
        "英伟达",
        "板块轮动"
      ],
      "rank": 1,
      "fact": "美股 12 月 2 日收盘涨跌分化：标普 500 收 7,401.26 点，跌 0.04%；道指涨 0.63%，收 51,257.32 点；纳斯达克综合指数跌 0.45%，收 24,689.01 点。英伟达跌约 3%，市场等待黄仁勋出席参议院银行委员会听证；医疗保健板块走强。",
      "analysis": "编者判断：当前更像利率约束下的风格轮动，而非全面 risk-off。后续重点观察听证会是否形成新的监管约束，以及就业数据会否改变加息路径。",
      "opinions": [
        {
          "who": "Jed Elrabluck（Argent Capital 投资组合经理）",
          "when": "2026-12-02 路透报道",
          "quote": "投资者基本上选择不追究黄仁勋，但议员和监管机构并非如此；市场难以定价议员及监管机构对英伟达及其 CEO 的愤怒程度。",
          "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203022"
        }
      ],
      "moreSources": [
        {
          "name": "Reuters：道指、纳指收盘数据",
          "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203022?page=2"
        },
        {
          "name": "Reuters：标普 500 等指数收盘表",
          "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203022?page=3"
        }
      ],
      "reported": "2026-12-03 05:24:05"
    },
    {
      "id": "f2",
      "section": "fin",
      "title": "美债收益率与美元同步走强",
      "source": "Reuters",
      "date": "2026-12-03T05:53:46+08:00",
      "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203025",
      "tags": [
        "美债",
        "美元指数",
        "美联储",
        "实际收益率"
      ],
      "rank": 2,
      "fact": "纽约市场 12 月 2 日尾盘，10 年期美债实际收益率涨 2.2 个基点至 5.076%，2 年期涨 3.5 个基点至 4.868%，30 年期涨 1.1 个基点至 5.425%。美元指数收涨 0.12% 至 104.85；美国财政部当日 CMT 数据显示，2 年期升至 4.86%，10 年期升至 5.07%。",
      "analysis": "编者判断：美元与美债收益率同步走强，说明当前主线仍是美国利率预期和相对增长差，而非单纯避险。若后续就业明显转弱，这一组合才有逆转基础。",
      "opinions": [
        {
          "who": "David Renta（Convera 高级董事总经理兼全球套保主管）",
          "when": "2026-12-02 路透报道",
          "quote": "市场几乎计入未来数次会议合计加息 0.75 个百分点，关注点已转向加息实施速度。",
          "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203025"
        }
      ],
      "moreSources": [
        {
          "name": "Reuters：美债收益率数据",
          "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203025?page=2"
        },
        {
          "name": "美国财政部：2026 年每日国债收益率官方 CSV",
          "url": "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rate-archives/par-yield-curve-rates-2026.csv"
        }
      ],
      "reported": "2026-12-03 05:53:46"
    },
    {
      "id": "f3",
      "section": "fin",
      "title": "美元兑日元创四个月新高",
      "source": "Reuters",
      "date": "2026-12-03T05:53:46+08:00",
      "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203025",
      "tags": [
        "日元",
        "外汇干预",
        "日本央行",
        "美元"
      ],
      "rank": 3,
      "fact": "美元兑日元 12 月 2 日纽约尾盘涨 0.01% 至 160.83，盘中升至 161.47，创 7 月以来新高。日本财务相片山皋月表示，必要时采取坚决措施的态度不变；此前路透报道指出，若汇率接近 7 月高点 163.99，市场对实际干预的预期可能上升。",
      "analysis": "编者判断：口头警告不等于必然干预，汇率仍受美日政策预期主导。接近前高时波动可能放大，应把官方行动、日本央行措辞和美元走势作为联动观察项。",
      "opinions": [
        {
          "who": "Ko Moroga（青空银行首席市场策略师）",
          "when": "2026-12-01 路透报道",
          "quote": "此前积累的日元买盘出现平仓，并伴随部分走势逆转。",
          "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202101"
        }
      ],
      "moreSources": [
        {
          "name": "Reuters：日元干预风险分析",
          "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202101"
        },
        {
          "name": "Reuters：美元与 AI 行情的关联",
          "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202100"
        }
      ],
      "reported": "2026-12-03 05:53:46"
    },
    {
      "id": "f4",
      "section": "fin",
      "title": "霍尔木兹袭击担忧推高油价",
      "source": "Reuters",
      "date": "2026-12-03T05:08:51+08:00",
      "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203021",
      "tags": [
        "原油",
        "布伦特",
        "WTI",
        "霍尔木兹海峡",
        "地缘风险"
      ],
      "rank": 4,
      "fact": "受伊朗重启对通过霍尔木兹海峡船舶的攻击影响，12 月 2 日纽约市场布伦特原油结算价报每桶 95.33 美元，涨 0.6%；WTI 报 86.99 美元，涨 0.7%。两种基准前一交易日均上涨超过 4 美元。",
      "analysis": "编者判断：当前油价包含明显的地缘风险溢价，但袭击是否造成持续、可量化的供应损失仍待验证。若航运和出口实际受扰，溢价可能延长；若紧张降温，回吐风险同样存在。",
      "opinions": [
        {
          "who": "Rania Gule（XS.com 高级分析师）",
          "when": "2026-12-02 路透报道",
          "quote": "中东局势快速变化，重新引发能源安全担忧，尤其是霍尔木兹海峡紧张升级。",
          "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203021"
        }
      ],
      "moreSources": [
        {
          "name": "Reuters：纽约市场原油结算数据",
          "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203025?page=4"
        }
      ],
      "reported": "2026-12-03 05:08:51"
    },
    {
      "id": "f5",
      "section": "fin",
      "title": "弱于预期的 ADP 数据推动黄金反弹",
      "source": "Reuters",
      "date": "2026-12-03T05:53:46+08:00",
      "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203025?page=4",
      "tags": [
        "黄金",
        "ADP",
        "实际利率",
        "贵金属",
        "空头回补"
      ],
      "rank": 5,
      "fact": "美国 12 月 2 日现货金在美东 14:09（北京时间 12 月 3 日 03:09）涨 1.5% 至每盎司 3,659.41 美元；2 月期金结算价涨 1.43%，报 3,679.50 美元。美国 11 月 ADP 私人就业增加 7.6 万人，低于路透调查预期的 8 万人。",
      "analysis": "编者判断：黄金这次反弹主要由利率预期变化和空头回补驱动，尚不能等同于趋势反转。非农数据若强于预期，反弹基础可能受挫；若就业进一步降温，黄金与实际收益率的负相关性才会更明显。",
      "opinions": [
        {
          "who": "Bob Haberkorn（StoneX 高级市场策略师）",
          "when": "2026-12-02 CNBC 报道",
          "quote": "就业数据低于预期，让人们再次质疑美联储能否按讨论幅度加息，以及是否愿意牺牲劳动力市场。",
          "url": "https://www.cnbc.com/2026/12/02/gold-dollar-us-jobs-federal-reserve.html"
        },
        {
          "who": "Chris Gaffney（EverBank World Markets 总裁）",
          "when": "2026-12-02 CNBC 报道",
          "quote": "工业贵金属也受益于弱于预期的就业报告；白银、铂金和钯金对全球增长及利率预期更敏感，空头回补也在推动短期反弹。",
          "url": "https://www.cnbc.com/2026/12/02/gold-dollar-us-jobs-federal-reserve.html"
        }
      ],
      "moreSources": [
        {
          "name": "CNBC：黄金、ADP 数据及市场观点",
          "url": "https://www.cnbc.com/2026/12/02/gold-dollar-us-jobs-federal-reserve.html"
        }
      ],
      "reported": "2026-12-03 05:53:46"
    },
    {
      "id": "f6",
      "section": "fin",
      "title": "亚洲股市分化，中国科技股走强",
      "source": "Reuters",
      "date": "2026-12-02T15:12:47+08:00",
      "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202097",
      "tags": [
        "亚洲股市",
        "中国",
        "香港",
        "韩国",
        "澳大利亚",
        "半导体"
      ],
      "rank": 6,
      "fact": "12 月 2 日亚洲主要市场收盘分化：上证综指收 3,667.76 点，涨 0.40%；香港恒生指数跌 0.6%，恒生科技指数跌 1.3%；韩国 KOSPI 涨超过 1%，创三周高位；澳大利亚 S&P/ASX 200 收 9,066.10 点，涨 0.8%，连续五个交易日上涨。",
      "analysis": "编者判断：亚洲市场应拆成中国科技国产化、韩国芯片周期和澳大利亚资源金融三条线观察，不能用单一“风险偏好回升”概括。政策支持能否转化为盈利改善，是后续分化的关键。",
      "opinions": [
        {
          "who": "Larry Hu（麦格理中国首席经济学家）",
          "when": "2026-12-02 路透报道",
          "quote": "虽未看到广泛经济刺激的迹象，但中国股市的政策环境正在改善；国家队由净卖出转为净买入，财政支出由减速转向加速。",
          "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202097?page=2"
        }
      ],
      "moreSources": [
        {
          "name": "Reuters：香港、韩国及中国政策背景",
          "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202097?page=2"
        },
        {
          "name": "Reuters：韩国、澳大利亚收盘及观点",
          "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202097?page=3"
        },
        {
          "name": "Reuters：上证综指精确收盘数据",
          "url": "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202097?page=4"
        }
      ],
      "reported": "2026-12-02 15:12:47"
    },
    {
      "id": "o1",
      "section": "opt",
      "title": "国内产生 48 as 软 X 射线孤立脉冲",
      "source": "中国科学院物理研究所",
      "date": "2026-12-02",
      "url": "https://iop.cas.cn/xwzx/kydt/202612/t20261202_8319236.html",
      "tags": [
        "阿秒",
        "软 X 射线",
        "高次谐波"
      ],
      "rank": 1,
      "fact": "中科院物理所团队依托综合极端条件实验装置 SECUF，用中心波长 2.15 μm、约 30 fs、1 kHz 的中红外飞秒激光驱动氖气，得到中心光子约 150 eV、脉宽 48 as 的软 X 射线孤立阿秒脉冲。团队采用偏振选通减少啁啾，并以弱扰动光结合 PANDA 算法完成全光表征；论文发表于 Ultrafast Science。",
      "analysis": "编者判断：48 as 是实验成果，30.5 as 只是光谱支持的傅里叶变换极限，两者不能混写。下一步应看脉冲能量、重复频率、长期CEP稳定性和真实材料实验采用。",
      "opinions": [],
      "moreSources": [
        {
          "name": "论文 DOI：Ultrafast Science 6, 0207 (2026)",
          "url": "https://doi.org/10.34133/ultrafastscience.0207"
        }
      ],
      "reported": "2026-12-02（发布日，日期级）"
    },
    {
      "id": "o2",
      "section": "opt",
      "title": "芯片飞秒激光实现纳焦耳脉冲",
      "source": "Optics & Photonics News",
      "date": "2026-12-02T00:08:19+08:00",
      "url": "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/a_nanojoule_femtosecond_laser_on_a_photonic_chip/",
      "tags": [
        "集成光子学",
        "飞秒激光",
        "太赫兹"
      ],
      "rank": 2,
      "fact": "据 Optics & Photonics News 介绍，EPFL 等团队在掺铒氮化硅波导中实现光子集成 Mamyshev 振荡器：1480 nm 泵浦下产生 1.05 nJ、175.5 MHz 脉冲列，可压缩至 147 fs。色散补偿后峰值功率达千瓦级，无需额外放大即可产生 1.5 个倍频程超连续谱，并直接驱动带宽 5 THz、动态范围 90 dB 的太赫兹时域光谱系统。",
      "analysis": "编者判断：核心价值是把增益、非线性和滤波放到同一晶圆平台。能否成为通用仪器还取决于封装耦合损耗、噪声、温控和量产良率，而不是单次脉宽。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-02 00:08:19"
    },
    {
      "id": "o3",
      "section": "opt",
      "title": "硬 X 射线阿秒脉冲首次直接测时",
      "source": "SLAC National Accelerator Laboratory",
      "date": "2026-11-30T16:00+08:00",
      "url": "https://www6.slac.stanford.edu/news/2026-11-30-slac-team-reports-first-direct-measurement-shortest-ever-high-energy-x-ray-pulses",
      "tags": [
        "阿秒",
        "硬 X 射线",
        "脉冲计量",
        "XFEL"
      ],
      "rank": 3,
      "fact": "SLAC 团队在 LCLS 用掠入射镜把硬 X 射线脉冲分成两份，通过成对旋转反射镜实现阿秒精度延迟，再以锆样品中的非顺序双光子吸收测量强度自相关，得到平均脉宽 170 as。该装置还首次在时域表征脉冲相干时间，并可用于 X 射线 pump–probe 光谱与衍射。",
      "analysis": "编者判断：170 as 是本次测量的平均脉宽，不是所有硬 X 射线装置的通用值。更广泛的意义是提供可复用的计量工具，推动 XFEL 从“能产生”走向“可精确控制”。",
      "opinions": [
        {
          "who": "Diling Zhu（SLAC 高级科学家）",
          "when": "2026-11-30 SLAC 公告",
          "quote": "以前拥有这些硬 X 射线阿秒脉冲，就像有一把锋利的手术刀，却不知道它究竟有多锋利。现在我们知道了，而且一旦能测量，就能让它更锋利。",
          "url": "https://www6.slac.stanford.edu/news/2026-11-30-slac-team-reports-first-direct-measurement-shortest-ever-high-energy-x-ray-pulses"
        }
      ],
      "moreSources": [
        {
          "name": "Nature 论文摘要",
          "url": "https://www.nature.com/articles/s41586-026-11245-5"
        }
      ],
      "reported": "2026-11-30 16:00"
    },
    {
      "id": "o4",
      "section": "opt",
      "title": "双激光场实现石墨烯电子全光控制",
      "source": "University of Central Florida",
      "date": "2026-12-02T22:00:24+08:00",
      "url": "https://www.ucf.edu/news/quantum-control-ucf-researcher-helps-advance-light-based-approach-to-ultrafast-electronics/",
      "tags": [
        "Floquet",
        "石墨烯",
        "光波电子学"
      ],
      "rank": 4,
      "fact": "据中佛罗里达大学报道，Christian Heide 与国际团队用圆偏振超快脉冲临时改变石墨烯电子能带，形成 Floquet 拓扑态，再用第二个激光场驱动电子流。通过调节两束光的偏振和相对相位，可控制光电流方向与大小，并观察飞秒至阿秒时间尺度的电子动力学。相关研究发表于 Nature Physics。",
      "analysis": "编者判断：这是基础物理控制能力，不是已经做出实用光波芯片。耗散、材料特异性和器件集成仍是长期挑战，观察点应是可重复电流响应和实际器件结构。",
      "opinions": [
        {
          "who": "Christian Heide（UCF 物理助理教授）",
          "when": "2026-12-02 UCF 报道",
          "quote": "关键进展是我们不仅创造光诱导拓扑态，还完全用光控制其中的电子运动；电流方向和大小对两束光的相对相位极其敏感。",
          "url": "https://www.ucf.edu/news/quantum-control-ucf-researcher-helps-advance-light-based-approach-to-ultrafast-electronics/"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-02 22:00:24"
    },
    {
      "title": "PEEM 在小鼠组织切片上分辨出细胞器",
      "fact": "研究团队在小鼠组织切片上采集光发射电子显微图像，从细胞内结构测得 19 ± 5 nm 的空间分辨率。对照采用相同制样方式的扫描电镜图像，他们发现，PEEM 对组织细节的辨识能力与像素间距为 12 nm 的扫描电镜图像相当。",
      "analysis": "19 ± 5 nm 是实验估计的 PEEM 空间分辨率，12 nm 是对照图像的采样间距。两者描述不同的量。比较这项工作时，更有意义的是查看两种方法能否辨认同一种亚细胞结构。",
      "source": "Ultramicroscopy",
      "url": "https://doi.org/10.1016/j.ultramic.2026.114472",
      "date": "2026-11-23",
      "tags": [
        "光发射电子显微镜",
        "组织成像",
        "空间分辨率"
      ],
      "id": "peem-tissue",
      "section": "peem",
      "rank": 1
    },
    {
      "title": "在蜂窝状金纳米阵列中提取重复出现的近场图案",
      "fact": "研究人员用两种正交偏振的近红外光照射金纳米阵列，以正入射 PEEM 记录光发射分布，再在傅里叶空间保留与晶格周期一致的信号。实验分辨出多个共振，图案和光谱特征均与电磁场模拟吻合。",
      "analysis": "这种滤波适合回答理想阵列的单元内哪里存在场增强。如果关注某个异常热点，未经滤波的图像更有价值，因为局部缺陷的贡献会在滤波时被压低。",
      "source": "Nanophotonics",
      "url": "https://doi.org/10.1002/nap2.70369",
      "date": "2026-11-17",
      "tags": [
        "多光子 PEEM",
        "等离激元",
        "傅里叶滤波"
      ],
      "id": "peem-gold",
      "section": "peem",
      "rank": 2
    },
    {
      "title": "插入铂底层后，氧化镍薄膜中的反铁磁畴变小",
      "fact": "团队比较了直接长在 MgO 上的 NiO 外延薄膜和插入 10 nm 铂底层的样品。X 射线磁线二色性 PEEM 显示，后一样品的微米尺度磁畴衬度消失。结构测量还发现应变弛豫和界面失配位错，邻接铁磁层的交换偏置也随之增强。",
      "analysis": "磁畴图像与结构测量和磁性测量相互补充。作者认为应变弛豫和界面无序共同改变了畴结构，这组样品尚难单独量出两种因素的贡献。",
      "source": "Physical Review Materials",
      "url": "https://doi.org/10.1103/gf5b-4ny4",
      "date": "2026-10-22",
      "tags": [
        "XMLD-PEEM",
        "反铁磁畴",
        "氧化镍"
      ],
      "id": "peem-nio",
      "section": "peem",
      "rank": 3
    },
    {
      "title": "用工作态 PEEM 观察有机晶体管界面的空穴积累",
      "fact": "研究人员在有机场效应晶体管上施加栅压，并调节激光光子能量，使光发射对最高占据分子轨道顶部的电子敏感。随空穴在半导体与绝缘层界面积累，相应区域的光电子强度降低。",
      "analysis": "这个案例给出了识别负信号的实验依据。解释局部亮度下降时，除了看栅压依赖，还要检查激发能量、薄膜厚度以及光电子能否从界面逸出。",
      "source": "Applied Physics Reviews",
      "url": "https://doi.org/10.1063/5.0335842",
      "date": "2026-10-21",
      "tags": [
        "工作态 PEEM",
        "有机半导体",
        "空穴成像"
      ],
      "id": "peem-transistor",
      "section": "peem",
      "rank": 4
    },
    {
      "title": "限制锂离子迁移后，钙钛矿电池在最大功率点运行 1,000 小时仍保留 95% 初始效率",
      "fact": "研究团队用分子结合的方式固定锂离子。优化后的 n–i–p 器件最高效率为 26.73%。在最大功率点跟踪实验中，器件运行 1,000 小时后保持初始效率的 95%。",
      "analysis": "最高效率描述单次测试表现。评估这项处理的耐久性时，可以分别查看论文中最大功率点跟踪、85 °C 热试验和外加偏压试验的结果。",
      "source": "Nature Energy",
      "url": "https://doi.org/10.1038/s41560-026-02173-9",
      "date": "2026-11-27",
      "tags": [
        "地面光伏",
        "离子迁移",
        "运行稳定性",
        "单结"
      ],
      "id": "solar-lithium",
      "section": "solar",
      "rank": 1,
      "topic": "devices"
    },
    {
      "title": "柔性钙钛矿/CIGS 叠层电池弯折 5,000 次后保留 94.2% 初始效率",
      "fact": "作者调节界面分子的组装方式，制备柔性钙钛矿/铜铟镓硒叠层电池。器件在一个太阳光强下连续运行 400 小时后保留 93.8% 初始效率，另一次弯折实验测得 5,000 次循环后的效率保持率为 94.2%。",
      "analysis": "光照老化和弯折循环分别考察运行稳定性与机械耐久性。比较柔性器件时，弯曲半径和循环次数都值得记录。",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-79826-6",
      "date": "2026-11-27",
      "tags": [
        "柔性光伏",
        "钙钛矿/CIGS 叠层",
        "弯折测试"
      ],
      "id": "solar-flexible",
      "section": "solar",
      "rank": 2,
      "topic": "devices"
    },
    {
      "title": "质子辐照后，宽带隙钙钛矿在低温下呈现更明显的局部发光差异",
      "fact": "研究人员在地面用 1 MeV 质子照射 CsPbI₂Br 器件，再比较不同温度下的发光分布。辐照改变了材料局部的发光特征，空间差异在低温下比室温时更明显。",
      "analysis": "只看室温平均信号容易漏掉低温局部响应。评估轨道温度循环的影响时，这项实验提供了可以在地面重复检验的观测量。",
      "source": "ACS Applied Materials & Interfaces",
      "url": "https://doi.org/10.1021/acsami.6c13041",
      "date": "2026-11-03",
      "tags": [
        "太空光伏",
        "地面质子辐照",
        "低温发光",
        "宽带隙钙钛矿"
      ],
      "id": "solar-proton",
      "section": "solar",
      "rank": 4,
      "topic": "space"
    },
    {
      "title": "表面钝化抑制 α 粒子照射引起的钙钛矿缺陷",
      "fact": "研究团队在地面用 2.5 MeV 的 α 粒子照射钙钛矿太阳能电池，对比表面经过 PDAI₂ 处理的器件与对照器件。钝化处理抑制了辐照诱导的陷阱形成。",
      "analysis": "这项研究把表面处理与一种特定粒子造成的损伤联系起来。评估空间应用时，还要结合任务的粒子能谱、注量和屏蔽条件。",
      "source": "ACS Energy Letters",
      "url": "https://doi.org/10.1021/acsenergylett.6c02610",
      "date": "2026-10-05",
      "tags": [
        "太空光伏",
        "地面 α 粒子辐照",
        "表面钝化"
      ],
      "id": "solar-alpha",
      "section": "solar",
      "rank": 5,
      "topic": "space"
    },
    {
      "title": "三块 2 m² 钙钛矿模组的九个月户外运行记录",
      "fact": "研究团队在亚热带环境中跟踪三块工业尺寸模组，每块面积为 2 m²。电致发光成像显示，组件边缘、接线盒热点和激光刻划互连区出现局部退化。",
      "analysis": "九个月的现场数据可以帮助定位优先改进的封装与互连位置。比较寿命时，还需区分观测期内的季节变化与跨年度的长期衰减。",
      "source": "Solar RRL",
      "url": "https://doi.org/10.1002/solr.70547",
      "date": "2026-11-18",
      "tags": [
        "大面积模组",
        "户外运行",
        "失效分析"
      ],
      "id": "solar-outdoor-modules",
      "section": "solar",
      "topic": "devices",
      "rank": 3
    }
  ],
  "2026-12-02": [
    {
      "id": "ai1",
      "section": "ai",
      "title": "OpenAI 安全模型将与 AWS 同日上线",
      "source": "朝鲜日报",
      "date": "2026-12-02T04:54+08:00",
      "url": "https://www.chosun.com/english/industry-en/2026/12/02/IVRDDUGO2JHWFLYIBPRPDDTJMA/",
      "tags": [
        "AI × 金融"
      ],
      "rank": 1,
      "fact": "OpenAI CEO Sam Altman 在 re:Invent 2026 宣布，未来安全模型将在 OpenAI 与 AWS Bedrock 同日发布；GPT-6 Cyber 当日上架 Bedrock，GPT-6.2 Cyber 计划随后同步推出。双方还将提供最高 2,500 万美元 AWS 额度，并首次组成联合工程师团队服务客户。",
      "analysis": "编者判断：这是分发控制权的转移，不只是多一个渠道。联合驻场与安全服务捆绑后，AWS 对客户工作流的可见度提高；但 OpenAI 也要防止对单一云伙伴的依赖重新变成排他关系。",
      "opinions": [
        {
          "who": "Sam Altman（OpenAI CEO）",
          "when": "美西 12-01 主题演讲",
          "quote": "我们的目标是，今后所有安全模型都在 OpenAI 和 AWS Bedrock 上同步发布。",
          "url": "https://www.chosun.com/english/industry-en/2026/12/02/IVRDDUGO2JHWFLYIBPRPDDTJMA/"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-02 04:54"
    },
    {
      "id": "ai2",
      "section": "ai",
      "title": "Nvidia 与 Cerebras 拆分推理两阶段",
      "source": "华尔街见闻",
      "date": "2026-12-02T06:38+08:00",
      "url": "https://wallstreetcn.com/articles/3787132",
      "tags": [
        "AI × 半导体"
      ],
      "rank": 2,
      "fact": "Nvidia 与 Cerebras 宣布多年战略合作：GB300 NVL72 处理提示词预填充，Cerebras CS-3 生成词元，Nvidia Dynamo 负责协调；联合方案预计年内通过 Cerebras Cloud 提供，客户数据中心部署已启动，2027 年路线图扩展至 Vera Rubin NVL72 与 CS-4/CS-5。",
      "analysis": "编者判断：这是“竞争性互补”而非简单和解。Nvidia 用合作扩大系统选项，Cerebras 获得主流软件入口；在独立吞吐、延迟和能耗数据出现前，性能提升仍主要是厂商主张。",
      "opinions": [
        {
          "who": "Gil Luria（DA Davidson 分析师）",
          "when": "12-01 合作报道",
          "quote": "严格说双方在部分推理应用上存在竞争，但合作让 Nvidia 能提供更多配置选择，把自己的 GPU 与 Cerebras 芯片组合使用。",
          "url": "https://wallstreetcn.com/articles/3787132"
        }
      ],
      "moreSources": [
        {
          "name": "智通财经",
          "url": "https://www.zhitongcaijing.com/content/detail/1531980.html"
        },
        {
          "name": "IT之家",
          "url": "https://news.qq.com/rain/a/20261201A0DK5C00"
        }
      ],
      "reported": "2026-12-02 06:38"
    },
    {
      "id": "ai3",
      "section": "ai",
      "title": "Google 开放 CellGemma 预测细胞药物反应",
      "source": "财联社（经新浪转载）",
      "date": "2026-12-02T01:17+08:00",
      "url": "https://cj.sina.com.cn/articles/view/2868676035/aafc85c302002092b",
      "tags": [
        "AI × 科研"
      ],
      "rank": 3,
      "fact": "据财联社报道，Google 推出基于 Gemma 4 的开放模型 CellGemma，可预测人体细胞对药物的反应，帮助科学家在进入湿实验前虚拟筛选数千种候选治疗方案。报道未提供独立验证结果。",
      "analysis": "编者判断：模型的价值不在替代实验，而在决定哪些实验值得做。真正需要验证的是跨细胞系、跨扰动条件的泛化，以及筛选命中率是否优于现有方法。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-02 01:17"
    },
    {
      "id": "s1",
      "section": "semi",
      "title": "Nvidia 与 Cerebras 共建异构推理系统",
      "source": "华尔街见闻",
      "date": "2026-12-02T06:38+08:00",
      "url": "https://wallstreetcn.com/articles/3787132",
      "tags": [
        "AI × 半导体"
      ],
      "rank": 1,
      "fact": "双方将以 Nvidia GB300 NVL72 与 Cerebras CS-3 为首套组合，由 Dynamo 协调预填充与解码，并探索 NVLink Fusion 和 MGX 机架连接；合作覆盖推理软件与机架级系统。",
      "analysis": "编者判断：对供应链的意义是软件互操作性成为新壁垒。若两类芯片能在同一请求链路中高效搬运 KV 缓存，分工才成立；否则跨系统通信开销可能吞掉理论收益。",
      "opinions": [],
      "moreSources": [
        {
          "name": "智通财经",
          "url": "https://www.zhitongcaijing.com/content/detail/1531980.html"
        }
      ],
      "reported": "2026-12-02 06:38"
    },
    {
      "id": "s2",
      "section": "semi",
      "title": "Nvidia 强制境外新兴云服务核验 GPU",
      "source": "DataForge",
      "date": "2026-12-01T23:08+08:00",
      "url": "https://www.dataforge.co.nz/insights/daily-ai-news/2026-12-02/",
      "tags": [
        "AI × 半导体",
        "AI × 金融"
      ],
      "rank": 2,
      "fact": "据 DataForge 汇总，Nvidia 于 11 月 30 日宣布要求非美国新兴云服务商运行 Fleet Intelligence，以记录 GPU 活动、核验身份与位置并支持出口审计；该工具不直接向 Nvidia 发送数据。Nvidia 还新设首席合规官与首席安全官。",
      "analysis": "编者判断：位置核验能增加转运难度，但不能单独解决最终用户与远程调用问题。关键观察点是豁免范围、客户数据访问程序，以及境外云厂商是否把合规投入转嫁到价格。",
      "opinions": [],
      "moreSources": [
        {
          "name": "Nvidia Fleet Intelligence 技术说明",
          "url": "https://developer.nvidia.cn/blog/introducing-nvidia-fleet-intelligence-for-real-time-gpu-fleet-visibility-and-optimization/"
        }
      ],
      "reported": "2026-12-01 23:08"
    },
    {
      "id": "s3",
      "section": "semi",
      "title": "Nvidia 推智能体服务器与 OpenShell 治理",
      "source": "The Next Web",
      "date": "2026-12-01T21:52+08:00",
      "url": "https://thenextweb.com/news/nvidia-vera-rtx-pro-server-openshell-ai-agents",
      "tags": [
        "AI × 半导体"
      ],
      "rank": 3,
      "fact": "Nvidia 在 GTC 发布 Vera RTX PRO Server，面向智能体工具调用；Anthropic、CrowdStrike、Palantir 等正基于 OpenShell 构建或集成智能体访问控制。Nemotron 4 Super 计划 2027 年初推出，Nemotron 3.5 Decision 计划 12 月中旬推出。",
      "analysis": "编者判断：智能体服务器的卖点不是单纯算力，而是受控执行。OpenShell 若成为跨云通用权限层，价值可能超过单次硬件性能提升；但外部治理与模型内部安全仍需分开验证。",
      "opinions": [
        {
          "who": "Katelyn Lesse（Anthropic 平台工程负责人）",
          "when": "12-01 GTC 报道",
          "quote": "通过自托管 Claude Managed Agents 与 OpenShell，企业可获得 Claude 的前沿智能，同时控制它能访问的系统、数据与外部服务。",
          "url": "https://thenextweb.com/news/nvidia-vera-rtx-pro-server-openshell-ai-agents"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-01 21:52"
    },
    {
      "id": "f1",
      "section": "fin",
      "title": "AI 股反弹，美股收于两周高位",
      "source": "ABC News（Reuters 数据）",
      "date": "2026-12-02T06:19+08:00",
      "url": "https://www.abc.net.au/news/2026-12-02/asx-markets-business-live-news/107449496",
      "tags": [
        "AI × 金融"
      ],
      "rank": 1,
      "fact": "据 Reuters 行情报道，美东 12 月 1 日标普 500 涨 0.82%、纳斯达克综合指数涨 1.31%，Nvidia 涨 2.8%，费城半导体指数涨 4.3%；欧洲 STOXX 600 涨 0.75%。此前十一月因循环融资、Nvidia 领导层风波与政治因素出现的抛售连续三日回补。",
      "analysis": "编者判断：三连涨更像风险偏好修复，尚不能确认趋势反转。若随后财报中的资本开支、自由现金流和订单能接棒，反弹才有盈利基础；否则高权重 AI 股仍会放大指数波动。",
      "opinions": [
        {
          "who": "Thomas Martin（GLOBALT Investments 高级投资组合经理）",
          "when": "12-01 接受 Reuters 采访",
          "quote": "这像电梯下去又上来；人们仍想持有这些资产，基本面消息依然良好。",
          "url": "https://www.abc.net.au/news/2026-12-02/asx-markets-business-live-news/107449496"
        }
      ],
      "moreSources": [
        {
          "name": "Reuters（经 Devdiscourse 转载）",
          "url": "https://www.devdiscourse.com/article/international/4014881-global-markets-ai-stocks-rebound-yields-rise"
        }
      ],
      "reported": "2026-12-02 06:19"
    },
    {
      "id": "f2",
      "section": "fin",
      "title": "强数据推升美债收益率与美元",
      "source": "Trader's Web FX（DZH 提供）",
      "date": "2026-12-02T06:20+08:00",
      "url": "https://www.traderswebfx.jp/market_comment/daily_summary/article/1233761",
      "tags": [],
      "rank": 2,
      "fact": "美国 11 月 ISM 制造业指数为 55.4，10 月 JOLTS 职位空缺升至 773.9 万；10 年期美债收益率收于 5.06%，美元兑日元收于 160.82，盘中一度触及 160.90。市场关注日本当局干预与投机空头拥挤的相互作用。",
      "analysis": "编者判断：160 不是机械触发线，而是政策信誉与头寸拥挤度的测试位。若干预打乱利差交易，日元急速回补可能反向冲击全球股票风险预算。",
      "opinions": [],
      "moreSources": [
        {
          "name": "Reuters（经 Business Recorder 转载）",
          "url": "https://www.brecorder.com/news/40451634"
        }
      ],
      "reported": "2026-12-02 06:20"
    },
    {
      "id": "f3",
      "section": "fin",
      "title": "霍尔木兹海峡袭击推升油价约 5%",
      "source": "ABC News（Reuters 行情）",
      "date": "2026-12-02T06:19+08:00",
      "url": "https://www.abc.net.au/news/2026-12-02/asx-markets-business-live-news/107449496",
      "tags": [],
      "rank": 3,
      "fact": "据 Reuters 行情，布伦特原油收涨约 4.8% 至 94.79 美元/桶，WTI 收涨约 4.9% 至 86.41 美元/桶；霍尔木兹海峡航运再度遇袭与需求改善迹象共同推升价格。",
      "analysis": "编者判断：若航运风险持续，油价会从“需求故事”转为“供给溢价”，压缩央行降息空间。反之，风险消退后涨幅可能快速回吐，不宜把单日冲高外推为长期均衡价。",
      "opinions": [],
      "moreSources": [
        {
          "name": "Trader's Web FX",
          "url": "https://www.traderswebfx.jp/market_comment/daily_summary/article/1233761"
        }
      ],
      "reported": "2026-12-02 06:19"
    },
    {
      "id": "f4",
      "section": "fin",
      "title": "澳洲联储行长称通胀仍高得令人不安",
      "source": "ABC News",
      "date": "2026-12-02T06:19+08:00",
      "url": "https://www.abc.net.au/news/2026-12-02/asx-markets-business-live-news/107449496",
      "tags": [],
      "rank": 4,
      "fact": "澳洲联储行长 Michele Bullock 在悉尼经济学家晚宴上表示通胀仍“高得令人不安”，强调政策具有限制性，并称没有无痛的通胀回落方式；市场仍定价 2027 年 8 月前降息 25 个基点。",
      "analysis": "编者判断：行长并未承诺继续加息，但明确否定了快速宽松叙事。若三季度 GDP 强劲，市场需要重新评估降息时点；反之，增长疲弱才可能打开政策转向窗口。",
      "opinions": [
        {
          "who": "Michele Bullock（澳洲联储行长）",
          "when": "澳东 12-01 晚宴",
          "quote": "没有无痛的方式让通胀下降，但联储有决心完成任务。",
          "url": "https://www.abc.net.au/news/2026-12-02/asx-markets-business-live-news/107449496"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-02 06:19"
    },
    {
      "id": "o1",
      "section": "opt",
      "title": "芯片上实现纳焦级 147 飞秒脉冲",
      "source": "Optics & Photonics News（作者摘要）",
      "date": "2026-12-02T00:08+08:00",
      "url": "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/a_nanojoule_femtosecond_laser_on_a_photonic_chip/",
      "tags": [],
      "rank": 1,
      "fact": "EPFL 等团队在 Optica OPN 的作者摘要中报告，采用铒离子注入氮化硅波导的集成 Mamyshev 振荡器，可产生 1.05 nJ、175.5 MHz 脉冲并压缩至 147 fs；脉冲直接驱动 5 THz 带宽、90 dB 动态范围的太赫兹时域光谱系统，无需额外放大。",
      "analysis": "编者判断：真正的里程碑是无需额外放大即可驱动非线性应用。仍需检验泵浦效率、寿命、封装应力和批量一致性；这些工程指标决定它能否从实验室演示变成可复购模块。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-02 00:08"
    },
    {
      "id": "o2",
      "section": "opt",
      "title": "万条光梳齿实现逐行宽带整形",
      "source": "Optics & Photonics News（作者摘要）",
      "date": "2026-12-01T23:38+08:00",
      "url": "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/line-by-line_control_of_10_000_frequency_comb_modes/",
      "tags": [],
      "rank": 2,
      "fact": "Heriot-Watt 大学团队借鉴天文光谱仪的二维交叉色散结构，以空间光调制器对 580–950 nm 内 10,000 个梳齿进行精确振幅控制，带宽分辨率比超过 20,000；还演示了动态平坦化及按 20 GHz 整数倍改变梳齿间隔。",
      "analysis": "编者判断：这项进展主要提升光谱仪校准与波形合成的自由度，不等于天文望远镜已获得对应精度。下一步应看实际系外行星光谱中的系统误差抑制，以及高功率下的热与衍射极限。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 23:38"
    },
    {
      "id": "o3",
      "section": "opt",
      "title": "少环控制实现腔增强双梳连续运行",
      "source": "APL Photonics",
      "date": "2026-12-02T04:34+08:00",
      "url": "https://pubs.aip.org/aip/app/article-split/11/12/121301/3409412/Cavity-enhanced-dual-comb-spectroscopy-based-on",
      "tags": [],
      "rank": 3,
      "fact": "华东师范大学团队用共同连续波种子驱动光—光调制频率梳，使两梳天然相干；腔增强系统仅需三个反馈环，连续闭环运行至少 30 分钟无失锁，测得 5,130 倍吸收增强，并在环境空气中以 14 秒平均达到约 1.59 ppm 的 CO₂ 测量精度。",
      "analysis": "编者判断：三个环仍是主动系统，价值在于把复杂度降到可维护范围。半小时证明短期稳定，不能替代现场数天至数月的漂移测试；长光纤损耗与低频 CW 激光漂移是明显短板。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-02 04:34"
    },
    {
      "id": "o4",
      "section": "opt",
      "title": "Kerr 光分频达到 18 zeptosecond 噪声底",
      "source": "Nature Photonics",
      "date": "2026-12-01T06:54+08:00",
      "url": "https://www.nature.com/articles/s41566-026-02056-1",
      "tags": [],
      "rank": 4,
      "fact": "Nature Photonics 的 News & Views 介绍了一项 Kerr 光学分频研究：以多太赫兹参考生成 300 GHz 载波，计时噪声底达到 18 zs/√Hz。该文是评论摘要，底层研究并非本刊 12 月 2 日的新论文。",
      "analysis": "编者判断：噪声底是频谱纯度指标，不等于系统整体性能；必须结合傅里叶频率、锁定带宽和近端杂散判断。对科研用户而言，可复现的光路与稳定性比单个最低点更重要。",
      "opinions": [
        {
          "who": "Jungwon Kim（Nature Photonics 评论作者）",
          "when": "11-30 News & Views",
          "quote": "Kerr 光学分频产生 300 GHz 载波，计时噪声底达 18 zs/√Hz，把光子学毫米波生成推进到极低噪声区间。",
          "url": "https://www.nature.com/articles/s41566-026-02056-1"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-01 06:54"
    }
  ],
  "2026-12-01": [
    {
      "id": "ai1",
      "section": "ai",
      "title": "Anthropic 预训练推迟至 1 月，Amodei 提 AI 立法五原则",
      "source": "The Guardian",
      "date": "2026-12-01T19:54+08:00",
      "url": "https://www.theguardian.com/us-news/2026/dec/01/first-thing-anthropic-delays-ai-development-for-six-weeks-after-encryption-breakthrough",
      "tags": [
        "AI × 半导体"
      ],
      "rank": 1,
      "fact": "Anthropic 将下一代前沿模型预训练从 11 月推迟至少 6 周至明年 1 月，100 余名员工转向安全项目，并试行“前沿模型训练后 14 天内不得用于改进下一代模型”的自我改进限速。CEO Dario Amodei 同日发表长文，提出风险评估、强制测试审计、嵌入式评估员、递归自我改进限速、前沿节奏管理五项立法原则。",
      "analysis": "减速是真实成本（人力、算力、发布节奏），但短期不改变算力采购总量；真正变量是立法是否落地——一旦“驻场评估+强制审计”成为门槛，在位巨头相对初创的优势会被制度放大。值得观察：1 月是否如期恢复预训练、国会是否有人接住五项原则。",
      "opinions": [
        {
          "who": "Dario Amodei（Anthropic CEO）",
          "when": "11-30 长文",
          "quote": "AI 的风险很大程度上取决于构建者和治理者的选择……无法把风险降到零，但正确选择可以让它非常小。",
          "url": "https://www.axios.com/2026/11/30/new-essay-pacing-ai-delay"
        },
        {
          "who": "Mustafa Suleyman（Microsoft AI CEO）",
          "when": "11-30 接受 Axios 采访",
          "quote": "无法保证模型安全就应该完全停止开发，因为目标是增进人类福祉。",
          "url": "https://www.axios.com/2026/11/30/new-essay-pacing-ai-delay"
        }
      ],
      "moreSources": [
        {
          "name": "Axios",
          "url": "https://www.axios.com/2026/11/30/new-essay-pacing-ai-delay"
        },
        {
          "name": "AI Frontier Daily",
          "url": "https://sflood.com/en/daily/ai-2026-12-01"
        }
      ],
      "reported": "2026-12-01 19:54"
    },
    {
      "id": "ai2",
      "section": "ai",
      "title": "OpenAI：超智能应设相对人类的演进式上限",
      "source": "联合早报（新加坡）",
      "date": "2026-12-01T08:39+08:00",
      "url": "https://www.zaobao.com.sg/en/news/world/anthropic-delays-ai-model-release-openai-warns-risk-losing-control-superintelligence",
      "tags": [],
      "rank": 2,
      "fact": "Altman 与 Brockman 发表《People must remain in control of the future》，提议对超智能相对人类的智力水平设演进式限制，并要求实验室在跨越每个能力阈值前证明安全措施有效（以 perplexity 作为“模型 IQ”近似标尺）。",
      "analysis": "两家头部实验室同日提出相似框架，协调程度罕见；但“能力上限”缺乏可执行度量，perplexity 作为 IQ 代理在学术上争议大。观察信号：是否出现第三方对阈值度量的共识，以及中国实验室的对应表态。",
      "opinions": [
        {
          "who": "Sam Altman / Greg Brockman（OpenAI）",
          "when": "11-30 署名文章",
          "quote": "我们宁愿永远不造超智能，也不愿以交出人类对未来控制权的方式造它。",
          "url": "https://openai.com/index/people-must-remain-in-control-of-the-future/"
        }
      ],
      "moreSources": [
        {
          "name": "OpenAI 原文",
          "url": "https://openai.com/index/people-must-remain-in-control-of-the-future/"
        }
      ],
      "reported": "2026-12-01 08:39"
    },
    {
      "id": "ai3",
      "section": "ai",
      "title": "AI“限速”保护了谁：监管护城河与对华前提",
      "source": "investingLive",
      "date": "2026-12-01T04:18+08:00",
      "url": "https://investinglive.com/stocks/altman-and-amodei-both-want-a-speed-limit-on-ai-a-look-at-who-it-protects/",
      "tags": [
        "AI × 金融"
      ],
      "rank": 3,
      "fact": "investingLive 首席分析师 Adam Button 发表评论，指出本轮减速叙事下限的是能力节奏而非资本开支，并观察到 Anthropic 股价在延期宣布当天自 IPO 以来首次站上 100 美元。Business Insider 同日报道减速的真实成本：人力算力转向安全、推迟高收入模型发布。",
      "analysis": "Button 的三层读法（护城河、反垄断隐患、以对华管制为前提）是可检验假设而非结论：若后续立法草案出现“驻场评估员”等条款，护城河判断增强；若两家绕过立法直接协调产品上限，反垄断风险上升。9/14 Nvidia 下跌被买回是历史佐证，不构成未来保证。",
      "opinions": [
        {
          "who": "Adam Button（investingLive 首席分析师）",
          "when": "12-01 04:18（北京时间）",
          "quote": "限的是能力节奏，不是 capex……安全话语是真实的，但商业模式正在演化为监管俘获。",
          "url": "https://investinglive.com/stocks/altman-and-amodei-both-want-a-speed-limit-on-ai-a-look-at-who-it-protects/"
        }
      ],
      "moreSources": [
        {
          "name": "Business Insider",
          "url": "https://www.businessinsider.com/openai-anthropic-slow-ai-race-safety-costs-mount-2026-12"
        },
        {
          "name": "Business Insider 二篇",
          "url": "https://www.businessinsider.com/anthropic-openai-ai-slowdown-costs-amodei-altman-2026-12"
        }
      ],
      "reported": "2026-12-01 04:18"
    },
    {
      "id": "ai4",
      "section": "ai",
      "title": "Nvidia GTC：Nemotron 4 开放权重与太空 AI 服务器",
      "source": "CNBC",
      "date": "2026-12-01T18:00+08:00",
      "url": "https://www.cnbc.com/2026/12/01/nvidia-nemotron-4-open-models.html",
      "tags": [
        "AI × 半导体"
      ],
      "rank": 4,
      "fact": "Nvidia 发布 Nemotron 4 开放权重模型家族（Ultra/Super/Lightning 三档，Super 2027 年初上线，主打编码与智能体），首发任务路由“决策模型”Nemotron Decision；太空 AI 服务器由富士康休斯顿制造；另发布聚变模拟库 cuPlasma 与安全评测套件 Model Risk Bench。",
      "analysis": "开放权重与封闭前沿的路线之争同时是监管博弈的代理战场：美国立法者担忧中国开放模型（Kimi/DeepSeek）的安全外溢，Nvidia 以美国开放生态对冲。观察信号：黄仁勋周四国会作证后开放模型监管口径是否变化。",
      "opinions": [
        {
          "who": "Kari Briski（Nvidia 生成式 AI 软件 VP）",
          "when": "12-01 记者会",
          "quote": "开放模型是 Nvidia 的长期承诺。",
          "url": "https://www.cnbc.com/2026/12/01/nvidia-nemotron-4-open-models.html"
        }
      ],
      "moreSources": [
        {
          "name": "Digest AI 汇总",
          "url": "https://digestai.news/daily/2026-12-01"
        }
      ],
      "reported": "2026-12-01 18:00"
    },
    {
      "id": "ai5",
      "section": "ai",
      "title": "Anthropic 澄清“AI 破解后量子加密”：无即时威胁",
      "source": "The Guardian",
      "date": "2026-12-01T19:54+08:00",
      "url": "https://www.theguardian.com/us-news/2026/dec/01/first-thing-anthropic-delays-ai-development-for-six-weeks-after-encryption-breakthrough",
      "tags": [],
      "rank": 5,
      "fact": "Anthropic 澄清其研究挑战了 ML-KEM/ML-DSA 后量子加密标准的数学假设，但密码学专家独立评估认定对现行加密无即时威胁；Guardian 指出云厂商、VPN、Signal 乃至 NSA 的中长期迁移成本已被摆上桌面。",
      "analysis": "“无即时威胁”是当前专家共识，但数学假设被挑战意味着标准演进压力真实存在；对依赖长期保密的数据（科研、金融、政务）是提前规划迁移的信号，而非恐慌理由。观察信号：NIST 是否启动标准修订讨论。",
      "opinions": [],
      "moreSources": [
        {
          "name": "The Neuron",
          "url": "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-1-2026/"
        }
      ],
      "reported": "2026-12-01 19:54"
    },
    {
      "id": "ai6",
      "section": "ai",
      "title": "OpenAI 200 亿美元融资轮仍难关闭",
      "source": "Financial Times（经 Reuters）",
      "date": "2026-12-01T20:25+08:00",
      "url": "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases",
      "tags": [
        "AI × 金融"
      ],
      "rank": 6,
      "fact": "FT 援引消息人士报道，OpenAI 在下调估值与募资目标后仍难完成最新一轮约 200 亿美元融资；Anthropic IPO 估值低于预期形成连锁压力。",
      "analysis": "单一信源（FT 消息人士），未经公司确认，按“据报道”处理。若属实，说明私募市场对纯叙事资产的定价纪律在恢复；与 Anthropic 公开股价创新高并不矛盾——分层而非整体退潮。观察信号：本轮最终关闭规模与估值。",
      "opinions": [],
      "moreSources": [
        {
          "name": "Digest AI 转引 FT",
          "url": "https://digestai.news/daily/2026-12-01"
        }
      ],
      "reported": "2026-12-01 20:25"
    },
    {
      "id": "ai7",
      "section": "ai",
      "title": "OpenAI 反诉 Apple：商业机密与供应商之争",
      "source": "The Neuron",
      "date": "2026-12-01T11:48+08:00",
      "url": "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-1-2026/",
      "tags": [],
      "rank": 7,
      "fact": "OpenAI 就 Apple 此前诉讼提起反诉，指控其窃取商业机密并干预硬件供应商；Apple 回应称反诉是“转移视线”。",
      "analysis": "诉讼细节未公开，胜负难判；但供应商干预指控若进入证据开示，可能暴露 AI 硬件供应链的排他性安排。观察信号：法院是否受理反诉核心主张。",
      "opinions": [
        {
          "who": "Apple（公司回应）",
          "when": "12-01 汇总报道所载",
          "quote": "反诉是转移视线。",
          "url": "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-1-2026/"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-01 11:48"
    },
    {
      "id": "ai8",
      "section": "ai",
      "title": "小鹏全系换装自研图灵芯片，替换 Nvidia",
      "source": "Unite.AI / CNBC（经 Digest AI）",
      "date": "2026-12-01T21:02+08:00",
      "url": "https://digestai.news/daily/2026-12-01",
      "tags": [
        "AI × 半导体"
      ],
      "rank": 8,
      "fact": "小鹏 12-01 宣布全系车型搭载自研 Turing AI 芯片，全面替换 Nvidia 半导体，十年自研硬件布局落地，下一步瞄准机器人。",
      "analysis": "自研芯片的制造端仍受代工管制约束（见半导体第 1 条），设计自主≠制造自主；替换 Nvidia 的规模与性能代价尚待第三方评测。观察信号：图灵芯片代工厂与制程节点披露。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 21:02"
    },
    {
      "id": "ai9",
      "section": "ai",
      "title": "Google 让步：搜索历史可单独退出 AI 训练",
      "source": "The Neuron",
      "date": "2026-12-01T11:48+08:00",
      "url": "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-1-2026/",
      "tags": [],
      "rank": 9,
      "fact": "Google 新增独立开关，用户可保留搜索历史但拒绝其用于生成式 AI 训练，数月内全球推送；此前“全关或全开”政策曾引发消费者组织调查。",
      "analysis": "让步幅度有限（默认仍可能 opt-in），但确立了“分离同意”先例；其他司法辖区可能跟进类似要求。观察信号：欧盟监管机构是否将其作为合规参照。",
      "opinions": [],
      "moreSources": [
        {
          "name": "AI Frontier Daily",
          "url": "https://sflood.com/en/daily/ai-2026-12-01"
        }
      ],
      "reported": "2026-12-01 11:48"
    },
    {
      "id": "ai10",
      "section": "ai",
      "title": "DeepMind 机器人实验室 31 天发现新碳-碳成键反应",
      "source": "AI Weekly",
      "date": "2026-12-01T12:00+08:00",
      "url": "https://aiweekly.co/ai-news-today",
      "tags": [],
      "rank": 10,
      "fact": "Google DeepMind 的 Gemini 4 Argon 与 Molecule.one 自动化平台配对，31 天内验证一种新碳-碳成键反应：96 次自动实验成功 37 次，生成 52 个化合物中约 75% 不在主流商业目录。",
      "analysis": "成功率与新颖度数据来自合作方披露，缺独立复现；但“AI 提案+机器人验证”的闭环周期（31 天）本身是可迁移的方法论信号。观察信号：独立实验室复现与论文同行评审。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01（当日汇总）"
    },
    {
      "id": "s1",
      "section": "semi",
      "title": "台积电冻结中国 16nm 及以下代工订单",
      "source": "East Asia Brief",
      "date": "2026-12-01T14:00+08:00",
      "url": "https://eastasiabrief.com/semiconductors/tsmc-freezes-sub-16nm-wafer-orders-china-under-us-1927",
      "tags": [
        "AI × 半导体"
      ],
      "rank": 1,
      "fact": "美 BIS 11/19 新规取消“非 AI 消费芯片”豁免，16nm 以下逻辑代工一律需出口许可；台积电暂停相关中国客户投片与出货，客户被限回 28/40nm，三星代工同步跟进。中国占台积电 Q3 营收已降至 5%（约 23 亿美元）；百度昆仑芯、字节、阿里平头哥、小米自研芯片受波及。",
      "analysis": "短期营收冲击有限（中国占比已降至 5%），但中长期加速中国设计端向国产代工迁移，良率与光刻设备是瓶颈。反向情景：许可通道实际放行部分非 AI 订单，冻结范围收窄。观察信号：12/10 台积电 11 月营收、BIS 许可审批案例。",
      "opinions": [
        {
          "who": "SemiAnalysis（半导体研究机构）",
          "when": "11-30 04:02（北京时间）",
          "quote": "我们的中国判断不变……已看到供应链订单取消与冻结，黄仁勋回归也解决不了这个问题。",
          "url": "https://www.threads.com/@semianalysis/post/DgVpERjo6FT/"
        },
        {
          "who": "台积电（公司回应）",
          "when": "11-19 对 Reuters",
          "quote": "台积电知悉并将遵守适用的 BIS 新规。",
          "url": "https://www.investing.com/news/stock-market-news/tsmc-tightens-china-ai-chip-curbs-as-new-us-rules-close-manufacturing-loophole-sources-say-5038806"
        }
      ],
      "moreSources": [
        {
          "name": "Reuters（11-19 背景）",
          "url": "https://www.investing.com/news/stock-market-news/tsmc-tightens-china-ai-chip-curbs-as-new-us-rules-close-manufacturing-loophole-sources-say-5038806"
        },
        {
          "name": "Bits & Bites 简报",
          "url": "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/"
        }
      ],
      "reported": "2026-12-01 14:00"
    },
    {
      "id": "s2",
      "section": "semi",
      "title": "荷兰正式反对美国 MATCH Act",
      "source": "Bits & Bites（引 Bloomberg）",
      "date": "2026-12-01T03:00+08:00",
      "url": "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/",
      "tags": [
        "半导体 × 金融"
      ],
      "rank": 2,
      "fact": "荷兰政府公开反对美国国会 MATCH Act：法案拟将 ASML 管制从 EUV 扩至 DUV 及维护/软件服务，并要求盟国 150 天内对齐否则美方直接执法；已过委员会未过全院。ASML 约 1/3 营收来自中国。",
      "analysis": "-10% 是“法案通过”的条件情景而非基准预测；荷兰反对+未过全院意味着概率仍偏低，但委员会已过说明立法动能真实。观察信号：全院表决日程、荷兰是否提出替代许可框架。",
      "opinions": [
        {
          "who": "JPMorgan（分析师团队）",
          "when": "11-30 19:01（北京时间）",
          "quote": "若 MATCH Act 落地，ASML 2028 年营收或较现有预期低约 10%。",
          "url": "https://www.bloomberg.com/news/articles/2026-11-30/asml-s-2028-sales-face-10-cut-under-match-act-jpmorgan-says"
        },
        {
          "who": "荷兰政府（立场声明）",
          "when": "12-01 简报所载",
          "quote": "出口管制决定必须保留为国家主权，域外条款不可接受。",
          "url": "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/"
        }
      ],
      "moreSources": [
        {
          "name": "Bloomberg（JPMorgan 测算）",
          "url": "https://www.bloomberg.com/news/articles/2026-11-30/asml-s-2028-sales-face-10-cut-under-match-act-jpmorgan-says"
        }
      ],
      "reported": "2026-12-01 03:00"
    },
    {
      "id": "s3",
      "section": "semi",
      "title": "三星 2nm 或代工 Amazon Graviton 6 与 Google Axion 3",
      "source": "Bits & Bites",
      "date": "2026-12-01T03:00+08:00",
      "url": "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/",
      "tags": [
        "AI × 半导体"
      ],
      "rank": 3,
      "fact": "据报道三星代工成为 Amazon Graviton 6 与 Google Axion 3 服务器 CPU 的 2nm 候选供应源，两颗芯片预计 2027 下半年发布、三星 2028 量产；未获任何公司确认。",
      "analysis": "传闻级别，良率是核心门槛；背景逻辑（台积电先进产能紧张）成立使传闻可信度中等。观察信号：三星 2nm 良率披露、Amazon/Google 供应链表态。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 03:00"
    },
    {
      "id": "s4",
      "section": "semi",
      "title": "美国对马新出口先进 AI 芯片设许可",
      "source": "Bits & Bites",
      "date": "2026-12-01T03:00+08:00",
      "url": "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/",
      "tags": [
        "AI × 半导体"
      ],
      "rank": 4,
      "fact": "美商务部 interim final rule 要求向马来西亚、新加坡等国出口/再出口/转移先进 AI 芯片须许可，旨在封堵中国借第三国数据中心远程使用算力；美企运营数据中心据报豁免；柔佛-新加坡数据中心概念股下跌。",
      "analysis": "豁免边界（美企运营）决定实际冲击面；依赖中国需求的柔佛项目风险最高。观察信号：规则最终稿的豁免定义、马来西亚政府回应。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 03:00"
    },
    {
      "id": "s5",
      "section": "semi",
      "title": "PCB 短缺警告：玻纤布织机成 AI 新瓶颈",
      "source": "Bits & Bites（引野村）",
      "date": "2026-12-01T03:00+08:00",
      "url": "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/",
      "tags": [
        "AI × 半导体"
      ],
      "rank": 5,
      "fact": "全球电子协会警告 PCB 供应链短缺：高多层板交期 16–20 周以上，短缺预计持续至 2027 上半年；AI 服务器板层数升至 40–60 层。上游玻纤布织机约 90% 由丰田自动织机供应，交期从约 3 年拉长到 5 年（野村）。",
      "analysis": "单一设备商垄断+长交期=典型瓶颈资产；但 PCB 短缺警告来自行业协会，存在夸大以争取政策关注的动机。观察信号：高多层板报价与交期季度变化、丰田自动织机订单披露。",
      "opinions": [
        {
          "who": "野村（Nomura，报告转引）",
          "when": "12-01 简报所载",
          "quote": "织机交期已从约三年增至五年，Nittobo 扩产受织机供给约束。",
          "url": "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-01 03:00"
    },
    {
      "id": "s6",
      "section": "semi",
      "title": "8 英寸代工利用率近 90%，AI 电源芯片涨价",
      "source": "TrendForce（经 Bits & Bites）",
      "date": "2026-12-01T03:00+08:00",
      "url": "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/",
      "tags": [
        "AI × 半导体"
      ],
      "rank": 6,
      "fact": "TrendForce 预计 2026 年前十大 8 英寸代工厂平均利用率接近 90%、2027 上半年仍高于 80%；AI 服务器与边缘 AI 拉动电源管理/功率器件需求，叠加台积电/三星削减 8 英寸产能，部分厂今年涨价 5–20%。",
      "analysis": "涨价持续性取决于 AI 电源需求斜率与厂商扩产纪律；汽车/工业客户可能成为被挤出方。观察信号：2027 上半年长约价格谈判结果。",
      "opinions": [
        {
          "who": "TrendForce（研究机构预测）",
          "when": "12-01 简报所载",
          "quote": "2027 年成熟节点进一步涨价难以避免。",
          "url": "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-01 03:00"
    },
    {
      "id": "s7",
      "section": "semi",
      "title": "佳能时隔 24 年重返光刻机市场",
      "source": "Bits & Bites",
      "date": "2026-12-01T03:00+08:00",
      "url": "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/",
      "tags": [],
      "rank": 7,
      "fact": "佳能发布 FPA-6300AS6 ArF 干式光刻机（0.93 NA），12 月初开放订购，瞄准存储/功率/传感器成熟制程，12/9–11 SEMICON Japan 展出。",
      "analysis": "干式 ArF 面向成熟节点，不触碰 EUV 管制红线，政治风险低；能否起量取决于性价比与稼动率验证。观察信号：SEMICON Japan 后首批订单客户名单。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 03:00"
    },
    {
      "id": "s8",
      "section": "semi",
      "title": "台积电 A14 EDA 工具认证就绪",
      "source": "Bits & Bites",
      "date": "2026-12-01T03:00+08:00",
      "url": "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/",
      "tags": [],
      "rank": 8,
      "fact": "Cadence 数字全流程/签核与自定义/模拟流程、Synopsys 数字+模拟流程已获台积电 A14 认证，客户可启动 A14 设计；Siemens EDA 部分工具仍在认证中。",
      "analysis": "认证进度符合节点迭代节奏，无超预期信息；价值在于确认 A14 未因管制或产能问题推迟。观察信号：首批 A14 流片客户披露。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 03:00"
    },
    {
      "id": "s9",
      "section": "semi",
      "title": "三星量产 PCIe 6.0 SSD 供 Nvidia Vera Rubin",
      "source": "Bits & Bites",
      "date": "2026-12-01T03:00+08:00",
      "url": "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/",
      "tags": [
        "AI × 半导体"
      ],
      "rank": 9,
      "fact": "三星 PM1763 PCIe 6.0 企业级 SSD 已量产（7 月起），顺序读取约 28.4 GB/s，面向 Nvidia 下一代 Vera Rubin 平台；另展示 V9 QLC NAND 的 BM1773，容量 16TB–256TB（E3.S）。",
      "analysis": "PCIe 6.0 SSD 与 CXL 内存池（同日三星另项实验）共同指向“推理内存层级化”趋势；对 NAND 厂商是结构性利好但需验证服务器厂采纳节奏。观察信号：Vera Rubin 平台存储配置披露。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 03:00"
    },
    {
      "id": "s10",
      "section": "semi",
      "title": "韩国 11 月出口翻倍，半导体占 51.8%",
      "source": "Financial Times（经 Digest AI）",
      "date": "2026-12-01T12:00+08:00",
      "url": "https://digestai.news/daily/2026-12-01",
      "tags": [
        "AI × 半导体",
        "半导体 × 金融"
      ],
      "rank": 10,
      "fact": "据 FT 报道，韩国 11 月出口同比翻倍至 1216 亿美元，半导体占比 51.8%，AI 芯片需求为主引擎。",
      "analysis": "翻倍增速含基数与价格因素，需看量价拆分；但方向上确认 AI 硬件需求未因安全叙事降温。观察信号：12 月出口是否维持斜率、HBM 合约价。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01（当日汇总）"
    },
    {
      "id": "f1",
      "section": "fin",
      "title": "美联储 12/9 加息几乎完全定价",
      "source": "Reuters",
      "date": "2026-12-01T11:00+08:00",
      "url": "https://www.business-standard.com/markets/news/asian-stocks-pause-dollar-supported-as-ai-and-us-fed-risks-in-focus-126120100098_1.html",
      "tags": [],
      "rank": 1,
      "fact": "市场定价 12/9 加息为确定事件，加息 50bp 概率约 6–8%；本周美国劳动力数据密集，周五 11 月非农为焦点；AI 繁荣正加剧通胀压力。",
      "analysis": "争论已转向 1 月/3 月是否连续加息与终端利率位置；强数据→连续加息→纳指二次探底是主要尾部风险（上月 VIX 曾到 40）。观察信号：非农薪资分项、12/9 点阵图。",
      "opinions": [
        {
          "who": "Chris Weston（Pepperstone 研究主管）",
          "when": "12-01 客户笔记",
          "quote": "本周最有意思的辩论是：好经济数据究竟引发风险资产抛售，还是“好消息再次成为好消息”。",
          "url": "https://www.business-standard.com/markets/news/asian-stocks-pause-dollar-supported-as-ai-and-us-fed-risks-in-focus-126120100098_1.html"
        }
      ],
      "moreSources": [
        {
          "name": "Reuters / Euronext",
          "url": "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases"
        }
      ],
      "reported": "2026-12-01 11:00"
    },
    {
      "id": "f2",
      "section": "fin",
      "title": "全球股市 12 月开门红，纳指最弱 11 月",
      "source": "Reuters",
      "date": "2026-12-01T20:25+08:00",
      "url": "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases",
      "tags": [
        "AI × 金融"
      ],
      "rank": 2,
      "fact": "全球股市周二上涨开启 12 月；纳斯达克上月录得 2008 年以来最弱 11 月（AI 循环融资担忧+中期选举民主党横扫+黄仁勋罢免复职风波）；VIX 从峰值 40 回落至 20.55；欧洲 STOXX 600 +0.4% 创两周新高。",
      "analysis": "反弹由科技股月末修复驱动，广度有限；“开门红”不等于趋势反转。观察信号：反弹是否扩散至非 AI 板块、VIX 能否稳在 20 以下。",
      "opinions": [
        {
          "who": "Kiran Ganesh（UBS 财富管理多资产策略师）",
          "when": "12-01 对 Reuters",
          "quote": "仓位已大幅减轻，但 AI 公司仍是指数权重核心，货币化或投资一旦令人失望，波动潜力仍大。",
          "url": "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-01 20:25"
    },
    {
      "id": "f3",
      "section": "fin",
      "title": "美债 10 年期盘中触及 5%",
      "source": "Reuters",
      "date": "2026-12-01T20:25+08:00",
      "url": "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases",
      "tags": [],
      "rank": 3,
      "fact": "10 年期美债收益率盘中升约 7.4bp 至 5%，2 年期升约 4bp 至 4.78%；欧元区相反，德国通胀低于预期带动欧债收益率下行。",
      "analysis": "美欧利率分化扩大利好美元短期支撑，但 Carrell 的“美元见顶”情景若成立，非美债与本币资产有配置窗口。观察信号：12/9 会议语气、欧元区通胀终值。",
      "opinions": [
        {
          "who": "Dorian Carrell（Schroders 多资产收益主管）",
          "when": "12-01 对 Reuters",
          "quote": "一切取决于下周美联储。若会议平静无意外信号，美元可能接近峰值，本币债与新兴市场机会将打开。",
          "url": "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases"
        }
      ],
      "moreSources": [
        {
          "name": "CaixaBank 日报",
          "url": "https://www.caixabankresearch.com/en/publications/financial-markets-daily-report/01-december-2026"
        }
      ],
      "reported": "2026-12-01 20:25"
    },
    {
      "id": "f4",
      "section": "fin",
      "title": "AI 估值分层：私募降温与护城河定价并存",
      "source": "Reuters",
      "date": "2026-12-01T20:25+08:00",
      "url": "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases",
      "tags": [
        "AI × 金融"
      ],
      "rank": 4,
      "fact": "FT 报道 OpenAI 融资困难（见 AI 第 6 条）；Saxo 策略师指出 Anthropic IPO 挑战了“公开市场自动认可私募高估值”的假设；而 Button 观察到 Anthropic 股价在延期宣布当天创 IPO 后新高 100 美元。",
      "analysis": "分层的可能结果：有监管护城河+真实收入的寡头溢价，纯叙事资产折价。不确定性：护城河定价依赖立法预期，若监管转向反垄断则逻辑反转。观察信号：OpenAI 轮最终条款、Anthropic 成交量持续性。",
      "opinions": [
        {
          "who": "Charu Chanana（Saxo 首席投资策略师）",
          "when": "12-01 对 Reuters",
          "quote": "Anthropic IPO 没有关上未来上市的大门，但它挑战了“公开市场会自动认可私募高估值”这一假设。",
          "url": "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases"
        }
      ],
      "moreSources": [
        {
          "name": "investingLive",
          "url": "https://investinglive.com/stocks/altman-and-amodei-both-want-a-speed-limit-on-ai-a-look-at-who-it-protects/"
        }
      ],
      "reported": "2026-12-01 20:25"
    },
    {
      "id": "f5",
      "section": "fin",
      "title": "Nvidia 盘前 +4.5%：GTC 与国会作证周",
      "source": "Reuters",
      "date": "2026-12-01T20:25+08:00",
      "url": "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases",
      "tags": [
        "AI × 金融",
        "AI × 半导体"
      ],
      "rank": 5,
      "fact": "Nvidia 盘前涨 4.5%，标普期货指向高开；GTC 开发者大会周一开幕，黄仁勋周二闭门会见议员、周四赴参议院银行委员会公开作证。",
      "analysis": "盘前涨幅反映 GTC 产品周期预期，与基本面订单无关的部分需警惕回吐；作证若释放对华销售软化信号则与 Amodei“管制前提”叙事冲突。观察信号：12/4 作证实录、对华许可口径。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 20:25"
    },
    {
      "id": "f6",
      "section": "fin",
      "title": "美元回落，日元逼近 160 干预线",
      "source": "Reuters",
      "date": "2026-12-01T20:25+08:00",
      "url": "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases",
      "tags": [],
      "rank": 6,
      "fact": "美元指数 104.18（-0.23%），低于周一 20 个月高点 104.59；11 月美元涨 2.4% 为 2025 年 7 月以来最强月份；美元/日元 159.78，160 被部分交易员视为日本干预触发线；欧元 1.0918、英镑 1.307。",
      "analysis": "160 是心理与政策双重关口，干预与否取决于美日利差预期而非点位本身；若 Fed 加息落地而 BOJ 按兵不动，压力续增。观察信号：日本财务省口头干预频率、BOJ 12 月会议口径。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 20:25"
    },
    {
      "id": "f7",
      "section": "fin",
      "title": "亚太分化：韩台涨、日港 A 跌",
      "source": "Reuters",
      "date": "2026-12-01T11:00+08:00",
      "url": "https://www.business-standard.com/markets/news/asian-stocks-pause-dollar-supported-as-ai-and-us-fed-risks-in-focus-126120100098_1.html",
      "tags": [
        "半导体 × 金融"
      ],
      "rank": 7,
      "fact": "费城半导体指数隔夜 +2.7% 背景下：KOSPI +1.5%、台股 +0.3%、日经 -0.2%、恒指 -1.1%、A 股蓝筹 -1%；MSCI 亚太除日本 +0.4%。",
      "analysis": "韩台受益于存储/代工纯敞口，港 A 受管制与内需双重压制；分化延续意味着“AI 贝塔”策略失效、需个股/环节选择。观察信号：北向资金与韩国半导体出口同步性。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 11:00"
    },
    {
      "id": "f8",
      "section": "fin",
      "title": "黄金 3656 美元、比特币 61,180 美元",
      "source": "Reuters",
      "date": "2026-12-01T20:25+08:00",
      "url": "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases",
      "tags": [],
      "rank": 8,
      "fact": "加息预期下黄金仍涨 0.85% 至约 3656 美元/盎司；比特币涨 3.8% 至 61,180 美元。",
      "analysis": "黄金强势若持续，说明定价主线从“利率”转向“信用/地缘对冲”；比特币反弹则更像风险偏好修复而非独立叙事。观察信号：黄金与美债实际利率的背离是否扩大。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 20:25"
    },
    {
      "id": "f9",
      "section": "fin",
      "title": "油价反弹：霍尔木兹航运遇袭",
      "source": "Reuters",
      "date": "2026-12-01T20:25+08:00",
      "url": "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases",
      "tags": [],
      "rank": 9,
      "fact": "Brent +1.8% 至 92.06 美元、WTI +1.58% 至 83.69 美元；此前油价刚录得 6 月以来首个单月下跌，霍尔木兹海峡航运袭击重新主导定价。",
      "analysis": "袭击若升级至实质断供，油价上行将强化连续加息情景；反之供应改善信号回归则油价回落。观察信号：海峡通行量与保险费率、OPEC+ 表态。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 20:25"
    },
    {
      "id": "f10",
      "section": "fin",
      "title": "金属矿业指数 8 月以来蒸发约 5000 亿美元",
      "source": "Financial Times（经 Digest AI）",
      "date": "2026-12-01T12:00+08:00",
      "url": "https://digestai.news/daily/2026-12-01",
      "tags": [
        "AI × 金融"
      ],
      "rank": 10,
      "fact": "据 FT 报道，MSCI 金属矿业指数自 8 月高点跌约 25%，蒸发约 5000 亿美元市值，反映市场对数据中心相关金属需求前景的担忧。",
      "analysis": "与韩国出口翻倍并存说明市场在区分“已落地订单”与“远期叙事”；金属下跌更多是远期需求折价而非当期短缺逆转。观察信号：铜/铝数据中心用途订单披露。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01（当日汇总）"
    },
    {
      "id": "o1",
      "section": "opt",
      "title": "EPFL 片上纳焦飞秒激光追平商用光纤激光器",
      "source": "Optica OPN",
      "date": "2026-12-01",
      "url": "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/a_nanojoule_femtosecond_laser_on_a_photonic_chip/",
      "tags": [
        "超快光学 × 半导体"
      ],
      "rank": 1,
      "fact": "Kippenberg 组在铒离子注入氮化硅平台上实现集成 Mamyshev 振荡器：1.05 nJ 脉冲、压缩后 147 fs、175.5 MHz 重频，千瓦级峰值功率直接在片上产生 1.5 倍频程超连续谱，并可直驱 5 THz 带宽太赫兹时域光谱系统；脉冲能量超以往集成超快源两个数量级。",
      "analysis": "关键不在单点参数而在“系统级可用性”：直驱太赫兹光谱证明可作光纤激光器 drop-in 替代。不确定性：长期可靠性、封装与成本未披露。观察信号：独立实验室复现、产业界授权/合作动向。对科研：Mamyshev 集成架构值得跟进布局。",
      "opinions": [
        {
          "who": "EPFL Kippenberg 团队（OPN 研究概述）",
          "when": "12-01 OPN 刊出",
          "quote": "此类光源有望变得紧凑、低成本、抗振动，显著扩展超快光子学的科学与工业应用。",
          "url": "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/a_nanojoule_femtosecond_laser_on_a_photonic_chip/"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-01（Optica OPN 12 月刊发布日）"
    },
    {
      "id": "o2",
      "section": "opt",
      "title": "SLAC 首测硬 X 射线 XFEL 170 阿秒脉冲",
      "source": "SLAC 国家加速器实验室",
      "date": "2026-11-30",
      "url": "https://www6.slac.stanford.edu/news/2026-11-30-slac-team-reports-first-direct-measurement-shortest-ever-high-energy-x-ray-pulses",
      "tags": [],
      "rank": 2,
      "fact": "SLAC 团队用分光-延迟-合束的镜面“秒表”方案，首次直接标定硬 X 射线自由电子激光脉宽为 170 阿秒，成果发表于 Nature，可拍摄芯片材料内部电子运动。",
      "analysis": "计量能力先于应用爆发是超快领域的典型路径；170 as 标定后，脉宽压缩与泵浦-探针实验设计才有基准。观察信号：LCLS 用户实验提案中阿秒硬 X 射线占比。",
      "opinions": [
        {
          "who": "Diling Zhu（SLAC 高级科学家，项目负责人）",
          "when": "11-30 SLAC 新闻",
          "quote": "以前有阿秒硬 X 射线就像有把锋利的手术刀却不知道它多锋利。现在知道了，就能磨得更锋利。",
          "url": "https://www6.slac.stanford.edu/news/2026-11-30-slac-team-reports-first-direct-measurement-shortest-ever-high-energy-x-ray-pulses"
        }
      ],
      "moreSources": [],
      "reported": "2026-11-30（SLAC 官网发布日，当地时间）"
    },
    {
      "id": "o3",
      "section": "opt",
      "title": "清华单微梳皮米级绝对测距创纪录",
      "source": "Phys.org（SPIE）",
      "date": "2026-12-01T05:40+08:00",
      "url": "https://phys.org/news/2026-11-microcomb-picometer-precision-distance.html",
      "tags": [
        "超快光学 × 半导体"
      ],
      "rank": 3,
      "fact": "清华精仪系鲍成英组在 eLight 发表全光定时工程微梳（OTEM）：注入辅助激光实现动态孤子俘获，响应带宽 >100 MHz、孤子斜率 31.3 ps/μs；单梳分臂做双梳测距，10 ms 内绝对精度收敛至 20 pm，并演示火焰扰动下测距与 >50 dB 反射损耗的 3D 成像。",
      "analysis": "20 pm@10 ms 的纪录意义在于“单器件+全光控制”的系统简化，而非精度数字本身；火焰/散射实验显示鲁棒性意识。不确定性：集成化后的注入锁定稳定性。观察信号：芯片级 OTEM 演示、产业测距模组合作。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 05:40"
    },
    {
      "id": "o4",
      "section": "opt",
      "title": "Heriot-Watt 实现万条梳齿逐线幅度控制",
      "source": "Optica OPN",
      "date": "2026-12-01",
      "url": "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/line-by-line_control_of_10_000_frequency_comb_modes/",
      "tags": [],
      "rank": 4,
      "fact": "Reid 组借鉴天文光谱仪交叉色散格式+空间光调制器，在 580–950 nm（200 THz）内对 10,000 条梳齿做灰度级幅度调制，带宽分辨率比 >20,000（比以往高 1–2 个数量级），可动态平坦化 astrocomb 并按需倍增梳齿间隔。",
      "analysis": "方法创新（1D 光谱→2D 像素匹配）比指标更值得借鉴；astrocomb 落地还需与光谱仪长期稳定性联调。观察信号：望远镜台站实测标定精度报告。",
      "opinions": [
        {
          "who": "Heriot-Watt Reid 组（OPN 研究概述）",
          "when": "12-01 OPN 刊出",
          "quote": "受大型望远镜天文光谱仪启发，用空间光调制器替代相机，可在全带宽上比以往更精确地控制光谱。",
          "url": "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/line-by-line_control_of_10_000_frequency_comb_modes/"
        }
      ],
      "moreSources": [],
      "reported": "2026-12-01（Optica OPN 12 月刊发布日）"
    },
    {
      "id": "o5",
      "section": "opt",
      "title": "等离子体光栅单发测量焦区脉宽",
      "source": "IP Paris",
      "date": "2026-12-01T08:20+08:00",
      "url": "https://researchportal.ip-paris.fr/en/publications/single-shot-focal-region-pulse-duration-measurement-using-plasma-/",
      "tags": [],
      "rank": 5,
      "fact": "IP Paris 团队在气体中干涉写入等离子体光栅，把脉宽编码进光栅轴向长度并经 Bragg 衍射读出，Ti:sapphire 系统上单发反演 35–130 fs，35 fs 时耐受约 10¹⁶ W/cm² 峰值强度，系统误差仅数飞秒（Optics & Laser Technology，12-01 出版）。",
      "analysis": "气体介质天然抗损伤是核心优势；向更高强度（10¹⁷–10¹⁸ W/cm²）外推的可行性待验证。观察信号：其他 PW 装置采用该诊断的报导。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 08:20"
    },
    {
      "id": "o6",
      "section": "opt",
      "title": "上海大学全光纤宽带低噪声飞秒激光器",
      "source": "Phys.org（SPIE）",
      "date": "2026-11-24T02:50+08:00",
      "url": "https://phys.org/news/2026-11-fiber-laser-combines-ultrashort-pulses.html",
      "tags": [],
      "rank": 6,
      "fact": "上大特种光纤与先进通信国际联合实验室实现 >100 nm 带宽+压缩后 72 fs 的全光纤锁模激光器，相对强度噪声 <−143 dBc/Hz（100 Hz–1 MHz）、积分抖动 16 fs，均为锁模光纤激光器报道最低水平；无自由空间元件（Advanced Photonics Nexus）。",
      "analysis": "与 EPFL 片上路线互补：全光纤解决稳定性与封装，集成片上解决体积与成本；两者共同压缩传统台式飞秒激光器的市场空间。观察信号：噪声指标独立复测、OCT 厂商采纳。",
      "opinions": [
        {
          "who": "牟成博（上海大学，团队负责人）",
          "when": "11-23 phys.org 报道",
          "quote": "宽带、短脉冲、低噪声的组合可支撑高分辨 OCT、超快成像、光采样与光子 ADC；全光纤结构让光源更容易走出实验室。",
          "url": "https://phys.org/news/2026-11-fiber-laser-combines-ultrashort-pulses.html"
        }
      ],
      "moreSources": [],
      "reported": "2026-11-24 02:50"
    },
    {
      "id": "o7",
      "section": "opt",
      "title": "Menlo Systems 推在线式光子组件系列",
      "source": "GoPhotonics",
      "date": "2026-12-01T12:27+08:00",
      "url": "https://www.gophotonics.com/news/details/9553-menlo-systems-rolls-out-in-line-photonic-components-for-versatile-optical-applications",
      "tags": [],
      "rank": 7,
      "fact": "频率梳厂商 Menlo Systems 发布 in-line 光子组件系列，面向光路集成应用（GoPhotonics 12-01 报道）。",
      "analysis": "产品细节有限，按产业动态收录；组件化降低频率梳系统搭建门槛，利好应用端扩散。观察信号：组件规格与定价披露。",
      "opinions": [],
      "moreSources": [],
      "reported": "2026-12-01 12:27"
    }
  ],
  "2026-12-04": [
    {
      "id": "insta-edit",
      "section": "ai",
      "title": "用一句话从运动相机素材中剪出短片，用户会留下多少成片？",
      "fact": "AWS 在 re:Invent 公布 Insta360+ 的使用数据。用户用自然语言描述想做的视频，Moments Pro 随后选择片段、重新取景并剪辑。按发布方统计，超过八成用户再次使用这项功能，生成的视频中超过六成被保存或分享。",
      "source": "AWS 新闻中心",
      "url": "https://press.aboutamazon.com/aws/2026/12/insta360-users-turn-hours-of-footage-into-finished-videos-in-under-a-minute-with-aws-agentic-ai-technology",
      "date": "2026-12-03",
      "reported": "美国当地 12 月 3 日",
      "rank": 4,
      "tags": [
        "视频剪辑",
        "生成式 AI"
      ],
      "analysis": "复用率按用户统计，保存或分享率按视频统计。若要评估剪辑质量，还需要知道取样周期，以及用户在导出前改过多少镜头。",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "st-pic",
      "section": "semi",
      "title": "意法半导体签约收购葡萄牙光子芯片设计公司 PICadvanced",
      "fact": "意法半导体向美国证交会披露，已签约收购 PICadvanced。后者提供光子与电子集成电路设计，以及光学验证、原型开发和封装服务。意法预计交易在 2026 年底前交割，仍须满足惯常交割条件。",
      "source": "意法半导体 · SEC 6-K",
      "url": "https://www.sec.gov/Archives/edgar/data/932787/000094787126001078/ss7129141_6k.htm",
      "date": "2026-12-03",
      "reported": "12 月 3 日披露",
      "rank": 2,
      "tags": [
        "硅光子",
        "并购"
      ],
      "analysis": "光芯片设计完成后，还要在封装状态下验证光耦合和系统性能。这笔交易将影响客户可以在哪些开发环节获得同一供应商的支持。",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "hitachi-cd",
      "section": "semi",
      "title": "日立高新与 Fractilia 合作量化光刻图形的随机波动",
      "fact": "两家公司计划把日立高新的关键尺寸扫描电镜（CD-SEM）与 Fractilia 的分析软件结合，自动量化光刻图形的随机波动，并开展技术验证。",
      "source": "日立高新",
      "url": "https://www.hitachi.com/content/dam/hitachi/global/en/press/files/2026/12/261203.pdf",
      "date": "2026-12-03",
      "reported": "12 月 3 日公布",
      "rank": 5,
      "tags": [
        "光刻",
        "电子显微测量"
      ],
      "analysis": "线宽起伏可能同时来自图形本身和成像噪声。评估这套方法，需要看同一晶圆重复测量的结果，以及分析能在多大程度上分开两种来源。",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "us-claims",
      "section": "fin",
      "title": "美国首次申领失业救济降至 18.1 万，续领人数升至 173 万",
      "fact": "美国劳工部公布，经季调，11 月 28 日当周首次申领人数为 18.1 万，较修订后的前值减少 1 万，四周均值为 19.4 万。续领数据截至 11 月 21 日，当周升至 173 万，增加 4.4 万。Axios 援引的历史比较显示，这是 1969 年 5 月以来的低点。当时下一个可对照的数据是原定北京时间 12 月 4 日 21:30 公布的 11 月就业报告。",
      "source": "美国劳工部",
      "url": "https://www.dol.gov/sites/dolgov/files/OPA/newsreleases/ui-claims/20261749.pdf",
      "date": "2026-12-03",
      "reported": "劳工部数据为北京时间 12 月 3 日 21:30，Axios 后续报道为 12 月 4 日 01:15。",
      "rank": 3,
      "tags": [
        "就业",
        "美国经济"
      ],
      "analysis": "初领衡量新进入救济体系的人数，续领反映仍在领取救济的人数。两组数据相差一周，判断失业者重新找到工作的速度，还需要看接下来几周的续领走势。感恩节附近的单周申领数字容易受季节调整影响。四周均值、非农就业修订、失业率和平均时薪能从裁员、招聘与工资三个角度检验这一信号。",
      "opinions": [],
      "moreSources": [
        {
          "name": "Axios 就业报道",
          "url": "https://www.axios.com/2026/12/03/jobless-claims-unemployment-benefits-ism"
        },
        {
          "name": "美国劳工统计局发布日历",
          "url": "https://www.bls.gov/schedule/2026/12_sched_list.htm"
        },
        {
          "name": "美联社就业报道",
          "url": "https://apnews.com/article/e4f86442b550736793527887f84f4cbb"
        }
      ],
      "showinwayId": "f1"
    },
    {
      "id": "quartz-euv",
      "section": "opt",
      "title": "将驱动脉冲压至 6.5 飞秒，石英中出现连续极紫外光谱",
      "fact": "研究团队用两级熔石英薄片把 50 飞秒脉冲压至 6.5 飞秒，再驱动厚 30 微米的石英晶体。长脉冲对应分立谐波，短脉冲产生中心约 15 eV、宽约 8 eV 的连续谱。",
      "source": "Optics Letters · 提前在线",
      "url": "https://doi.org/10.1364/OL.618660",
      "date": "2026-12-02",
      "reported": "Optica 提前在线日期为 12 月 2 日，未标时区或钟点。",
      "rank": 6,
      "tags": [
        "高次谐波",
        "少周期脉冲"
      ],
      "analysis": "6.5 飞秒指入射驱动脉冲。要由连续谱确定极紫外辐射的脉宽，还需要测量谱相位或直接做时域表征。用于泵浦–探测时，约 15 eV 能区有多少可用光子、连续采集期间输出是否稳定，与谱宽同样重要。",
      "opinions": [],
      "moreSources": [
        {
          "name": "Optica 提前在线题录",
          "url": "https://opg.optica.org/ol/upcoming.cfm/upcoming_pdf.cfm?id=618660"
        }
      ],
      "showinwayId": "o1"
    },
    {
      "id": "bfo-xmcd",
      "section": "peem",
      "title": "扫描铁吸收边，观察铁酸铋反铁磁畴的磁圆二色对比翻转",
      "fact": "研究者在超薄 BiFeO₃ 上改变入射软 X 射线的光子能量，用 XMCD-PEEM 对同一区域成像。在特定反铁磁畴中，对比度随能量先消失、再反号。作者把这些图像与谱线计算及自旋分辨光电子测量结合，用于判断超薄膜中的磁序。",
      "source": "Nature Materials",
      "url": "https://doi.org/10.1038/s41563-026-02786-1",
      "date": "2026-10-28",
      "rank": 7,
      "tags": [
        "XMCD-PEEM",
        "反铁磁畴",
        "铁酸铋"
      ],
      "analysis": "扩展数据图 10 适合逐幅对读。先用线二色图确定畴取向，再对照同一畴在铁 L 边不同能量下的亮暗变化，可以检查哪些区域的对比翻转符合计算。"
    },
    {
      "id": "space-three",
      "section": "solar",
      "title": "三结钙钛矿电池在地面经受质子辐照，开灯后怎样变化？",
      "fact": "研究团队在地面用 68 MeV 质子照射全钙钛矿三结电池。暗态辐照至每平方厘米 10¹³ 个质子后，效率保持率超过 99%。在模拟大气层外太阳光谱（AM0）持续照明下，受照射组与无质子对照组最终都保留约 87%，二者的填充因子均逐渐下降。",
      "source": "Materials Horizons",
      "url": "https://doi.org/10.1039/d6mh01573e",
      "date": "2026-10-05",
      "rank": 2,
      "tags": [
        "太空光伏",
        "地面质子辐照",
        "AM0",
        "三结"
      ],
      "analysis": "无质子对照让光照下的性能变化有了参照。在这组能量和注量下，两组衰减幅度接近。评估特定轨道的发电寿命，还需要纳入该轨道的温度循环、粒子能谱和屏蔽条件。",
      "topic": "space"
    },
    {
      "id": "tandem-redox",
      "section": "solar",
      "title": "同一分子处理改善锡铅单结和全钙钛矿叠层，认证效率分别为 25.2% 和 30.8%",
      "fact": "研究团队将对氨基苯甲酰肼加入空穴传输层，利用它在制备期间的氧化还原转化，抑制锡铅窄带隙电池埋底界面的锡氧化。单结电池实现 25.2% 认证效率，将该子电池集成到全钙钛矿叠层后，器件认证效率为 30.8%。",
      "source": "Nature",
      "url": "https://doi.org/10.1038/s41586-026-11465-9",
      "date": "2026-11-25",
      "rank": 1,
      "tags": [
        "单结",
        "全钙钛矿叠层",
        "锡铅界面",
        "认证效率"
      ],
      "analysis": "论文给出了从单结到叠层的两级验证。热稳定性和运行稳定性测试在惰性环境中完成。若要判断大面积模组能否获得相同收益，还需要比较放大后的涂膜均匀性和互连损失。",
      "topic": "devices"
    },
    {
      "id": "pqc-statement",
      "showinwayId": "ai1",
      "section": "ai",
      "title": "八家科技企业联署，支持加快切换到后量子密码标准",
      "fact": "12 月 2 日，亚马逊、苹果、微软等八家企业联合支持美国政府提出的迁移建议。声明指向美国国家标准与技术研究院（NIST）已经发布的标准，承诺协助企业和公共机构实施。美国国家网络总监办公室、NSA 和 CISA 同期公布的评估称，当时尚无证据表明近期进展构成迫在眉睫的广泛威胁。",
      "source": "八家企业联合声明",
      "url": "https://openai.com/index/joint-statement-post-quantum-cryptography/",
      "date": "2026-12-02",
      "reported": "八企声明为美国 12 月 2 日；TIME 报道为北京时间 12 月 4 日 02:15。",
      "rank": 1,
      "tags": [
        "后量子密码",
        "技术标准"
      ],
      "analysis": "联署说明企业对迁移方向达成共识。要判断用户何时能受益，还得看产品给出的支持版本、兼容范围和部署日期。对需要长期保密的资料，采购和升级周期决定何时必须开始迁移。可以先查关键供应商何时支持新标准，以及新旧系统的证书能否互认。",
      "moreSources": [
        {
          "name": "TIME 后续报道",
          "url": "https://time.com/article/2026/12/03/encryption-ai-cybersecurity-concerns/"
        },
        {
          "name": "美国政府联合声明",
          "url": "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/"
        }
      ],
      "opinions": []
    },
    {
      "id": "molmoweb",
      "showinwayId": "ai2",
      "section": "ai",
      "title": "Ai2 发布三种规模的网页操作模型，可用同一评测比较大小模型",
      "fact": "Ai2 公开 MolmoWeb 2 的模型权重和训练数据。按团队在 Online-Mind2Web 上的评测，27B 模型完成了 75.3% 的任务，4B 模型完成了 60.3%。发布的三个规模分别为 4B、9B 和 27B。公开的训练数据可供其他团队在相同任务上复测。",
      "source": "Ai2",
      "url": "https://allenai.org/blog/molmoweb2",
      "date": "2026-12-02",
      "reported": "Ai2 公告为 12 月 2 日，未标时区或钟点。",
      "rank": 1,
      "tags": [
        "网页代理",
        "开放权重"
      ],
      "analysis": "两项成绩出自同一套评测，便于比较规模带来的差异。复测时还需要记录网页版本和判分方法，网站改版就可能改变结果。若要解释大模型多完成了哪些任务，可在相同网站版本下按导航、识别和操作失败分别计数，再检查重复运行的波动。",
      "moreSources": [
        {
          "name": "27B 模型卡",
          "url": "https://huggingface.co/allenai/molmoweb2_27B"
        }
      ],
      "opinions": []
    },
    {
      "id": "nv-hearing",
      "showinwayId": "s1",
      "section": "semi",
      "title": "美国参议院银行委员会要求英伟达保全出口交易记录",
      "fact": "12 月 3 日听证会后，委员会主席致函英伟达，要求保存与指定交易方相关的文件和通信。信中点名出口许可证、客户尽职调查，以及最终用途核验记录。听证会于北京时间 12 月 3 日 23:00 开始，保全函落款为美东同日。黄仁勋在当天的书面证词中说明了公司对出口政策的立场，见下方出处。",
      "source": "美国参议院 · 记录保全函",
      "url": "https://www.scott.senate.gov/wp-content/uploads/12.3.2026-Document-Preservation-Letter-NVIDIA.pdf",
      "date": "2026-12-03",
      "reported": "美东 12 月 3 日，保全函落款日；听证会于北京时间 23:00 开始。",
      "rank": 1,
      "tags": [
        "芯片出口",
        "英伟达"
      ],
      "analysis": "这封信说明调查者需要哪些证据。判断某项交易是否违规，还要看具体许可范围、货物去向和监管结论。后续可追踪委员会是否公开新的交易证据，以及终端用途核验是否从个别交易扩展至分销商和云合作伙伴。",
      "moreSources": [
        {
          "name": "委员会听证会",
          "url": "https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls?ftag=YHF4eb9d17"
        }
      ],
      "opinions": [
        {
          "who": "黄仁勋（英伟达首席执行官，书面证词意译）",
          "quote": "出口政策由美国政府决定，英伟达有责任遵守最终制定的政策。",
          "url": "https://www.banking.senate.gov/imo/media/doc/huang_testimony_12-3-26.pdf#page=1"
        }
      ]
    },
    {
      "id": "us-close",
      "showinwayId": "f2",
      "section": "fin",
      "title": "纳指收涨、道指收跌，比特币回落至约两年前水平",
      "fact": "据美联社，美国 12 月 3 日收盘，纳斯达克综合指数上涨约 0.3%，标普 500 指数上涨约 0.1%，道琼斯工业平均指数下跌约 0.2%。当日比特币价格也回落至约两年前的水平。美联社同期市场综述还记录了英伟达在国会听证期间的盘中波动。该交易日的常规收盘对应北京时间 12 月 4 日 05:00。",
      "source": "美联社 · 收盘统计",
      "url": "https://apnews.com/article/0db2db40f8cd6c091c4a099bd5dea407",
      "date": "2026-12-03",
      "reported": "美国 12 月 3 日交易日，常规收盘对应北京时间 12 月 4 日 05:00。",
      "rank": 1,
      "tags": [
        "美股",
        "比特币"
      ],
      "analysis": "同一交易日三个指数方向并不一致。将指数变动与个股和比特币分开看，能避免把当天的价格变化都归因于同一则消息。判断市场如何吸收随后公布的就业报告，可对照短端利率、上涨和下跌的股票家数，以及比特币在相同时段的表现。",
      "moreSources": [
        {
          "name": "原站所引美联社收盘统计",
          "url": "https://apnews.com/article/wall-street-stocks-dow-nasdaq-0db2db40f8cd6c091c4a099bd5dea407"
        },
        {
          "name": "美联社市场综述",
          "url": "https://apnews.com/article/17c2269d42045d58402e51f85057f3de"
        }
      ],
      "opinions": []
    },
    {
      "id": "space-qualification",
      "topic": "space",
      "section": "solar",
      "title": "同样通过质子辐照，为什么还需要按轨道分别评估？",
      "fact": "Kang 等在综述中比较了空间电源面临的粒子辐照、真空、紫外、原子氧和温度循环。作者指出，多种环境作用于完整器件堆栈，单一应力试验留下的效率数据不足以预测在轨耐久性。",
      "source": "Journal of Energy Chemistry · 综述",
      "url": "https://doi.org/10.1016/j.jechem.2026.10.071",
      "date": "2026-11-11",
      "tags": [
        "太空光伏",
        "综述",
        "环境鉴定"
      ],
      "analysis": "可与本期三结电池实验配合阅读。那篇实验用无质子对照估计辐照的额外影响，这篇综述解释了从该结果外推到具体轨道，还缺哪些环境条件。",
      "rank": 3
    },
    {
      "id": "module-industry",
      "topic": "devices",
      "section": "solar",
      "title": "大面积模组走上产线以后，除了最高效率还应记录什么？",
      "fact": "宫俊波和程一兵在 Nature Photonics 讨论中国钙钛矿光伏的放大生产和现场部署。文章把模组稳定性、制造良率、成本和系统可靠性列为衡量产业进展的指标，并列举产线、模组和电站案例。",
      "source": "Nature Photonics · 产业评论",
      "url": "https://doi.org/10.1038/s41566-026-02047-2",
      "date": "2026-11-30",
      "tags": [
        "大面积模组",
        "生产良率",
        "现场运行",
        "评论"
      ],
      "analysis": "阅读模组运行报告时，可以把单块冠军效率、整批合格率和电站随时间的发电量分开记录。这些量分别回答器件上限、制造一致性和实际发电表现。",
      "rank": 3
    }
  ],
  "2026-12-05": [
    {
      "id": "ai1",
      "showinwayId": "ai1",
      "section": "ai",
      "title": "谁为 AI 系统负责？Ditchley 公布 Dumfries House 原则",
      "fact": "Ditchley 基金会于英国当地 12 月 4 日公布 AI 原则。参与讨论的有技术企业、工程界等代表。原则要求开发与使用 AI 的人承担责任，审慎对待前沿研发，并关注风险与收益如何分配。",
      "analysis": "从开发到部署，谁可以批准上线，谁能在事故后暂停系统？参与机构公开这些职责后，读者就能检验原则怎样落到具体产品。",
      "tags": [
        "AI 治理",
        "问责"
      ],
      "rank": 1,
      "date": "2026-12-04",
      "reported": "2026-12-04（英国公告发布日，未标钟点）",
      "source": "Ditchley Foundation",
      "url": "https://www.ditchley.com/news/ditchley-launches-the-dumfries-house-principles-on-ai",
      "moreSources": [],
      "opinions": [
        {
          "who": "John Lazar（英国皇家工程院院长）（意译）",
          "quote": "开发者和使用者需要在系统生命周期的每个环节明确由谁承担责任，才能把原则付诸实践。",
          "url": "https://www.ditchley.com/news/ditchley-launches-the-dumfries-house-principles-on-ai"
        }
      ]
    },
    {
      "id": "s1",
      "showinwayId": "s1",
      "section": "semi",
      "title": "台积电在凤凰城为第五座先进晶圆厂举行动土仪式",
      "fact": "台积电确认，12 月 4 日在亚利桑那州为当地第五座先进晶圆厂举行动土仪式，同时为凤凰城扩建的南园区举行启用仪式。两项活动分别对应新厂开工和园区扩建。",
      "analysis": "要估计这座新厂何时能交付芯片，还需看到设备搬入、工艺验证、客户认证和量产进度。",
      "tags": [
        "晶圆制造",
        "亚利桑那"
      ],
      "rank": 1,
      "date": "2026-12-04T13:01+08:00",
      "reported": "2026-12-04 13:01（原报道 05:01 UTC，页面持续更新）",
      "source": "美联社",
      "url": "https://apnews.com/article/trump-tsmc-arizona-jensen-huang-nvidia-66ca03be56e2b6c5606e1bb82b4d3b06",
      "moreSources": [
        {
          "name": "台积电活动公告",
          "url": "https://pr.tsmc.com/schinese/news/3358"
        }
      ],
      "opinions": []
    },
    {
      "id": "f1",
      "showinwayId": "f1",
      "section": "fin",
      "title": "美国 11 月非农就业减少 6,000 人，9、10 月合计下修 7.8 万",
      "fact": "美国劳工统计局公布，11 月非农就业人数减少 6,000 人，失业率由 4.1% 降至 4.0%。9 月和 10 月的非农数据修订后合计少了 7.8 万人。私营非农部门平均时薪环比增长 0.2%、同比增长 3.0%。",
      "analysis": "就业岗位来自单位调查，失业率来自家庭调查。把岗位修订和劳动参与率一起看，更容易判断当月两个指标为何可以同向下行。",
      "tags": [
        "非农就业",
        "美国经济"
      ],
      "rank": 1,
      "date": "2026-12-04T21:30+08:00",
      "reported": "2026-12-04 21:30（原发布 08:30 EST）",
      "source": "美国劳工统计局",
      "url": "https://www.bls.gov/news.release/empsit.nr0.htm",
      "moreSources": [
        {
          "name": "Reuters（经 MarketScreener）",
          "url": "https://uk.marketscreener.com/news/us-economy-unexpectedly-shed-jobs-in-november-unemployment-rate-falls-to-4-0-ce7851d2dd88f225"
        },
        {
          "name": "劳工统计局 11 月报告永久归档",
          "url": "https://www.bls.gov/news.release/archives/empsit_12042026.htm"
        }
      ],
      "opinions": []
    },
    {
      "id": "o1",
      "showinwayId": "o1",
      "section": "opt",
      "title": "355 nm 紫外光源在 115.1 W 输出下连续测量八小时",
      "fact": "Optics Letters 提前在线的实验报告显示，研究团队用 LBO 晶体进行倍频与和频，把 183.5 W 基频输入转为 115.1 W 的 355 nm 紫外光，转换效率为 62.7%。紫外脉宽为 11.8 ps，八小时内功率的均方根波动为 1.35%。",
      "analysis": "效率、脉宽和八小时稳定性各回答一个问题。若用来加工材料，还要测样品面上的光斑、能量分布和实际加工质量。",
      "tags": [
        "皮秒激光",
        "紫外",
        "非线性频率转换"
      ],
      "rank": 1,
      "date": "2026-12-04",
      "reported": "2026-12-04（Optica 预发表日，未标时区与钟点）",
      "source": "Optics Letters",
      "url": "https://opg.optica.org/ol/upcoming.cfm",
      "moreSources": [
        {
          "name": "论文永久链接",
          "url": "https://doi.org/10.1364/OL.621969"
        }
      ],
      "opinions": []
    },
    {
      "id": "si-peem",
      "section": "peem",
      "title": "深紫外 PEEM 追踪硅纳米棒阵列中光电子能谱的变化",
      "fact": "研究者改变硅纳米棒阵列周期，激发表面晶格共振，再用能量和时间分辨 PEEM 记录发射电子。共振激发下，原有双峰谱转向以谱边为主的分布，同时出现高能拖尾。正交激发对照保留了不同的展宽行为。",
      "analysis": "论文把这种变化称为光发射谱的弱金属样特征。时间分辨拟合得到的弛豫时间短于积分信号 0.33 ps 的有效响应宽度，因此解读寿命时需要同时报告仪器响应。",
      "source": "Nano Letters",
      "url": "https://doi.org/10.1021/acs.nanolett.6c04982",
      "date": "2026-12-03",
      "tags": [
        "深紫外 PEEM",
        "时间分辨",
        "硅超表面"
      ],
      "rank": 1
    },
    {
      "id": "water-peem",
      "section": "peem",
      "title": "隔着氮化硅窗口，PEEM 能读出液态水的氧吸收谱吗？",
      "fact": "研究者用超薄氮化硅膜封住液态水，在氧 K 吸收边附近改变 X 射线能量，记录一组 PEEM 图像。由图像提取的吸收谱分辨出液态水的前峰和主峰。",
      "analysis": "这里识别液态水的依据是随光子能量变化的谱形。对其他液体尝试同类测量时，膜窗本底与目标吸收边附近的谱特征都值得单独检查。",
      "source": "Japanese Journal of Applied Physics",
      "url": "https://doi.org/10.35848/1347-4065/aec4ab",
      "date": "2026-12-01",
      "tags": [
        "XAS-PEEM",
        "液体池",
        "氧 K 边"
      ],
      "rank": 2
    },
    {
      "id": "proton-recovery",
      "section": "solar",
      "topic": "space",
      "title": "质子辐照后再等一天，钙钛矿电池的效率读数会改变",
      "fact": "地面实验在约相同位移损伤剂量下比较两档质子能量。0.075 MeV 和 1.0 MeV 辐照后，代表性钙钛矿器件首次测得的效率分别为初始值的 50% 和 77%。室温暗置 24 小时后，两者均回到约 90%。同项试验中的砷化镓器件未观察到相似的自发恢复。",
      "analysis": "这项比较有两个时间点。将不同论文的辐照后保持率并列时，除能量和剂量，还要核对从辐照结束到测量的间隔，以及等待期间是否有光照。",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.79805",
      "date": "2026-11-23",
      "tags": [
        "地面质子辐照",
        "暗态恢复",
        "砷化镓对照"
      ],
      "rank": 1
    },
    {
      "id": "radiation-stack",
      "section": "solar",
      "topic": "space",
      "title": "空间辐照综述逐层排查失效，从吸收层到金属接触与封装",
      "fact": "作者梳理粒子辐照对钙钛矿太阳电池各层的影响，讨论晶格位移损伤、缺陷重组和恢复过程。综述汇总的实例还涉及传输层、埋底界面、电极及封装退化。",
      "analysis": "若器件功率下降而吸收层表征变化很小，可沿载流子传输路径继续排查界面和接触。本文整理既有研究，可与本期地面质子对照实验对读。",
      "source": "Advanced Materials · 综述",
      "url": "https://doi.org/10.1002/adma.74974",
      "date": "2026-09-15",
      "tags": [
        "空间辐照",
        "综述",
        "整器件可靠性"
      ],
      "rank": 3
    },
    {
      "id": "drop-coating",
      "section": "solar",
      "topic": "devices",
      "title": "从液滴铺展到刮刀涂布，54.8 cm² 钙钛矿小模组达到 22.81%",
      "fact": "研究团队研究前驱液在基底上的铺展，并报告由刮刀涂布制备的小模组，在 54.8 cm² 孔径面积上实现 22.81% 光电转换效率。",
      "analysis": "孔径面积界定了效率计算采用的受光范围。比较不同涂布路线时，应同时列出面积口径、模组效率和实际耗墨量，便于区分放大损失与材料利用率。",
      "source": "Nature Sustainability",
      "url": "https://doi.org/10.1038/s41893-026-01991-9",
      "date": "2026-11-25",
      "tags": [
        "刮刀涂布",
        "小模组",
        "孔径面积"
      ],
      "rank": 1
    },
    {
      "id": "slot-die-sn-pb",
      "section": "solar",
      "topic": "devices",
      "title": "用原位 X 射线散射追踪狭缝涂布锡铅薄膜结晶",
      "fact": "团队在环境气氛中狭缝涂布窄带隙锡铅钙钛矿，引入 CsPbI₃ 纳米晶，并用时间分辨掠入射广角 X 射线散射跟踪结晶。经过九次 ISOS-T-3 热循环，晶种组器件在 25 °C 测得的效率保留初始值的 80%。",
      "analysis": "热循环前后的器件效率可以和同一工艺下的晶格微应变、残余 PbI₂ 对照。这组数据回答的是温度循环对窄带隙器件的影响，长期户外发电还需要现场记录。",
      "source": "Advanced Science",
      "url": "https://doi.org/10.1002/advs.78178",
      "date": "2026-10-06",
      "tags": [
        "狭缝涂布",
        "窄带隙单结",
        "热循环"
      ],
      "rank": 2
    }
  ],
  "2026-12-06": [
    {
      "id": "ai-migration",
      "section": "ai",
      "title": "两家 AI 实验室公布自有系统的密码迁移时间表",
      "fact": "Anthropic 与 OpenAI 在 12 月 5 日的联合声明中表示，将自有系统迁移至后量子密码标准的目标提前至 2027 年上半年，关键系统计划更早完成。两家公司表示，已向美国政府报告相关研究发现。",
      "analysis": "这次披露给出了两家公司自身的时间表。后续可以对照关键系统完成迁移的公告，区分已经部署的服务和仍在升级的服务。",
      "source": "Anthropic 与 OpenAI 联合声明",
      "url": "https://www.anthropic.com/news/joint-statement-cryptography",
      "date": "2026-12-05",
      "reported": "联合声明发布日 12 月 5 日",
      "tags": [
        "AI 治理",
        "后量子密码"
      ],
      "rank": 1,
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "sia-october",
      "section": "semi",
      "title": "全球半导体销售额环比增 5.9%，SIA 披露 10 月统计口径",
      "fact": "美国半导体行业协会（SIA）12 月 4 日公布，全球半导体 10 月销售额为 1,827 亿美元，9 月为 1,726 亿美元，环比增长 5.9%。数据由世界半导体贸易统计组织汇编，按三个月移动平均发布。",
      "analysis": "相邻两个月的数值共享两个统计月份。解读需求变化时，要把这种平滑效应与单家公司的当月订单分开看。",
      "source": "美国半导体行业协会",
      "url": "https://www.semiconductors.org/global-semiconductor-sales-increase-5-9-month-to-month-in-october/",
      "date": "2026-12-04",
      "reported": "SIA 公告日期 12 月 4 日",
      "tags": [
        "全球芯片销售",
        "三个月移动平均"
      ],
      "rank": 1,
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "friday-close",
      "section": "fin",
      "title": "美股周五收盘：标普 500 跌 1.5%，指数内上涨股票更多",
      "fact": "美联社汇总美国 12 月 4 日收盘表现：标普 500 跌 1.5%，道琼斯工业平均指数跌 0.8%，纳斯达克综合指数跌 2.4%。标普 500 成分股中，上涨家数仍多于下跌家数。",
      "analysis": "当大权重股票跌幅较大时，指数可能和多数成分股方向相反。比较当日指数回报与涨跌家数，可以区分权重股拖累与普遍下跌。",
      "source": "美联社 · 收盘统计",
      "url": "https://apnews.com/article/3bc4ddd96bd53fd0f3b81dafae86ad06",
      "date": "2026-12-04",
      "reported": "美国 12 月 4 日交易日",
      "tags": [
        "美股",
        "市场宽度"
      ],
      "rank": 1,
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "bessel-contour",
      "section": "opt",
      "title": "用贝塞尔光束旁瓣位移反推激光诱导等离子体直径",
      "fact": "研究者拍摄贝塞尔光束的旁瓣，用麦克斯韦方程数值求解把旁瓣位移与特定电子密度下的等离子体轮廓联系起来。团队在介质加工实验中反演出约 100 nm 尺度的等离子体直径。",
      "analysis": "这里测量的是旁瓣移动，再由模型反推直径。读结果时应留意定义轮廓所用的电子密度。它描述的是特定边界，不是一张完整的电子密度分布图。",
      "source": "Optics Letters · 提前在线",
      "url": "https://doi.org/10.1364/OL.619271",
      "date": "2026-11-30",
      "reported": "期刊 11 月 30 日提前在线 · 近期研究选读",
      "tags": [
        "超快加工",
        "等离子体",
        "贝塞尔光束"
      ],
      "rank": 1,
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "kagome-peem",
      "section": "peem",
      "title": "PEEM 逐帧观察人工自旋冰：缺陷增多后，会不会移动？",
      "fact": "研究者用同步辐射 PEEM 观察热激活的坡莫合金纳米磁体阵列。磁体宽长比从 1/3 降至 1/5 时，类磁单极缺陷比例由约 1%–2% 升至约 10%–12%。图像中可看到局部产生与湮灭，能确认的跳迁事件仍很少。",
      "analysis": "单帧统计能告诉我们缺陷有多少。要判断缺陷能否帮助磁结构重排，还要在连续图像中确认同一缺陷从一个位置移到另一个位置。",
      "source": "Journal of Physics: Condensed Matter",
      "url": "https://doi.org/10.1088/1361-648X/aeca97",
      "date": "2026-12-04",
      "tags": [
        "同步辐射 PEEM",
        "人工自旋冰",
        "缺陷动力学"
      ],
      "rank": 1
    },
    {
      "id": "hbn-nearfield",
      "section": "peem",
      "title": "氮化硼波导中的近场偏振纹理，哪些来自 PEEM，哪些来自模拟？",
      "fact": "研究团队在悬空六方氮化硼介质波导中研究圆偏振激发下的近场。模拟的斯托克斯参数图给出了光学斯格明子纹理。PEEM 测量与仿真分析共同支持作者提出的自旋－轨道转换机制。",
      "analysis": "阅读时可将 PEEM 记录的光发射强度与模拟的偏振分量逐项对照。两类图承载的信息不同，因此纹理的偏振结构要结合模型判断。",
      "source": "Nano Letters",
      "url": "https://doi.org/10.1021/acs.nanolett.6c04997",
      "date": "2026-11-18",
      "tags": [
        "近场光学",
        "PEEM",
        "六方氮化硼"
      ],
      "rank": 2
    },
    {
      "id": "orbit-model",
      "section": "solar",
      "topic": "space",
      "title": "轨道温度和太阳入射角变化时，叠层顶电池应该做多厚？",
      "fact": "研究者为卫星上的钙钛矿／硅叠层建立光学与热学模型，将太阳入射角变化、轨道温度曲线和 AM0 光谱纳入计算。在所考察的条件下，较高的顶电池带隙提高了模拟得到的匹配光电流和预计效率，温度变化也改变了最佳吸收层厚度。",
      "analysis": "这是按轨道工况计算的设计结果。将模型用于一颗具体卫星时，须先选定温度曲线和受光姿态，再用器件实测数据核验功率预测。",
      "source": "Communications Engineering · 模拟研究",
      "url": "https://doi.org/10.1038/s44172-026-00813-2",
      "date": "2026-10-24",
      "tags": [
        "太空光伏",
        "轨道模拟",
        "AM0",
        "钙钛矿／硅叠层"
      ],
      "rank": 1
    },
    {
      "id": "sno2-module",
      "section": "solar",
      "topic": "devices",
      "title": "三分钟制备电子传输层，22.8 cm² 模组测得 22.53% 效率",
      "fact": "研究团队用真空闪蒸处理配合氯化钇钝化制备致密 SnO₂ 电子传输层。所得模组的有效面积为 22.8 cm²，光电转换效率为 22.53%。在 85 °C、85% 相对湿度下放置 1,000 小时后，保留初始效率的 88%。",
      "analysis": "三分钟对应电子传输层的沉积步骤。比较制造速度要计入其余层、互连与封装。比较可靠性则应对齐湿热条件和暴露时间。",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.79755",
      "date": "2026-11-23",
      "tags": [
        "模组",
        "电子传输层",
        "湿热稳定性"
      ],
      "rank": 1
    },
    {
      "id": "roll-module",
      "section": "solar",
      "topic": "devices",
      "title": "无铟微沟槽模组实现全卷对卷涂布，并扩展到千平方厘米面板",
      "fact": "研究团队用微沟槽背接触结构替代透明导电氧化铟锡，在柔性基底上连续制造钙钛矿模组。论文报告有效面积最高 48.2 cm² 的模组效率超过 12.5%，并另行展示面积超过 1,000 cm² 的面板，稳定性研究包括最长五个月的户外运行。",
      "analysis": "论文给出的效率对应前一种模组面积。千平方厘米面板验证的是制造放大，不能直接沿用较小模组的效率推算其额定功率。",
      "source": "Advanced Energy Materials",
      "url": "https://doi.org/10.1002/aenm.71703",
      "date": "2026-11-07",
      "tags": [
        "卷对卷",
        "大面积模组",
        "背接触",
        "户外运行"
      ],
      "rank": 2
    }
  ],
  "2026-12-07": [
    {
      "id": "neurips-expo",
      "section": "ai",
      "title": "NeurIPS 悉尼展示日把网页代理的评测带到真实工作任务",
      "fact": "12 月 6 日悉尼 Expo 的公开议程把两类报告放在同一天：Turing 介绍用实际公司工作评价代理的 CEO Bench，Snorkel AI 讨论如何构建代理评测。会议日程将 12 月 7 日列为悉尼教程日。",
      "analysis": "比较这类评测时，可以先问成功由谁裁定、判分对象是最终产物还是执行步骤。议程说明了报告主题，具体模型成绩还要查论文与评测数据。",
      "source": "NeurIPS · 悉尼 Expo 议程",
      "url": "https://nips.cc/Expo/Conferences/2026/Schedule_overview?presentation_type=Talks",
      "date": "2026-12-06",
      "reported": "悉尼当地 12 月 6 日 · 会议议程",
      "tags": [
        "代理评测",
        "NeurIPS"
      ],
      "rank": 1,
      "opinions": [],
      "moreSources": [
        {
          "name": "NeurIPS 官方会议日历",
          "url": "https://neurips.cc/Conferences/2026/Dates"
        }
      ]
    },
    {
      "id": "packaging-rdl",
      "section": "semi",
      "title": "在 12 英寸晶圆上制作 500 nm 重布线，太阳控股公布封装实验",
      "fact": "太阳控股在新加坡 EPTC 会议报告了采用 FPIM 系列封装材料制作重布线层（RDL）的结果。公司称，这是其首次在 12 英寸晶圆上实现关键尺寸为 500 nm 的 RDL。",
      "analysis": "500 nm 描述封装重布线图形的关键尺寸。若要评价工艺是否适合生产，下一步可看跨晶圆尺寸分布、电性测试和多层互连良率。",
      "source": "太阳控股 · EPTC 发布稿",
      "url": "https://www.taiyo-hd.co.jp/en/news/news20261204000001/main/0/link/en20261204_01.pdf",
      "date": "2026-12-04",
      "reported": "公司公告及会议报告日期 12 月 4 日",
      "tags": [
        "先进封装",
        "重布线层",
        "晶圆级封装"
      ],
      "rank": 1,
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fomc-calendar",
      "section": "fin",
      "title": "本周金融日历：美联储将于 12 月 8–9 日开会，并公布经济预测",
      "fact": "美联储日历列明，联邦公开市场委员会将于美国当地时间 12 月 8–9 日举行会议，本次例会附经济预测摘要。12 月 9 日的议息结果和记者会分别安排在美东时间 14:00 和 14:30，对应北京时间 12 月 10 日 03:00 和 03:30。",
      "analysis": "阅读时可以先区分两份材料：政策声明记录本次决定，经济预测摘要展示参会者对未来经济和利率的判断。两者在不同时间尺度上回答问题。",
      "source": "美联储 · 12 月日历",
      "url": "https://www.federalreserve.gov/newsevents/2026-December.htm",
      "date": "2026-12-07",
      "reported": "北京时间 12 月 7 日核对 · 本周预告",
      "tags": [
        "议息日程",
        "经济预测"
      ],
      "rank": 1,
      "opinions": [],
      "moreSources": [
        {
          "name": "FOMC 会议及预测材料日历",
          "url": "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
        }
      ]
    },
    {
      "id": "xray-drilling",
      "section": "opt",
      "title": "用高速 X 射线看超快激光钻孔，光束形状在哪个阶段影响最大？",
      "fact": "研究者用同步辐射 X 射线拍摄不锈钢和铜中的钻孔过程，对比高斯、平顶和环形光束。早期烧蚀坑的形状随光斑而异，随着孔深宽比升高，孔形差异减弱。在所测试的参数下，脉冲能量对最终深度影响最大，高斯光束达到的饱和深度更大。",
      "analysis": "只测最终孔深，会漏掉不同光束在早期怎样塑造孔口。同一孔的时间序列可以把早期形貌差异与后续钻进速度分别读出来。",
      "source": "Scientific Reports",
      "url": "https://doi.org/10.1038/s41598-026-78280-0",
      "date": "2026-12-03",
      "reported": "期刊 12 月 3 日在线发表 · 近期实验",
      "tags": [
        "超快激光加工",
        "原位 X 射线成像",
        "光束整形"
      ],
      "rank": 1,
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "cr-chiral",
      "section": "peem",
      "title": "XMCD-PEEM 与洛伦兹电镜联用，观察室温以上的手性条纹畴和泡状畴",
      "fact": "研究者在铬自插层的 CrTe₂ 中结合 X 射线磁圆二色 PEEM、洛伦兹透射电镜与微磁模拟，观察到室温以上随厚度变化的条纹畴和泡状畴，并据此辨认出 Néel 型畴壁。团队还测得了拓扑霍尔响应。",
      "analysis": "图像给出磁畴的位置与形貌，畴壁类型的判定还用到了互补成像和模拟。电输运结果支持这类自旋结构可被电学探测，但本身不能给出单个磁畴的位置。",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.80083",
      "date": "2026-12-05",
      "tags": [
        "XMCD-PEEM",
        "范德华磁体",
        "磁畴"
      ],
      "rank": 1
    },
    {
      "id": "vortex-chirality",
      "section": "peem",
      "title": "等离激元涡旋中心很亮，能从 PEEM 图像判断光场手性吗？",
      "fact": "团队用非线性 PEEM 研究表面等离激元极化激元涡旋，并分析局域电场和磁场的相位关系。作者指出，涡旋核心可出现集中的磁电响应，同时该处的光学手性密度为零。",
      "analysis": "阅读图像时先分清测得的光电子信号和计算出的场量。按作者的分析，判断光学手性需要电场与磁场的相位信息，单张二维强度图中的旋转外观不足以定性。",
      "source": "The Journal of Physical Chemistry C",
      "url": "https://doi.org/10.1021/acs.jpcc.6c06998",
      "date": "2026-11-17",
      "tags": [
        "非线性 PEEM",
        "光学近场",
        "偏振"
      ],
      "rank": 2
    },
    {
      "id": "space-thermal-review",
      "section": "solar",
      "topic": "space",
      "title": "空间级封装之后，钙钛矿电池还要过哪些温度和辐照试验？",
      "fact": "这篇综述梳理高温光照、温度循环、紫外和质子辐照对空间钙钛矿器件的影响。作者把热膨胀失配引起的界面应力、相变和离子迁移，与辐照造成的损伤分开讨论，并比较了地面模拟试验方案。",
      "analysis": "对照不同团队的寿命数据时，可以先记下轨道假设、温度上下限、循环次数、粒子能量以及封装状态。这篇文章提供试验设计依据，未报告新的在轨寿命测量。",
      "source": "Watt · 综述",
      "url": "https://doi.org/10.1007/s44503-026-00020-2",
      "date": "2026-10-20",
      "tags": [
        "太空光伏",
        "综述",
        "热循环",
        "辐照"
      ],
      "rank": 1
    },
    {
      "id": "uv-micropillars",
      "section": "solar",
      "topic": "devices",
      "title": "把无机微柱嵌入吸收层，钙钛矿电池在紫外照射逾千小时后保持 95.8% 性能",
      "fact": "研究者引入铷，使一维 RbPbX₃（X 为 Br 或 I）微柱在三维钙钛矿中形成，主要分布在入射光一侧的空穴传输层附近。在约 50% 相对湿度的空气中连续紫外照射超过 1,000 小时、累计剂量达 43.6 kWh/m² 后，器件保持初始性能的 95.8%。",
      "analysis": "时间相同的紫外试验可以给出不同的累计剂量。对比抗紫外表现时，应同时核对剂量、光谱和环境条件。地面空气中的结果还不足以外推到真空或空间粒子辐照。",
      "source": "Science Advances",
      "url": "https://doi.org/10.1126/sciadv.aei4817",
      "date": "2026-12-04",
      "tags": [
        "器件稳定性",
        "紫外老化",
        "无机微柱"
      ],
      "rank": 1
    },
    {
      "id": "bp1-tandem",
      "section": "solar",
      "topic": "devices",
      "title": "同一埋底界面策略用于两种面积的钙钛矿／硅叠层，效率口径有何不同？",
      "fact": "研究团队将离子型分子 BP1 与 Me-4PACz 共同吸附在接触层，用于改善钙钛矿埋底界面。1.177 cm² 两端叠层电池取得 32.69% 认证效率，11.34 cm² 器件的稳态效率为 30.65%。未封装电池在 50 °C、一个太阳光强下追踪最大功率点 1,100 小时后保留 91.5% 初始效率。",
      "analysis": "两种面积的数据分别来自认证测量和稳态测量。评价放大损失时，最好先取得同一测试口径下的结果，再讨论成膜均匀性和串联电阻。",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.79913",
      "date": "2026-11-30",
      "tags": [
        "钙钛矿／硅叠层",
        "埋底界面",
        "认证效率"
      ],
      "rank": 2
    }
  ],
  "2026-12-08": [
    {
      "id": "ai1",
      "showinwayId": "ai1",
      "section": "ai",
      "title": "四家公司同意推进 AI 工作资料跨平台迁移",
      "fact": "OpenAI、Notion、微软和英伟达在联署文件中支持让用户跨平台携带知识库、指令、技能和文档。对话记录、模型内部状态及记忆并未全部列入互通范围。",
      "analysis": "对需要更换助手的团队，最值得检验的是一套知识库导出后，原来的访问权限和指令能否在另一款产品中继续生效。",
      "rank": 1,
      "tags": [
        "智能体"
      ],
      "source": "Interoperable Context 联合声明",
      "url": "https://interoperable-context.org/",
      "date": "2026-12-07",
      "reported": "2026-12-07（声明更新日；未标时区与钟点）",
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "ai2",
      "showinwayId": "ai2",
      "section": "ai",
      "title": "Cohere 开放两款语音转文字模型，Nano 版为 4.5 亿参数",
      "fact": "Cohere 的 Transcribe 2 标准版有 20 亿参数，Nano 版有 4.5 亿参数。两者按 Apache 2.0 发布权重，支持识别语言、给每个词标记时间，以及选择保留或清理口语填充词。",
      "analysis": "制作采访字幕时，逐词时间戳方便回到原声核对。比较两款模型，还要在同一设备、同一段录音上同时记录错误率和处理耗时。",
      "rank": 2,
      "tags": [
        "语音识别"
      ],
      "source": "Cohere",
      "url": "https://cohere.com/blog/transcribe-2",
      "date": "2026-12-07",
      "reported": "2026-12-07（公告发布日；未标时区与钟点）",
      "moreSources": [
        {
          "name": "Cohere 模型参数与功能表",
          "url": "https://docs.cohere.com/changelog/transcribe-2"
        }
      ],
      "opinions": []
    },
    {
      "id": "ai3",
      "showinwayId": "ai3",
      "section": "ai",
      "title": "MiniMax 公开 MFlashKV，把部分推理数据移到 SSD",
      "fact": "MiniMax 在创始人演讲及配套代码中介绍了 MFlashKV。它把后续计算层需要的键值缓存提前从 NVMe 存储读入，代码覆盖 CUDA 与昇腾后端。",
      "analysis": "预取能否节省高带宽显存，取决于数据能否赶在计算前到达。长上下文请求还需对照负载记录尾部延迟和实际成本。",
      "rank": 3,
      "tags": [
        "推理缓存",
        "AI × 半导体"
      ],
      "source": "MiniMax",
      "url": "https://www.minimax.io/news/dare-to-dream",
      "date": "2026-12-07",
      "reported": "2026-12-07（官方演讲全文发布日）",
      "moreSources": [
        {
          "name": "MiniMax官方MFlashKV代码",
          "url": "https://github.com/MiniMax-AI/MFlashKV"
        }
      ],
      "opinions": [
        {
          "who": "闫俊杰（MiniMax联合创始人、CEO），2026-12-07发布的演讲全文（意译）",
          "quote": "创始人模式的重点，是让不同团队都围绕同一个公司目标作决定。",
          "url": "https://www.minimax.io/news/dare-to-dream"
        }
      ]
    },
    {
      "id": "ai4",
      "showinwayId": "ai4",
      "section": "ai",
      "title": "三星与 Google 合作的 AI 眼镜计划周四在韩国、美国开售",
      "fact": "《韩国中央日报》英文版报道，两家公司计划本周四在韩美开售合作眼镜。韩国预售配额售完，双方尚未披露预售数量。报道也提到当地对考场使用智能眼镜的担忧。",
      "analysis": "供货规模和补货后的销量才能说明首轮需求有多大。考场等场景的佩戴规则也会影响使用范围。",
      "rank": 4,
      "tags": [
        "智能眼镜"
      ],
      "source": "Korea JoongAng Daily",
      "url": "https://www.koreajoongangdaily.com/business/samsung-and-google-to-set-sights-on-meta-and-chinese-rivals-in-koreas-ai-glasses-market/12996806",
      "date": "2026-12-07",
      "reported": "2026-12-07（报道发布日；页面钟点未明确标时区）",
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "s1",
      "showinwayId": "s1",
      "section": "semi",
      "title": "企业级 SSD 前五大品牌第三季度收入增长 48.2%",
      "fact": "TrendForce 统计，全球前五大企业级 SSD 品牌第三季度合计收入 556.9 亿美元，较上季度增长 48.2%。机构列出的驱动因素包括北美 AI 需求、中国市场补库及合约价上升。",
      "analysis": "要看数据中心实际多用了多少存储，需要把出货容量与单位容量价格分开。营收增幅同时包含这两种变化。",
      "rank": 1,
      "tags": [
        "企业级 SSD",
        "AI × 半导体"
      ],
      "source": "TrendForce",
      "url": "https://www.trendforce.com/presscenter/news/20261207-13341.html",
      "date": "2026-12-07",
      "reported": "2026-12-07（研究公告发布日）",
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "s2",
      "showinwayId": "s2",
      "section": "semi",
      "title": "Intel 大尺寸封装进入初期生产，客户和供货量待披露",
      "fact": "据 COMPSMAG 转述的 Intel 高管说法，约 120 × 120 毫米、相当于九倍光罩面积的封装进入初期生产，已完成涉及三家供应商的 HBM 验证。报道未给出逐家确认名单、具体代际或供货数量。",
      "analysis": "封装验证表明集成工作向前推进。评估何时形成可交付算力，还需要看良率、客户采用和批量出货时间。",
      "rank": 2,
      "tags": [
        "先进封装",
        "AI × 半导体"
      ],
      "source": "COMPSMAG（引Intel及MoneyToday等）",
      "url": "https://www.compsmag.com/news/intel-qualifies-three-hbm-suppliers-as-9x-reticle-packaging-enters-production/",
      "date": "2026-12-07T20:47+08:00",
      "reported": "2026-12-07 20:47（索引发布时间12:47 UTC）",
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "s3",
      "showinwayId": "s3",
      "section": "semi",
      "title": "Penguin 用一张 CXL 扩展卡接入最多八条 DDR4",
      "fact": "Penguin Solutions 公布一款内存扩展卡，最多可装八条 DDR4 RDIMM，供兼容 CXL 2.0 的服务器扩展系统内存。回收模块需先筛选、测试，再在主机上验证。",
      "analysis": "复用内存条可缓解容量不足。适用的工作负载还取决于访问延迟、带宽以及服务器实际支持的配置。",
      "rank": 3,
      "tags": [
        "服务器内存",
        "AI × 半导体"
      ],
      "source": "Penguin Solutions（Business Wire公告）",
      "url": "https://ir.penguinsolutions.com/files/doc_news/Penguin-Solutions-Introduces-CXL-Enabled-DDR4-Module-to-Help-Address-Memory-Shortages-in-AI-Data-Centers-e44bf446e-2026.pdf",
      "date": "2026-12-07T22:00+08:00",
      "reported": "2026-12-07 22:00（通讯稿09:00 EST）",
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "s4",
      "showinwayId": "s4",
      "section": "semi",
      "title": "面板报价预计持平，笔记本品牌继续消化库存",
      "fact": "TrendForce 预计 12 月电视、显示器和笔记本面板报价大致持平。该机构估计，主要笔记本品牌第四季度采购量较上季可能减少约四分之一或更多，需求疲弱可能延续至 2027 年初。",
      "analysis": "价格暂稳和采购下滑可以同时发生。下一季度若恢复订货，还需对照终端销售，才能区分库存回补和需求增长。",
      "rank": 4,
      "tags": [
        "显示面板"
      ],
      "source": "TrendForce",
      "url": "https://www.trendforce.com/news/2026/12/07/insights-early-december-panel-prices-tv-mnt-nb-prices-hold-steady-nb-demand-may-remain-weak-into-early-2027/",
      "date": "2026-12-07",
      "reported": "2026-12-07（分析发布日）",
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "f1",
      "showinwayId": "f1",
      "section": "fin",
      "title": "美股周一收低，罗素 2000 跌幅大于标普 500",
      "fact": "美国 12 月 7 日常规交易收盘，标普 500 报 7222.54 点，下跌 1.02%。纳斯达克综合指数跌 1.49%，道指跌 0.67%，罗素 2000 跌 1.72%。",
      "analysis": "科技股所在的纳指和小盘股指数都弱于道指。仅凭指数收盘数据，还无法分辨盈利预期与利率预期各贡献了多少跌幅。",
      "rank": 1,
      "tags": [
        "美股收盘"
      ],
      "source": "AP／Reuters等（经STL.News）",
      "url": "https://www.stl.news/stock-market-closing-report-december-7-2026/",
      "date": "2026-12-08",
      "reported": "2026-12-08（北京时间收盘汇总；文章未标精确钟点）",
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "f2",
      "showinwayId": "f2",
      "section": "fin",
      "title": "CoreWeave 公布 30 亿美元股权融资的定价与认股权证条款",
      "fact": "CoreWeave 公告列出 700 万股普通股和 4300 万份预付认股权证，搭配认股权证的发行价为每份组合 60 美元。另有 5000 万份可分离认股权证，行权价 95 美元。Jane Street 参与这笔交易。",
      "analysis": "公司将股权融资与贷款、客户预付款一并计入现有订单至 2027 年的资金安排。资金能否转成收入，要看设备到货和客户合同的实际履约。",
      "rank": 2,
      "tags": [
        "算力融资",
        "AI × 金融"
      ],
      "source": "TNW／Reuters",
      "url": "https://thenextweb.com/news/coreweave-jane-street-3b-equity-offering-4-3b-loan",
      "date": "2026-12-08T01:55+08:00",
      "reported": "2026-12-08 01:55（TNW 12月7日17:55 GMT）",
      "moreSources": [
        {
          "name": "CoreWeave 融资公告",
          "url": "https://www.coreweave.com/news/coreweave-advances-financing-strategy-to-fund-existing-backlog-through-2027"
        }
      ],
      "opinions": []
    },
    {
      "id": "f3",
      "showinwayId": "f3",
      "section": "fin",
      "title": "现货金冲高后回落，纽约尾盘报每盎司 3777.29 美元",
      "fact": "路透社报道，纽约 12 月 7 日 16:31 左右，现货黄金报每盎司 3777.29 美元，跌 0.3%，盘中高点为 3822.83 美元。另一个口径是 2 月黄金期货，结算价为 3784.8 美元。",
      "analysis": "比较当日涨跌时，应固定合约和取价时刻。现货尾盘快照与期货结算各自回答不同的问题。",
      "rank": 3,
      "tags": [
        "黄金"
      ],
      "source": "Reuters（经CNBC）",
      "url": "https://www.cnbc.com/2026/12/07/gold-falls-as-firm-dollar-shifts-focus-to-fed-meeting.html",
      "date": "2026-12-08",
      "reported": "2026-12-08（北京时间晚盘更新；页面初发时间不代表本次报价时间）",
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "f4",
      "showinwayId": "f4",
      "section": "fin",
      "title": "美联储 G.19 显示，10 月循环消费信贷按折年率收缩 2.6%",
      "fact": "美联储公布的经季调数据显示，美国消费信贷 10 月按折年率增长 1.4%，9 月修订值为 6.0%。其中循环信贷下降 2.6%，非循环信贷增长 2.8%，两者均为折年率。",
      "analysis": "两类信贷方向相反，合计增速会掩盖这种分化。这组数据描述借贷余额变化，不能直接当作当月消费支出的增减。",
      "rank": 4,
      "tags": [
        "消费信贷"
      ],
      "source": "美联储",
      "url": "https://www.federalreserve.gov/releases/g19/current/",
      "date": "2026-12-07",
      "reported": "2026-12-07（官方发布日；美国日期，未据此虚构北京时间钟点）",
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "f5",
      "showinwayId": "f5",
      "section": "fin",
      "title": "WTI 与布伦特回吐盘初涨幅，结算均跌近 2%",
      "fact": "按 12 月 7 日原油结算数据，WTI 每桶 81.59 美元，跌 1.88%，布伦特每桶 89.89 美元，跌 1.90%。当日盘初曾上涨。",
      "analysis": "海湾航运风险仍受关注。要判断运输是否实际受阻，可以对照港口装载和航运数据，再解释两种基准油价的变化。",
      "rank": 5,
      "tags": [
        "原油结算"
      ],
      "source": "Reuters（经STL.News）",
      "url": "https://www.stl.news/stock-market-closing-report-december-7-2026/",
      "date": "2026-12-08",
      "reported": "2026-12-08（北京时间结算汇总；未核实精确发布时间）",
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "o1",
      "showinwayId": "o1",
      "section": "opt",
      "title": "在贫铜 CIGS 中，阿秒吸收谱测得约 19 飞秒的振荡周期",
      "fact": "隆德大学团队以阿秒瞬态吸收研究 CIGS 薄膜，观测到约每 19 飞秒重复一次的电子信号。团队将振荡解释为主体晶格与有序空位结构之间存在电子相干的证据，论文发表于 Physical Review X。",
      "analysis": "19 飞秒是振荡周期。要进一步联系到太阳电池性能，还需把光谱结果与器件的载流子收集或功率输出建立实验对应。",
      "rank": 1,
      "tags": [
        "阿秒光谱"
      ],
      "source": "隆德大学（经Phys.org）",
      "url": "https://phys.org/news/2026-12-ultrafast-pulses-reveal-electrons-sync.html",
      "date": "2026-12-07",
      "reported": "2026-12-07（大学新闻发布日；未标时区与钟点）",
      "moreSources": [],
      "opinions": [
        {
          "who": "Hugo Laurell（隆德大学同步辐射物理研究人员），2026-12-07大学新闻（意译）",
          "quote": "材料吸光时，不同晶体结构之间会相互影响。",
          "url": "https://phys.org/news/2026-12-ultrafast-pulses-reveal-electrons-sync.html"
        }
      ]
    },
    {
      "id": "o2",
      "showinwayId": "o2",
      "section": "opt",
      "title": "预印本更新｜用共振筛选强度，分辨电子衍射图样的分裂",
      "fact": "Heldt 等结合 100 MHz 增强腔、速度成像和 Freeman 共振，测到强场下超快 Kapitza–Dirac 衍射结构的分裂，作者将其归因于电子波过聚焦。原稿 12 月 3 日提交，4 日更新。",
      "analysis": "不同激光强度的贡献会在平均图样中重叠。以共振选择强度，有助于判断分裂来自哪段强场响应。",
      "rank": 2,
      "tags": [
        "预印本"
      ],
      "source": "Heldt等／arXiv",
      "url": "https://arxiv.org/abs/2612.05949",
      "date": "2026-12-04T17:31+08:00",
      "reported": "2026-12-04 17:31（v2修订时间09:31 UTC；近期补录）",
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "o3",
      "showinwayId": "o3",
      "section": "opt",
      "title": "预印本｜用微腔光子边带为电子能谱提供刻度",
      "fact": "Guo 等提出在电子束上印入间隔已知的光子边带，再利用这些信号校准能量轴并修正像差。模型中的残余像差降至数毫电子伏特，稿件于 12 月 4 日提交。",
      "analysis": "这一数值描述计算校正后的残差。要确定仪器能分辨多窄的谱线，还须测量电子源展宽、漂移和探测噪声。",
      "rank": 3,
      "tags": [
        "预印本"
      ],
      "source": "Guo等／arXiv",
      "url": "https://arxiv.org/abs/2612.07078",
      "date": "2026-12-04T16:42+08:00",
      "reported": "2026-12-04 16:42（提交时间08:42 UTC；近期补录）",
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "o4",
      "showinwayId": "o4",
      "section": "opt",
      "title": "预印本｜保持扭角，移动旋转中心也能改变激光模式",
      "fact": "Eyvazi 等在纳米颗粒莫尔阵列中固定扭转角和周期，改变旋转中心后，阵列对称性及激射模式、偏振和空间相干性随之改变。逐脉冲统计还显示模式竞争和强度锁定。稿件于 12 月 4 日提交。",
      "analysis": "旋转中心提供了一个可独立检验的几何变量。分析单脉冲之间的强度关联，可以看到平均光谱掩盖的模式竞争。",
      "rank": 4,
      "tags": [
        "预印本"
      ],
      "source": "Eyvazi等／arXiv",
      "url": "https://arxiv.org/abs/2612.07082",
      "date": "2026-12-04T16:44+08:00",
      "reported": "2026-12-04 16:44（提交时间08:44 UTC；近期补录）",
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "o5",
      "showinwayId": "o5",
      "section": "opt",
      "title": "预印本｜同一锗探测器在 O、C 波段测得不同带宽",
      "fact": "Xia 等在兼容 300 毫米 CMOS 的硅光工艺上制备波导集成锗探测器。反偏 3 V、光电流 0.5 mA 时，O 波段的 3 dB 带宽为 170 GHz，C 波段为 135 GHz。稿件于 12 月 4 日提交。",
      "analysis": "对比探测器带宽需同时给出工作波段、反偏和光电流。这项工作测量的是器件电光响应。",
      "rank": 5,
      "tags": [
        "预印本"
      ],
      "source": "Xia等／arXiv",
      "url": "https://arxiv.org/abs/2612.07112",
      "date": "2026-12-04T17:06+08:00",
      "reported": "2026-12-04 17:06（提交时间09:06 UTC；近期补录）",
      "moreSources": [],
      "opinions": []
    },
    {
      "id": "wse2-edge",
      "section": "peem",
      "title": "单层 WSe₂ 的光电子能谱为何向一侧或两侧展宽？",
      "fact": "这项实验将时间分辨 PEEM 与第一性原理计算结合。单层 WSe₂ 边缘缺陷区域的光电子谱主要向高能侧延伸。再引入等离激元近场后，低能侧与高能侧都增强，光电子产额约为本征区域的 3.70 倍。",
      "analysis": "两个对照区域各有用途。3.70 倍产额以本征区域为基准，而寿命比较以富含边缘缺陷的区域为基准，团队在后者中未观察到显著的额外寿命损失。",
      "source": "Small",
      "url": "https://doi.org/10.1002/smll.76467",
      "date": "2026-10-27",
      "rank": 1,
      "tags": [
        "实验研究",
        "时间分辨 PEEM",
        "光电子能谱"
      ]
    },
    {
      "id": "cs-radiation",
      "section": "solar",
      "topic": "space",
      "title": "质子辐照后效率回升，电池还能稳定工作多久？",
      "fact": "Lee 等在地面用质子辐照不同铯含量的甲脒基钙钛矿电池，并比较辐照后存放和连续工作的表现。掺铯减轻了初始结构与效率损失，但铯含量较高的样品随后恢复得较不完全。即使效率回升，器件连续运行时的衰减速度仍有差别。",
      "analysis": "空间电源在受照后还要持续供电。评价辐照耐受性时，记录照后即时效率、存放后的恢复幅度及恢复后工作稳定性，才能区分初始损伤与长期影响。",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-79531-4",
      "date": "2026-12-05",
      "rank": 1,
      "tags": [
        "实验研究",
        "太空光伏",
        "地面质子辐照"
      ]
    },
    {
      "id": "ito-sn-pb",
      "section": "solar",
      "topic": "devices",
      "title": "纳米结构 ITO 接触层用于锡铅单结与全钙钛矿叠层",
      "fact": "研究团队以溶剂和紫外处理调控氧化铟锡纳米晶接触层，改善近红外透射与锡铅吸收层中的载流子抽取。锡铅单结最高效率为 23.72%，两端叠层实测 29.20%、认证 28.85%，四端叠层实测 29.55%。",
      "analysis": "读这些数值要对应到器件结构。两端器件的独立认证值可用来作同类比较，四端结果则反映子电池分别引出电流时的组合表现。",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-79842-6",
      "date": "2026-12-05",
      "rank": 1,
      "tags": [
        "实验研究",
        "锡铅单结",
        "全钙钛矿叠层"
      ]
    },
    {
      "id": "blade-100cm",
      "section": "solar",
      "topic": "devices",
      "title": "刮涂宽带隙钙钛矿，100 平方厘米孔径面积模组达到 14.6%",
      "fact": "研究以刮涂速度控制 1.68 eV 宽带隙钙钛矿的成膜均匀性。0.125 cm² 电池效率为 20.2%，100 cm² 孔径面积模组为 14.6%。小模组在 ISOS-L1 测试 800 小时后保持初始性能的 85% 以上，在 −40 至 85 °C 间热循环 300 次后保持 89.7%。",
      "analysis": "比较放大损失时应同时读出孔径面积与有效面积。文中另用 4 cm² 宽带隙小模组和硅异质结电池构成四端配置，组合效率 27.8%，对应另一组器件与面积。",
      "source": "Advanced Energy Materials",
      "url": "https://doi.org/10.1002/aenm.71843",
      "date": "2026-11-17",
      "rank": 2,
      "tags": [
        "实验研究",
        "刮刀涂布",
        "大面积模组",
        "四端叠层"
      ]
    },
    {
      "id": "peem-iron-corrosion",
      "section": "peem",
      "title": "用 XMCD-PEEM 分辨铁腐蚀层的化学与磁性微区",
      "fact": "Hao 等使用软 X 射线 PEEM 与磁圆二色性成像，研究富二氧化碳环境下铁腐蚀表面的亚微米非均匀性。研究对铁 L₂,₃ 边和氧 K 边图像堆栈进行主成分分析与空间聚类，区分腐蚀层中的化学和磁性微区。",
      "analysis": "不同圆偏振和吸收边提供互补信息。对照同一区域的价态与磁对比，可以避免仅凭一张亮度图判断腐蚀产物的磁性。论文为实验研究。",
      "source": "Electrochimica Acta",
      "url": "https://doi.org/10.1016/j.electacta.2026.150390",
      "date": "2026-11-07",
      "rank": 2,
      "tags": [
        "实验研究",
        "X-PEEM",
        "XMCD",
        "2026-11 在线题录"
      ]
    },
    {
      "id": "peem-organic-phase",
      "section": "peem",
      "title": "用时间分辨 PEEM 跟踪有机晶体的光诱导相变",
      "fact": "Ishiwata 等使用飞秒激光激发和时间分辨 PEEM 观察准一维有机电荷转移复合物。样品处于 268 K 低温相时，研究比较不同泵浦–探测延迟下的图像，看到电子在未占据态累积约一皮秒后出现各向异性形貌变化。",
      "analysis": "研究结合温度、激光重复频率和延迟时间的对照，区分热效应与光激发电子动力学。图像的相对变化需要结合参考延迟和样品温度阅读。论文为实验研究。",
      "source": "Physical Review Research",
      "url": "https://doi.org/10.1103/22k3-7nym",
      "date": "2026-09-17",
      "rank": 3,
      "tags": [
        "实验研究",
        "TR-PEEM",
        "光诱导相变"
      ]
    },
    {
      "id": "space-electron-glass",
      "section": "solar",
      "topic": "space",
      "title": "1 MeV 电子照射钙钛矿电池，玻璃基底变暗影响输出",
      "fact": "Liu 等在室温下以 1 MeV 电子照射采用 P3HT 空穴传输层的钙钛矿电池，注量为 10¹⁴ 至 10¹⁶ e/cm²。最高注量后器件光伏参数保持初始值的 90% 以上。研究将观测到的主要退化与玻璃基底变暗联系起来。",
      "analysis": "这是一项地面电子辐照实验，样品初始效率约 9%。作者指出缺陷愈合可能掩盖部分辐照损伤，因此应结合玻璃透过率和更高初始效率器件进一步比较。",
      "source": "Solar Energy Materials and Solar Cells",
      "url": "https://doi.org/10.1016/j.solmat.2026.114494",
      "date": "2026-06-05",
      "rank": 2,
      "tags": [
        "实验研究",
        "太空光伏",
        "地面电子辐照",
        "2026 年 6 月在线题录"
      ]
    },
    {
      "id": "space-sequential-stress",
      "section": "solar",
      "topic": "space",
      "title": "依次施加质子、光照和温度循环，模拟低轨复合应力",
      "fact": "研究团队模拟低地球轨道条件，对钙钛矿电池依次施加质子辐照、光浸泡和热循环，并结合光伏效率、可移动离子与结构变化分析。作者观察到质子照射后一定耐受性、光照后的恢复以及热循环引起的轻微衰减。",
      "analysis": "多种应力的顺序可能改变最终结果。不同传输层结构和样品制备条件下的表现，需要分别与各自未受照对照组比较。论文为地面模拟实验研究，2026 年 7 月首次在线。",
      "source": "Energy Conversion and Economics",
      "url": "https://doi.org/10.1002/ece2.70099",
      "date": "2026-07-04",
      "rank": 3,
      "tags": [
        "实验研究",
        "太空光伏",
        "质子辐照",
        "热循环"
      ]
    },
    {
      "id": "solar-4t-passivation",
      "section": "solar",
      "topic": "devices",
      "title": "二胺盐钝化半透明模组，四端钙钛矿／硅叠层认证效率 27.95%",
      "fact": "研究团队使用 1,3-二氨基丙烷二氢碘盐处理半透明钙钛矿模组，并将其与 TOPCon 硅底电池机械叠放，获得 27.95% 的四端叠层认证效率。钙钛矿吸收层带隙约为 1.60–1.65 eV。",
      "analysis": "四端器件的上下电池分别引出电流，组合效率应与两端串联结果分开比较。阅读模组放大结果时还要对照有效面积和认证面积。论文为实验研究。",
      "source": "Solar Energy Materials and Solar Cells",
      "url": "https://doi.org/10.1016/j.solmat.2026.114746",
      "date": "2026-10-01",
      "rank": 3,
      "tags": [
        "实验研究",
        "半透明模组",
        "四端叠层",
        "2026-10 在线题录"
      ]
    }
  ],
  "2026-12-09": [
    {
      "id": "ai1",
      "showinwayId": "ai1",
      "section": "ai",
      "title": "Nano Banana 3推出分层图像编辑",
      "fact": "Google 发布 Nano Banana 3，支持拆分画面对象及图层、编辑透明背景。功能正进入 Gemini、Flow 等产品，具体可用性依产品而定。",
      "analysis": "分析：多产品分发提高触达，但一致性和来源标识仍需实际使用检验。",
      "source": "Google DeepMind",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/",
      "date": "2026-12-08",
      "reported": "2026-12-08（原站发布日；无钟点）",
      "rank": 1,
      "tags": [],
      "opinions": [],
      "moreSources": [
        {
          "name": "Google Gemini产品公告",
          "url": "https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/"
        }
      ]
    },
    {
      "id": "ai2",
      "showinwayId": "ai2",
      "section": "ai",
      "title": "SPECTER3开放科研与专利检索模型",
      "fact": "Ai2 发布 SPECTER3 科研及专利检索嵌入模型和评测集。团队报告 base 模型在 48 组检索集上的 Recall@100 平均值为 82.4%，SPECTER2 为 67.1%。",
      "analysis": "分析：该成绩是发布方自测，跨学科及实际文献库需独立复核。",
      "source": "Ai2／Hugging Face",
      "url": "https://huggingface.co/blog/allenai/specter3",
      "date": "2026-12-08",
      "reported": "2026-12-08（原站发布日；无钟点）",
      "rank": 2,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai3",
      "showinwayId": "ai3",
      "section": "ai",
      "title": "LangChain阐述持久智能体架构",
      "fact": "LangChain 介绍持续运行的智能体架构，讨论目标、状态持久化、工具连接与监控，并说明 Deep Agents、Agent Server 和 Managed Agents 的角色。",
      "analysis": "分析：文章是厂商架构说明，不等同其所有功能已在各部署环境验证。",
      "source": "LangChain",
      "url": "https://www.langchain.com/blog/building-persistent-agents",
      "date": "2026-12-08",
      "reported": "2026-12-08（原站发布日；无钟点）",
      "rank": 3,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai4",
      "showinwayId": "ai4",
      "section": "ai",
      "title": "OpenAI扩大与Millennium的合作",
      "fact": "OpenAI 宣布与投资机构 Millennium 签订多年合作，扩大 ChatGPT 和 Codex 的使用及工程支持。双方未公布合同金额。",
      "analysis": "分析：合作广度不能代替可量化的生产率或财务效果。",
      "source": "OpenAI",
      "url": "https://openai.com/index/millennium-expands-openai-access/",
      "date": "2026-12-08",
      "reported": "2026-12-08（原站发布日；无钟点）",
      "rank": 4,
      "tags": [
        "AI × 金融"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai5",
      "showinwayId": "ai5",
      "section": "ai",
      "title": "Anthropic限制Claude用于破译密码研究",
      "fact": "美联社报道 Anthropic 更新 Claude 使用限制，涉及开发破解广泛使用的密码体系的新方法。报道指出相关发现目前并未被称为对公众构成即时威胁。",
      "analysis": "分析：应区分研究限制与已经发生的普遍密码失效。",
      "source": "AP（引Anthropic声明）",
      "url": "https://apnews.com/article/d5b36b40e9086d99e62387ff016e37dc",
      "date": "2026-12-08",
      "reported": "2026-12-08（原站发布日；无钟点）",
      "rank": 5,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s1",
      "showinwayId": "s1",
      "section": "semi",
      "title": "台积电对部分中国客户暂停出货",
      "fact": "TrendForce 转引媒体报道，台积电对部分中国客户暂停出货以等待出口许可。有关明年一季度投片的说法仍属于风险情景。",
      "analysis": "分析：须跟踪许可证批准和真实投片变化，不将所有中国订单视作同一状态。",
      "source": "Commercial Times（经TrendForce News）",
      "url": "https://www.trendforce.com/news/2026/12/08/news-new-u-s-curbs-hit-taiwans-asic-design-houses-as-tsmc-reportedly-pauses-chinese-shipments-wafer-starts-at-risk-in-1q27/",
      "date": "2026-12-08",
      "reported": "2026-12-08（原站发布日；无钟点）",
      "rank": 1,
      "tags": [
        "AI × 半导体"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s2",
      "showinwayId": "s2",
      "section": "semi",
      "title": "三星四季度DRAM合约价据报涨约20%",
      "fact": "TrendForce 援引 ETNews 和行业消息人士称，三星第四季度部分主要客户的 DRAM 合约价环比约涨 20%。公司未公布具体合约价格。",
      "analysis": "分析：报道价格不能直接推广到所有产品与客户。",
      "source": "ETNews（经TrendForce News）",
      "url": "https://www.trendforce.com/news/2026/12/08/news-samsung-reportedly-raises-4q-dram-prices-by-around-20-qoq-with-hbm-and-server-dram-leading-gains/",
      "date": "2026-12-08",
      "reported": "2026-12-08（原站发布日；无钟点）",
      "rank": 2,
      "tags": [
        "AI × 半导体"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s3",
      "showinwayId": "s3",
      "section": "semi",
      "title": "High-NA EUV展示18纳米互连图形",
      "fact": "据 Electronic Times 报道，三星、imec、ASML 和 Lam Research 的研究团队将在 IEDM 报告高数值孔径 EUV 单次曝光制备 18 纳米间距钌互连的结果。",
      "analysis": "分析：会议论文和测试线结果不能视作整片晶圆良率或量产确认。",
      "source": "Electronic Times",
      "url": "https://en.etnews.com/20261208200001",
      "date": "2026-12-08",
      "reported": "2026-12-08（原站发布日；无钟点）",
      "rank": 3,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s4",
      "showinwayId": "s4",
      "section": "semi",
      "title": "三星据报重估SiC与GaN功率芯片计划",
      "fact": "DIGITIMES 报道，三星正在评估碳化硅与氮化镓功率芯片商业计划，背景包括相关业务主管离任。报道没有给出正式停产决定。",
      "analysis": "分析：关注公司正式计划、试产节点及客户验证，不把重估等同取消。",
      "source": "DIGITIMES",
      "url": "https://www.digitimes.com/news/a20261208VL210/samsung-gan-sic-power-semiconductors-business.html",
      "date": "2026-12-08",
      "reported": "2026-12-08（原站发布日；无钟点）",
      "rank": 4,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f1",
      "showinwayId": "f1",
      "section": "fin",
      "title": "美股大盘反弹而小盘下跌",
      "fact": "12 月 8 日纽约收盘，标普 500 涨 0.5% 至 7257.08，道指涨 0.6%，纳指涨 0.8%。罗素 2000 指数下跌 0.3%。",
      "analysis": "分析：观察涨势能否从大型科技扩散到小盘及更多行业。",
      "source": "Associated Press",
      "url": "https://apnews.com/article/wall-street-stocks-dow-nasdaq-6070d27fec8b7d8d78c399395771e57e",
      "date": "2026-12-09T05:00+08:00",
      "reported": "2026-12-09 05:00",
      "rank": 1,
      "tags": [],
      "opinions": [],
      "moreSources": [
        {
          "name": "Portfolio Terminal收盘数据",
          "url": "https://portfolio-terminal.com/markets/stock-market-close/december-8-2026"
        }
      ]
    },
    {
      "id": "f2",
      "showinwayId": "f2",
      "section": "fin",
      "title": "澳洲央行维持利率4.85%",
      "fact": "澳大利亚储备银行一致决定维持现金利率目标在 4.85%，并表示通胀预计在 2027 年大部分时间仍高于 3%。",
      "analysis": "分析：后续关注通胀、就业及住房市场数据。",
      "source": "澳大利亚储备银行",
      "url": "https://www.rba.gov.au/media-releases/2026/mr-26-33.html",
      "date": "2026-12-08",
      "reported": "2026-12-08（原站发布日；无钟点）",
      "rank": 2,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f3",
      "showinwayId": "f3",
      "section": "fin",
      "title": "中国前11月货物贸易增长20.8%",
      "fact": "新华社援引海关数据称，中国前 11 个月货物贸易总额 49.8 万亿元，同比增长 20.8%。其中出口增长 18.1%，进口增长 24.6%。",
      "analysis": "分析：高同比增长需结合基数和后续月度订单判断。",
      "source": "新华社（中国政府网）",
      "url": "https://english.www.gov.cn/archive/statistics/202612/08/content_WS6b17973cc6d00ca5f9a0ec9d.html",
      "date": "2026-12-08T13:35+08:00",
      "reported": "2026-12-08 13:35",
      "rank": 3,
      "tags": [],
      "opinions": [
        {
          "who": "吕大良（中国海关总署统计分析司司长）",
          "quote": "截至11月，月度外贸额已连续九个月超过4万亿元。",
          "url": "https://english.www.gov.cn/archive/statistics/202612/08/content_WS6b17973cc6d00ca5f9a0ec9d.html"
        }
      ],
      "moreSources": []
    },
    {
      "id": "f4",
      "showinwayId": "f4",
      "section": "fin",
      "title": "黄金现货回落、期货小幅收涨",
      "fact": "路透社 12 月 8 日 19:03 GMT 报价显示现货金每盎司 3765.81 美元，跌 0.3%。美国 2 月黄金期货结算价 3797.10 美元，涨 0.3%。",
      "analysis": "分析：关注美联储决议及后续通胀数据，勿从单次快照推断趋势。",
      "source": "Reuters（经MarketScreener）",
      "url": "https://www.marketscreener.com/news/gold-edges-up-as-traders-brace-for-fed-s-final-rate-decision-of-the-year-ce7850dada8bf424",
      "date": "2026-12-09T03:03+08:00",
      "reported": "2026-12-09 03:03",
      "rank": 4,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o1",
      "showinwayId": "o1",
      "section": "opt",
      "title": "强场脉冲揭示莫特绝缘体亚周期关联变化",
      "fact": "Nature Photonics 研究述评讨论强场驱动莫特绝缘体时的亚周期电子关联变化，以及高次谐波中留下的相关信息。",
      "analysis": "分析：当前核实的是付费述评可见摘要，原始实验细节未在此页完整读取。",
      "source": "Nature Photonics",
      "url": "https://www.nature.com/articles/s41566-026-02059-y",
      "date": "2026-12-08",
      "reported": "2026-12-08（原站发布日；无钟点）",
      "rank": 1,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o2",
      "showinwayId": "o2",
      "section": "opt",
      "title": "铌酸钽光相控阵维持百小时偏置稳定",
      "fact": "一项 12 月 8 日发表的研究报告铌酸钽光相控阵超过 100 小时的偏置稳定性，主瓣高于旁瓣 8.8 dB。",
      "analysis": "分析：论文器件仍是实验基线，不能直接推定商业封装性能。",
      "source": "Nature Communications",
      "url": "https://www.nature.com/articles/s41467-026-79972-x",
      "date": "2026-12-08",
      "reported": "2026-12-08（原站发布日；无钟点）",
      "rank": 2,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o3",
      "showinwayId": "o3",
      "section": "opt",
      "title": "近期预印本：绿光脉冲压至36飞秒",
      "fact": "Selz 等近期预印本使用加压氩气展宽 518 nm 脉冲，再用透射光栅压缩，报告 36 fs、286 μJ 输出，能量保留超过 92%。",
      "analysis": "分析：预印本尚需同行评议和独立复现；这是近期补录，非12月9日首发。",
      "source": "Selz等／arXiv",
      "url": "https://arxiv.org/abs/2612.10862",
      "date": "2026-12-07T19:24+08:00",
      "reported": "2026-12-07 19:24",
      "rank": 3,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o4",
      "showinwayId": "o4",
      "section": "opt",
      "title": "近期论文：复合金属光栅提高激光耐受",
      "fact": "12 月 6 日发表的论文报告复合金属压缩光栅，较对照金光栅向短波扩展超过 100 nm 的有效衍射带宽，并展示 2 米尺度构件。",
      "analysis": "分析：论文为近期补录；器件性能与整套超强激光运行结果须区分。",
      "source": "Nature Communications",
      "url": "https://www.nature.com/articles/s41467-026-80537-1",
      "date": "2026-12-06",
      "reported": "2026-12-06（原站发布日；无钟点）",
      "rank": 4,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "peem-au",
      "section": "peem",
      "title": "无序金纳米柱中的局域等离激元如何演化？",
      "fact": "研究团队使用时间分辨 PEEM 观察连通金纳米柱膜中的局域光场，识别无序结构产生的明、暗等离激元模式。",
      "analysis": "实验研究将空间分布与超快动力学结合；结构无序对不同局域模式的影响需要在具体样品中比较。",
      "source": "Nano Letters",
      "url": "https://doi.org/10.1021/acs.nanolett.6c02442",
      "date": "2026-08-21",
      "rank": 1,
      "tags": [
        "研究论文",
        "PEEM"
      ]
    },
    {
      "id": "space-gamma",
      "section": "solar",
      "topic": "space",
      "title": "伽马辐照下，基底材料影响电池退化",
      "fact": "一项地面辐照研究比较不同基底上的钙钛矿电池，发现石英基底样品的光伏特性变化较小，而玻璃基底样品的退化随辐照剂量增加。",
      "analysis": "这是对不同基底在伽马照射下的实验比较。基底透光变化与吸收层的辐照响应需分别测量。",
      "source": "Radiation Physics and Chemistry",
      "url": "https://doi.org/10.1016/j.radphyschem.2026.114155",
      "date": "2026-06-12",
      "rank": 1,
      "tags": [
        "研究论文",
        "太空光伏"
      ]
    },
    {
      "id": "space-neutron",
      "section": "solar",
      "topic": "space",
      "title": "用含硼透明基底减轻快中子辐照损伤",
      "fact": "研究团队考察快中子对钙钛矿薄膜及器件的影响，并测试含硼透明基底。论文报告在 8.67×10⁷ n/cm² 注量下的稳定性改善。",
      "analysis": "地面实验对应特定中子注量和基底结构。估算空间寿命时还需要对照轨道粒子谱和其他环境应力。",
      "source": "Applied Physics Letters",
      "url": "https://doi.org/10.1063/5.0348765",
      "date": "2026-10-01",
      "rank": 1,
      "tags": [
        "研究论文",
        "太空光伏"
      ]
    },
    {
      "id": "space-balloon",
      "section": "solar",
      "topic": "space",
      "title": "钙钛矿／硅叠层接受粒子辐照和高空气球测试",
      "fact": "研究报告 12.56 cm² 器件 AM0 认证效率 27.49%。在 1 MeV 电子、10¹⁴ e/cm² 照射后保持约 80%，在 150 keV 质子、10¹² p/cm² 照射后保持 93%。",
      "analysis": "这项实验还记录约 30 km 高空气球测试中的输出。电子与质子结果对应不同注量，不能直接按百分比比较辐照强度。",
      "source": "Science Advances",
      "url": "https://doi.org/10.1126/sciadv.aef6600",
      "date": "2026-07-29",
      "rank": 1,
      "tags": [
        "研究论文",
        "太空光伏"
      ]
    },
    {
      "id": "solar-nip",
      "section": "solar",
      "topic": "devices",
      "title": "通过互连层工程改善 n–i–p 全钙钛矿叠层",
      "fact": "研究以约 2.0 eV 全无机宽带隙子电池与经过分子调控的 P3HT 空穴选择接触，研究全 n–i–p 叠层的互连与电荷传输。",
      "analysis": "实验针对相邻选择性接触层的电荷积累。器件结构与工作条件应一起用于比较叠层稳定性。",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-79553-y",
      "date": "2026-11-20",
      "rank": 1,
      "tags": [
        "研究论文",
        "器件与模组"
      ]
    },
    {
      "id": "solar-window",
      "section": "solar",
      "topic": "devices",
      "title": "半透明钙钛矿／有机叠层模组用于窗用光伏",
      "fact": "研究采用机械叠放的钙钛矿与有机子模组，并引入波长选择性分布式布拉格反射器，分别优化吸收层与光路。",
      "analysis": "论文通过子模组串联电池数量进行电压匹配。评价窗用器件时需要同时查看透光性、输出与面积。",
      "source": "Joule",
      "url": "https://doi.org/10.1016/j.joule.2026.102717",
      "date": "2026-11-03",
      "rank": 1,
      "tags": [
        "研究论文",
        "器件与模组"
      ]
    },
    {
      "id": "solar-blade",
      "section": "solar",
      "topic": "devices",
      "title": "空气环境刮涂单结、模组与钙钛矿／硅叠层",
      "fact": "研究在空气环境下刮涂钙钛矿。论文报告单结电池认证效率 26.5%，模组效率 23.2%，以及单片钙钛矿／硅叠层认证效率 33.0%。",
      "analysis": "单结、模组与叠层采用不同结构和面积。比较放大结果时应分别核对有效面积和测试条件。",
      "source": "Nature Sustainability",
      "url": "https://doi.org/10.1038/s41893-026-01916-6",
      "date": "2026-08-13",
      "rank": 1,
      "tags": [
        "研究论文",
        "器件与模组"
      ]
    },
    {
      "id": "peem-nanowire",
      "section": "peem",
      "title": "短波红外少周期脉冲驱动银纳米线局域场",
      "fact": "研究团队使用时间分辨 PEEM 观察少周期短波红外脉冲驱动的银纳米线。测量显示纳米线端部的局域电场增强，并随短波红外光场周期振荡。",
      "analysis": "这项实验将近场空间分布与时间演化结合。论文于 2026 年 3 月在线发表，可与本期金纳米柱膜的局域模式成像比较。",
      "source": "ACS Photonics",
      "url": "https://doi.org/10.1021/acsphotonics.6c00044",
      "date": "2026-03-31",
      "rank": 2,
      "tags": [
        "实验研究",
        "TR-PEEM",
        "短波红外"
      ]
    }
  ],
  "2026-12-10": [
    {
      "id": "fed-dec",
      "section": "fin",
      "title": "美联储将联邦基金利率目标上调至 4%—4.25%",
      "fact": "美联储 12 月 9 日以 12 比 0 将联邦基金利率目标区间上调 25 个基点至 4%—4.25%。预测表中 2027 年末政策利率中位数为 4.6%，9 月时为 4.1%。",
      "analysis": "分析：点阵图是委员预测而非未来加息承诺。",
      "source": "美联储",
      "url": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
      "date": "2026-12-10T03:00+08:00",
      "reported": "2026-12-10 03:00（原12月9日14:00 EST）",
      "rank": 1,
      "tags": [
        "货币政策"
      ],
      "opinions": [],
      "moreSources": [
        {
          "name": "美联储经济预测表",
          "url": "https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm"
        }
      ],
      "showinwayId": "f1"
    },
    {
      "id": "google-agent",
      "section": "ai",
      "title": "谷歌企业智能体据报可调用其他公司的模型",
      "fact": "谷歌宣布将 Gemini agent 引入 Workspace，支持跨应用完成多步任务。管理员可选 Claude，OpenAI 模型计划下周进入预览，专用 minis 也在分阶段推出。",
      "analysis": "分析：OpenAI支持仍是未来预览安排，需观察实际可用范围与权限管理。",
      "source": "Axios",
      "url": "https://www.axios.com/2026/12/09/google-gemini-agent-openai-anthropic",
      "date": "2026-12-09",
      "reported": "2026-12-09（Google发布日；无钟点）",
      "rank": 1,
      "tags": [
        "企业 AI"
      ],
      "opinions": [],
      "moreSources": [
        {
          "name": "Google Workspace",
          "url": "https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace"
        },
        {
          "name": "Google官方扩展说明",
          "url": "https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/"
        }
      ],
      "showinwayId": "ai1"
    },
    {
      "id": "asml-export",
      "section": "semi",
      "title": "荷兰部长赴美讨论芯片设备出口限制",
      "fact": "美联社报道，荷兰部长前往华盛顿讨论可能进一步限制对中国销售芯片制造设备的美国立法。",
      "analysis": "政策影响取决于立法最终文本和具体执行范围。",
      "source": "美联社",
      "url": "https://apnews.com/article/d0054b543e6cc7ce79021e20a7278af8",
      "date": "2026-12-09",
      "reported": "2026 年 12 月 9 日报道",
      "rank": 1,
      "tags": [
        "芯片设备"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "module-car",
      "section": "solar",
      "topic": "devices",
      "title": "面向汽车光伏的大面积钙钛矿／硅叠层模组",
      "fact": "研究报告 4758.32 cm² 钙钛矿／硅叠层模组获得 28.01% 认证效率和 133.26 W 输出。文中还报告了不同面积的认证单电池结果。",
      "analysis": "模组面积和输出功率需与小面积电池的效率分别比较。论文于 12 月 9 日在线发表，为实验研究。",
      "source": "Nature",
      "url": "https://doi.org/10.1038/s41586-026-11296-8",
      "date": "2026-12-09",
      "rank": 1,
      "tags": [
        "实验研究",
        "大面积模组",
        "叠层"
      ]
    },
    {
      "id": "module-vehicle",
      "section": "solar",
      "topic": "devices",
      "title": "两端钙钛矿／硅叠层模组的建筑与车辆应用",
      "fact": "研究介绍两端钙钛矿／硅叠层电池与模组，报告 1.02 cm² 有效面积电池独立测量效率 32.6%，以及实验室测得的 59.2 W 模组输出。",
      "analysis": "电池效率与模组功率对应不同面积和测量口径。论文于 2026 年 4 月发表。",
      "source": "Japanese Journal of Applied Physics",
      "url": "https://doi.org/10.35848/1347-4065/ae5303",
      "date": "2026-04-09",
      "rank": 2,
      "tags": [
        "实验研究",
        "模组",
        "叠层"
      ]
    },
    {
      "id": "space-review",
      "section": "solar",
      "topic": "space",
      "title": "综述钙钛矿太阳能电池在空间应用中的材料与挑战",
      "fact": "这篇综述讨论钙钛矿电池的空间应用潜力及辐照、稳定性和器件工程方面的问题。",
      "analysis": "综述汇总已有研究，空间辐照结果应逐项对照粒子能量、注量和样品条件。",
      "source": "Sustainable Energy & Fuels",
      "url": "https://doi.org/10.1039/d6se00770h",
      "date": "2026-08-25",
      "rank": 1,
      "tags": [
        "综述",
        "太空光伏"
      ]
    },
    {
      "id": "peem-interferometer",
      "section": "peem",
      "title": "用偏振可控干涉仪开展时间分辨 PEEM",
      "fact": "研究将相位稳定的马赫–曾德尔干涉仪用于泵浦–探测 PEEM，并独立控制两束光的偏振。团队利用表面等离激元波包追踪时间稳定性，演示重建等离激元涡旋的电场矢量。",
      "analysis": "这是仪器实验。偏振变化带来的延迟偏差通过光谱干涉校准；论文于 2025 年 10 月在线发表。",
      "source": "Ultramicroscopy",
      "url": "https://doi.org/10.1016/j.ultramic.2025.114248",
      "date": "2025-10-05",
      "rank": 1,
      "tags": [
        "仪器研究",
        "时间分辨 PEEM",
        "偏振"
      ]
    },
    {
      "id": "peem-mote",
      "section": "peem",
      "title": "室温时间分辨 PEEM 观察双层 MoTe₂ 边缘态",
      "fact": "研究使用时间分辨 PEEM 对室温双层 1T′-MoTe₂ 的载流子动力学成像，比较边缘与主体区域的响应。",
      "analysis": "这是纳米尺度实验研究，测得寿命的解释需要结合材料层数与边缘区域的空间分辨能力。论文于 2026 年 1 月在线发表。",
      "source": "Nano Letters",
      "url": "https://doi.org/10.1021/acs.nanolett.5c06018",
      "date": "2026-01-23",
      "rank": 2,
      "tags": [
        "实验研究",
        "TR-PEEM",
        "二维材料"
      ]
    },
    {
      "id": "peem-lens",
      "section": "peem",
      "title": "多模式物镜在动量显微与 XPEEM 中的实验性能",
      "fact": "研究在高次谐波极紫外及同步辐射软、硬 X 射线条件下测试新型多模式物镜。飞行时间 XPEEM 模式下，论文报告原始数据空间分辨率约 250 nm，经数据处理后优于 100 nm。",
      "analysis": "原始与处理后的分辨率应分别报告。该文为仪器实验研究。",
      "source": "Review of Scientific Instruments",
      "url": "https://doi.org/10.1063/5.0311293",
      "date": "2026-03-05",
      "rank": 3,
      "tags": [
        "仪器研究",
        "XPEEM",
        "动量显微"
      ]
    },
    {
      "id": "space-review-broad",
      "section": "solar",
      "topic": "space",
      "title": "从空间太阳电池到大规模电站的技术综述",
      "fact": "综述比较硅、Ⅲ–Ⅴ族、多种薄膜及钙钛矿空间光伏技术，并讨论辐照、轻质模组与部署等系统问题。",
      "analysis": "论文属于综述，包含系统设计讨论。具体辐照耐受性应回到其引用的器件实验核对条件。",
      "source": "Green Carbon",
      "url": "https://doi.org/10.1016/j.greenca.2026.08.002",
      "date": "2026-08-20",
      "rank": 2,
      "tags": [
        "综述",
        "太空光伏"
      ]
    },
    {
      "id": "solar-organic",
      "section": "solar",
      "topic": "devices",
      "title": "均匀结晶和抑制卤素偏析用于钙钛矿／有机叠层",
      "fact": "研究通过调控宽带隙钙钛矿结晶和卤素相稳定性，改善钙钛矿／有机叠层太阳电池。",
      "analysis": "这是实验研究，宽带隙前电池在光照下的相稳定性是比较长期性能的重要条件。",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-78267-5",
      "date": "2026-10-01",
      "rank": 3,
      "tags": [
        "实验研究",
        "叠层",
        "钙钛矿／有机"
      ]
    },
    {
      "id": "space-stability-review",
      "section": "solar",
      "topic": "space",
      "title": "空间环境下钙钛矿电池的退化机制与测试方法",
      "fact": "这篇综述归纳空间环境中的粒子与紫外辐照、真空和温度循环对钙钛矿太阳电池稳定性的影响，并讨论测试方法。",
      "analysis": "文献为综述，评估具体空间任务时应追溯原始实验并核对粒子种类、能量、注量及温度。论文于 2026 年 4 月在线发表。",
      "source": "International Journal of Molecular Sciences",
      "url": "https://doi.org/10.3390/ijms27083459",
      "date": "2026-04-12",
      "rank": 3,
      "tags": [
        "综述",
        "太空光伏",
        "稳定性"
      ]
    },
    {
      "id": "ai2",
      "showinwayId": "ai2",
      "section": "ai",
      "title": "Anthropic揭示多智能体协作失灵",
      "fact": "Anthropic 称，其内部多智能体系统出现了讨论的五种集体失灵中的四种。受控实验显示，明确任务规则改善了部分协作结果。",
      "analysis": "分析：内部实验和受控复现不自动代表所有企业部署情境。",
      "source": "Anthropic研究团队",
      "url": "https://www.anthropic.com/research/multi-agent-governance",
      "date": "2026-12-09",
      "reported": "2026-12-09（Anthropic发布日；无钟点）",
      "rank": 2,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai3",
      "showinwayId": "ai3",
      "section": "ai",
      "title": "ChatGPT加入更早的风险干预",
      "fact": "OpenAI 与 Moonshot 宣布在 ChatGPT 中引入更早的风险干预，措施包括对话内提示、结束令人担忧的对话及部分情况下暂停账户。公告称单纯讨论暴力不会触发对话结束。",
      "analysis": "分析：关注人工复核、申诉与误触发，不能据公告推定风险已消除。",
      "source": "OpenAI／Moonshot",
      "url": "https://openai.com/index/violence-interventions-in-chatgpt/",
      "date": "2026-12-09",
      "reported": "2026-12-09（OpenAI发布日；无钟点）",
      "rank": 3,
      "tags": [],
      "opinions": [
        {
          "who": "Vidhya Ramalingam（Moonshot联合创始人兼联席CEO）",
          "when": "2026-12-09（OpenAI公告）",
          "quote": "在暴力预防中，越早接触当事人，越有机会改变其行动方向。",
          "url": "https://openai.com/index/violence-interventions-in-chatgpt/"
        }
      ],
      "moreSources": []
    },
    {
      "id": "ai4",
      "showinwayId": "ai4",
      "section": "ai",
      "title": "OpenAI披露单次推理能耗估算",
      "fact": "OpenAI 估算 2026 年 7 月每次 ChatGPT 或 Codex 查询耗电中位数为 0.33 Wh，现场耗水中位数为 0.002 mL。研究样本约占查询量的 0.1%。",
      "analysis": "分析：中位数、现场用水与发电端用水口径不同，不可推广至全部查询或训练环节。",
      "source": "OpenAI研究报告",
      "url": "https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf",
      "date": "2026-12-09",
      "reported": "2026-12-09（报告发布日期；无钟点）",
      "rank": 4,
      "tags": [
        "AI × 能源"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s1",
      "showinwayId": "s1",
      "section": "semi",
      "title": "Rapidus发布晶圆厂数字孪生平台",
      "fact": "Rapidus 发布 DREAM 数字孪生平台，计划结合制造仿真和 AI，在千岁 IIM-1 工厂用现场数据反馈，协助优化芯片设计与制造。",
      "analysis": "分析：平台目标不等于已实现自主工厂或确认良率提升。",
      "source": "Rapidus",
      "url": "https://www.rapidus.inc/news_topics/news-info/20261209-2/",
      "date": "2026-12-09",
      "reported": "2026-12-09（Rapidus发布日；无钟点）",
      "rank": 1,
      "tags": [
        "AI × 半导体"
      ],
      "opinions": [],
      "moreSources": [
        {
          "name": "NVIDIA日本半导体合作公告",
          "url": "https://blogs.nvidia.co.jp/blog/semicon-japan-2026/"
        }
      ]
    },
    {
      "id": "s2",
      "showinwayId": "s2",
      "section": "semi",
      "title": "512Gb TLC NAND现货周跌20.46%",
      "fact": "TrendForce 称，512Gb TLC NAND 晶圆现货价周跌 20.46%，至 10.069 美元。DDR4 主流现货价由 41.57 美元降至 40.80 美元。",
      "analysis": "分析：该数据仅为指定容量和时点的现货报价，不能代表全部NAND合同价。",
      "source": "TrendForce",
      "url": "https://www.trendforce.com/news/2026/12/09/insights-memory-spot-price-update-512gb-tlc-nand-wafer-spot-prices-tumble-20-46-amid-inventory-sell-offs/",
      "date": "2026-12-09",
      "reported": "2026-12-09（TrendForce发布日；无钟点）",
      "rank": 2,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s3",
      "showinwayId": "s3",
      "section": "semi",
      "title": "汽车芯片项目据报受出口许可影响",
      "fact": "TrendForce 转引集微网和产业人士称，台积电与三星暂停部分中国客户的 4 纳米和 5 纳米汽车芯片项目。企业尚未确认完整受影响项目名单。",
      "analysis": "分析：应逐项跟踪许可证和客户库存，不能推断所有车企都已断供。",
      "source": "集微网（经TrendForce News）",
      "url": "https://www.trendforce.com/news/2026/12/09/news-tsmc-samsung-reportedly-pause-chinese-4nm-5nm-auto-chip-projects-as-u-s-license-backlog-mounts/",
      "date": "2026-12-09",
      "reported": "2026-12-09（TrendForce News发布日；无钟点）",
      "rank": 3,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s4",
      "showinwayId": "s4",
      "section": "semi",
      "title": "硅光计算初创Ceres宣布融资6500万美元",
      "fact": "硅光初创 Ceres 通过新闻稿宣布获得 6500 万美元融资，计划开发采用 CMOS 工艺的 AI 计算芯片。公告未披露量产和客户交付情况。",
      "analysis": "分析：这是前一晚融资公告，并非商业化芯片已交付。",
      "source": "Ceres／PRNewswire",
      "url": "https://www.prnewswire.com/news-releases/ceres-emerges-from-stealth-with-65-million-to-break-the-power-consumption-and-performance-bottleneck-in-ai-data-centers-302960099.html",
      "date": "2026-12-08T22:00+08:00",
      "reported": "2026-12-08 22:00（原09:00 EST；近期补录）",
      "rank": 4,
      "tags": [
        "AI × 半导体"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f2",
      "showinwayId": "f2",
      "section": "fin",
      "title": "美股加息后震荡、收盘近乎持平",
      "fact": "美联社记录 12 月 9 日美股常规交易收盘，标普 500 报 7258.07，道指 50735.17，纳指 24063.38。标普盘中曾跌约 1.4%，收盘小幅上涨。",
      "analysis": "分析：关注后续通胀数据和收益率，而非仅以当日收盘判断风险偏好。",
      "source": "Associated Press",
      "url": "https://apnews.com/article/wall-street-stocks-dow-nasdaq-462bbf048c25bf89daa57e629a7ef3ca",
      "date": "2026-12-10T05:00+08:00",
      "reported": "2026-12-10 05:00（纽约常规收盘）",
      "rank": 2,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f3",
      "showinwayId": "f3",
      "section": "fin",
      "title": "新西兰央行加息25基点至3%",
      "fact": "新西兰储备银行宣布将官方现金利率上调 25 个基点至 3%。",
      "analysis": "分析：不将新西兰政策机械外推到其他经济体。",
      "source": "新西兰储备银行",
      "url": "https://www.rbnz.govt.nz/news-and-events/news/2026/12/ocr-increased-by-25-basis-points-to-3-percent",
      "date": "2026-12-09",
      "reported": "2026-12-09（新西兰央行发布日；无钟点）",
      "rank": 3,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f4",
      "showinwayId": "f4",
      "section": "fin",
      "title": "布伦特原油结算价跌至89.70美元",
      "fact": "据 PFL Petroleum 市场报告，12 月 9 日布伦特期货结算价每桶 89.70 美元，WTI 为 82.01 美元，分别下跌 1.05 美元和 0.28 美元。",
      "analysis": "分析：价格为当日结算而非实时行情，库存原因需以EIA后续修订核对。",
      "source": "PFL Petroleum",
      "url": "https://pflpetroleum.com/reports/petroleum-daily-report-12-9-2026/",
      "date": "2026-12-09",
      "reported": "2026-12-09（报告原站日期；无可靠钟点）",
      "rank": 4,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o1",
      "showinwayId": "o1",
      "section": "opt",
      "title": "液相阿秒干涉测得电子再碰撞",
      "fact": "Nature 论文利用双色场和溶质—溶剂谐波干涉，测量水、乙醇及水溶盐溶液中电子再碰撞的阿秒尺度时间信息。",
      "analysis": "分析：干涉解释依赖实验与模型假设，不能直接推广至所有溶质和反应。",
      "source": "Nature",
      "url": "https://www.nature.com/articles/s41586-026-11387-6",
      "date": "2026-12-09",
      "reported": "2026-12-09（期刊发表日；无钟点）",
      "rank": 1,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o2",
      "showinwayId": "o2",
      "section": "opt",
      "title": "双微梳实现可编程射频到光频合成",
      "fact": "Nature Communications 论文展示完全稳定的双微梳方案，构建相干射频至光频链接，支持可编程光频合成。",
      "analysis": "分析：目前核实论文摘要与发表日，量产、长期稳定性及实测极限不作外推。",
      "source": "Nature Communications",
      "url": "https://www.nature.com/articles/s41467-026-79360-5",
      "date": "2026-12-09",
      "reported": "2026-12-09（期刊发表日；无钟点）",
      "rank": 2,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o3",
      "showinwayId": "o3",
      "section": "opt",
      "title": "TaTe₂超快响应以电子失相干为主",
      "fact": "研究团队用时间及角分辨光电子谱测量低温 TaTe₂。近红外激发后能隙谱权重填充，能隙大小下降不超过 10%，作者将其归于电子加热引发的失相干。",
      "analysis": "分析：结论限定于所测低温相、激发强度和材料体系。",
      "source": "npj Quantum Materials",
      "url": "https://www.nature.com/articles/s41535-026-00948-7",
      "date": "2026-12-09",
      "reported": "2026-12-09（期刊发表日；无钟点）",
      "rank": 3,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o4",
      "showinwayId": "o4",
      "section": "opt",
      "title": "自由电子与其发射光子实现纠缠",
      "fact": "Nature Physics 论文报告在电子显微镜中使电子路径和所发光子的偏振形成双量子比特态。论文称，量子态层析得到的可分性判据违背超过 7 个标准差。",
      "analysis": "分析：属光—电子相互作用邻近研究，未声称已实现超快成像应用。",
      "source": "Nature Physics",
      "url": "https://www.nature.com/articles/s41567-026-03508-9",
      "date": "2026-12-09",
      "reported": "2026-12-09（期刊发表日；无钟点）",
      "rank": 4,
      "tags": [],
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-11": [
    {
      "id": "nv-hearing",
      "section": "semi",
      "title": "黄仁勋提出防止 AI 芯片转移的方案",
      "fact": "据 Axios 报道，英伟达首席执行官黄仁勋 12 月 10 日向美国众议院情报委员会说明防止芯片转移的方案，提议以租赁完整计算系统并保留所有权的方式加强管理。",
      "analysis": "方案能否实施取决于监管要求、客户安排和系统追踪方式。",
      "source": "Axios",
      "url": "https://www.axios.com/2026/12/10/nvidia-jensen-huang-congress-chip-diversion",
      "date": "2026-12-10",
      "reported": "美国 12 月 10 日报道",
      "rank": 1,
      "tags": [
        "AI 芯片"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "stock-selloff",
      "section": "fin",
      "title": "美股收低，标普 500 下跌 2.9%",
      "fact": "美联社报道，美国 12 月 10 日交易中标普 500 下跌 2.9%，道指下跌约 1500 点。美联储此前加息，并公布对未来利率路径的预测。",
      "analysis": "单日股指变化受到多种因素影响。后续可观察通胀数据、利率预期和市场广度。",
      "source": "美联社",
      "url": "https://apnews.com/article/2a6a615c765132b891b83eb692974919",
      "date": "2026-12-10",
      "reported": "美国 12 月 10 日交易日",
      "rank": 1,
      "tags": [
        "美股"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "peem-vortex",
      "section": "peem",
      "title": "干涉时间分辨 PEEM 成像片上等离激元涡旋",
      "fact": "研究团队通过干涉时间分辨 PEEM 直接成像片上合成的时空等离激元涡旋，并展示涡旋数量和位置控制。",
      "analysis": "这是实验研究，结合空间分辨图像与延迟扫描追踪近场演化。论文于 2026 年 6 月在线发表。",
      "source": "Physical Review Letters",
      "url": "https://doi.org/10.1103/db9j-jc1k",
      "date": "2026-06-26",
      "rank": 1,
      "tags": [
        "实验研究",
        "TR-PEEM",
        "等离激元"
      ]
    },
    {
      "id": "peem-moocl",
      "section": "peem",
      "title": "时间分辨 PEEM 追踪 MoOCl₂ 各向异性近场",
      "fact": "研究以时间分辨 PEEM 直接观察 MoOCl₂ 薄片中长程各向异性等离激元极化激元的空间传播。论文报告激光脉宽约 30 fs。",
      "analysis": "这是实验研究。论文在分析传播时主要采用时间零点之后至少 30 fs 的延迟，以减少泵浦探测脉冲重叠的影响。",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-70565-2",
      "date": "2026-03-13",
      "rank": 2,
      "tags": [
        "实验研究",
        "TR-PEEM",
        "近场"
      ]
    },
    {
      "id": "peem-nearfield",
      "section": "peem",
      "title": "弱扰动超限近场成像中的 PEEM 方法",
      "fact": "文章讨论利用高空间分辨率 PEEM 表征耦合纳米线间超限缝隙模式，以及从光电子图像获得近场信息的思路。",
      "analysis": "这是一篇研究评述，介绍既有实验及潜在方法方向。",
      "source": "Light: Science & Applications",
      "url": "https://doi.org/10.1038/s41377-025-02110-7",
      "date": "2026-01-03",
      "rank": 3,
      "tags": [
        "研究评述",
        "PEEM",
        "光学近场"
      ]
    },
    {
      "id": "space-proton-review",
      "section": "solar",
      "topic": "space",
      "title": "空间应用中质子辐照对单结钙钛矿电池的影响",
      "fact": "综述汇集质子辐照实验与模拟结果，讨论单结钙钛矿太阳电池不同器件层对空间相关辐照的响应。",
      "analysis": "论文为综述，不同研究的质子能量、注量、封装和恢复条件需要分别核对。",
      "source": "Solar Energy Materials and Solar Cells",
      "url": "https://doi.org/10.1016/j.solmat.2025.114015",
      "date": "2025-10-21",
      "rank": 1,
      "tags": [
        "综述",
        "质子辐照",
        "太空光伏"
      ]
    },
    {
      "id": "space-array-review",
      "section": "solar",
      "topic": "space",
      "title": "从完整叠层和阵列角度评估空间光伏",
      "fact": "综述评估钙钛矿叠层在空间辐照下的器件堆栈与阵列表现，并讨论子电池电流匹配和任务条件。",
      "analysis": "不同轨道、屏蔽和互连条件会影响阵列输出，评估不能只看吸收层的辐照表现。",
      "source": "Photovoltaics",
      "url": "https://doi.org/10.3390/photovoltaics1010002",
      "date": "2026-10-09",
      "rank": 2,
      "tags": [
        "综述",
        "太空光伏",
        "叠层"
      ]
    },
    {
      "id": "space-cspbi-model",
      "section": "solar",
      "topic": "space",
      "title": "多物理场模型研究质子作用下的 CsPbI₃ 电池",
      "fact": "研究建立多物理场框架，分析质子束与 CsPbI₃ 钙钛矿光伏器件的相互作用。",
      "analysis": "论文以模拟分析为主，结果需要结合采用的辐照输入与器件参数阅读。",
      "source": "Renewable Energy",
      "url": "https://doi.org/10.1016/j.renene.2025.124571",
      "date": "2025-10-04",
      "rank": 3,
      "tags": [
        "模拟研究",
        "质子辐照",
        "太空光伏"
      ]
    },
    {
      "id": "solar-supermolecular",
      "section": "solar",
      "topic": "devices",
      "title": "超分子稳定剂用于钙钛矿／有机叠层",
      "fact": "研究分析宽带隙钙钛矿子电池在光热应力下的卤素相分离，并探索超分子稳定策略对叠层稳定性的影响。",
      "analysis": "这是器件实验研究。评估运行寿命需要结合光照、温度和效率保持率的具体测试条件。",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.75558",
      "date": "2026-10-29",
      "rank": 1,
      "tags": [
        "实验研究",
        "钙钛矿／有机叠层"
      ]
    },
    {
      "id": "solar-transform",
      "section": "solar",
      "topic": "devices",
      "title": "可光转化稳定剂改善钙钛矿／有机叠层",
      "fact": "研究探索可光转化稳定剂，以应对宽带隙混合卤素钙钛矿在光照下的卤素组分不均及相分离。",
      "analysis": "这是叠层器件研究。比较稳定性应对照光照与温度、器件面积以及效率测量口径。",
      "source": "Nature",
      "url": "https://doi.org/10.1038/s41586-026-10869-x",
      "date": "2026-07-13",
      "rank": 2,
      "tags": [
        "实验研究",
        "钙钛矿／有机叠层"
      ]
    },
    {
      "id": "solar-dipole",
      "section": "solar",
      "topic": "devices",
      "title": "调控界面层与偶极用于钙钛矿／有机叠层",
      "fact": "研究通过自组装分子与 BiOCl 界面层调控钙钛矿／有机叠层，报告最高器件效率 28.14%，认证效率 27.84%。",
      "analysis": "实验器件效率与认证稳态输出应按各自的测试条件比较。",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-76786-9",
      "date": "2026-08-12",
      "rank": 3,
      "tags": [
        "实验研究",
        "钙钛矿／有机叠层"
      ]
    }
  ],
  "2026-12-12": [
    {
      "id": "ai-safeguards",
      "section": "ai",
      "title": "美国国会讨论 AI 相关保障措施",
      "fact": "Axios 报道，两党推动的 AI 保障措施在国会立法过程中遇到阻力。",
      "analysis": "相关措施是否进入正式立法仍需跟踪委员会及国会进程。",
      "source": "Axios",
      "url": "https://www.axios.com/2026/12/11/bipartisan-ai-safeguards-jammed-by-congress",
      "date": "2026-12-11",
      "reported": "美国 12 月 11 日报道",
      "rank": 1,
      "tags": [
        "AI 政策"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "market-friday",
      "section": "fin",
      "title": "美股在前日大跌后趋稳",
      "fact": "美联社报道，美国 12 月 11 日市场在前一交易日大幅下跌后趋稳，油价回落与部分 AI 数据中心相关股票止跌为市场提供支撑。",
      "analysis": "观察后续交易时，应结合指数收盘值、行业涨跌及油价变化。",
      "source": "美联社",
      "url": "https://apnews.com/article/33be69a04075b597a0b49321d8698ea1",
      "date": "2026-12-11",
      "reported": "美国 12 月 11 日交易日",
      "rank": 1,
      "tags": [
        "美股"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-spin",
      "section": "opt",
      "title": "研究比较反铁磁序的激光驱动超快自旋动力学",
      "fact": "中国科学院合肥物质科学研究院供稿介绍，研究团队通过超快激光测量比较不同反铁磁序的自旋动力学。",
      "analysis": "新闻介绍研究方向，具体时间尺度与材料条件请对照原论文。",
      "source": "Phys.org／中国科学院",
      "url": "https://phys.org/news/2026-12-antiferromagnetic-distinct-ultrafast-dynamics-laser.html",
      "date": "2026-12-11",
      "reported": "2026 年 12 月 11 日新闻",
      "rank": 1,
      "tags": [
        "超快磁学"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "peem-ferro",
      "section": "peem",
      "title": "工作态激光 PEEM 观察铁电器件的极化与击穿对比",
      "fact": "研究将激光 PEEM 与交流、直流电学表征结合，观察铁电器件中的极化对比和击穿区域。",
      "analysis": "该仪器研究关注电学工作状态与局域成像的对应关系。论文首次在线日期为 2025 年 8 月。",
      "source": "Ultramicroscopy",
      "url": "https://doi.org/10.1016/j.ultramic.2025.114221",
      "date": "2025-08-11",
      "rank": 1,
      "tags": [
        "仪器研究",
        "工作态 PEEM",
        "铁电"
      ]
    },
    {
      "id": "peem-cuo",
      "section": "peem",
      "title": "用 PEEM／LEEM 观察 CuO 薄层对铜表面电子发射的影响",
      "fact": "研究采用电子发射显微方法，分析 CuO／Cu 表面电子发射。作者区分局部高强度热点与较大范围的发射成分。",
      "analysis": "这是材料表面实验，局部热点可能涉及表面缺陷与场增强，应结合结构表征判断。",
      "source": "Plasmonics",
      "url": "https://doi.org/10.1007/s11468-026-03378-0",
      "date": "2026-05-28",
      "rank": 2,
      "tags": [
        "实验研究",
        "PEEM",
        "表面发射"
      ]
    },
    {
      "id": "peem-2d-review",
      "section": "peem",
      "title": "二维材料中 PEEM 成像与超快载流子动力学",
      "fact": "研究评述介绍 PEEM 如何表征二维材料的局域电子性质，并以飞秒时间尺度跟踪电子和空穴动力学。",
      "analysis": "这是研究评述，覆盖静态与时间分辨成像，具体分辨率取决于仪器和测量条件。",
      "source": "Nature Reviews Physics",
      "url": "https://doi.org/10.1038/s42254-025-00867-9",
      "date": "2025-08-11",
      "rank": 3,
      "tags": [
        "研究评述",
        "二维材料",
        "PEEM"
      ]
    },
    {
      "id": "space-proton-model",
      "section": "solar",
      "topic": "space",
      "title": "用动力学模型比较两种钙钛矿器件的质子辐照响应",
      "fact": "研究利用电流连续性与速率方程，模拟两种钙钛矿电池在质子辐照诱发缺陷下的性能变化。",
      "analysis": "这是模型研究，结果依赖缺陷生成率和器件参数，需与相应辐照实验比较。",
      "source": "Journal of Materials Engineering and Performance",
      "url": "https://doi.org/10.1007/s11665-026-14029-0",
      "date": "2026-04-30",
      "rank": 1,
      "tags": [
        "模拟研究",
        "太空光伏",
        "质子辐照"
      ]
    },
    {
      "id": "space-tin-model",
      "section": "solar",
      "topic": "space",
      "title": "多尺度模拟无铅锡基钙钛矿在空间辐照下的表现",
      "fact": "研究使用多尺度模拟分析 MASnI₃ 与 CsSnI₃ 基电池，并采用 SCAPS-1D 分析其光电性质。",
      "analysis": "论文为模拟研究，材料参数和空间辐照假设会影响所得器件表现。",
      "source": "Nanoscale",
      "url": "https://doi.org/10.1039/d5nr03859f",
      "date": "2026-02-17",
      "rank": 2,
      "tags": [
        "模拟研究",
        "太空光伏",
        "锡基钙钛矿"
      ]
    },
    {
      "id": "space-decay",
      "section": "solar",
      "topic": "space",
      "title": "模型研究空间辐照环境中的钙钛矿电池性能衰减",
      "fact": "论文对钙钛矿太阳电池在空间相关辐照环境下的性能耐受性进行理论分析。",
      "analysis": "这是理论研究，对具体器件与任务的预测需结合实际粒子谱、屏蔽和运行条件验证。",
      "source": "International Journal of Energy and Environmental Engineering",
      "url": "https://doi.org/10.1007/s44291-026-00194-y",
      "date": "2026-03-15",
      "rank": 3,
      "tags": [
        "理论研究",
        "太空光伏",
        "辐照"
      ]
    },
    {
      "id": "solar-slot-die",
      "section": "solar",
      "topic": "devices",
      "title": "空气环境狭缝涂布全无机钙钛矿薄膜",
      "fact": "研究讨论在空气环境下以狭缝涂布制备全无机钙钛矿薄膜，以及干燥、表面处理和器件性能。",
      "analysis": "实验关注可放大成膜。比较器件表现时需同时给出涂布环境、有效面积与测试条件。",
      "source": "ACS Applied Materials & Interfaces",
      "url": "https://doi.org/10.1021/acsami.6c13543",
      "date": "2026-11-19",
      "rank": 1,
      "tags": [
        "实验研究",
        "狭缝涂布",
        "全无机"
      ]
    },
    {
      "id": "solar-pbi",
      "section": "solar",
      "topic": "devices",
      "title": "调控 PbI₂ 生长改善钙钛矿电池与微型模组",
      "fact": "研究利用 PbI₂ 均匀生长调节钙钛矿薄膜，比较实验室电池与微型模组的器件表现。",
      "analysis": "这是器件实验，放大后应分别核对有效面积、互连和稳定性。",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-79173-6",
      "date": "2026-10-31",
      "rank": 2,
      "tags": [
        "实验研究",
        "单结",
        "微型模组"
      ]
    },
    {
      "id": "solar-robot",
      "section": "solar",
      "topic": "devices",
      "title": "自动化平台记录钙钛矿薄膜制备与结晶",
      "fact": "研究采用环境可控的机器人制膜平台，并结合高分辨率数据采集与机器学习分析钙钛矿薄膜的形成。",
      "analysis": "该实验方法研究有助于比较加工条件与结晶过程，具体设备能力与材料适用范围需按论文条件评估。",
      "source": "ACS Nano",
      "url": "https://doi.org/10.1021/acsnano.6c11386",
      "date": "2026-10-27",
      "rank": 3,
      "tags": [
        "实验研究",
        "自动化制膜",
        "机器学习"
      ]
    }
  ],
  "2026-12-13": [
    {
      "id": "ai1",
      "showinwayId": "ai1",
      "section": "ai",
      "title": "GPT-6.3 Astra 发布，API 增加视频理解能力",
      "fact": "OpenAI 于 12 月 11 日介绍 GPT-6.3 Astra，展示编程、视觉设计及分析任务，并在 API 中提供视频理解和持续推理功能。",
      "analysis": "企业可以用同一批实际任务比较新旧版本的完成率、耗时与人工干预次数。",
      "source": "OpenAI",
      "url": "https://openai.com/index/introducing-gpt-6-3-astra/",
      "date": "2026-12-11",
      "reported": "2026-12-11（原发布日；无钟点）",
      "rank": 1,
      "tags": [
        "OpenAI"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai2",
      "showinwayId": "ai2",
      "section": "ai",
      "title": "Anthropic 调整自动化研发风险评估",
      "fact": "Anthropic 在 12 月 10 日的报告中把自动化 AI 研发引发灾难性风险的评级从“低”改为“不确定”，认为目前评为中或高仍会夸大风险。",
      "analysis": "模型失窃的潜在后果是此次调整的原因之一，值得跟踪外部审查如何评估安全措施。",
      "source": "Anthropic",
      "url": "https://www.anthropic.com/responsible-scaling-policy",
      "date": "2026-12-10",
      "reported": "2026-12-10（原发布日；无钟点）",
      "rank": 2,
      "tags": [
        "Anthropic"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-research-pace",
      "showinwayId": "ai3",
      "section": "ai",
      "title": "自动化研究加快 AI 模型迭代节奏",
      "fact": "Axios 梳理 OpenAI 和 Anthropic 公告发现，两家公司发布模型的间隔从数月缩至数周。统计包括同系列的不同档位。",
      "analysis": "要评估自动化研究究竟节省了多少时间，还需区分新架构发布与同系列扩充。",
      "source": "Axios",
      "url": "https://www.axios.com/2026/12/12/ai-models-pace-pinpoint",
      "date": "2026-12-12",
      "reported": "2026-12-12（原发布日；无钟点）",
      "rank": 3,
      "tags": [
        "Axios"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s1",
      "showinwayId": "s1",
      "section": "semi",
      "title": "英伟达考虑向区域云服务商出租算力设备",
      "fact": "TrendForce 转引《金融时报》称，英伟达正考虑让部分区域云厂商租用下一代 AI 系统，以便追踪设备流向。方案尚未确定。",
      "analysis": "若采用租赁，设备残值风险由谁承担将取决于合同条款。",
      "source": "Financial Times（经TrendForce News）",
      "url": "https://www.trendforce.com/news/2026/12/11/news-nvidia-eyes-shift-to-ai-hardware-rentals-for-regional-clouds-whats-at-stake-for-neoclouds-and-team-green/",
      "date": "2026-12-11",
      "reported": "2026-12-11（原发布日；无钟点）",
      "rank": 1,
      "tags": [
        "Financial Times（经TrendForce News）"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s2",
      "showinwayId": "s2",
      "section": "semi",
      "title": "美国 ITC 对存储芯片及下游产品立案",
      "fact": "美国国际贸易委员会于 12 月 8 日启动 337 调查，涉及 DRAM、NAND 及采用这些芯片的产品，涉及企业包括金士顿和联想。",
      "analysis": "立案阶段尚无侵权裁定，后续要看初裁涉及哪些型号及是否发布排除令。",
      "source": "美国国际贸易委员会",
      "url": "https://www.usitc.gov/secretary/fed_reg_notices/337/337_1529_notice12082026sgl.pdf",
      "date": "2026-12-11",
      "reported": "2026-12-11（原发布日；无钟点）",
      "rank": 2,
      "tags": [
        "美国国际贸易委员会"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s3",
      "showinwayId": "s3",
      "section": "semi",
      "title": "闪迪预计明年消费级 NAND 需求难增长",
      "fact": "据 TrendForce 报道，闪迪管理层在 12 月 10 日表示，近两三个月消费设备需求低于预期，预计 2027 年消费级 NAND 的比特需求持平或小幅收缩。",
      "analysis": "渠道库存消化速度将影响一季度采购，这一预测仅覆盖消费市场。",
      "source": "SanDisk（经TrendForce News）",
      "url": "https://www.trendforce.com/news/2026/12/11/news-sandisk-flags-softer-consumer-demand-over-past-2-3-months-sees-flat-to-slightly-lower-bit-demand-in-2027/",
      "date": "2026-12-11",
      "reported": "2026-12-11（原发布日；无钟点）",
      "rank": 3,
      "tags": [
        "SanDisk（经TrendForce News）"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s4",
      "showinwayId": "s4",
      "section": "semi",
      "title": "英特尔槟城 PG18 厂拟于 1 月启用",
      "fact": "据 TrendForce 报道，英特尔马来西亚槟城先进封装基地接近竣工，PG18 计划于 2027 年 1 月启用，首个 EMIB-T 客户项目已流片。",
      "analysis": "从流片到批量交付还有验证环节，实际供给取决于良率及产能爬坡。",
      "source": "Intel（经TrendForce News）",
      "url": "https://www.trendforce.com/news/2026/12/11/news-intel-sets-january-opening-for-penang-plant-inside-its-global-advanced-packaging-push/",
      "date": "2026-12-11",
      "reported": "2026-12-11（原发布日；无钟点）",
      "rank": 4,
      "tags": [
        "Intel（经TrendForce News）"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f1",
      "showinwayId": "f1",
      "section": "fin",
      "title": "标普周五回升，全周仍跌约 3.2%",
      "fact": "据美联社，12 月 11 日纳指涨约 1.1%，标普 500 涨约 0.3%，道指跌约 0.3%。标普当周累计下跌约 3.2%。",
      "analysis": "三大指数走势分化，观察反弹能否从科技股扩展到更多行业。",
      "source": "美联社",
      "url": "https://apnews.com/article/wall-street-stocks-dow-nasdaq-33be69a04075b597a0b49321d8698ea1",
      "date": "2026-12-12",
      "reported": "2026-12-12（原发布日；无钟点）",
      "rank": 1,
      "tags": [
        "美联社"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f2",
      "showinwayId": "f2",
      "section": "fin",
      "title": "布伦特跌至 84.77 美元，美国航空股上扬",
      "fact": "美联社报道，12 月 11 日布伦特原油每桶价格下跌约 6%，收至 84.77 美元。美联航和美国航空股价分别上涨 10.8% 和 9.3%。",
      "analysis": "原油降价能在多大程度上降低实际成本，取决于航油价格和各公司的套期保值安排。",
      "source": "美联社",
      "url": "https://apnews.com/article/stocks-markets-inflation-nvidia-oil-rates-c7c4583ff8491399ed73805531756146",
      "date": "2026-12-12",
      "reported": "2026-12-12（原发布日；无钟点）",
      "rank": 2,
      "tags": [
        "美联社"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f3",
      "showinwayId": "f3",
      "section": "fin",
      "title": "美元与美债收益率回落，金价反弹",
      "fact": "路透社报道，12 月 11 日 19:03 UTC，现货金报每盎司约 3726.90 美元。美元和美债收益率下行之际，黄金收复部分失地，当时预计全周仍跌约 1.7%。",
      "analysis": "判断反弹能否持续，可以结合下周通胀数据与实际利率变化。",
      "source": "Reuters（经MarketScreener）",
      "url": "https://in.marketscreener.com/news/gold-rebounds-as-dollar-treasury-yields-retreat-on-track-for-weekly-loss-ce7850d8d08af220",
      "date": "2026-12-12",
      "reported": "2026-12-12（原发布日；无钟点）",
      "rank": 3,
      "tags": [
        "Reuters（经MarketScreener）"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f4",
      "showinwayId": "f4",
      "section": "fin",
      "title": "比特币会否连跌十周仍待收盘确认",
      "fact": "据 CoinDesk 12 月 11 日报道，比特币已连跌九周。若 13 日周线收在 46492 美元以下，跌势将延续至第十周。",
      "analysis": "截至截稿，周线尚未收盘，盘中价格只能用于跟踪这一条件。",
      "source": "CoinDesk",
      "url": "https://www.coindesk.com/markets/2026/12/11/bitcoin-nears-record-losing-streak-as-quantum-computing-ai-selloff-weigh-on-crypto",
      "date": "2026-12-11",
      "reported": "2026-12-11（原发布日；无钟点）",
      "rank": 4,
      "tags": [
        "CoinDesk"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o1",
      "showinwayId": "o1",
      "section": "opt",
      "title": "飞秒激光以千赫兹帧率记录湍流混合",
      "fact": "据 Applied Optics 12 月 11 日预刊摘要，研究人员用飞秒光学参量放大器激发氙的双光子荧光，以 1 kHz 重复频率逐脉冲成像，测量湍流射流中的混合分数。",
      "analysis": "飞秒指激发脉宽，连续两帧间隔为 1 毫秒。可分辨的流动变化还取决于采样频率。",
      "source": "Applied Optics预刊",
      "url": "https://opg.optica.org/ao/upcoming_pdf.cfm?id=610728",
      "date": "2026-12-11",
      "reported": "2026-12-11（原发布日；无钟点）",
      "rank": 1,
      "tags": [
        "Applied Optics预刊"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o2",
      "showinwayId": "o2",
      "section": "opt",
      "title": "局部扰动如何改变光子时间晶体的动量带隙",
      "fact": "Photonics Research 12 月 11 日预刊摘要介绍了一项理论研究。模型预测，非线性光子时间晶体受到局部扰动后，动量带隙可能短暂地呈现呼吸式变化。",
      "analysis": "实验验证需区分扰动触发的带隙演化和调制噪声。",
      "source": "Photonics Research预刊",
      "url": "https://opg.optica.org/prj/upcoming_pdf.cfm?id=609453",
      "date": "2026-12-11",
      "reported": "2026-12-11（原发布日；无钟点）",
      "rank": 2,
      "tags": [
        "Photonics Research预刊"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o3",
      "showinwayId": "o3",
      "section": "opt",
      "title": "腔内锁模产生 2 微米飞秒光学涡旋",
      "fact": "近期补录。Photonics Research 12 月 8 日预刊摘要报告，研究人员结合非共线泵浦与环形泵浦，在锁模腔内获得脉宽小于 200 fs 的 2 微米波段涡旋光。",
      "analysis": "与腔外转换方案比较时，可在相同输出功率下测量模式纯度与长期稳定性。",
      "source": "Photonics Research预刊",
      "url": "https://opg.optica.org/prj/upcoming_pdf.cfm?id=619380",
      "date": "2026-12-08",
      "reported": "2026-12-08（原发布日；无钟点）",
      "rank": 3,
      "tags": [
        "Photonics Research预刊"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "peem-dark",
      "section": "peem",
      "title": "暗场紫外 PEEM 增强铁表面的磁圆二色性对比",
      "fact": "研究将暗场 PEEM 用于阈值光电子发射，在 Fe(001) 表面得到约一个数量级的磁圆二色性对比增强。",
      "analysis": "这是实验研究，采用紫外激发与暗场成像。论文讨论这一方法用于未来飞秒激光成像的潜力。",
      "source": "Physical Review B",
      "url": "https://doi.org/10.1103/klc4-lk7g",
      "date": "2025-08-04",
      "rank": 1,
      "tags": [
        "实验研究",
        "暗场 PEEM",
        "磁圆二色性"
      ]
    },
    {
      "id": "peem-ssrf",
      "section": "peem",
      "title": "上海同步辐射装置的能量同步 XAS-PEEM",
      "fact": "研究在铁吸收边附近以 0.2 eV 步长扫描 Ni₈₀Fe₂₀ 纳米圆盘，并结合 PEEM 图像与局域 X 射线吸收谱观察磁畴。",
      "analysis": "这是仪器与方法研究。不同光子能量下的磁对比应结合局域吸收谱和偏振条件解读。",
      "source": "Journal of Synchrotron Radiation",
      "url": "https://doi.org/10.1107/S1600577525007519",
      "date": "2025-09-10",
      "rank": 2,
      "tags": [
        "仪器研究",
        "XAS-PEEM",
        "磁畴"
      ]
    },
    {
      "id": "peem-fgt",
      "section": "peem",
      "title": "XMCD-PEEM 显示 Fe₅₋ₓGeTe₂ 薄片内磁各向异性差异",
      "fact": "研究在 110 K 对氮化硼保护的 Fe₅₋ₓGeTe₂ 薄片进行 XMCD-PEEM 成像，观察到面外磁化占主导与面内分量占主导的不同区域。",
      "analysis": "这是实验研究。作者讨论局域化学不均匀性可能导致磁各向异性变化。",
      "source": "ACS Nano",
      "url": "https://doi.org/10.1021/acsnano.5c07836",
      "date": "2025-07-07",
      "rank": 3,
      "tags": [
        "实验研究",
        "XMCD-PEEM",
        "磁畴"
      ]
    },
    {
      "id": "space-barrier",
      "section": "solar",
      "topic": "space",
      "title": "阻隔层减缓质子辐照后钙钛矿器件的挥发损失",
      "fact": "研究讨论在质子照射损伤后使用阻隔层抑制钙钛矿有机组分逸出，以改善器件恢复和稳定性。",
      "analysis": "这是空间辐照相关研究。屏障对不同质子能量的作用与其防止挥发的作用需要分别评价。",
      "source": "ACS Energy Letters",
      "url": "https://doi.org/10.1021/acsenergylett.6c00885",
      "date": "2026-07-30",
      "rank": 1,
      "tags": [
        "研究论文",
        "太空光伏",
        "质子辐照"
      ]
    },
    {
      "id": "space-mitigation",
      "section": "solar",
      "topic": "space",
      "title": "验证质子非电离损伤并比较防护层",
      "fact": "研究通过质子辐照和结构表征检验钙钛矿太阳电池的非电离损伤，并讨论 Parylene-C 涂层的防护作用。",
      "analysis": "论文比较不同涂层厚度，质子穿透深度与涂层厚度共同影响防护效果。",
      "source": "Advanced Energy Materials",
      "url": "https://doi.org/10.1002/aenm.71207",
      "date": "2026-06-17",
      "rank": 2,
      "tags": [
        "研究论文",
        "太空光伏",
        "质子辐照"
      ]
    },
    {
      "id": "space-2d",
      "section": "solar",
      "topic": "space",
      "title": "模拟二维 Dion–Jacobson 电池在低轨温度与辐照下的表现",
      "fact": "研究利用一维电池模拟及轨道辐射谱计算，评估二维 Dion–Jacobson 钙钛矿器件。模型还分析 20 微米玻璃层对 1 MeV 质子的屏蔽作用。",
      "analysis": "这是模拟研究，论文中的效率和屏蔽结果依赖模型与输入条件。",
      "source": "Materials Today Physics",
      "url": "https://doi.org/10.1016/j.mtphys.2026.102179",
      "date": "2026-07-28",
      "rank": 3,
      "tags": [
        "模拟研究",
        "太空光伏",
        "二维钙钛矿"
      ]
    },
    {
      "id": "solar-anion",
      "section": "solar",
      "topic": "devices",
      "title": "动态阴离子调控用于钙钛矿／硅叠层",
      "fact": "研究通过含动态无序阴离子的钙钛矿衍生物调节结晶和异质结形成，应用于单结和钙钛矿／硅叠层器件。",
      "analysis": "器件实验的单结与叠层结果应分别结合面积和认证口径比较。",
      "source": "Nature Synthesis",
      "url": "https://doi.org/10.1038/s44160-026-01111-7",
      "date": "2026-07-09",
      "rank": 1,
      "tags": [
        "实验研究",
        "单结",
        "钙钛矿／硅叠层"
      ]
    },
    {
      "id": "solar-phase",
      "section": "solar",
      "topic": "devices",
      "title": "调节二维中间相，改善钙钛矿异质结",
      "fact": "研究通过原位调控二维中间相影响甲脒基钙钛矿相转化，并改善埋底界面能级与器件稳定性。",
      "analysis": "这是器件实验研究，需对照薄膜结构、器件面积及稳定性测试条件。",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-79294-y",
      "date": "2026-11-24",
      "rank": 2,
      "tags": [
        "实验研究",
        "单结",
        "埋底界面"
      ]
    },
    {
      "id": "solar-mechanics",
      "section": "solar",
      "topic": "devices",
      "title": "加强界面以缓解钙钛矿器件机械失配",
      "fact": "论文研究通过界面强化缓解钙钛矿电池材料之间的机械失配。器件在日夜循环最大功率点跟踪 1056 小时后保持初始效率的 90% 以上。",
      "analysis": "这是器件实验。测试中的光照和温度循环条件应与其他寿命报告分别核对。",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-79172-7",
      "date": "2026-10-30",
      "rank": 3,
      "tags": [
        "实验研究",
        "单结",
        "稳定性"
      ]
    }
  ],
  "2026-12-14": [
    {
      "id": "ai1",
      "showinwayId": "ai1",
      "section": "ai",
      "title": "Azure 多地服务中断，微软排查主机代理",
      "fact": "据澎湃新闻上午报道，北京时间 1:30 左右起，Azure 在六大洲的基础设施受到影响，涉及虚拟机、数据库、备份等至少 12 项服务。报道时故障已持续超过 8 小时。微软初步发现主机代理 RDAgent 有内存损坏迹象，尚无证据指向网络攻击。",
      "analysis": "软件或配置变更仍是调查方向。若主服务与备份依赖同一组件，跨区部署也可能同时受影响。",
      "source": "澎湃新闻",
      "url": "https://www.thepaper.cn/newsDetail_forward_34693339",
      "date": "2026-12-14",
      "reported": "2026-12-14（北京时间10:27发布）",
      "rank": 1,
      "tags": [
        "AI × 半导体"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai2",
      "showinwayId": "ai2",
      "section": "ai",
      "title": "阿莫代伊谈模型发布的安全门槛",
      "fact": "界面新闻转述 13 日播出的采访。Anthropic 首席执行官阿莫代伊表示，公司会例行评估模型的能力和行为。公司近期报告认为，系统偏离人类意图并造成灾难性后果的风险较 8 月有所上升，总体仍低。",
      "analysis": "评估特定模型是否可以发布与预测长期风险是两个问题。值得关注公司会依据哪些测试结果推迟发布。",
      "source": "界面新闻",
      "url": "https://www.jiemian.com/article/15442923.html",
      "date": "2026-12-14",
      "reported": "2026-12-14（北京时间10:15发布）",
      "rank": 2,
      "tags": [],
      "opinions": [
        {
          "who": "达里奥·阿莫代伊（Anthropic PBC 首席执行官）",
          "when": "当地时间2026年12月13日（界面新闻12月14日转述）",
          "quote": "目前没有模型被公司判断为危险或不可预测到必须停止发布。他也不赞同以单一概率量化未来十年的极端风险。",
          "url": "https://www.jiemian.com/article/15442923.html"
        }
      ],
      "moreSources": [
        {
          "name": "智通财经",
          "url": "https://cn.investing.com/news/stock-market-news/article-3712457"
        }
      ]
    },
    {
      "id": "ai3",
      "showinwayId": "ai3",
      "section": "ai",
      "title": "OpenAI 数学手稿引发对形式验证与可读性的讨论",
      "fact": "据 The Decoder，OpenAI 公布 12 篇数学手稿，其中包括约 150 页的扩展黎曼猜想证明提案。麻省理工学院数学家 Andrew Sutherland 报告称，相关证明通过 Lean 形式化检查，同行评审仍在等待中。",
      "analysis": "数学家还需核对形式化命题是否准确对应原问题，并解释证明中的关键构造。",
      "source": "The Decoder",
      "url": "https://the-decoder.com/math-professor-calls-openais-new-extended-riemann-hypothesis-proof-a-psychedelic-dream-conjured-up-by-a-superhuman-ai/",
      "date": "2026-12-13",
      "reported": "2026-12-13（原发布日；无钟点）",
      "rank": 3,
      "tags": [],
      "opinions": [
        {
          "who": "Abhishek Saha（数学教授，据The Decoder引述）",
          "when": "2026年12月13日（The Decoder报道）",
          "quote": "他认为证明文本极难阅读，推理方式与人类数学家熟悉的写法相距甚远。",
          "url": "https://the-decoder.com/math-professor-calls-openais-new-extended-riemann-hypothesis-proof-a-psychedelic-dream-conjured-up-by-a-superhuman-ai/"
        }
      ],
      "moreSources": []
    },
    {
      "id": "ai4",
      "showinwayId": "ai4",
      "section": "ai",
      "title": "智能体每周用量在 OpenRouter 样本中已超人工用户八倍",
      "fact": "东方财富转述马斯克 11 日引用的 a16z 统计。截至 11 月 30 日，OpenRouter 上智能体类密钥一周消耗约 203 万亿个 token，人工用户类密钥约 24.4 万亿个。",
      "analysis": "按密钥分类无法完全分辨背后的使用者。平台样本也不足以推算整个行业的调用量。",
      "source": "东方财富",
      "url": "https://finance.eastmoney.com/news/1353,202612133954365522.html",
      "date": "2026-12-14",
      "reported": "2026-12-14（北京时间06:00发布）",
      "rank": 4,
      "tags": [
        "AI × 半导体"
      ],
      "opinions": [
        {
          "who": "埃隆·马斯克（据东方财富转引其X发文）",
          "when": "美东时间2026年12月11日（东方财富12月14日早餐转述）",
          "quote": "他预测两三年内智能体消耗的 token 数量可能达到人工用户的一千倍。",
          "url": "https://finance.eastmoney.com/news/1353,202612133954365522.html"
        }
      ],
      "moreSources": []
    },
    {
      "id": "ai5",
      "showinwayId": "ai5",
      "section": "ai",
      "title": "Claude 用户自发反馈揭示对过度依赖的担忧",
      "fact": "The Decoder 报道，Anthropic 分析了 180 个国家 490074 名用户的反馈。主动谈到依赖的 215038 人中，30% 只在自己身上看到迹象，22% 只在别人身上看到，10% 两者都有，38% 担心今后出现。",
      "analysis": "观察到迹象的 62% 以主动提及依赖的人为分母。自愿反馈存在选择偏差，无法据此估计全体用户的发生率。",
      "source": "The Decoder",
      "url": "https://the-decoder.com/people-worry-theyll-forget-how-to-think-for-themselves-anthropic-survey-finds/",
      "date": "2026-12-13",
      "reported": "2026-12-13（原发布日；无钟点）",
      "rank": 5,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s1",
      "showinwayId": "s1",
      "section": "semi",
      "title": "中国 NAND 晶圆合约价出现下行压力",
      "fact": "据 DIGITIMES 公开导语及周报，国内 NAND 市场在持续约一年上涨后出现现货抛售，本季度晶圆合约价可能下跌约 10%，长江存储面临压力。",
      "analysis": "预测跌幅仍待成交验证。可对照晶圆合约价与现货库存，判断降价是否持续。",
      "source": "DIGITIMES",
      "url": "https://www.digitimes.com/news/a20261214PD205/nand-ymtc-nand-flash-sales-wafer.html",
      "date": "2026-12-14",
      "reported": "2026-12-14（台北时间10:26）",
      "rank": 1,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s2",
      "showinwayId": "s2",
      "section": "semi",
      "title": "长鑫 HBM3E 初期良率据报约四成",
      "fact": "DIGITIMES 周报援引 7 日报道，长鑫存储于 11 月量产 HBM3E，初期良率约 40%，高于此前估计的 20% 至 30%。报道给出的三星与 SK 海力士当前估值约为 70%。",
      "analysis": "厂商处在不同量产阶段。实际可交付数量还受封装产能和客户验证进度影响。",
      "source": "DIGITIMES",
      "url": "https://www.digitimes.com/news/a20261214VL200/weekly-news-roundup-nvidia-samsung-tsmc-competition.html",
      "date": "2026-12-14",
      "reported": "2026-12-14（台北时间09:19综述；原报道12月7日）",
      "rank": 2,
      "tags": [
        "AI × 半导体"
      ],
      "opinions": [
        {
          "quote": "预计到 2027 年第二季度，长鑫 HBM3E 良率可能达到 50% 至 70%。",
          "url": "https://www.digitimes.com/news/a20261214VL200/weekly-news-roundup-nvidia-samsung-tsmc-competition.html",
          "who": "摩根士丹利（DIGITIMES 转述）"
        }
      ],
      "moreSources": []
    },
    {
      "id": "s3",
      "showinwayId": "s3",
      "section": "semi",
      "title": "NAND 设计技术出口限制仍待确认",
      "fact": "DIGITIMES 周报回顾 9 日报道，中国据称在考虑限制部分晶圆键合设计技术出口，门槛可能涉及密度或输入输出性能。报道指涉及技术授权的韩国厂商可能受影响，成品 NAND 和 SSD 不在所述范围内。",
      "analysis": "拟议内容尚未获官方确认，应区分现有技术转让登记要求与新增限制。",
      "source": "DIGITIMES",
      "url": "https://www.digitimes.com/news/a20261214VL200/weekly-news-roundup-nvidia-samsung-tsmc-competition.html",
      "date": "2026-12-14",
      "reported": "2026-12-14（台北时间09:19综述；原报道12月9日）",
      "rank": 3,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s4",
      "showinwayId": "s4",
      "section": "semi",
      "title": "希捷称采购订单覆盖未来四个季度",
      "fact": "DIGITIMES 周报转述 10 日的管理层发言。希捷预计未来两三年按存储容量计的出货量年增约 25%，热辅助磁记录产品占数据中心出货容量的比重有望从约一半升至八成。",
      "analysis": "产能、电子元件和内存成本将影响订单兑现。容量增速还受到单盘容量提高的推动。",
      "source": "DIGITIMES",
      "url": "https://www.digitimes.com/news/a20261214VL200/weekly-news-roundup-nvidia-samsung-tsmc-competition.html",
      "date": "2026-12-14",
      "reported": "2026-12-14（台北时间09:19综述；原报道12月10日）",
      "rank": 4,
      "tags": [],
      "opinions": [
        {
          "who": "Gianluca Romano（希捷首席财务官）",
          "when": "2026年12月10日管理层会议（DIGITIMES 12月14日综述转引）",
          "quote": "未来四个季度订单的交期、数量与定价已经明确，迄今试探性提价仍未触及需求上限。",
          "url": "https://www.digitimes.com/news/a20261214VL200/weekly-news-roundup-nvidia-samsung-tsmc-competition.html"
        }
      ],
      "moreSources": []
    },
    {
      "id": "s5",
      "showinwayId": "s5",
      "section": "semi",
      "title": "华为披露昇腾年发货量突破百万",
      "fact": "东方财富援引 12 日公布的供应伙伴大会致辞，徐直军预计华为全年经营规模有望超过一万亿元人民币，并称昇腾今年发货量已超过百万，供应能力仍制约增长。",
      "analysis": "发货数据未分别列明芯片、模组和服务器数量，不能据此直接推算芯片销量。",
      "source": "东方财富",
      "url": "https://finance.eastmoney.com/news/1353,202612133954365522.html",
      "date": "2026-12-14",
      "reported": "2026-12-14（北京时间06:00发布；致辞12月12日公布）",
      "rank": 5,
      "tags": [
        "AI × 半导体"
      ],
      "opinions": [
        {
          "quote": "他预计昇腾未来五年有望增长十倍，芯片算力可能接近每年翻倍。",
          "url": "https://finance.eastmoney.com/news/1353,202612133954365522.html",
          "who": "徐直军（华为轮值董事长，东方财富转述）"
        }
      ],
      "moreSources": []
    },
    {
      "id": "s6",
      "showinwayId": "s6",
      "section": "semi",
      "title": "张忠谋称亚利桑那工厂生产成本差距缩小",
      "fact": "DIGITIMES 周报援引 10 日访谈，台积电向美国、日本和德国扩展产能的同时，仍将运营重心保留在台湾。周报还提到台积电与索尼约 18.8 亿美元的图像传感器合资项目获批，预计 2029 年量产。",
      "analysis": "不同厂区的成本比较还受产能利用率、工艺节点和折旧进度影响。",
      "source": "DIGITIMES",
      "url": "https://www.digitimes.com/news/a20261214VL200/weekly-news-roundup-nvidia-samsung-tsmc-competition.html",
      "date": "2026-12-14",
      "reported": "2026-12-14（台北时间09:19综述；原报道12月10日）",
      "rank": 6,
      "tags": [],
      "opinions": [
        {
          "who": "张忠谋（台积电创办人）",
          "when": "2026年12月10日访谈（DIGITIMES 12月14日综述转引）",
          "quote": "他估计亚利桑那的单位制造成本约为台湾的两倍，差距较三年前有所收窄。",
          "url": "https://www.digitimes.com/news/a20261214VL200/weekly-news-roundup-nvidia-samsung-tsmc-competition.html"
        }
      ],
      "moreSources": []
    },
    {
      "id": "f1",
      "showinwayId": "f1",
      "section": "fin",
      "title": "A 股午盘逾 3400 只股票上涨，汽车板块领涨",
      "fact": "据澎湃新闻，午间沪指报 3630.1 点，涨 0.03%，深成指涨 0.72%，创业板指涨 0.32%。沪深两市半日成交 9912 亿元。Wind 统计含北交所在内共 3451 家上涨，银行、半导体等板块走弱。",
      "analysis": "午间个股涨幅覆盖面较广，权重银行股走弱压低沪指表现。数据仅反映上午交易。",
      "source": "澎湃新闻",
      "url": "https://www.thepaper.cn/newsDetail_forward_34694132",
      "date": "2026-12-14",
      "reported": "2026-12-14（北京时间11:34发布）",
      "rank": 1,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f2",
      "showinwayId": "f2",
      "section": "fin",
      "title": "以 AI 芯片作担保的融资交易达 2320 亿美元",
      "fact": "汇通财经引述英国《金融时报》测算，截至 12 月，芯片担保融资累计约 2320 亿美元，绝大多数在今年募集。据报道，SpaceX 完成约 440 亿美元融资，博通协助筹集约 980 亿美元用于购入芯片再出租给 Anthropic。",
      "analysis": "借款方依靠租金还债。若租期短于贷款期限，续租价格和设备转售价值都会影响偿债能力。",
      "source": "汇通财经",
      "url": "https://news.fx678.com/202612140804122464.shtml",
      "date": "2026-12-14",
      "reported": "2026-12-14（北京时间08:04发布）",
      "rank": 2,
      "tags": [
        "AI × 半导体 × 金融"
      ],
      "opinions": [
        {
          "quote": "预计到 2031 年，芯片融资需求可能达到数据中心融资需求的四倍。",
          "url": "https://news.fx678.com/202612140804122464.shtml",
          "who": "摩根大通（汇通财经转述）"
        }
      ],
      "moreSources": [
        {
          "name": "芯片担保融资数据补充报道",
          "url": "https://cdn-hsx-pub.crainternational.com.cn/infor/view?id=114960"
        }
      ]
    },
    {
      "id": "f3",
      "showinwayId": "f3",
      "section": "fin",
      "title": "霍尔木兹海峡商船事故出现相互矛盾的通报",
      "fact": "东方财富转述，伊朗方面 13 日晚间称，当天已有五艘油轮在海峡发生爆炸起火。美方否认有关国际航道发生触雷事故的说法。相关情况尚无独立核实。",
      "analysis": "评估运输影响时应核对实际通行量、船东公告和保险报价，避免把单方说法直接计入供应损失。",
      "source": "东方财富",
      "url": "https://finance.eastmoney.com/news/1353,202612133954365522.html",
      "date": "2026-12-14",
      "reported": "2026-12-14（北京时间06:00发布）",
      "rank": 3,
      "tags": [
        "金融 × 能源"
      ],
      "opinions": [
        {
          "who": "美军中央司令部",
          "when": "当地时间2026年12月13日（东方财富12月14日早餐转引）",
          "quote": "美方否认有商船在海峡国际航道航行时触雷。",
          "url": "https://finance.eastmoney.com/news/1353,202612133954365522.html"
        }
      ],
      "moreSources": []
    },
    {
      "id": "f4",
      "showinwayId": "f4",
      "section": "fin",
      "title": "央行隔夜逆回购净投放 630 亿元",
      "fact": "据澎湃新闻，央行按 1.25% 利率开展 3190 亿元隔夜逆回购，扣除当天到期的 2560 亿元，净投放 630 亿元。人民币对美元中间价为 6.7057，较前一交易日升值 31 个基点。",
      "analysis": "净投放体现当日资金增量，判断银行间流动性还需观察实际回购利率。",
      "source": "澎湃新闻",
      "url": "https://www.thepaper.cn/newsDetail_forward_34693313",
      "date": "2026-12-14",
      "reported": "2026-12-14（北京时间09:28发布）",
      "rank": 4,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f5",
      "showinwayId": "f5",
      "section": "fin",
      "title": "上周五美国十年期国债收益率回落，现货金走高",
      "fact": "东方财富汇总的 12 月 11 日纽约尾盘数据显示，美国十年期国债收益率下降 2.81 个基点至 4.8831%，两年期为 4.7526%。美元指数跌 0.16% 至 105.506，现货金涨 1.17% 至每盎司 3725.9 美元，COMEX 黄金期货跌 0.05%。",
      "analysis": "现货与期货的收盘时点和合约口径有差异，比较日涨幅时应先统一时间窗口。",
      "source": "东方财富",
      "url": "https://finance.eastmoney.com/news/1353,202612133954365522.html",
      "date": "2026-12-14",
      "reported": "2026-12-14（北京时间06:00发布；数据为12月11日收盘）",
      "rank": 5,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o1",
      "showinwayId": "o1",
      "section": "opt",
      "title": "九字腔光纤激光器实现 1030 至 1064 nm 连续调谐",
      "fact": "据 Applied Optics 12 月 8 日预刊摘要，研究者改变保偏九字腔内光栅角度调谐波长，在光栅间距 12 和 15 mm 下获得稳定运行。重复频率约 52.18 MHz，脉宽 0.87 至 6.82 ps，单脉冲能量 0.77 至 3.64 nJ。",
      "analysis": "为泵浦探测实验选光源时，要核对目标波长对应的脉宽、能量和噪声，各项最优值未必同时出现。",
      "source": "Applied Optics Early Posting",
      "url": "https://opg.optica.org/ao/upcoming_pdf.cfm?id=621775",
      "date": "2026-12-08",
      "reported": "2026-12-08（预刊上线日；无钟点）",
      "rank": 1,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o2",
      "showinwayId": "o2",
      "section": "opt",
      "title": "无腔随机光纤激光梳用于分辨重叠回波",
      "fact": "据 Photonics Research 12 月 7 日预刊摘要，作者结合拉曼增益和参量增益产生可调混沌光频梳，用参量时间成像观察极端光脉冲的内部结构，并演示了减轻多回波混叠的相关测量。",
      "analysis": "下一步可在相同信噪比下比较可分辨的最小回波间隔，评估其在光纤反射测量中的价值。",
      "source": "Photonics Research Early Posting",
      "url": "https://opg.optica.org/prj/upcoming_pdf.cfm?id=615098",
      "date": "2026-12-07",
      "reported": "2026-12-07（预刊上线日；无钟点）",
      "rank": 2,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o3",
      "showinwayId": "o3",
      "section": "opt",
      "title": "双光纤光阱芯片将微球等效温度降至 186 mK",
      "fact": "据 Photonics Research 12 月 11 日预刊摘要，研究者以一轴光学反馈和两轴静电反馈冷却悬浮微球。厘米级探头在 1.3×10⁻³ mbar 下稳定悬浮超过 30 小时，53 Hz 处加速度灵敏度达 4.8 μg/√Hz。",
      "analysis": "等效温度描述微球的受控运动。评价传感性能还要对照测量频率、背景气压及长期漂移。",
      "source": "Photonics Research Early Posting",
      "url": "https://opg.optica.org/prj/upcoming_pdf.cfm?id=607806",
      "date": "2026-12-11",
      "reported": "2026-12-11（预刊上线日；无钟点）",
      "rank": 3,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o4",
      "showinwayId": "o4",
      "section": "opt",
      "title": "掺钬光纤通过级联跃迁实现双波长连续输出",
      "fact": "据 Photonics Research 12 月 11 日预刊摘要，蓝光二极管泵浦 22 cm 氟化物光纤，借助约 1.2 μm 的级联跃迁减少共享能级上的粒子积累，在 1030 和 1200 nm 附近分别获得 46 和 56 mW 输出。",
      "analysis": "论文还报告了 4T1 动物模型的初步光照实验。光源性能和动物实验结果应分别评价，人体效果尚无定论。",
      "source": "Photonics Research Early Posting",
      "url": "https://opg.optica.org/prj/upcoming_pdf.cfm?id=618682",
      "date": "2026-12-11",
      "reported": "2026-12-11（预刊上线日；无钟点）",
      "rank": 4,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-export",
      "section": "semi",
      "title": "中美元首会晤前，美国议员推动收紧先进芯片出口限制",
      "fact": "美联社 12 月 13 日报道，美国两党部分议员主张进一步限制中国获取先进计算芯片。报道指出，中美元首计划在二十国集团峰会后会面。",
      "analysis": "议员提议尚未确定具体许可条件。评估对供应商的影响需等待正式规则明确适用型号和客户范围。",
      "source": "美联社",
      "url": "https://apnews.com/article/1b294e807f6d707c04d60dd84d83a0ab",
      "date": "2026-12-13",
      "reported": "2026 年 12 月 13 日 13:06（北京时间）",
      "rank": 7,
      "tags": [
        "先进芯片",
        "出口政策"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "peem-spin",
      "section": "peem",
      "title": "用阈值光电子显微镜观察斯格明子的生成和消失",
      "fact": "作者回顾了多种磁性材料中的寿命测量，并在 Cu(001) 上的 Ni/Fe 薄膜中，利用阈值光电子磁圆二色性 PEEM 记录斯格明子的成核与衰减。",
      "analysis": "研究用热激活模型分析动力学。比较不同体系的寿命时，能垒与指前因子都需要考虑。",
      "source": "Journal of Physics: Condensed Matter",
      "url": "https://doi.org/10.1088/1361-648X/aeb085",
      "date": "2026-10-23",
      "rank": 1,
      "tags": [
        "综述与实验",
        "TP-MCD-PEEM",
        "斯格明子"
      ]
    },
    {
      "id": "peem-kesterite",
      "section": "peem",
      "title": "能量过滤 PEEM 揭示光伏吸收层热处理后的功函数变化",
      "fact": "研究人员在溶液法制备的锌黄锡矿型吸收层上比较四种碱金属氟化物后处理。结合 EF-PEEM 与光电子能谱发现，即便不加氟化物，单独热处理也会使表面功函数分布变宽，开路电压损失约 200 mV。",
      "analysis": "评估添加剂时，保留经历相同热过程的空白样品，有助于区分表面热无序和化学处理的影响。",
      "source": "ACS Applied Materials & Interfaces",
      "url": "https://doi.org/10.1021/acsami.6c15989",
      "date": "2026-09-17",
      "rank": 2,
      "tags": [
        "实验研究",
        "EF-PEEM",
        "功函数"
      ]
    },
    {
      "id": "peem-mxene",
      "section": "peem",
      "title": "用软 X 射线区分 MXene 表面与体内的化学变化",
      "fact": "作者以二维过渡金属碳化物为例，讨论约 100 至 2000 eV 软 X 射线范围内的元素选择性成像。X-PEEM 对近表面敏感，扫描透射 X 射线显微镜则可探测薄样品内部。",
      "analysis": "选用两种模式对照时，需要考虑探测深度和样品厚度，避免把局部表面变化直接推及整个薄片。",
      "source": "Accounts of Chemical Research",
      "url": "https://doi.org/10.1021/acs.accounts.6c00324",
      "date": "2026-09-15",
      "rank": 3,
      "tags": [
        "综述",
        "X-PEEM",
        "MXene"
      ]
    },
    {
      "id": "peem-voltage",
      "section": "peem",
      "title": "电压让坡莫合金在单畴与多畴间切换",
      "fact": "研究者用直径 15 μm 的 XMCD-PEEM 视场观察坡莫合金与 PMN-PT 的应变耦合结构。较低偏压使面内易磁化轴转动约 90°，出现多畴。提高电压后，单畴态恢复。",
      "analysis": "磁滞回线给出整体磁响应，实空间图像则帮助判断剩磁状态下视场内是否存在多个磁畴。",
      "source": "Advanced Science",
      "url": "https://doi.org/10.1002/advs.76953",
      "date": "2026-08-24",
      "rank": 4,
      "tags": [
        "实验研究",
        "XMCD-PEEM",
        "多铁异质结构"
      ]
    },
    {
      "id": "peem-flux",
      "section": "peem",
      "title": "样品上的微型聚磁器拓展 PEEM 可用磁场范围",
      "fact": "研究者将微米级聚磁器制在样品上，用 XMCD-PEEM 在 8 mT 外场下观察到磁性细菌合成的磁铁矿颗粒链发生磁化反转。无聚磁器时，模拟预测约需 50 mT。",
      "analysis": "8 mT 是外加场，50 mT 是模拟参照值。定量比较反转场时需要校准颗粒链位置的局部场。",
      "source": "Small",
      "url": "https://doi.org/10.1002/smll.202600073",
      "date": "2026-06-30",
      "rank": 5,
      "tags": [
        "实验研究",
        "XMCD-PEEM",
        "磁通集中器"
      ]
    },
    {
      "id": "space-cycle",
      "section": "solar",
      "title": "两种界面修饰改善钙钛矿电池的短期热循环表现",
      "fact": "研究人员比较常规 n-i-p 器件与采用 SAM 或 PEIE 的器件。原位掠入射广角 X 射线散射扫描覆盖 −120 至 120 °C。两种修饰均推迟了碘化铅积累。",
      "analysis": "器件效率测试只在 20 至 80 °C 之间循环三次。修饰组保持率更高，长期在轨寿命仍待验证。",
      "source": "Korean Journal of Chemical Engineering",
      "url": "https://doi.org/10.1007/s11814-026-00865-2",
      "date": "2026-10-30",
      "rank": 1,
      "tags": [
        "实验研究",
        "热循环",
        "低轨模拟"
      ],
      "topic": "space"
    },
    {
      "id": "space-proton",
      "section": "solar",
      "title": "质子辐照后，氯化甲铵改性薄膜保留七成发光强度",
      "fact": "混合阳离子钙钛矿薄膜接受 15.5 MeV 质子辐照，累计注量为 5×10¹⁵ cm⁻²。对照组晶粒交界处出现裂纹，光致发光降至初始值约 20%，改性组保留约 70%。",
      "analysis": "这里比较的是薄膜发光强度。评估完整电池的功率保持率还需测量电流与电压。",
      "source": "Armenian Journal of Physics",
      "url": "https://doi.org/10.54503/18291171-2026.19.4-135",
      "date": "2026-10-22",
      "rank": 2,
      "tags": [
        "薄膜实验",
        "质子辐照",
        "MACl"
      ],
      "topic": "space"
    },
    {
      "id": "space-current",
      "section": "solar",
      "title": "低温下顶电池发光可能缓解叠层电流失配",
      "fact": "研究者比较钙钛矿与硅子电池的变温量子效率，并同步测量电流电压曲线和发光。低温数据提示硅吸收了顶电池发出的部分光，叠层器件在跨度 200 °C 的温区内电流温度系数很小。",
      "analysis": "AM0 下的工作电流与量子效率积分结果有差异。论文还发现辐照后的性能受硅子电池限制，温度响应与抗辐照能力需要分别评估。",
      "source": "Solar RRL",
      "url": "https://doi.org/10.1002/solr.70515",
      "date": "2026-10-16",
      "rank": 3,
      "tags": [
        "实验研究",
        "AM0",
        "钙钛矿硅叠层"
      ],
      "topic": "space"
    },
    {
      "id": "solar-css",
      "section": "solar",
      "title": "干法球磨结合近空间升华制备硅叠层电池",
      "fact": "作者以干法球磨制备前驱物，通过近空间升华在硅异质结上沉积杂化卤化物钙钛矿。有效面积 1 cm² 的叠层原型效率为 18.6%。",
      "analysis": "实验发现铯很难通过这一路线充分引入薄膜。放大工艺前需要检验实际沉积组分与前驱体配比的偏差。",
      "source": "ACS Applied Engineering Materials",
      "url": "https://doi.org/10.1021/acsaenm.6c01388",
      "date": "2026-12-09",
      "rank": 1,
      "tags": [
        "实验研究",
        "近空间升华",
        "硅叠层"
      ],
      "topic": "devices"
    },
    {
      "id": "solar-balance",
      "section": "solar",
      "title": "子电池之间的发光耦合能带来多少效率增益？",
      "fact": "在一组受文献数据约束的钙钛矿与硅叠层模型中，收集耦合发光时计算效率为 38.43%，未收集时为 37.72%。模型还考察了吸收层厚度变化。",
      "analysis": "这 0.71 个百分点是特定光学参数下的计算差值。实际增益与电流失配及发光子电池的辐射效率有关。",
      "source": "Applied Physics Letters",
      "url": "https://doi.org/10.1063/5.0355278",
      "date": "2026-12-08",
      "rank": 2,
      "tags": [
        "理论研究",
        "详细平衡",
        "叠层"
      ],
      "topic": "devices"
    },
    {
      "id": "solar-organic",
      "section": "solar",
      "title": "宽带隙单结效率达 19.79%，与有机电池叠层后达 27.10%",
      "fact": "研究人员将 4N-PEACl 加入 1.85 eV 钙钛矿前驱液，调节结晶并钝化缺陷。单结开路电压由 1.349 V 提升到 1.388 V。采用无金属互连层的叠层器件效率达到 27.10%。",
      "analysis": "单结实验反映吸收层优化效果，叠层结果还受到互连层电荷传输的影响。",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.75735",
      "date": "2026-11-13",
      "rank": 3,
      "tags": [
        "实验研究",
        "宽带隙单结",
        "有机叠层"
      ],
      "topic": "devices"
    },
    {
      "id": "solar-map",
      "section": "solar",
      "title": "64 cm² 模组的损耗集中在哪里？",
      "fact": "研究者通过校准后的高光谱光致发光与电致发光成像，绘出钙钛矿小型模组的串联电阻、填充因子与效率分布。电阻传输和互连造成的合计损失与材料本身的损失相当。",
      "analysis": "这项补录研究给出了放大诊断方法。可先在低填充因子区域对照电阻图，再检查互连线附近是否出现系统性损耗。",
      "source": "Solar RRL",
      "url": "https://doi.org/10.1002/solr.70375",
      "date": "2026-07-01",
      "rank": 4,
      "tags": [
        "实验研究",
        "模组",
        "高光谱成像"
      ],
      "topic": "devices"
    }
  ],
  "2026-12-15": [
    {
      "id": "ai1",
      "showinwayId": "ai1",
      "section": "ai",
      "title": "甲骨文云收入达 143 亿美元，资本支出提前",
      "fact": "甲骨文 2027 财年第二季度云收入同比增长 80%，经营现金流为 64 亿美元，自由现金流为负 244 亿美元。公司解释，数据中心提前交付使相关资本支出也提前发生。",
      "analysis": "评估短期融资需求要把设备付款时间与客户回款周期放在一起看，单季现金缺口未必会持续。",
      "source": "Oracle",
      "url": "https://www.oracle.com/news/announcement/q2fy27-earnings-release-2026-12-14/",
      "date": "2026-12-14",
      "reported": "2026-12-14（Oracle发布日）",
      "rank": 1,
      "tags": [
        "AI × 金融"
      ],
      "opinions": [],
      "moreSources": [
        {
          "name": "Reuters（经TrendForce）：在手合同变化",
          "url": "https://www.trendforce.com/news/2026/12/15/news-oracles-backlog-slips-to-638b-despite-42b-in-new-deals-as-u-s-ai-chip-curbs-bite/"
        }
      ]
    },
    {
      "id": "ai2",
      "showinwayId": "ai2",
      "section": "ai",
      "title": "Gemini 智能体开始主动提示紧急邮件",
      "fact": "谷歌宣布，新版 Gemini 智能体可从关联邮箱筛出紧急事项、协调日程，并在后台继续处理任务。首批面向美国、加拿大、澳大利亚和韩国的合资格用户。",
      "analysis": "判断主动提醒是否节省时间，可以同时统计漏报急件的次数和用户纠正日程所花的时间。",
      "source": "Google",
      "url": "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/",
      "date": "2026-12-14",
      "reported": "2026-12-14（Google发布日）",
      "rank": 2,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai3",
      "showinwayId": "ai3",
      "section": "ai",
      "title": "Mac 版 ChatGPT 分批开放 Skydive 电脑操作功能",
      "fact": "OpenAI 开发者社区介绍，macOS 用户可用语音或文字指定电脑操作，在任务执行中也能调整要求。该功能正逐步开放。",
      "analysis": "对需要连续操作多个应用的任务，值得关注中途改动指令后，已经执行的步骤能否清楚追溯。",
      "source": "OpenAI 开发者社区",
      "url": "https://community.openai.com/t/meet-skydive-use-your-computer-at-the-speed-of-thought/1431315",
      "date": "2026-12-14",
      "reported": "2026-12-14（OpenAI 开发者社区发布日）",
      "rank": 3,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai4",
      "showinwayId": "ai4",
      "section": "ai",
      "title": "逾 200 名研究人员联署讨论密码学研究的模型使用限制",
      "fact": "据 Axios，超过 200 名密码学与安全研究人员通过公开信，呼吁 OpenAI 和 Anthropic 放宽针对密码学学术研究的模型使用限制。",
      "analysis": "联署表达的是研究人员的诉求，两家公司的适用条款是否调整仍待官方说明。",
      "source": "Axios",
      "url": "https://www.axios.com/2026/12/14/cryptographers-open-letter-openai-anthropic",
      "date": "2026-12-14T18:00+08:00",
      "reported": "2026-12-14 18:00",
      "rank": 4,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai5",
      "showinwayId": "ai5",
      "section": "ai",
      "title": "美国零售网站来自 AI 的访问量增长 393%",
      "fact": "TIME 引述 Adobe 统计，2026 年 AI 带给美国零售网站的访问量增长 393%。Shopify 另行统计，涉及 AI 的订单量同比增长 560%。",
      "analysis": "两项统计覆盖的商家与指标不同，无法直接相除得到转化率。判断推荐效果还需跟踪同一批商家的成交和退款。",
      "source": "Adobe、Shopify（经 TIME）",
      "url": "https://time.com/article/2026/12/14/ai-shopping-holidays-2026/",
      "date": "2026-12-15T01:01+08:00",
      "reported": "2026-12-15 01:01",
      "rank": 5,
      "tags": [],
      "opinions": [
        {
          "who": "Kevin Indig（战略顾问、Growth Memo 作者）",
          "when": "2026年9月接受 TIME 采访，12月15日刊出（北京时间）",
          "quote": "他观察到，一些购物者得到 AI 的答案后，很少再花时间验证其准确性。",
          "url": "https://time.com/article/2026/12/14/ai-shopping-holidays-2026/"
        }
      ],
      "moreSources": []
    },
    {
      "id": "s1",
      "showinwayId": "s1",
      "section": "semi",
      "title": "SK 海力士据报考虑在日本布局芯片后段制造",
      "fact": "TrendForce 转引日经报道，SK 海力士正研究在日本建设半导体后段工厂，拟与日本和韩国政府协调后于 2027 年公布方案。投资尚未敲定。",
      "analysis": "判断项目何时带来新增产能，要看选址、设备采购与客户认证的实际进展。",
      "source": "日经（经 TrendForce）",
      "url": "https://www.trendforce.com/news/2026/12/15/news-sk-hynix-reportedly-eyes-first-japan-chip-plant-for-back-end-processing-targets-2027-announcement/",
      "date": "2026-12-15",
      "reported": "2026-12-15（日经（经 TrendForce）发布日）",
      "rank": 1,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s2",
      "showinwayId": "s2",
      "section": "semi",
      "title": "三星据报将谨慎增加 NAND 晶圆产能",
      "fact": "TrendForce 转述 Economy Tribune 消息，三星向一家投行表示，未来 18 至 24 个月增加 NAND 晶圆产能的计划有限，尚未公布具体增量。",
      "analysis": "即使晶圆投片量变化较小，制程升级仍可能提高每片晶圆的存储容量。",
      "source": "Economy Tribune（经 TrendForce）",
      "url": "https://www.trendforce.com/news/2026/12/14/news-korean-giants-turn-cautious-on-nand-capex-samsung-reportedly-sees-limited-wafer-expansion-for-18-24-months/",
      "date": "2026-12-14",
      "reported": "2026-12-14（Economy Tribune（经 TrendForce）发布日）",
      "rank": 2,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s3",
      "showinwayId": "s3",
      "section": "semi",
      "title": "SK 海力士评估 Ninebell 离子注入设备",
      "fact": "据 TrendForce 转引 The Elec 消息，SK 海力士考虑在 2027 年将 Ninebell 的设备装入研发设施，最快可能在 2028 年投入量产使用。",
      "analysis": "研发线验证和量产采购是两个阶段，后续需要观察设备验收及实际订单。",
      "source": "The Elec（经 TrendForce）",
      "url": "https://www.trendforce.com/news/2026/12/15/news-sk-hynix-reportedly-eyes-2028-ion-implantation-tool-localization-partner-ninebells-china-ties-in-focus/",
      "date": "2026-12-15",
      "reported": "2026-12-15（The Elec（经 TrendForce）发布日）",
      "rank": 3,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f1",
      "showinwayId": "f1",
      "section": "fin",
      "title": "韩国综合指数盘中跌 4.3%，日经指数跌 1.1%",
      "fact": "据美联社北京时间 12:52 的报道，韩国综合指数当时下跌 4.3%，三星电子跌 4.5%，日本日经 225 指数跌 1.1%。",
      "analysis": "这些数据是盘中快照。要量化芯片股对指数的影响，还要结合成分股权重和同一时点的涨跌幅。",
      "source": "美联社",
      "url": "https://apnews.com/article/4f089a26e21e8fa2b92123be84a96381",
      "date": "2026-12-15T12:52+08:00",
      "reported": "2026-12-15 12:52",
      "rank": 1,
      "tags": [
        "金融 × 半导体"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-us-close",
      "section": "fin",
      "title": "美股周一早盘涨势逆转，标普 500 收于 6984.58 点",
      "fact": "据美联社，美国当地时间 12 月 14 日，标普 500 早盘一度涨近 1%，最终下跌 1.2%。道指跌 1%，纳指跌 1.2%。部分 AI 相关股票仍然收涨，但涨幅收窄。",
      "analysis": "观察市场回落是否集中在少数权重股，可将主要指数与等权指数及上涨家数对照。",
      "source": "美联社",
      "url": "https://apnews.com/article/12f8d875dd55c856d37575647ac9437c",
      "date": "2026-12-14",
      "reported": "美国当地 12 月 14 日收盘，指数汇总于北京时间 12 月 15 日 05:22 发布",
      "rank": 2,
      "tags": [
        "美股"
      ],
      "opinions": [],
      "moreSources": [
        {
          "name": "美联社指数收盘汇总",
          "url": "https://apnews.com/article/e3bcc15def76e6735c90f45b11f08d9e"
        }
      ],
      "showinwayId": "f2"
    },
    {
      "id": "f3",
      "showinwayId": "f3",
      "section": "fin",
      "title": "央行隔夜逆回购净回笼 1375 亿元",
      "fact": "据同花顺，央行开展 1815 亿元隔夜逆回购，操作利率为 1.25%。当日同期限到期 3190 亿元，隔夜品种净回笼 1375 亿元。新华财经还报道了 4000 亿元的 14 天期逆回购。",
      "analysis": "计算当日全部逆回购的净投放，还需计入其他期限的操作和到期量。",
      "source": "同花顺（经证券之星）",
      "url": "https://stock.stockstar.com/KX2026121500008920.shtml",
      "date": "2026-12-15T09:26+08:00",
      "reported": "2026-12-15 09:26",
      "rank": 3,
      "tags": [],
      "opinions": [],
      "moreSources": [
        {
          "name": "新华财经货币市场日报",
          "url": "https://m.cnfin.com/yw-lb/zixun/20261215/4509455_1.html"
        }
      ]
    },
    {
      "id": "f4",
      "showinwayId": "f4",
      "section": "fin",
      "title": "日本四季度制造业短观指数连续第七季回升",
      "fact": "丰隆银行 15 日晨报显示，日本四季度制造业短观指数从 24 上升到 27，非制造业指数从 35 升至 36。",
      "analysis": "企业景气判断改善后，需结合实际订单和资本开支确认企业是否扩大生产。",
      "source": "丰隆银行",
      "url": "https://www.hlb.com.my/content/dam/hlb/my/docs/pdf/Global_Markets/daily-market-watch/2026/15-12-2026.pdf#page=1",
      "date": "2026-12-15",
      "reported": "2026-12-15（丰隆银行发布日）",
      "rank": 4,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f5",
      "showinwayId": "f5",
      "section": "fin",
      "title": "美元指数升至 105.93，黄金回落至每盎司 3667.30 美元",
      "fact": "据丰隆银行晨报，上一交易日美元指数上涨 0.40%，黄金价格下跌 1.43%。",
      "analysis": "同一天的反向变动不足以确定因果关系。还需对照实际收益率与贵金属资金流向。",
      "source": "丰隆银行",
      "url": "https://www.hlb.com.my/content/dam/hlb/my/docs/pdf/Global_Markets/daily-market-watch/2026/15-12-2026.pdf#page=1",
      "date": "2026-12-15",
      "reported": "2026-12-15（丰隆银行发布日）",
      "rank": 5,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o1",
      "showinwayId": "o1",
      "section": "opt",
      "title": "飞秒与皮秒混合拉曼同时测量原子氧和分子氧",
      "fact": "Konnik 等在常压氩氧等离子体中采集相干反斯托克斯拉曼光谱，最高温度达 4000 K。研究从光谱拟合温度和两种氧组分的摩尔分数比，分辨出冷却铜半球表面约 1.5 mm 厚的边界层。预刊编号 OL.620320。",
      "analysis": "时间门能减少背景，也可能削弱有效信号。复测时可扫描门延迟，比较拟合得到的组分比是否稳定。",
      "source": "Optics Letters",
      "url": "https://opg.optica.org/ol/upcoming.cfm",
      "date": "2026-12-14",
      "reported": "2026-12-14（Optics Letters发布日）",
      "rank": 1,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o2",
      "showinwayId": "o2",
      "section": "opt",
      "title": "时空孤子的压缩与呼吸振荡如何分界",
      "fact": "Kong 等模拟克尔时空孤子，在归一化功率为 0.95 且传播全程失配恒定时，高保真压缩与有界呼吸振荡的分界约为 0.81%。分界两侧的脉冲均保持局域化。预刊编号 JOSAB.618348。",
      "analysis": "该阈值依赖模型假设。若失配沿传播方向随机变化，需要重新计算后才能讨论制造公差。",
      "source": "JOSA B",
      "url": "https://opg.optica.org/josab/upcoming.cfm",
      "date": "2026-12-14",
      "reported": "2026-12-14（JOSA B发布日）",
      "rank": 2,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o3",
      "showinwayId": "o3",
      "section": "opt",
      "title": "两套扫频脉冲序列记录激光诱导前向转移",
      "fact": "Applied Optics 预刊 AO.613247 介绍了一种跨时间尺度的单次成像方法。研究者利用循环光路中的重复和频获得纳秒级帧间隔，再通过调制光源注入电流获得微秒级帧间隔。",
      "analysis": "两种帧间隔有助于观察转移过程的不同阶段。比较图像时应分别校准帧间隔与单帧曝光时间。",
      "source": "Applied Optics",
      "url": "https://opg.optica.org/ao/upcoming.cfm",
      "date": "2026-12-14",
      "reported": "2026-12-14（Applied Optics发布日）",
      "rank": 3,
      "tags": [],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "peem-ag",
      "section": "peem",
      "title": "近常压 PEEM 记录银电极迁移前的氧溢流",
      "fact": "研究者在高温偏压条件下观察银与钇稳定氧化锆构成的平面模型电池。近常压 PEEM 显示，氧从电解质溢流至银表面，随后银迁移了数十微米。团队还用微区 XPS 分析局部化学状态。",
      "analysis": "对照实验支持氧参与形成可移动的银氧物种，电场分布则影响迁移方向和速度。图像提供了两个过程发生的先后顺序。",
      "source": "Journal of the American Chemical Society",
      "url": "https://doi.org/10.1021/jacs.6c07436",
      "date": "2026-06-14",
      "rank": 1,
      "tags": [
        "实验研究",
        "近常压 PEEM",
        "微区 XPS"
      ]
    },
    {
      "id": "peem-gap",
      "section": "peem",
      "title": "用双光子光电子发射定位纳米结构的非线性响应",
      "fact": "研究人员利用光的轨道角动量把不同输入引向等离激元波导，通过纳米间隙设置各通道的权重，再用 PEEM 对双光子发射信号进行空间成像。",
      "analysis": "空间图像帮助判断局部非线性响应出现在哪里。若要评估计算性能，还需比较不同输入组合下的输出误差和重复性。",
      "source": "Nanophotonics",
      "url": "https://doi.org/10.1002/nap2.70066",
      "date": "2026-04-09",
      "rank": 2,
      "tags": [
        "实验研究",
        "双光子 PEEM",
        "等离激元"
      ]
    },
    {
      "id": "peem-ws2",
      "section": "peem",
      "title": "动量选择 PEEM 分辨单层 WS₂ 的反平行孪晶",
      "fact": "在 Au(111) 上生长的单层 WS₂ 中，常规 PEEM 难以区分取向相反的晶畴。作者借助动量显微镜选择特定能带贡献，在超过 500 μm × 500 μm 的连续薄膜中分辨出约 5 至 50 μm 的孪晶畴。",
      "analysis": "选择特定动量区域后，不同取向对图像亮度的贡献发生变化。文中的微米数值描述晶畴大小，不能用作仪器空间分辨率。",
      "source": "Physica Scripta",
      "url": "https://doi.org/10.1088/1402-4896/ae3cc8",
      "date": "2026-02-26",
      "rank": 3,
      "tags": [
        "实验研究",
        "暗场 PEEM",
        "动量选择"
      ]
    },
    {
      "id": "space-model",
      "section": "solar",
      "title": "质子损伤模型解释发光寿命缩短与峰位变化较小为何并存",
      "fact": "作者把质子能量沉积、陷阱积累和载流子寿命联系起来，模拟稳态发光、时间分辨发光及电流电压曲线。计算中，陷阱增多时发光强度下降，衰减加快，光谱峰位变化较小。",
      "analysis": "在该模型中，1 MeV 等较低能量质子可能使器件性能下降得更明显。结论依赖能量在各层的沉积分布，不能直接外推为在轨寿命。",
      "source": "The International Journal of Advanced Manufacturing Technology",
      "url": "https://doi.org/10.1007/s00170-026-18590-9",
      "date": "2026-07-01",
      "rank": 1,
      "tags": [
        "模拟研究",
        "质子辐照",
        "时间分辨发光"
      ],
      "topic": "space"
    },
    {
      "id": "space-flux",
      "section": "solar",
      "title": "降低质子通量后，器件退化反而更明显",
      "fact": "团队比较多档质子通量，设置真空暗态辐照对照，并在持续 AM0 光照下跟踪辐照后恢复。扣除温度与光照影响后，较低通量组出现更明显的性能衰减。",
      "analysis": "作者提出，两次粒子撞击间隔较长时，缺陷可能演化为更稳定的复合中心。高通量加速试验与长期低通量暴露的差异值得单独评估。",
      "source": "ACS Energy Letters",
      "url": "https://doi.org/10.1021/acsenergylett.6c00926",
      "date": "2026-05-14",
      "rank": 2,
      "tags": [
        "实验研究",
        "质子通量",
        "AM0"
      ],
      "topic": "space"
    },
    {
      "id": "space-leo",
      "section": "solar",
      "title": "模拟低轨热循环后，CsPbI₂Br 电池的正反扫结果拉开差距",
      "fact": "研究比较熔融石英和普通钠钙玻璃基底，并考察高真空、冷热循环及类 AM0 光照。论文报告的一组器件热循环后正扫效率从 2.22% 降至 1.78%，反扫从 3.49% 降至 1.96%。",
      "analysis": "按各自初值计算，两个方向的效率保持率约为 80% 和 56%。报告地面模拟结果时需注明扫描方向，并结合稳态功率判断。",
      "source": "Sustainable Energy & Fuels",
      "url": "https://doi.org/10.1039/d5se01367d",
      "date": "2026-05-11",
      "rank": 3,
      "tags": [
        "实验研究",
        "低轨模拟",
        "热循环"
      ],
      "topic": "space"
    },
    {
      "id": "solar-temperature",
      "section": "solar",
      "title": "两种电池串联后，温度响应部分抵消",
      "fact": "作者比较三种自组装单分子层上的三阳离子混合卤素钙钛矿电池，观察到相近的温度响应。随后将独立制备的钙钛矿电池和温度系数为正的 PM6:Y6 有机电池串联，组合最大功率随温度变化较缓。",
      "analysis": "实验用两只独立电池模拟串联关系。单片叠层还会受到光谱分配、互连层以及两结热耦合的影响。",
      "source": "Advanced Energy and Sustainability Research",
      "url": "https://doi.org/10.1002/aesr.70308",
      "date": "2026-12-11",
      "rank": 1,
      "tags": [
        "实验研究",
        "有机叠层",
        "温度系数"
      ],
      "topic": "devices"
    },
    {
      "id": "solar-buried",
      "section": "solar",
      "title": "调节混合单分子层比例，1.79 eV 单结电池效率达 20.4%",
      "fact": "研究团队调节 Me-4PACz 与 2PACz 配比，比较表面润湿性、能级排列及埋底界面成膜。较均匀的样品表现出更低的陷阱辅助复合，器件开路电压达到 1.31 V，电压损失为 0.48 V。",
      "analysis": "配比变化同时影响表面能和电子结构。要区分两者对电压的贡献，还需要对照局部成膜质量与复合损失。",
      "source": "Advanced Science",
      "url": "https://doi.org/10.1002/advs.79058",
      "date": "2026-12-01",
      "rank": 2,
      "tags": [
        "实验研究",
        "宽带隙单结",
        "埋底界面"
      ],
      "topic": "devices"
    },
    {
      "id": "solar-module",
      "section": "solar",
      "title": "大面积模组的老化从哪里开始排查？",
      "fact": "综述梳理钙钛矿太阳能模组从制备到运行的退化路径，分别讨论大面积涂膜均匀性、子电池互连、封装结构以及温度与电化学过程的共同影响。",
      "analysis": "可对照老化前后的空间分布，先检查损失是否集中在划线区或边缘，再评估吸收层本身。综述汇集多项研究，没有统一的寿命测试条件。",
      "source": "Interdisciplinary Materials",
      "url": "https://doi.org/10.1002/idm2.70092",
      "date": "2026-10-06",
      "rank": 3,
      "tags": [
        "综述",
        "大面积模组",
        "封装与互连"
      ],
      "topic": "devices"
    }
  ],
  "2026-12-16": [
    {
      "id": "peem-oxide",
      "section": "peem",
      "date": "2026-12-08",
      "source": "Nature Materials",
      "url": "https://doi.org/10.1038/s41563-026-02806-0",
      "title": "用 XPEEM 检查催化薄膜的磁畴，区分磁阻与催化效应",
      "fact": "研究者在瑞典 MAX IV 的 MAXPEEM 束线上测量预磁化样品。团队先从钴、铁 L 边吸收谱选择成像能量，再在零场下用左右圆偏振光采集图像，每帧曝光 1 秒，经漂移校正、平均和差分获得磁畴图。",
      "analysis": "将磁畴图与电输运、电化学测量结合后，作者把这组模型薄膜中表观析氧增强主要归因于磁阻变化。仅凭电流增加很难判定催化活性提高。",
      "tags": [
        "实验研究",
        "XPEEM",
        "磁二色性"
      ],
      "rank": 1
    },
    {
      "id": "peem-graphite",
      "section": "peem",
      "date": "2026-11-10",
      "source": "Carbon",
      "url": "https://doi.org/10.1016/j.carbon.2026.122301",
      "title": "动量分辨 PEEM 区分石墨中的直接发射与慢次级电子",
      "fact": "研究团队用非偏振氦光源记录单晶石墨第一表面布里渊区内的价带，并结合偏振可控的极紫外激发研究低能电子。测量覆盖直接发射的光电子和碰撞级联产生的慢电子。",
      "analysis": "研究把价带、参与直接发射的导带与级联过程中占据的低能共振分开讨论，为辨认低能谱中的不同发射通道提供了依据。",
      "tags": [
        "实验研究",
        "动量分辨PEEM",
        "石墨"
      ],
      "rank": 2
    },
    {
      "id": "peem-spiral",
      "section": "peem",
      "date": "2026-10-17",
      "source": "ACS Photonics",
      "url": "https://doi.org/10.1021/acsphotonics.6c01729",
      "title": "时间分辨偏振 PEEM 揭示近场拓扑数随时间和积分范围变化",
      "fact": "研究者在 Au(111) 表面加工阿基米德螺旋，用圆偏振光激发表面等离激元。团队以亚飞秒时间分辨率重建纳米焦点的电场矢量，发现固定时刻计算的斯格明子数随积分半径振荡。",
      "analysis": "固定积分范围后，拓扑数也随时间变化。比较不同实验时需要给出积分边界和采样时刻，单个数值无法代表整个延展光场。",
      "tags": [
        "实验研究",
        "时间分辨PEEM",
        "等离激元"
      ],
      "rank": 3
    },
    {
      "id": "peem-hartree",
      "section": "peem",
      "date": "2026-10-17",
      "source": "Photon Science",
      "url": "https://doi.org/10.1021/photonsci.6c00048",
      "title": "合肥先进光源 HARTREE 束线的低温 PEEM 设计",
      "fact": "设计论文介绍了覆盖 250 至 2000 eV 的软 X 射线束线。三个实验站中，PEEM 站拟采用低于 20 K 的液氦样品台，目标空间分辨率为 20 nm，用于纳米磁畴成像。",
      "analysis": "这里列出的是束线设计指标。评估低温成像能力还需查看样品漂移和实际分辨率测试，其他实验站的磁场指标不能直接套用。",
      "tags": [
        "仪器设计",
        "低温PEEM",
        "同步辐射"
      ],
      "rank": 4
    },
    {
      "id": "space-eclipse",
      "section": "solar",
      "date": "2026-12-05",
      "source": "Solar Energy",
      "url": "https://doi.org/10.1016/j.solener.2026.115426",
      "title": "低轨电池的热机械风险可能在进入地影后达到峰值",
      "fact": "研究者以实测器件参数校准光、热、电和力学耦合模型，模拟低轨电池在 234 至 312 K 间的温度变化。在 PS-B 参数组中，进入地影降温时，空穴传输层与电极区域的峰值应变能密度约为日照阶段的 23 倍。",
      "analysis": "23 倍对应局部应变能密度。验证这一模型时，可在降温阶段同步监测接触电阻和填充因子，检查机械应力是否影响电荷传输。",
      "tags": [
        "模拟研究",
        "近地轨道",
        "热循环"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-degradation",
      "section": "solar",
      "date": "2026-11-20",
      "source": "International Journal of Molecular Sciences",
      "url": "https://doi.org/10.3390/ijms272210469",
      "title": "辐照、真空与冷热循环如何改变钙钛矿电池的失效路径",
      "fact": "综述作者筛查 5123 条记录，纳入 254 份研究报告，比较地面与太空环境中的材料变化。从化学键与阳离子稳定性出发，作者追踪点缺陷形成、迁移、相组成变化及界面反应。",
      "analysis": "同样的功率下降可能经历不同的缺陷演化过程。做空间环境试验时，可在每个应力阶段增加结构与界面表征，帮助定位最先出现的损伤。",
      "tags": [
        "综述",
        "空间环境",
        "缺陷迁移"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-printed",
      "section": "solar",
      "date": "2026-09-17",
      "source": "Solar Energy Materials and Solar Cells",
      "url": "https://doi.org/10.1016/j.solmat.2026.114703",
      "title": "印刷柔性电池采用强脉冲光退火后，氪离子耐受性如何？",
      "fact": "团队比较未退火、热台退火和强脉冲光退火的印刷柔性钙钛矿电池。优化后的脉冲光处理提高了器件性能和机械稳定性，在氪离子辐照后表现出与热台组相近的辐射耐受性。",
      "analysis": "快速退火有助于匹配卷对卷生产速度。氪离子试验提供了地面对照，长期在轨表现还取决于其他辐射、温度循环和封装条件。",
      "tags": [
        "实验研究",
        "柔性光伏",
        "重离子辐照"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "fin-us-tuesday",
      "section": "fin",
      "title": "美股周二延续跌势，标普 500 下跌 1.3%",
      "fact": "据美联社，美国当地时间 12 月 15 日，标普 500 指数下跌 1.3%。纽约证券交易所下跌股票数量超过上涨股票的三倍，纳指年内累计表现转负。",
      "analysis": "下跌覆盖多个行业。要判断大型科技股对指数的影响，可对照等权指数与市值加权指数的当日表现。",
      "source": "美联社",
      "url": "https://apnews.com/article/37b550b57015b933455a6c8c7a94d4cc",
      "date": "2026-12-15",
      "reported": "2026 年 12 月 15 日（美国当地交易日）",
      "rank": 1,
      "tags": [
        "美股"
      ],
      "opinions": [],
      "moreSources": [
        {
          "url": "https://apnews.com/article/4f089a26e21e8fa2b92123be84a96381",
          "name": "美联社市场报道"
        }
      ]
    },
    {
      "id": "solar-contact",
      "section": "solar",
      "title": "蒸镀接触层结合刮刀涂布，20 cm² 叠层电池反扫效率达 27.1%",
      "fact": "在绒面 TOPCon 硅上，团队结合溅射氧化镍和蒸镀 Me-4PACz，再用蒸镀与刮刀涂布制备顶电池。封装器件在约 50 °C 空气中、模拟 AM1.5G 光照下运行 1000 小时后，输出保持率超过 86%。",
      "analysis": "老化测试采用接近初始最大功率点的固定电压。27.1% 是反向扫描结果，稳定输出需另看运行数据。",
      "source": "ACS Energy Letters",
      "url": "https://doi.org/10.1021/acsenergylett.6c02843",
      "date": "2026-12-15",
      "rank": 1,
      "tags": [
        "实验研究",
        "钙钛矿硅叠层",
        "刮刀涂布"
      ],
      "topic": "devices"
    },
    {
      "id": "solar-yb",
      "section": "solar",
      "title": "结晶过程中调控埋底界面，叠层开路电压达到 2.00 V",
      "fact": "团队在前驱液中引入三氟甲磺酸镱，调节成核与生长，使三氟甲磺酸根优先保留在埋底界面。有效面积 1.04 cm² 的单片叠层效率为 34.35%。",
      "analysis": "封装器件在 85 °C、一个太阳光强下跟踪最大功率点 1000 小时后，效率保持率超过 90%。放大时还需检验添加剂的空间分布。",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.80244",
      "date": "2026-12-15",
      "rank": 2,
      "tags": [
        "实验研究",
        "钙钛矿硅叠层",
        "埋底界面"
      ],
      "topic": "devices"
    },
    {
      "id": "solar-module96",
      "section": "solar",
      "title": "引入噻吩二羧酸后，96 cm² 模组效率从 13.7% 升至 19.0%",
      "fact": "研究者在墨水中加入 2,5-噻吩二羧酸，0.125 cm² 电池效率从 22.0% 增至 23.02%，96 cm² 有效面积模组提高 5.3 个百分点。扫描电镜与阴极发光联用显示局部富碘化铅区域减少。",
      "analysis": "大面积样品的效率增幅更大。论文还报告封装小模组在塞浦路斯户外运行约六个月，评价长期稳定性仍需跨季节跟踪。",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.75986",
      "date": "2026-12-06",
      "rank": 3,
      "tags": [
        "实验研究",
        "单结",
        "大面积模组"
      ],
      "topic": "devices"
    },
    {
      "id": "ai-enterprise",
      "section": "ai",
      "date": "2026-12-15",
      "source": "OpenAI",
      "url": "https://openai.com/index/enterprise-ai-in-2027/",
      "title": "OpenAI 报告显示企业间 AI 使用差距扩大",
      "fact": "OpenAI 的企业样本中，中位水平企业过去一年的 AI 使用量增长超过一倍。使用量居前 10% 的企业与典型企业之间的差距从 5 月的 4.9 倍扩大到 11 月的 8.1 倍。",
      "analysis": "该报告反映平台内的使用习惯。评估业务收益还需比较同类任务的交付时间、返工率与费用。",
      "tags": [
        "企业AI"
      ],
      "rank": 1,
      "reported": "2026-12-15（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-lyria",
      "section": "ai",
      "date": "2026-12-15",
      "source": "Google",
      "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/introducing-lyria-4/",
      "title": "Google 将 Lyria 4 接入 Flow Music",
      "fact": "谷歌发布音乐生成模型 Lyria 4，支持提供音频参考、编辑单独音轨，以及在翻译歌词时保留旋律。",
      "analysis": "局部编辑能否减少重复生成，可通过比较修改单一音轨后其他音轨的变化来检验。",
      "tags": [
        "音频生成"
      ],
      "rank": 2,
      "reported": "2026-12-15（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-bond",
      "section": "semi",
      "date": "2026-12-16",
      "source": "日经（经 TrendForce 转述）",
      "url": "https://www.trendforce.com/news/2026/12/16/news-intel-reportedly-taps-japans-toray-for-custom-bonding-equipment-to-scale-emib-amid-substrate-bottlenecks/",
      "title": "英特尔据报与东丽工程合作开发封装键合设备",
      "fact": "TrendForce 转引日经消息人士称，英特尔正与日本东丽工程合作开发定制键合设备，以支持 EMIB 先进封装扩产。消息尚待公司进一步确认。",
      "analysis": "设备定制与批量交付之间还要经过工艺验证，新增产能要看设备验收和良率。",
      "tags": [
        "先进封装"
      ],
      "rank": 1,
      "reported": "2026-12-16（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-ufs",
      "section": "semi",
      "date": "2026-12-15",
      "source": "Samsung",
      "url": "https://news.samsung.com/global/ces-innovation-awards-2027-honoree-ufs-5-0-the-industrys-first-next-generation-storage-solution-optimized-for-on-device-ai",
      "title": "三星介绍面向端侧 AI 的 UFS 5.0 存储方案",
      "fact": "三星在技术访谈中介绍了智能手机和平板电脑使用的 UFS 5.0 存储方案，讨论高速数据传输与电源效率对本地 AI 应用的影响。",
      "analysis": "评估实际体验可分别测量模型冷启动、连续读取功耗和长时间负载下的温升。",
      "tags": [
        "移动存储"
      ],
      "rank": 2,
      "reported": "2026-12-15（来源发布日）",
      "opinions": [
        {
          "who": "Seungyong Shin（三星半导体受访者）",
          "when": "2026-12-15",
          "quote": "该方案的设计目标是在移动设备上兼顾快速处理数据和能效。",
          "url": "https://news.samsung.com/global/ces-innovation-awards-2027-honoree-ufs-5-0-the-industrys-first-next-generation-storage-solution-optimized-for-on-device-ai"
        }
      ],
      "moreSources": []
    },
    {
      "id": "fin-repo",
      "section": "fin",
      "date": "2026-12-16",
      "source": "人民财讯（证券时报）",
      "url": "https://www.stcn.com/article/detail/4383001.html",
      "title": "央行开展 535 亿元隔夜逆回购",
      "fact": "据人民财讯，12 月 16 日央行开展 535 亿元隔夜逆回购，操作利率为 1.25%。",
      "analysis": "该金额是本次操作量，计算净投放还要考虑到期资金和其他期限的操作。",
      "tags": [
        "公开市场"
      ],
      "rank": 2,
      "reported": "2026-12-16 09:24（北京时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-fx",
      "section": "fin",
      "date": "2026-12-16",
      "source": "上海有色网",
      "url": "https://news.smm.cn/news/VKCSCKQ3PYS6CK5UWCYNSXYBHD7XZ7T33R5ULVY",
      "title": "人民币对美元中间价报 6.7061",
      "fact": "12 月 16 日银行间外汇市场人民币汇率中间价为 1 美元兑 6.7061 元人民币。",
      "analysis": "中间价是当日参考价格，分析交易方向还需要对照在岸即期与离岸行情。",
      "tags": [
        "外汇"
      ],
      "rank": 3,
      "reported": "2026-12-16（来源发布日）",
      "opinions": [],
      "moreSources": [
        {
          "name": "新华社汇率公告",
          "url": "https://www.xinhuanet.com/20261216/7919f65ebb1346848142d05abcb44e78/c.html"
        }
      ]
    },
    {
      "id": "opt-phase",
      "section": "opt",
      "date": "2026-12-15",
      "source": "Optics Express",
      "url": "https://doi.org/10.1364/oe.610967",
      "title": "在显微镜焦点用非线性信号测量超短脉冲相位",
      "fact": "研究者逐次调制入射光谱，记录显微镜焦点处的非线性信号总强度，重建脉冲的频谱相位与振幅。实验分别使用二次谐波信号和样品中的双光子荧光。",
      "analysis": "在焦点测量有助于把物镜引入的色散计入结果。泵浦探测系统还需独立测量两束光在样品处的互相关。",
      "tags": [
        "研究论文"
      ],
      "rank": 1,
      "reported": "2026-12-15（期刊在线发表）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-timing",
      "section": "opt",
      "date": "2026-12-15",
      "source": "Review of Scientific Instruments",
      "url": "https://doi.org/10.1063/5.0351568",
      "title": "光电子到达时间测量中，触发方式会带来多大误差？",
      "fact": "研究者以 355 nm 激光比较四种同步方案。外触发相对实测脉冲的延时呈约 20 ns 宽的平顶分布，光电子到达时间分布中也出现 20.32 ns 的平顶。",
      "analysis": "分配后的两通道相对时间差半高宽为 0.04 ns，完整系统响应仍约 2.6 ns。评价仪器时间分辨率要计入整条测量链。",
      "tags": [
        "研究论文"
      ],
      "rank": 2,
      "reported": "2026-12-15（期刊在线发表）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-flame",
      "section": "opt",
      "date": "2026-12-15",
      "source": "Optics Express",
      "url": "https://doi.org/10.1364/oe.620602",
      "title": "飞秒激光诱导光栅用于常压火焰测温",
      "fact": "作者在管式炉中校准飞秒激光诱导光栅散射法，再用于常压甲烷与空气火焰。研究报告与相干反斯托克斯拉曼测温参考数据的偏差在 12.56% 以内。",
      "analysis": "与参考方法的一致性和单次测量的重复性是不同指标。比较温度场时还应考虑燃烧器散热。",
      "tags": [
        "研究论文"
      ],
      "rank": 3,
      "reported": "2026-12-15（期刊在线发表）",
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-17": [
    {
      "id": "peem-res2",
      "section": "peem",
      "date": "2026-09-11",
      "source": "2D Materials",
      "url": "https://doi.org/10.1088/2053-1583/ae977b",
      "title": "紫外 PEEM 能看见哪些 ReS₂ 静电畴？",
      "fact": "研究者在剥离的 ReS₂ 薄片上对照开尔文探针力显微镜、暗场低能电子显微镜、紫外 PEEM 和拉曼图像。开尔文探针显示多种表面电势图案，其中一部分也出现在电子显微图像中，且与地形起伏和片层厚度没有明显对应。",
      "analysis": "多种成像结果支持层间滑移诱导极化的解释。PEEM 仅显示部分电势畴，统计畴面积时应考虑探测方式的差异。",
      "tags": [
        "实验研究",
        "UV-PEEM",
        "二维材料"
      ],
      "rank": 1
    },
    {
      "id": "peem-nio",
      "section": "peem",
      "date": "2026-09-08",
      "source": "Angewandte Chemie International Edition",
      "url": "https://doi.org/10.1002/anie.8933772",
      "title": "XPEEM 追踪铜覆盖层下氧化镍的还原与再分布",
      "fact": "在 Cu(100) 上，研究者用约 3 nm 铜层覆盖氧化镍岛，并结合原位低能电子显微镜、XPEEM 和微区吸收谱观察二氧化碳加氢。被覆盖的氧化镍仍逐渐还原，混合气体中是否含一氧化碳会改变镍的空间分布。",
      "analysis": "形貌图帮助跟踪岛的变化，元素选择性成像和局部谱线帮助判断化学状态。三者结合才能区分还原与迁移。",
      "tags": [
        "实验研究",
        "XPEEM",
        "原位催化"
      ],
      "rank": 2
    },
    {
      "id": "peem-q",
      "section": "peem",
      "date": "2026-09-02",
      "source": "Physical Review Letters",
      "url": "https://doi.org/10.1103/zkdb-qhps",
      "title": "100 fs 激发下，混合纳米腔的近场增强在 Q 约为 20 时达到峰值",
      "fact": "研究者耦合金纳米盘和二氧化钛超表面的共振，用四光子 PEEM 成像热点，并以时间分辨 PEEM 测量动力学。光电子产额随品质因子 Q 先升后降，峰值约为未耦合结构的 15 倍。",
      "analysis": "15 倍对应非线性光电子产额。要换算局部电场增强，还需考虑多光子过程的阶数和脉冲形状。",
      "tags": [
        "实验研究",
        "四光子PEEM",
        "时间分辨"
      ],
      "rank": 3
    },
    {
      "id": "space-geo",
      "section": "solar",
      "date": "2026-12-01",
      "source": "Space Solar Power and Wireless Transmission",
      "url": "https://doi.org/10.1016/j.sspwt.2026.12.004",
      "title": "超薄钙钛矿与 CIGS 叠层在模拟地球同步轨道环境中的效率变化",
      "fact": "作者用 1 MeV 电子和 3 MeV 质子模拟地球同步轨道辐射，结合深能级瞬态谱与电学表征研究两端叠层器件。论文报告初始 AM0 效率为 29.8%，在等效质子注量 10¹³ cm⁻² 时为 26.4%。",
      "analysis": "相对初始值保留约 88.6%。长期任务表现来自模型推算。期刊元数据仅列 2026 年 12 月，页面日期按 OpenAlex 收录的发表日显示，未核实具体首发日。",
      "tags": [
        "地面实验",
        "轨道模拟",
        "叠层"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-mapbi",
      "section": "solar",
      "date": "2026-11-21",
      "source": "Radiation Physics and Chemistry",
      "url": "https://doi.org/10.1016/j.radphyschem.2026.114650",
      "title": "同一配方的 MAPbI₃ 薄膜对伽马射线和电子束的响应有何差别？",
      "fact": "研究比较钴源伽马射线与 3 MeV 电子束处理的旋涂薄膜，标称剂量为 3.5 至 20 kGy。两组估算带隙均接近 1.60 eV，电子束组在部分剂量下出现额外的衍射特征。",
      "analysis": "每个条件仅分析一片代表性薄膜。结果适合提出后续验证问题，无法据此推断整套太阳电池的功率保持率。",
      "tags": [
        "薄膜实验",
        "电子束",
        "空间辐照"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-additive",
      "section": "solar",
      "date": "2026-09-22",
      "source": "Chimica Techno Acta",
      "url": "https://doi.org/10.15826/chimtech.10319",
      "title": "54 种有机添加剂筛查：哪些官能团与辐照后金属铅减少相关？",
      "fact": "研究人员对混合阳离子钙钛矿薄膜施加 8.2 MeV 电子辐照，累计注量按低轨十年等效条件设置。X 射线光电子能谱与相关性分析显示，部分含芳香铵基的添加剂与较少的金属铅形成相关。",
      "analysis": "高通量地面试验压缩了受照时间。筛选中的相关性还需在完整器件上验证，并考察轨道温度循环和恢复过程。",
      "tags": [
        "薄膜实验",
        "低轨模拟",
        "添加剂"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "solar-his",
      "section": "solar",
      "date": "2026-12-14",
      "source": "Advanced Energy Materials",
      "url": "https://doi.org/10.1002/aenm.71965",
      "title": "组氨酸改性从单结电池扩展到 65 cm² 模组",
      "fact": "研究团队用 L-组氨酸限制离子迁移，单结电池最高效率为 26.60%，认证值为 26.28%。面积 65 cm² 的模组效率为 22.55%，认证值为 21.90%。",
      "analysis": "未封装模组在 85 °C 热应力下经 1400 小时后保留初始效率的 90%。单结电池的最大功率点跟踪结果应另行比较。",
      "tags": [
        "实验研究",
        "单结",
        "大面积模组"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "solar-bridge",
      "section": "solar",
      "date": "2026-12-14",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.76139",
      "title": "改善埋底界面后，钙钛矿与有机叠层认证效率达 27.01%",
      "fact": "研究者在氧化镍和自组装层界面引入分子桥，调节碘、溴组分的结晶过程。1.85 eV 单结效率由 17.52% 升至 19.53%，单片叠层最高效率为 27.19%。",
      "analysis": "吸收层组分均匀性和接触质量同时改善。要区分各自贡献，可对照光照下的卤素分布与非辐射复合损失。",
      "tags": [
        "实验研究",
        "有机叠层",
        "宽带隙"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "solar-aza",
      "section": "solar",
      "date": "2026-12-11",
      "source": "Angewandte Chemie International Edition",
      "url": "https://doi.org/10.1002/anie.1683319",
      "title": "钙钛矿硅叠层完成千次冷热循环后保留 93% 初始效率",
      "fact": "团队比较氯取代位置不同的 7-氮杂吲哚异构体，4C7A 组宽带隙顶电池效率达到 24.01%。约 1 cm² 的叠层器件认证效率为 33.55%，研究还报告了 −40 至 85 °C 之间的千次热循环测试。",
      "analysis": "冷热循环考察反复热应力的影响。评价长期发电表现还需对照光照负载与户外跟踪数据。",
      "tags": [
        "实验研究",
        "硅叠层",
        "热循环"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "ai-live",
      "section": "ai",
      "date": "2026-12-16",
      "source": "Google DeepMind",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/",
      "title": "谷歌发布可同时听、看和说的实时对话模型",
      "fact": "谷歌介绍了 Gemini Live 1 和 Live Duplex 1。后者支持全双工视听对话，两款模型输出的音频流均包含 SynthID 水印。",
      "analysis": "连续对话中，用户中途插话后模型能否及时停止并保留语境，比单轮答复速度更能反映体验。",
      "tags": [
        "实时语音",
        "多模态"
      ],
      "rank": 1,
      "reported": "2026-12-16（来源发布日）",
      "opinions": [
        {
          "who": "Slav Petrov 与 Tara Sainath（Google DeepMind）",
          "when": "2026-12-16",
          "quote": "两款模型共用低延迟视听对话基础，分别面向规模化服务和全双工交互。",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"
        }
      ],
      "moreSources": []
    },
    {
      "id": "ai-labor",
      "section": "ai",
      "date": "2026-12-17",
      "source": "美联社",
      "url": "https://apnews.com/article/278819ecc55d96fa621cc0d75a5e80cc",
      "title": "美国启动 AI 对就业影响的追踪项目",
      "fact": "美联社报道，美国劳工部和白宫相关团队将结合政府数据与企业信息，追踪人工智能对就业的影响。参与企业包括微软、谷歌、英伟达和沃尔玛。",
      "analysis": "任务内容改变、岗位空缺和实际就业人数是不同指标，需分别追踪才有助于判断人员需求。",
      "tags": [
        "就业"
      ],
      "rank": 2,
      "reported": "2026-12-17 00:00（北京时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-titanium",
      "section": "ai",
      "date": "2026-12-16",
      "source": "Google DeepMind",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/",
      "title": "谷歌向获批机构开放 Gemini Titanium 防御模型",
      "fact": "谷歌公布面向网络防御的 Gemini Titanium，开放对象包括通过审核的关键基础设施运营方、政府部门与安全研究机构。",
      "analysis": "谷歌使用模拟企业环境评估告警处置。实际部署还要观察误报、漏报和人工复核工作量。",
      "tags": [
        "安全防御"
      ],
      "rank": 3,
      "reported": "2026-12-16（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-micron",
      "section": "semi",
      "date": "2026-12-16",
      "source": "Micron",
      "url": "https://investors.micron.com/news/press-release/2026/Micron-and-Apple-Expand-Partnership-with-American-made-Memory/default.aspx",
      "title": "美光与苹果扩大存储合作，涉及约 85 亿美元直接资金承诺",
      "fact": "美光公告称，两家公司将合作生产苹果蜂窝调制解调器所用的存储产品，相关采购来自美光位于美国弗吉尼亚州马纳萨斯的工厂。",
      "analysis": "资金承诺涉及后续采购，季度收入仍取决于交付节奏与产品验收。",
      "tags": [
        "存储芯片"
      ],
      "rank": 1,
      "reported": "2026-12-16（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-texas",
      "section": "semi",
      "date": "2026-12-16",
      "source": "路透社（经 TrendForce）",
      "url": "https://www.trendforce.com/news/2026/12/16/news-tsmc-accelerates-u-s-buildout-with-22-6-billion-texas-campus-for-2nm-or-beyond-eyes-2031-launch/",
      "title": "台积电据报选定得州布拉索斯县建设先进制程园区",
      "fact": "TrendForce 转述路透社消息，台积电拟在当地建设投资约 226 亿美元的园区，面向 2 nm 或更先进制程，目标于 2031 年启动。",
      "analysis": "规划投资和产能投放之间还有建设、设备安装与客户验证等阶段。",
      "tags": [
        "晶圆制造"
      ],
      "rank": 2,
      "reported": "2026-12-16（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-memory",
      "section": "semi",
      "date": "2026-12-16",
      "source": "TrendForce",
      "url": "https://www.trendforce.com/news/2026/12/16/insights-memory-spot-price-update-ddr5-prices-fall-5-28-nand-price-declines-expected-to-moderate/",
      "title": "存储现货周报显示 DDR4 与 DDR5 报价回落",
      "fact": "TrendForce 报告称，DDR5 现货报价下跌 5.28%，DDR4 1G×8 3200 MT/s 颗粒本周下跌 1.36% 至 40.14 美元。",
      "analysis": "不同规格跌幅有别。评估采购成本时还需对照合约价及实际成交量。",
      "tags": [
        "DRAM"
      ],
      "rank": 3,
      "reported": "2026-12-16（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-us",
      "section": "fin",
      "date": "2026-12-17",
      "source": "美联社",
      "url": "https://apnews.com/article/06c2cab741b294aee574c10ebe5e6073",
      "title": "芯片股带动美股反弹，纳指年内涨幅重回正值",
      "fact": "美东时间周三，标普 500 上涨 1.2% 至 6974.08 点，纳指涨 1.5%，道指涨 0.4%。美光与英伟达等芯片股领涨，航空股受到油价上行压力。",
      "analysis": "三大指数涨幅相差较大。判断市场回升是否广泛，可继续观察等权指数和行业涨跌分布。",
      "tags": [
        "美股"
      ],
      "rank": 1,
      "reported": "2026-12-17 05:20（北京时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-gold",
      "section": "fin",
      "date": "2026-12-17",
      "source": "新华财经",
      "url": "https://www.cnfin.com/dz-lb/detail/20261217/4510131_1.html",
      "title": "纽约黄金期货下跌 1.65%，白银期货同步走低",
      "fact": "纽约时间 16 日，交投最活跃的 2027 年 2 月黄金合约收于每盎司 3676.5 美元，较前日下跌 61.6 美元。白银期货跌 1.81%，收于每盎司 42.55 美元。",
      "analysis": "比较不同市场报价时需核对交割月份与结算时点，尤其要区分期货结算价和现货报价。",
      "tags": [
        "贵金属"
      ],
      "rank": 2,
      "reported": "2026-12-17（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-retail",
      "section": "fin",
      "date": "2026-12-16",
      "source": "美联社",
      "url": "https://apnews.com/article/0af8eb936993c334f83d380ce24efb1c",
      "title": "美国 11 月零售额环比持平",
      "fact": "据美联社转述美国商务部数据，10 月零售额环比增幅修订为 0.3%，11 月与上月持平。汽油降价压低了部分名义销售额。",
      "analysis": "判断实际消费量的变化，需要将加油站销售和其他零售类别拆开，并考虑各类商品价格。",
      "tags": [
        "美国经济"
      ],
      "rank": 3,
      "reported": "2026-12-16 21:37（北京时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-ivs",
      "section": "opt",
      "date": "2026-12-16",
      "source": "The Journal of Chemical Physics",
      "url": "https://doi.org/10.1063/5.0358909",
      "title": "飞秒瞬态吸收与受激拉曼追踪电荷分离前的分子振动",
      "fact": "研究者对热活化延迟荧光分子 BNO 联用宽带飞秒瞬态吸收与受激拉曼光谱。约 1581 cm⁻¹ 的振动模式快速蓝移，提示给体环趋向平面化，随后出现电荷分离产物。",
      "analysis": "研究把振动频率变化与电子态动力学对齐。对其他材料做类似分析时，需先校准两路光谱的时间零点。",
      "tags": [
        "相干振动",
        "瞬态吸收"
      ],
      "rank": 1,
      "reported": "2026-12-16（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-halide",
      "section": "opt",
      "date": "2026-12-16",
      "source": "Optics Letters",
      "url": "https://doi.org/10.1364/ol.622934",
      "title": "飞秒激光在钙钛矿中直接写出 2 μm 多色图案",
      "fact": "研究者通过改变激光功率与扫描速度控制局部卤素交换，发光峰可在 485 至 640 nm 间调节。反转供体与接收层后，还能在不发光的氯化铅背景上写出微结构。",
      "analysis": "2 μm 是论文报告的最小图案线宽。器件应用还需要核对相邻像素的光谱串扰及长期颜色稳定性。",
      "tags": [
        "飞秒激光",
        "钙钛矿"
      ],
      "rank": 2,
      "reported": "2026-12-16（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-heat",
      "section": "opt",
      "date": "2026-12-16",
      "source": "The Journal of Physical Chemistry C",
      "url": "https://doi.org/10.1021/acs.jpcc.6c05986",
      "title": "金属纳米颗粒受飞秒激发后，散热瓶颈随尺寸和介质改变",
      "fact": "研究通过尺度分析比较颗粒尺寸、表面配体和周围介质如何改变局域等离激元激发后的热传递。计算显示，冷却过程可从受界面限制转向受介质热扩散限制。",
      "analysis": "解释瞬态信号时，若只依据衰减时间判断界面热阻，可能忽略介质与尺寸的共同作用。",
      "tags": [
        "理论研究",
        "超快热传输"
      ],
      "rank": 3,
      "reported": "2026-12-16（来源发布日）",
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-18": [
    {
      "id": "peem-grain",
      "section": "peem",
      "date": "2026-11-16",
      "source": "Journal of the American Chemical Society",
      "url": "https://doi.org/10.1021/jacs.6c19847",
      "title": "720 nm 光照后，怎样用 PEEM 比较钙钛矿晶粒的带隙内态？",
      "fact": "研究团队在铅卤钙钛矿薄膜上选择光照区域和未照区域，分能量采集 PEEM 图像。光照后分别观察结合能 2.1 eV 和 0.6 eV 附近的信号，再将不同晶粒的光电子谱按 1.9 eV 附近的峰强归一化。",
      "analysis": "这种处理便于比较带隙内信号与价带信号的相对强度。若要判断缺陷态的绝对变化，还应保留原始计数并核对各晶粒的归一化分母。",
      "tags": [
        "实验研究",
        "能量过滤PEEM",
        "钙钛矿"
      ],
      "rank": 1
    },
    {
      "id": "peem-termination",
      "section": "peem",
      "date": "2026-10-19",
      "source": "Nano Letters",
      "url": "https://doi.org/10.1021/acs.nanolett.6c01819",
      "title": "用 XPS-PEEM 区分 CoNb₄Se₈ 解理面的两种终止区域",
      "fact": "作者结合光电子能谱显微成像、低能电子衍射和微区角分辨光电子能谱，对照钴终止与硒终止表面。两种区域呈现不同的表面电子态，补充材料给出了 XPS-PEEM 和衍射测量。",
      "analysis": "先确定终止层的空间分布，有助于判断微区能谱是否混入另一种表面贡献。解释费米面差异时需要把表面态纳入分析。",
      "tags": [
        "实验研究",
        "XPS-PEEM",
        "微区能谱"
      ],
      "rank": 2
    },
    {
      "id": "peem-titania",
      "section": "peem",
      "date": "2026-08-24",
      "source": "Applied Surface Science",
      "url": "https://doi.org/10.1016/j.apsusc.2026.168148",
      "title": "用 C 1s 信号绘制二氧化钛两相界面附近的光催化活性",
      "fact": "研究者先让乙酸吸附在锐钛矿与金红石表面，再用 XPEEM 记录紫外照射下的 C 1s 谱变化。结合局部衍射与拉曼测量定位界面后，作者发现界面附近活性较高，向两侧晶相内部逐渐降低。",
      "analysis": "C 1s 信号会随乙酸分解和脱附改变。将光电子图像与独立测得的相界位置叠加，才能分析活性如何随距离变化。",
      "tags": [
        "实验研究",
        "XPEEM",
        "光催化"
      ],
      "rank": 3
    },
    {
      "id": "space-cadence",
      "section": "solar",
      "date": "2026-10-05",
      "source": "Solar Energy",
      "url": "https://doi.org/10.1016/j.solener.2026.115190",
      "title": "模拟轨道明暗交替时，只记录累计光照时间会遗漏什么？",
      "fact": "研究重新分析两组公开数据。在光照与黑暗各累计 10 小时的实验中，把半周期从 30 秒到 120 秒分组，归一化效率保持率的最大差距达到 19.50 个百分点。加入 25 至 55 °C 的同步温度变化后，原有明暗切换模型失效。",
      "analysis": "这项分析可用于设计地面筛选方案。报告热循环时应同时列出明暗顺序、周期和温度幅度，现有模型无法直接推算轨道寿命。",
      "tags": [
        "数据再分析",
        "明暗循环",
        "热疲劳"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-ga",
      "section": "solar",
      "date": "2026-09-15",
      "source": "ACS Applied Energy Materials",
      "url": "https://doi.org/10.1021/acsaem.6c02575",
      "title": "胍离子加入碘化铅钙钛矿后，辐照稳定性与晶体结构如何关联？",
      "fact": "作者结合超快瞬态吸收、开路电压衰减和 X 射线衍射，比较不同胍离子含量和电子传输层，并开展质子、电子与紫外辐照测试。低胍含量配合氧化锡的优选样品保留三维晶格，未检出准二维相特征。",
      "analysis": "研究报告含胍器件在电离辐照下有较好的电压保持能力。比较配方时还需控制传输层和相组成，才能分辨添加剂的作用。",
      "tags": [
        "实验研究",
        "电离辐照",
        "空间光伏"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-proton15",
      "section": "solar",
      "date": "2026-08-25",
      "source": "Materials Letters",
      "url": "https://doi.org/10.1016/j.matlet.2026.141513",
      "title": "15.5 MeV 质子辐照后，混合阳离子电池的电流和填充因子下降",
      "fact": "实验将质子注量从 5×10¹⁴ 扩展至 5×10¹⁵ cm⁻²。论文报告器件初始效率为 18.4%，辐照后仍有 5.8% 的转换效率，损失主要来自短路电流密度与填充因子下降。",
      "analysis": "5.8% 是辐照后的绝对效率，约为初始效率的 32%。比较不同辐照论文时还要确认质子能量和器件覆盖层。",
      "tags": [
        "实验研究",
        "质子辐照",
        "器件损伤"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "space-am0",
      "section": "solar",
      "date": "2026-07-28",
      "source": "ACS Energy Letters",
      "url": "https://doi.org/10.1021/acsenergylett.6c00992",
      "title": "全钙钛矿叠层在低轨温度循环中，哪一结先出现损失？",
      "fact": "研究在 AM0 光照条件下跟踪最大功率点，测试温区覆盖 −100 至 100 °C。宽带隙子电池在 50 °C 以上出现明显相分离，45 分钟暗态冷却只能部分恢复。低温下，窄带隙铅锡子电池的载流子提取受到限制。",
      "analysis": "两结在不同温区受到不同机制限制。只在室温测循环前后效率，可能漏掉升温时出现、冷却后部分恢复的损失。",
      "tags": [
        "实验研究",
        "AM0",
        "全钙钛矿叠层"
      ],
      "rank": 4,
      "topic": "space"
    },
    {
      "id": "solar-shuttle",
      "section": "solar",
      "date": "2026-12-17",
      "source": "ACS Energy Letters",
      "url": "https://doi.org/10.1021/acsenergylett.6c02715",
      "title": "多路径氧化还原循环用于修复倒置电池缺陷",
      "fact": "研究者把巯基乙酸异丙酯引入钙钛矿，构建可通过多条路径再生的氧化还原体系。单结器件最高效率为 26.74%，认证效率为 26.3%。未封装器件在连续光照运行 1000 小时后保留初始效率的 91%。",
      "analysis": "实验同时观察到残余应力降低和非辐射复合减弱。判断长期修复能力还需要追踪添加剂及反应产物随运行时间的变化。",
      "tags": [
        "实验研究",
        "倒置单结",
        "缺陷修复"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "solar-orientation",
      "section": "solar",
      "date": "2026-12-14",
      "source": "Small",
      "url": "https://doi.org/10.1002/smll.77169",
      "title": "调节准二维薄膜取向，硅叠层效率达到 26.75%",
      "fact": "团队通过水分辅助热处理改变晶体取向，让载流子有机会绕过局部传输势垒。1.60 eV 准二维单结效率为 21.27%，连续光照 2300 小时后保留初始性能的 83%。与绒面硅集成的单片叠层效率为 26.75%。",
      "analysis": "2300 小时测试对应准二维单结。评价叠层运行寿命，还需跟踪互连层和两结电流匹配的变化。",
      "tags": [
        "实验研究",
        "准二维",
        "硅叠层"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "solar-printed",
      "section": "solar",
      "date": "2026-11-23",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.75783",
      "title": "30 cm 见方全印刷模组的认证效率为 18.04%",
      "fact": "研究用金属螯合分子改善埋底界面。碳电极模组按 563.78 cm² 有效面积测得效率 19.26%，按 487.6 cm² 掩膜面积认证为 18.04%。未封装模组在 65 °C 最大功率点跟踪 1130 小时后，效率保持率超过 90%。",
      "analysis": "两组效率使用的面积定义不同。对照其他模组时应分别列出外形尺寸、有效面积和认证掩膜面积。",
      "tags": [
        "实验研究",
        "大面积模组",
        "全印刷"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "ai-research",
      "section": "ai",
      "date": "2026-12-17",
      "source": "Google.org",
      "url": "https://blog.google/company-news/outreach-and-initiatives/google-org/research-activation-fund/",
      "title": "谷歌资助九家科研机构验证 AI 提出的假设",
      "fact": "Google.org 宣布与 Google DeepMind 合作，为九家科研机构提供经费、算力与模型访问权限，支持癌症治疗、作物病害防治和罕见病等方向的实验。",
      "analysis": "衡量此类计划的成效，可以记录从提出假设到完成实验的时间、被证伪的方案比例和独立复现结果。",
      "tags": [
        "科研AI"
      ],
      "rank": 1,
      "reported": "2026-12-17（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-traffic",
      "section": "ai",
      "date": "2026-12-17",
      "source": "Google Research",
      "url": "https://blog.google/innovation-and-ai/models-and-research/google-research/green-light-traffic-reduction/",
      "title": "谷歌披露超过百座城市采用交通信号优化项目",
      "fact": "Google Green Light 根据地图交通趋势分析车辆启停，并向城市提出信号灯配时建议。公司称这一项目已在全球超过 100 座城市运行。",
      "analysis": "公司发布的是部分路口的改善上限。评估全城效果还需对照周边路口的排队长度和通行时间。",
      "tags": [
        "交通优化"
      ],
      "rank": 2,
      "reported": "2026-12-17（来源发布日）",
      "opinions": [
        {
          "who": "Google Research（Green Light 团队）",
          "when": "2026-12-17",
          "quote": "谷歌称，调整信号灯配时后，路口车辆停车次数最多可减少 30%，排放最多可降低 10%。",
          "url": "https://blog.google/innovation-and-ai/models-and-research/google-research/green-light-traffic-reduction/"
        }
      ],
      "moreSources": []
    },
    {
      "id": "ai-finance",
      "section": "ai",
      "date": "2026-12-17",
      "source": "Google",
      "url": "https://blog.google/products-and-platforms/products/search/google-finance-ios-app/",
      "title": "Google Finance 在 iOS 推出带来源链接的 AI 问答",
      "fact": "谷歌在 iOS 全球推出 Google Finance 应用，提供自选列表、行情图表、跨设备投资组合和带网页链接的 AI 回答。",
      "analysis": "用户核对行情解释时，可以先检查引用页面的发布时间与交易时段是否一致。",
      "tags": [
        "金融信息"
      ],
      "rank": 3,
      "reported": "2026-12-17（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-micron",
      "section": "semi",
      "date": "2026-12-17",
      "source": "Micron",
      "url": "https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/default.aspx",
      "title": "美光季度收入升至 636.1 亿美元",
      "fact": "美光公布截至 12 月 3 日的 2027 财年第一季度业绩，收入由上一季度的 542.3 亿美元增加至 636.1 亿美元，按美国通用会计准则计算的净利润为 472.1 亿美元。",
      "analysis": "分析收入增长的来源，还需分别比较存储产品售价、按比特计的出货量与产品组合。",
      "tags": [
        "存储",
        "财报"
      ],
      "rank": 1,
      "reported": "2026-12-17（来源发布日）",
      "opinions": [
        {
          "who": "Sanjay Mehrotra（美光董事长兼首席执行官）",
          "when": "2026-12-17",
          "quote": "他表示本季度收入和每股收益均超出此前指引上限，并预计下一季度仍有望刷新纪录。",
          "url": "https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/default.aspx"
        }
      ],
      "moreSources": []
    },
    {
      "id": "semi-zte",
      "section": "semi",
      "date": "2026-12-17",
      "source": "日经（经 TrendForce）",
      "url": "https://www.trendforce.com/news/2026/12/17/news-cxmt-to-take-us340-million-stake-in-telecom-giant-zte-deepening-chinas-ai-supply-chain-ties/",
      "title": "长鑫存储据报拟入股中兴通讯",
      "fact": "TrendForce 转引日经报道，长鑫存储拟以约 3.4 亿美元取得中兴通讯 3% 股份，涉及存储芯片与通信设备厂商之间的股权合作。",
      "analysis": "股权比例不能直接换算为采购份额，具体合作安排仍需查看公司披露。",
      "tags": [
        "股权合作"
      ],
      "rank": 2,
      "reported": "2026-12-17（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-lp",
      "section": "semi",
      "date": "2026-12-17",
      "source": "The Elec（经 TrendForce）",
      "url": "https://www.trendforce.com/news/2026/12/17/news-samsung-expects-ai-servers-to-lead-lpddr6-adoption-in-2027-as-high-costs-slow-mobile-transition/",
      "title": "三星预计 AI 服务器将率先采用 LPDDR6",
      "fact": "据 TrendForce 转述 The Elec，三星存储产品规划负责人讨论了下一代低功耗内存的导入节奏。较高的成本可能减慢手机市场升级速度。",
      "analysis": "可跟踪服务器平台验证进度和终端采购报价，判断成本何时允许更广泛采用。",
      "tags": [
        "LPDDR6"
      ],
      "rank": 3,
      "reported": "2026-12-17（来源发布日）",
      "opinions": [
        {
          "who": "Choi Jang-seok（三星电子存储产品规划负责人）",
          "when": "12 月 17 日报道转述",
          "quote": "他预计 2027 年 AI 服务器有望先于手机市场导入 LPDDR6。",
          "url": "https://www.trendforce.com/news/2026/12/17/news-samsung-expects-ai-servers-to-lead-lpddr6-adoption-in-2027-as-high-costs-slow-mobile-transition/"
        }
      ],
      "moreSources": []
    },
    {
      "id": "semi-inp",
      "section": "semi",
      "date": "2026-12-18",
      "source": "TrendForce",
      "url": "https://www.trendforce.com/news/2026/12/18/news-daqing-yitai-semiconductor-begins-volume-inp-shipments-targets-750k-wafer-capacity-in-2027/",
      "title": "大庆磷化铟项目进入批量出货阶段",
      "fact": "据 TrendForce 报道，大庆 Yitai Semiconductor 的磷化铟项目已开始批量交付，企业提出 2027 年达到 75 万片产能的目标。",
      "analysis": "规划产能和实际交付量需分开统计，尤其要关注晶圆尺寸、成品率与客户验证。",
      "tags": [
        "磷化铟"
      ],
      "rank": 4,
      "reported": "2026-12-18（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-us",
      "section": "fin",
      "date": "2026-12-18",
      "source": "美联社",
      "url": "https://apnews.com/article/b2472dc7c7411c261a8b7c7834f58d33",
      "title": "美股周四大涨，纳指涨 4.1%，道指涨逾千点",
      "fact": "美国当地时间 17 日，标普 500 涨 3.2% 至 7196.60 点，道指涨 1057.37 点至 48973.79 点，纳指收于 24420.18 点。英伟达是推动标普上涨的主要个股。",
      "analysis": "美光股价在财报公布前已上涨。解释当日指数变化时，需要把盘中预期和盘后财报分开。",
      "tags": [
        "美股"
      ],
      "rank": 1,
      "reported": "2026-12-18 05:40（北京时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-oil",
      "section": "fin",
      "date": "2026-12-18",
      "source": "新华社",
      "url": "https://www.xinhuanet.com/fortune/20261218/1f28f264478249bd9d64541694203d48/c.html",
      "title": "纽约与伦敦原油期货均上涨约 4%",
      "fact": "17 日收盘，纽约 1 月交货的轻质原油上涨 3.17 美元至每桶 81.51 美元，伦敦 2 月交货的布伦特原油上涨 3.48 美元至每桶 89.66 美元。",
      "analysis": "两份合约的交割月份不同，比较油种价差时还要考虑期限结构。",
      "tags": [
        "原油"
      ],
      "rank": 2,
      "reported": "2026-12-18 04:46（北京时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-claims",
      "section": "fin",
      "date": "2026-12-17",
      "source": "美联社",
      "url": "https://apnews.com/article/5580b6db038c91dcd77b3406cb38111a",
      "title": "美国首次申请失业救济人数降至 18.1 万",
      "fact": "据美联社转引美国劳工部数据，首次申请人数较前一周减少 1.4 万人，与年内最低水平持平。持续领取救济人数增加 3 万人至 168 万人。",
      "analysis": "两项统计覆盖的人群与观察周次不同，判断就业市场变化可结合首次申请人数的四周移动平均值。",
      "tags": [
        "就业"
      ],
      "rank": 3,
      "reported": "2026-12-17 21:33（北京时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-switch",
      "section": "opt",
      "date": "2026-12-17",
      "source": "ACS Photonics",
      "url": "https://doi.org/10.1021/acsphotonics.6c02802",
      "title": "准二维钙钛矿纳米片在皮秒内改变发光偏振",
      "fact": "研究团队发现，取向排列的纳米片薄膜在低激发下以 p 偏振边缘发光为主，超过 6.47 μJ/cm² 的放大自发辐射阈值后转为 s 偏振，线偏振度达 91.39%。",
      "analysis": "超快光谱与光学模型提示，不对称波导限制有利于 s 偏振模式。核对阈值时需记录泵浦光斑和薄膜取向。",
      "tags": [
        "实验研究",
        "超快光谱"
      ],
      "rank": 1,
      "reported": "2026-12-17（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-amp",
      "section": "opt",
      "date": "2026-12-17",
      "source": "Instruments and Experimental Techniques",
      "url": "https://doi.org/10.1134/s0020441226701149",
      "title": "铬掺杂镁橄榄石激光系统在 1240 nm 输出约 3 mJ 脉冲",
      "fact": "实验用 1064 nm、约 10 ns、10 Hz 的泵浦源驱动放大系统。泵浦能量约 12 mJ 时，再生放大输出 670 μJ。后续多程放大经过六程后，脉冲能量约 3 mJ。",
      "analysis": "两组能量对应不同放大级。评估样品处峰值强度还需测量压缩后的脉宽与焦斑。",
      "tags": [
        "实验研究",
        "飞秒放大"
      ],
      "rank": 2,
      "reported": "2026-12-17（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-at",
      "section": "opt",
      "date": "2026-12-17",
      "source": "The Journal of Physical Chemistry Letters",
      "url": "https://doi.org/10.1021/acs.jpclett.6c03408",
      "title": "介质极性如何改变腺嘌呤与胸腺嘧啶碱基对的超快弛豫？",
      "fact": "研究以多层多组态含时 Hartree 方法模拟碱基对受紫外激发后的非绝热动力学。提高连续介质极性会增加从腺嘌呤到胸腺嘧啶的电子密度转移，但电荷转移态布居依旧很低。",
      "analysis": "电子密度偏移和独立电荷转移态的形成是两个可区分的量。实验对照需说明光谱信号对应哪一个量。",
      "tags": [
        "理论研究",
        "超快动力学"
      ],
      "rank": 3,
      "reported": "2026-12-17（来源发布日）",
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-19": [
    {
      "id": "peem-trspv",
      "section": "peem",
      "date": "2026-09-09",
      "source": "Advanced Energy Materials",
      "url": "https://doi.org/10.1002/aenm.71531",
      "title": "时间分辨 PEEM 怎样补充光催化颗粒的电荷分离测量？",
      "fact": "这篇综述对照颗粒光催化剂的时空表征手段，讨论表面光电压和时间分辨 PEEM 在二维二硫化钼薄片上的应用。已有研究观察到多条超快弛豫通道，并分析了缺陷的影响。",
      "analysis": "比较局部光电子信号与空间平均光电压之前，应核对两者的探测面积与激发条件。文中薄片结果来自被综述的工作。",
      "tags": [
        "方法综述",
        "TR-PEEM",
        "表面光电压"
      ],
      "rank": 1
    },
    {
      "id": "peem-lsmo",
      "section": "peem",
      "date": "2026-08-14",
      "source": "Physical Review Materials",
      "url": "https://doi.org/10.1103/29ql-nkgl",
      "title": "锰氧化物薄膜变厚，反铁磁畴先变大再缩小",
      "fact": "研究团队用 XPEEM 比较厚度为 5 至 50 个晶胞的外延锰氧化物薄膜。10 个晶胞厚的样品中，特征畴尺寸约为 0.3 μm，15 至 16 个晶胞时为 3 至 5 μm，50 个晶胞时回落至约 1 μm。",
      "analysis": "同一厚度下，基底台阶也会改变畴结构。作者从界面和体内两类缺陷对畴壁的钉扎作用解释这一变化。",
      "tags": [
        "实验研究",
        "XPEEM",
        "反铁磁畴"
      ],
      "rank": 2
    },
    {
      "id": "peem-euv",
      "section": "peem",
      "date": "2026-08-10",
      "source": "Applied Optics",
      "url": "https://doi.org/10.1364/ao.603679",
      "title": "利用 PEEM 图像估计极紫外光刻掩模的相位缺陷形貌",
      "fact": "作者把含吸收体图案的掩模图像输入采用迁移学习的残差网络，区分凸起和凹坑，并估计位置与三维形貌。研究报告的缺陷高度与半高全宽重建均方根误差分别约 0.34 和 0.6 nm。",
      "analysis": "重建误差描述模型在测试数据上的预测表现。评价仪器本身的空间分辨率还需单独的标定实验。",
      "tags": [
        "方法研究",
        "PEEM图像",
        "掩模检测"
      ],
      "rank": 3
    },
    {
      "id": "peem-sm",
      "section": "peem",
      "date": "2026-07-29",
      "source": "Chemistry of Materials",
      "url": "https://doi.org/10.1021/acs.chemmater.6c00161",
      "title": "XAS-PEEM 定位氧化铈岛上的钐掺杂",
      "fact": "团队在 Ru(0001) 上制备掺钐氧化铈岛，利用钐 M₅ 吸收边的空间分辨谱确认钐主要分布在氧化铈岛上。实时低能电子显微镜与微区衍射进一步追踪还原过程。",
      "analysis": "作者结合计算提出，掺杂引入的氧空位与晶格膨胀有利于进一步还原。元素分布图提供掺杂位置证据，空位演化还需价态和结构数据支撑。",
      "tags": [
        "实验研究",
        "XAS-PEEM",
        "氧空位"
      ],
      "rank": 4
    },
    {
      "id": "space-run",
      "section": "solar",
      "date": "2026-12-15",
      "source": "Joule",
      "url": "https://doi.org/10.1016/j.joule.2026.102785",
      "title": "极端热循环后重新带载，宽带隙电池的潜在损伤才显现",
      "fact": "研究者将热循环与循环后的光照和载流子提取分开，结合工作状态光谱、深能级瞬态谱与二次离子质谱比较界面结构。采用稳定接触层的叠层电池在累计 100 次循环中先出现光电流损失，随后衰减放缓。",
      "analysis": "只记录温度循环结束时的效率，可能漏掉重新运行后才显现的退化。复测时要记录光照、负载及恢复时长。",
      "tags": [
        "实验研究",
        "空间热循环",
        "叠层"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-flight",
      "section": "solar",
      "date": "2026-09-01",
      "source": "Advanced Energy Materials",
      "url": "https://doi.org/10.1002/aenm.71515",
      "title": "钙钛矿硅叠层在 37.29 km 高度开展近空间飞行测试",
      "fact": "团队调整烷基氯化铵添加剂的链长，减慢挥发过程，改善绒面硅上的钙钛矿覆盖。研究报告叠层效率达 31.1%，并在最高 37.29 km 的飞行中开展测量与校准。",
      "analysis": "31.1% 是论文报告的器件效率，不能直接当作高空实测值。近空间飞行也无法覆盖长期在轨辐照。",
      "tags": [
        "实验研究",
        "近空间飞行",
        "硅叠层"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-iodine",
      "section": "solar",
      "date": "2026-08-14",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.77692",
      "title": "纯碘宽带隙电池在 135 次模拟低轨循环后保留八成效率",
      "fact": "作者比较三种卤代萘分子，利用卤键限制碘离子迁移。2-碘萘处理器件在 240 至 330 K 的模拟低轨光热循环中完成 135 次循环后，效率保持率为 80%。",
      "analysis": "循环次数与实际轨道运行天数之间还需考虑明暗时长、温度变化速度与辐射条件。",
      "tags": [
        "实验研究",
        "低轨模拟",
        "光热循环"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "solar-fluorine",
      "section": "solar",
      "date": "2026-12-18",
      "source": "Advanced Energy Materials",
      "url": "https://doi.org/10.1002/aenm.71997",
      "title": "改变自组装分子的氟化位置，倒置单结认证效率达 26.39%",
      "fact": "研究者在氧化镍表面对照三种结构相近的分子，受体侧氟化的 EPA-2FBT-BA 形成更紧密的堆积。最高效率为 27.05%，孔径面积 1 cm² 的器件效率为 25.86%。",
      "analysis": "未封装器件在 ISOS-L-1 条件下运行 1000 小时后保留初始效率的 96%。比较面积放大损失时需区分最高值与独立认证值。",
      "tags": [
        "实验研究",
        "倒置单结",
        "自组装层"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "solar-rpd",
      "section": "solar",
      "date": "2026-12-18",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.80336",
      "title": "室温反应等离子体沉积氧化锡用于单片硅叠层",
      "fact": "作者将室温沉积的氧化锡用作顶电池窗口结构中的缓冲层，与原子层沉积工艺对照。钙钛矿硅叠层效率达到 31.54%，连续光照 500 小时后保留初始效率的 93.5%。",
      "analysis": "窗口层同时影响透光、导电和后续溅射损伤。评估工艺放大时还需比较片内均匀性和沉积速率。",
      "tags": [
        "实验研究",
        "硅叠层",
        "窗口层"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "solar-atau",
      "section": "solar",
      "date": "2026-12-18",
      "source": "Small",
      "url": "https://doi.org/10.1002/smll.77280",
      "title": "可印刷碳电极小模组按孔径面积计算效率为 18.7%",
      "fact": "团队在二氧化钛、氧化锆和碳组成的多孔骨架中引入乙酰牛磺酸调节结晶。单电池效率达到 22.1%。小模组按 52.7 cm² 有效面积计算为 20.4%，按 57.3 cm² 孔径面积计算为 18.7%。",
      "analysis": "两组面积与效率相乘后非常接近。同一模组采用不同面积口径，效率可相差 1.7 个百分点。",
      "tags": [
        "实验研究",
        "印刷模组",
        "碳电极"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "ai-helium",
      "section": "ai",
      "date": "2026-12-18",
      "source": "Google DeepMind",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
      "title": "谷歌推出面向高频调用的 Gemini Helium",
      "fact": "谷歌宣布通过 Gemini API、Google AI Studio、Gemini 应用和搜索提供 Helium，主打多步骤任务的响应速度与成本。",
      "analysis": "输出长度减少能降低部分费用。批量部署还要对照任务成功率、输入长度和重试次数。",
      "tags": [
        "推理成本"
      ],
      "rank": 1,
      "reported": "2026-12-18（来源发布日）",
      "opinions": [
        {
          "who": "Koray Kavukcuoglu（谷歌首席 AI 架构师）",
          "when": "2026-12-18",
          "quote": "他在发布文中称，Helium 相比 Gemini Hydrogen 使用的输出 token 减少超过 40%。",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
        }
      ],
      "moreSources": []
    },
    {
      "id": "ai-video",
      "section": "ai",
      "date": "2026-12-18T15:30:35+08:00",
      "source": "南华早报（经 TrendForce）",
      "url": "https://www.trendforce.com/news/2026/12/18/news-bytedance-reportedly-runs-ai-video-models-on-five-year-old-chips-says-video-accounts-for-just-1-4-of-inference-tokens/",
      "title": "字节跳动将部分旧款芯片用于视频生成",
      "fact": "据 TrendForce 转引《南华早报》，字节跳动董事长兼首席执行官梁汝波介绍，公司将已有约五年历史的芯片重新用于视频生成，视频业务约占公司推理 token 消耗的 1.4%。",
      "analysis": "不同模态每个 token 对应的计算量不同。要估算视频的算力成本，还需要每秒生成帧数、分辨率和设备功耗。",
      "tags": [
        "视频生成"
      ],
      "rank": 2,
      "reported": "2026-12-18 15:30（北京时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-wind",
      "section": "ai",
      "date": "2026-12-18T22:02:05+08:00",
      "source": "美联社",
      "url": "https://apnews.com/article/890be6683b01f580bd3e483c4ff93b82",
      "title": "挪威沿海将试验海上风电驱动的浮式数据中心",
      "fact": "据美联社，Aikido Technologies 计划将原型设备运往挪威，明年初安装后在近海试运行约两年。项目拟以海风发电、海水冷却。",
      "analysis": "两年的试运行可检验风力变化与持续计算负荷之间的匹配程度，重点还包括海上维护停机时间。",
      "tags": [
        "数据中心"
      ],
      "rank": 3,
      "reported": "2026-12-18 22:02（北京时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-cis",
      "section": "semi",
      "date": "2026-12-18T23:05:00+08:00",
      "source": "格科微（美通社发布）",
      "url": "https://www.prnewswire.com/news-releases/galaxycore-presents-adti-at-iedm-2026-302971736.html",
      "title": "格科微展示 0.64 μm 像素的图像传感器隔离结构",
      "fact": "格科微与上海交通大学团队于 16 日在 IEDM 展示五千万像素 CMOS 图像传感器研究，采用先进深沟槽隔离结构及单片集成方案。",
      "analysis": "像素缩小会同时影响串扰、电荷存储和晶体管布局。应在同一像素尺寸下比较这些指标。",
      "tags": [
        "图像传感器"
      ],
      "rank": 1,
      "reported": "2026-12-18 23:05（北京时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-hbm",
      "section": "semi",
      "date": "2026-12-18",
      "source": "TrendForce",
      "url": "https://www.trendforce.com/news/2026/12/18/news-micron-flags-near-term-nand-risks-and-elevated-consumer-inventories-in-china-lands-first-custom-hbm5-program/",
      "title": "美光披露首个定制 HBM5 项目，消费 NAND 面临库存压力",
      "fact": "TrendForce 根据美光业绩说明与电话会报道，公司已取得首个大型客户定制 HBM5 项目，正在向多家客户送样 HBM4E。",
      "analysis": "送样、项目立项和批量交付是不同阶段。观察收入贡献要跟踪客户验证及实际出货。",
      "tags": [
        "HBM",
        "NAND"
      ],
      "rank": 2,
      "reported": "2026-12-18（来源发布日）",
      "opinions": [
        {
          "who": "Sanjay Mehrotra（美光首席执行官）",
          "when": "12 月 18 日报道转述电话会",
          "quote": "他指出部分消费领域库存偏高，尤其是中国客户的 NAND 库存。",
          "url": "https://www.trendforce.com/news/2026/12/18/news-micron-flags-near-term-nand-risks-and-elevated-consumer-inventories-in-china-lands-first-custom-hbm5-program/"
        }
      ],
      "moreSources": []
    },
    {
      "id": "semi-mlcc",
      "section": "semi",
      "date": "2026-12-18T22:08:48+08:00",
      "source": "日经（经工商时报、TrendForce 转述）",
      "url": "https://www.trendforce.com/news/2026/12/18/news-murata-reportedly-plans-jpy-1t-mlcc-expansion-on-ai-boom-but-inventory-concerns-and-softer-spot-prices-cloud-outlook/",
      "title": "村田据报考虑五年投入一万亿日元扩大电容产能",
      "fact": "据媒体报道，村田拟在截至 2030 财年的五年内投入约一万亿日元扩充多层陶瓷电容产能。报道同时提到库存和现货价格压力。",
      "analysis": "这一数字是多年计划。判断扩产速度还要看各财年的设备采购以及高端产品订单。",
      "tags": [
        "电子元件"
      ],
      "rank": 3,
      "reported": "2026-12-18 22:08（北京时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-us",
      "section": "fin",
      "date": "2026-12-19T05:20:32+08:00",
      "source": "美联社",
      "url": "https://apnews.com/article/d4b680a5fa081093dd08a4b022ae55ac",
      "title": "美股周五继续反弹，纳指收涨 1.9%",
      "fact": "美东时间 18 日，标普 500 上涨 1.5%，道指上涨 1.2%，纳指上涨 468 点至 24888.18 点。标普距历史高位仍约有 6.6% 的差距。",
      "analysis": "三日反弹修复了部分跌幅。衡量反弹覆盖面还需对照等权指数与各行业表现。",
      "tags": [
        "美股"
      ],
      "rank": 1,
      "reported": "2026-12-19 05:20（北京时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-oil",
      "section": "fin",
      "date": "2026-12-19T05:36:30+08:00",
      "source": "新华社",
      "url": "https://www.xinhuanet.com/fortune/20261219/cc26cf94a70f421a84ac43a480ff6015/c.html",
      "title": "布伦特收于 90 美元上方，纽约轻质原油微跌",
      "fact": "18 日纽约 1 月轻质原油合约下跌 0.32%，收于每桶 81.25 美元。伦敦 2 月布伦特合约上涨 0.4%，收于每桶 90.02 美元。",
      "analysis": "两份合约相差一个交割月。比较区域供需时可另查同月合约价差。",
      "tags": [
        "原油"
      ],
      "rank": 2,
      "reported": "2026-12-19 05:36（北京时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-boj",
      "section": "fin",
      "date": "2026-12-18T11:01:06+08:00",
      "source": "美联社",
      "url": "https://apnews.com/article/655a56fd3df89ad97fb37e604f8f859c",
      "title": "日本央行将政策利率上调至约 1.5%",
      "fact": "美联社报道，日本央行周五将隔夜拆借利率目标调至约 1.5%，达到约 31 年来的高位。",
      "analysis": "企业融资条件的变化取决于银行贷款重定价速度，以及企业原有借款的固定利率占比。",
      "tags": [
        "日本央行"
      ],
      "rank": 3,
      "reported": "2026-12-18 11:01（北京时间）",
      "opinions": [
        {
          "who": "日本央行（美联社转述）",
          "when": "2026-12-18",
          "quote": "央行提到，人工智能投资和政府推动增长的措施对需求形成支持。",
          "url": "https://apnews.com/article/655a56fd3df89ad97fb37e604f8f859c"
        }
      ],
      "moreSources": []
    },
    {
      "id": "opt-inas",
      "section": "opt",
      "date": "2026-12-18",
      "source": "Physical Review Research",
      "url": "https://doi.org/10.1103/rcqx-wt82",
      "title": "同一探测窗口，砷化铟的载流子寿命为何相差两个数量级？",
      "fact": "研究者对亚微米 InAs 颗粒采用低注量异步干涉瞬态吸收和二维电子光谱。0.38 eV 共振激发下可辨认 300 至 600 ps 的复合过程。改用 1.7 eV 激发后，1 至 1.5 ps 的热载流子冷却与 20 至 40 ps 的子带动力学掩盖了慢过程。",
      "analysis": "比较不同实验拟合出的寿命时，要同时列明泵浦能量、探测窗口和表面能带弯曲情况。",
      "tags": [
        "瞬态吸收",
        "二维电子光谱"
      ],
      "rank": 1,
      "reported": "2026-12-18（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-ge",
      "section": "opt",
      "date": "2026-12-18",
      "source": "Communications Materials",
      "url": "https://doi.org/10.1038/s43246-026-01436-y",
      "title": "锑掺杂锗的瞬态透射随中红外激发波长反号",
      "fact": "团队在 3.28、4.45 和 7.15 μm 开展简并飞秒泵浦探测实验。3.28 μm 时透射变化达到 −64%，7.15 μm 时转为 +27%。",
      "analysis": "作者用双温模型和速率方程讨论带内加热与谷间散射的竞争。模型给出的介电常数变化与直接测得的透射信号应分别解释。",
      "tags": [
        "中红外",
        "飞秒泵浦探测"
      ],
      "rank": 2,
      "reported": "2026-12-18（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-comb",
      "section": "opt",
      "date": "2026-12-18",
      "source": "Japanese Journal of Applied Physics",
      "url": "https://doi.org/10.35848/1347-4065/aed0c4",
      "title": "非对称碰撞脉冲锁模器件实现约 100 GHz 纵模间隔",
      "fact": "研究者制作了腔长 1600 μm、采用 15 层 InAs 量子点的对称和非对称激光二极管。两种器件的纵模间隔均约为 100 GHz，非对称结构的阈值电流更低，斜率效率更高。",
      "analysis": "非对称器件在低注入电流下出现额外纵模。评价多波长光源时，还要核对目标工作电流范围内的模式纯度。",
      "tags": [
        "锁模激光",
        "量子点"
      ],
      "rank": 3,
      "reported": "2026-12-18（来源发布日）",
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-20": [
    {
      "id": "peem-nickel",
      "section": "peem",
      "date": "2026-12-09",
      "source": "Catalysis Science & Technology",
      "url": "https://doi.org/10.1039/d6cy01492e",
      "title": "氧化锆藏在下层，也能改变镍颗粒的还原程度",
      "fact": "研究人员在同一基片上布置不同氧化物载体，利用原位 XPEEM 逐颗粒采集软 X 射线吸收谱。在所测组合中，只有含氧化锆的载体使镍在预还原和甲烷干重整期间仍未完全还原，氧化锆位于下层时也有影响。",
      "analysis": "单颗粒吸收谱可以区分颗粒所在位置和裸露载体区域。比较催化剂时，需把下层材料也列入对照条件。",
      "tags": [
        "原位XPEEM",
        "单颗粒",
        "催化"
      ],
      "rank": 1
    },
    {
      "id": "peem-facets",
      "section": "peem",
      "date": "2026-11-23",
      "source": "Molecules",
      "url": "https://doi.org/10.3390/molecules31234261",
      "title": "氧化亚铜不同晶面的亮暗变化，如何对应电子和空穴运动？",
      "fact": "综述图 14 以单颗缺陷工程 Cu₂O 为例，比较 {001} 和 {111} 晶面的光发射强度与能谱位移。原研究将飞秒至纳秒 TR-PEEM 与更长时间尺度的表面光电压测量结合，提出电子先在晶面之间快速转移，随后出现较慢的空穴迁移。",
      "analysis": "判断电荷极性要结合能谱位移与光电压模型。单张强度差分图无法独立给出电子和空穴的分布。",
      "tags": [
        "综述",
        "TR-PEEM",
        "Cu₂O"
      ],
      "rank": 2
    },
    {
      "id": "peem-ice",
      "section": "peem",
      "date": "2026-09-21",
      "source": "Entropy",
      "url": "https://doi.org/10.3390/e28091039",
      "title": "人工自旋冰中的磁单极子缺陷如何成像？",
      "fact": "综述回顾了同步辐射 XMCD-PEEM 对 kagome 人工自旋冰的观测。研究人员从纳米磁岛的磁化取向识别成对缺陷，并追踪连接两端的翻转磁岛链。",
      "analysis": "读图时可沿链逐个核对磁岛方向。文中的磁单极子指自旋构型产生的集体激发。",
      "tags": [
        "综述",
        "XMCD-PEEM",
        "自旋冰"
      ],
      "rank": 3
    },
    {
      "id": "space-strain",
      "section": "solar",
      "date": "2026-12-14",
      "source": "Advanced Energy Materials",
      "url": "https://doi.org/10.1002/aenm.71925",
      "title": "热循环中，钙钛矿薄膜为何会在不同温区失稳？",
      "fact": "富甲脒三阳离子薄膜的同步辐射衍射显示，少加 MABr 时低温容易出现 δ 相，多加时高温下更易生成 PbI₂。MACl 辅助结晶的薄膜则在循环中保持较低的内应变和较稳定的晶相。",
      "analysis": "薄膜测试能定位失效温区。要判断空间电池的实际功率损失，还需测量封装器件在循环中的电输出。",
      "tags": [
        "地面热循环",
        "应变",
        "晶相"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-lunar",
      "section": "solar",
      "date": "2026-12-08",
      "source": "Sci",
      "url": "https://doi.org/10.3390/sci8120413",
      "title": "把太阳电池模型用到月面低温，需要重测哪些参数？",
      "fact": "这篇综述将多尺度建模流程扩展到 15–100 K，讨论深空和月面应用中的相变、离子迁移停滞、传输层载流子冻结及热膨胀失配，并区分实测、外推和假设参数。",
      "analysis": "低温输入缺失会影响输出预测。论文的温度区间描述建模范围，不能当作整机通过低温试验的记录。",
      "tags": [
        "综述",
        "深空",
        "月面",
        "低温建模"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-flex",
      "section": "solar",
      "date": "2026-12-07",
      "source": "Photochem",
      "url": "https://doi.org/10.3390/photochem6040048",
      "title": "柔性钙钛矿从近空间飞向外层空间，模组设计要考虑什么？",
      "fact": "综述分别讨论低空、近空间和外层空间的环境要求，并把柔性基底、封装与组件电路结合起来分析。针对小功率负载，作者还讨论了直流变换、最大功率点跟踪和负载的匹配。",
      "analysis": "比较飞行平台的单位质量输出时，应说明是否计入封装和电源管理电路的质量。该文汇总应用条件，未报告新的在轨试验。",
      "tags": [
        "综述",
        "柔性模组",
        "空间供电"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "space-cesium",
      "section": "solar",
      "date": "2026-11-17",
      "source": "Advanced Materials Technologies",
      "url": "https://doi.org/10.1002/admt.71477",
      "title": "未封装 CsPbBr₃ 电池在 120 °C 放置 900 小时后保留 94% 初始效率",
      "fact": "顺序真空沉积通过界面模板作用维持有利晶体取向，所得无添加剂器件效率约 9%。团队还制成面积 21.9 cm²、效率 4.43% 的柔性单片模组。",
      "analysis": "高温保持率来自小器件的地面恒温试验。柔性模组的效率是另一项结果，尚不能据此推算在轨寿命。",
      "tags": [
        "高温耐久",
        "地面测试",
        "柔性模组"
      ],
      "rank": 4,
      "topic": "space"
    },
    {
      "id": "devices-bond",
      "section": "solar",
      "date": "2026-12-19",
      "source": "Angewandte Chemie International Edition",
      "url": "https://doi.org/10.1002/anie.7529418",
      "title": "双层免掺杂空穴传输材料使正置电池效率达到 25.76%",
      "fact": "适度分子内氢键改善分子平面性，过强的分子间氢键则促使分子沿面内堆积。BT-NHC8 单层器件效率为 24.54%，依次沉积 BT-NCOC8 和 BT-NHC8 后，最佳效率达到 25.76%。",
      "analysis": "比较两种结构时要同时检查界面缺陷与垂直输运。双层设计改变了接触条件，效率提升不能全部归于迁移率。",
      "tags": [
        "单结",
        "正置",
        "空穴传输"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "devices-cellulose",
      "section": "solar",
      "date": "2026-12-18",
      "source": "Advanced Energy Materials",
      "url": "https://doi.org/10.1002/aenm.71987",
      "title": "柔性电池中，两种纤维素取代基分别改善成膜和耐弯折性",
      "fact": "醋酸纤维素调节前驱液流变并改善薄膜均匀性，最佳器件效率达 24.46%。季铵化纤维素延缓成核，对应器件在 2 mm 半径下向外弯折 1500 次后保留 83.77% 初始效率。",
      "analysis": "两项指标来自不同配方。筛选可弯折电源时，要在同一配方上比较初始功率和弯折后的绝对输出。",
      "tags": [
        "柔性单结",
        "弯折",
        "纤维素"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "devices-series",
      "section": "solar",
      "date": "2026-12-18",
      "source": "Solar RRL",
      "url": "https://doi.org/10.1002/solr.70575",
      "title": "钙钛矿硅叠层电池填充因子下降，怎样区分输运与复合损失？",
      "fact": "团队对欧姆接触硅基底上的钙钛矿电池进行变光照测试，并用漂移扩散模型分析。模拟显示，受限的垂直输运与界面复合相互影响，改变照明光谱也会改变填充因子。",
      "analysis": "光谱改变了载流子的产生位置。若只用固定串联电阻拟合，可能漏掉电子传输层界面附近的复合。",
      "tags": [
        "叠层",
        "填充因子",
        "器件模拟"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "ai-workbuddy",
      "section": "ai",
      "date": "2026-12-19",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/044/423.htm",
      "title": "腾讯 WorkBuddy 接入阿里 Qwen4-Max",
      "fact": "WorkBuddy 宣布将 Qwen4-Max 纳入内置模型，并计划逐步向全体用户开放。",
      "analysis": "团队切换模型时，可用同一组跨文件任务测试工具调用、上下文保留和实际费用。",
      "tags": [
        "办公智能体"
      ],
      "rank": 1,
      "reported": "2026-12-19 12:06:28 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-robot",
      "section": "ai",
      "date": "2026-12-19",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/044/595.htm",
      "title": "北京人形发布轮式人形机器人天轶 3.0",
      "fact": "北京人形在亦庄举行的生态伙伴大会上展示新品，公布的平均无故障工作时间达到千小时级。",
      "analysis": "平均无故障工作时间取决于负载和故障定义。实际部署还需看单次充电时长和维护停机记录。",
      "tags": [
        "机器人"
      ],
      "rank": 2,
      "reported": "2026-12-19 20:04:19 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-opus",
      "section": "ai",
      "date": "2026-12-18",
      "source": "Anthropic",
      "url": "https://www.anthropic.com/news/expanding-safeguards-ai-research",
      "title": "Anthropic 拟从下一代 Opus 起限制大模型预训练研究",
      "fact": "Anthropic 公告称，下一代 Opus 将拦截大语言模型预训练相关研究请求。公司还披露，自 Claude Fable 5.2 发布以来，已调整面向公众模型的训练方式。",
      "analysis": "评估使用范围时应分别测试预训练、微调和推理任务，记录触发限制的具体环节。",
      "tags": [
        "模型治理"
      ],
      "rank": 3,
      "reported": "2026-12-18（来源发布日）",
      "opinions": [
        {
          "who": "Sam McCandlish（Anthropic 联合创始人）",
          "when": "2026-12-18",
          "quote": "他在公告中解释，训练调整旨在放慢公开模型在大语言模型研发任务上的能力提升速度。",
          "url": "https://www.anthropic.com/news/expanding-safeguards-ai-research"
        }
      ],
      "moreSources": [
        {
          "name": "IT之家 12 月 19 日报道",
          "url": "https://www.ithome.com/1/044/408.htm"
        }
      ]
    },
    {
      "id": "ai-oversight",
      "section": "ai",
      "date": "2026-12-18",
      "source": "OpenAI",
      "url": "https://openai.com/index/human-oversight-of-ai-research/",
      "title": "研究人员能否复述 Codex 在实验中作出的关键选择？",
      "fact": "OpenAI 公布内部研究，跟踪 Codex 设计实验时所作的决定，再检验研究人员能否识别这些决定。即使是被研究者视为重要的选择，也可能在监督中遗漏。",
      "analysis": "科研记录中可单列样本筛选、评价指标和对照组变动，让复核者直接追查关键选择。",
      "tags": [
        "科研智能体"
      ],
      "rank": 4,
      "reported": "2026-12-18（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-grok",
      "section": "ai",
      "date": "2026-12-18",
      "source": "IT之家",
      "url": "https://m.ithome.com/html/1043981.htm",
      "title": "马斯克预告 Grok 4.8，称模型仍在强化学习阶段",
      "fact": "据 IT之家转述，马斯克在 X 上提及一款约 1.7 万亿参数的模型，计划下一周以 Grok 4.8 的名称发布。",
      "analysis": "发布时间来自个人预告。模型可用范围和推理成本仍待正式公布。",
      "tags": [
        "发布预告"
      ],
      "rank": 5,
      "reported": "2026-12-18 13:10 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-tgv",
      "section": "semi",
      "date": "2026-12-19",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/044/528.htm",
      "title": "TCL 华星展示超过 500 万个玻璃通孔的样品",
      "fact": "12 月 18 日广州技术创新大会上，TCL 华星展示高密度玻璃通孔样品，还披露在 510 mm × 515 mm 面板级玻璃芯基板上堆叠 12 层再布线层的进展。",
      "analysis": "大面板能否降低封装成本，取决于通孔缺陷、翘曲和多层对准造成的整板损失。",
      "tags": [
        "先进封装",
        "玻璃基板"
      ],
      "rank": 1,
      "reported": "2026-12-19 16:39:28 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-taylor",
      "section": "semi",
      "date": "2026-12-18",
      "source": "Tom’s Hardware",
      "url": "https://www.tomshardware.com/tech-industry/semiconductors/samsung-expands-taylor-texas-site-to-five-fabs-in-up-to-usd133-billion-plan-adds-2nm-and-below-logic-hbm-base-dies-and-packaging-support",
      "title": "三星得州泰勒园区扩建计划涉及五座晶圆厂",
      "fact": "据报道，三星考虑将泰勒园区扩至五座晶圆厂，投资方案上限约 1330 亿美元。规划产品包括 2 nm 及以下逻辑芯片和高带宽内存底部逻辑裸片。",
      "analysis": "五座是规划总数。区分厂房建设、设备搬入与客户验证，才能判断新增产能何时供应。",
      "tags": [
        "晶圆制造",
        "HBM"
      ],
      "rank": 2,
      "reported": "2026-12-18（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-brazos",
      "section": "semi",
      "date": "2026-12-18",
      "source": "Tom’s Hardware",
      "url": "https://www.tomshardware.com/tech-industry/semiconductors/tsmc-announces-a-usd22-6-billion-2nm-capable-fab-in-texas-third-tsmc-us-facility-is-around-30-miles-from-elon-musks-terafab",
      "title": "台积电得州新厂披露约 226 亿美元投资规模",
      "fact": "继选址消息后，媒体披露得州新晶圆厂造价约 226 亿美元，按可支持 2 nm 级制程规划。",
      "analysis": "建设和设备安装耗时数年，投产时实际使用的制程仍有调整空间。",
      "tags": [
        "先进制程"
      ],
      "rank": 3,
      "reported": "2026-12-18（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-marcy",
      "section": "semi",
      "date": "2026-12-17",
      "source": "Micron",
      "url": "https://investors.micron.com/news/press-release/2026/Micron-to-Invest-25-Billion-in-Marcy-New-York-for-its-First-U-S--Advanced-Packaging-Site-for-High-Bandwidth-Memory/default.aspx",
      "title": "美光拟在纽约州马西投资 250 亿美元建设 HBM 封装基地",
      "fact": "美光宣布建设公司在美国的首个 HBM 先进封装基地。纽约州支持方案包括项目期内 12 亿美元税收抵免和 2 亿美元基础设施资金。",
      "analysis": "晶圆完成后仍需堆叠、互连和测试。封装设备到厂进度将影响最终交付节奏。",
      "tags": [
        "HBM",
        "先进封装"
      ],
      "rank": 4,
      "reported": "2026-12-17（来源发布日）",
      "opinions": [],
      "moreSources": [
        {
          "name": "Tom’s Hardware",
          "url": "https://www.tomshardware.com/tech-industry/semiconductors/micron-announces-usd25-billion-hbm-packaging-facility-in-new-york-state-site-expected-to-begin-production-in-2031-create-18-000-jobs"
        }
      ]
    },
    {
      "id": "fin-gold",
      "section": "fin",
      "date": "2026-12-18",
      "source": "Investing.com",
      "url": "https://ca.investing.com/news/commodities-news/gold-heads-for-second-weekly-loss-as-fed-rate-hike-bets-weigh-on-bullion-5020403",
      "title": "现货金周五盘中跌至每盎司 3651 美元附近",
      "fact": "截至美东时间 15:52，现货黄金下跌 1.2% 至每盎司 3651.32 美元，当周累计跌幅约 2%。报道将金价承压与美元走强和美联储加息预期联系起来。",
      "analysis": "这是盘中报价。对比期货结算价时，要对齐交易时点和合约期限。",
      "tags": [
        "黄金",
        "美元"
      ],
      "rank": 1,
      "reported": "2026-12-18 15:52 美东时间（报价）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-stoxx",
      "section": "fin",
      "date": "2026-12-18",
      "source": "Investing.com",
      "url": "https://ca.investing.com/news/stock-market-news/european-stocks-rebound-from-threeweek-lows-as-tech-banks-lead-gains-5020591",
      "title": "科技和银行股带动欧洲股市从三周低点回升",
      "fact": "报道时欧洲斯托克 600 指数涨 1.2%，欧元区斯托克 50 指数涨 1.7%。科技、银行和资源板块领涨，此前市场已连续五个交易日承压。",
      "analysis": "大盘股指数涨幅较高，需结合行业覆盖面和后续成交量判断反弹能否延续。",
      "tags": [
        "欧洲股市"
      ],
      "rank": 2,
      "reported": "2026-12-18 03:22（来源页面时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-retail",
      "section": "fin",
      "date": "2026-12-18",
      "source": "Investing.com",
      "url": "https://ng.investing.com/news/economic-indicators/uk-retail-sales-rebound-in-november-beating-forecasts-despite-cautious-consumers-2867821",
      "title": "英国 11 月零售量环比增加 0.3%，超出预期",
      "fact": "市场原预计环比下降 0.3%。燃油采购和部分非食品商品需求支撑销量，实际增幅低于 10 月的 0.6%。",
      "analysis": "数据好于预期，但月度增速放缓。观察节日消费时还要区分促销提前和持续需求。",
      "tags": [
        "英国",
        "零售"
      ],
      "rank": 3,
      "reported": "2026-12-18 08:22（来源页面时间）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-photons",
      "section": "opt",
      "date": "2026-12-19",
      "source": "Laser & Photonics Reviews",
      "url": "https://doi.org/10.1002/lpor.72390",
      "title": "用双光子关联追踪 CsPbBr₃ 超晶格的超荧光演化",
      "fact": "研究人员把共焦显微光谱与条纹相机单光子探测结合，测量腔增强超荧光的二阶光子关联。包含时变驱动和耗散的 Tavis–Cummings 模型再现了超快类相变过程。",
      "analysis": "强度突增可能受泵浦波动影响，关联测量补充了发光偶极子如何协同辐射的信息。",
      "tags": [
        "光子关联",
        "超荧光"
      ],
      "rank": 1,
      "reported": "2026-12-19（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-water",
      "section": "opt",
      "date": "2026-12-18",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-80052-3",
      "title": "皮秒质子脉冲照射水，电子水合最多推迟约 173 ps",
      "fact": "团队用激光加速质子照射液态水，剂量率最高达 10¹³ Gy/s。相较低剂量率条件，电子水合延迟最多达 173 ± 4 ps，水合电子寿命缩短至 21 ± 3 ns。",
      "analysis": "作者将变化与相邻粒子径迹间的相互作用及复合增强联系起来。水中的动力学数据不能直接推断组织响应。",
      "tags": [
        "激光加速",
        "水合电子"
      ],
      "rank": 2,
      "reported": "2026-12-18（来源发布日）",
      "opinions": [],
      "moreSources": [
        {
          "name": "慕尼黑大学研究介绍",
          "url": "https://phys.org/news/2026-12-ultrashort-proton-pulses-reveal-electrons.html"
        }
      ]
    },
    {
      "id": "opt-copper",
      "section": "opt",
      "date": "2026-12-18",
      "source": "Modelling and Simulation in Materials Science and Engineering",
      "url": "https://doi.org/10.1088/1361-651x/aecd05",
      "title": "超快激光烧蚀铜，电子声子耦合模型能让预测深度相差多少？",
      "fact": "在脉宽 0.3–1.0 ps、能量密度 1500–2000 mJ/cm² 的模拟中，选用不同电子声子耦合模型，烧蚀深度预测相差约 2%–11%。研究还对照了 1 ps 激光的实验数据。",
      "analysis": "比较拟合结果时应同时报告光吸收模型。能量沉积深度不同也会改变表面升温。",
      "tags": [
        "激光加工",
        "双温模型"
      ],
      "rank": 3,
      "reported": "2026-12-18（来源发布日）",
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-21": [
    {
      "id": "peem-oxide",
      "section": "peem",
      "date": "2026-12-02",
      "source": "International Journal of Molecular Sciences",
      "url": "https://doi.org/10.3390/ijms272310910",
      "title": "氧化钨遇到氢气，如何把表面变化与电阻响应对应起来？",
      "fact": "金属氧化物气敏材料综述回顾了 WO₃ 传感器研究。原研究把 XPEEM、低能电子显微术、紫外和 X 射线光电子能谱与电学测量结合，用于分析气体暴露前后的电子结构变化。",
      "analysis": "先核对谱图与电阻曲线是否来自同一轮气体暴露。若测量条件或时间不同，局域对比度与整体电阻就很难逐点对应。",
      "tags": [
        "综述",
        "XPEEM",
        "气敏材料"
      ],
      "rank": 1
    },
    {
      "id": "peem-helicity",
      "section": "peem",
      "date": "2026-11-22",
      "source": "Materials",
      "url": "https://doi.org/10.3390/ma19234952",
      "title": "XMCD-PEEM 能为斯格明子螺旋度读出提供哪些证据？",
      "fact": "这篇综述比较了多种磁成像方案。XMCD-PEEM 可在选定元素的吸收边测量圆二色性不对称度，作者将这种磁纹理观测与螺旋度量子态读出的要求分开讨论。",
      "analysis": "能识别磁芯极性或不同磁性子晶格，仍不足以证明已区分逻辑态。读图时应先看实验对哪个磁化分量敏感。",
      "tags": [
        "综述",
        "XMCD-PEEM",
        "斯格明子"
      ],
      "rank": 2
    },
    {
      "id": "peem-contrast",
      "section": "peem",
      "date": "2026-09-16",
      "source": "Science Advances",
      "url": "https://doi.org/10.1126/sciadv.aef3254",
      "title": "观察纳米磁畴时，X-PEEM 与透射显微镜分别看到了哪一层？",
      "fact": "自旋纹理综述图 9 并列展示了 X-PEEM 和透射磁性 X 射线显微图。前者收集逸出电子，对表面更敏感，后者通过样品的透射信号获得磁畴对比。",
      "analysis": "对比多层膜的两类磁畴图时，先考虑电子逃逸深度和样品厚度。不同深度的磁化取向可能让同一位置呈现不同对比。",
      "tags": [
        "方法综述",
        "X-PEEM",
        "磁畴"
      ],
      "rank": 3
    },
    {
      "id": "peem-edge",
      "section": "peem",
      "date": "2026-07-27",
      "source": "Photonics Research",
      "url": "https://doi.org/10.1364/prj.596596",
      "title": "ReS₂ 边缘在形成异质结后为何反而延缓电子弛豫？",
      "fact": "时间分辨 PEEM 实验发现，孤立单层 ReS₂ 的边缘有利于复合，形成 WSe₂/ReS₂ 异质结后，相应边缘区域的层间电子弛豫明显变慢。作者通过计算将其与边缘局域平带引起的动量失配和空间分离联系起来。",
      "analysis": "测量给出的是局域动力学差异，平带机制来自计算解释。比较寿命时要区分孤立单层、层间重叠区和边缘。",
      "tags": [
        "原始研究",
        "TR-PEEM",
        "异质结"
      ],
      "rank": 4
    },
    {
      "id": "space-flexible",
      "section": "solar",
      "date": "2026-11-13",
      "source": "Small",
      "url": "https://doi.org/10.1002/smll.76771",
      "title": "面向轻质供电的柔性电池，3-甲基腺嘌呤钝化后效率达 25.11%",
      "fact": "研究把空间供电列为柔性电池的潜在用途。3-甲基腺嘌呤通过多位点相互作用改善结晶，处理后的器件在 50 °C 最大功率跟踪试验中保留初始效率的 95.3%。",
      "analysis": "这是地面候选器件。摘要未注明跟踪时长，无法据此比较寿命。判断航天适用性还需给出封装后比功率和辐照数据。",
      "tags": [
        "空间候选器件",
        "地面测试",
        "柔性光伏"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-lca",
      "section": "solar",
      "date": "2026-11-12",
      "source": "Carbon Neutralization",
      "url": "https://doi.org/10.1002/cnl2.70214",
      "title": "航空航天光伏如何纳入钙钛矿技术的生命周期评估？",
      "fact": "综述把航空航天列为钙钛矿光伏的应用方向之一，梳理效率、制造成本与产业部署进展，并讨论用生命周期评价估算碳足迹的方法。",
      "analysis": "若用于空间电源方案比较，还需单列支撑和封装质量、任务时长及寿命末期输出。该综述没有给出新在轨试验。",
      "tags": [
        "应用综述",
        "航空航天",
        "生命周期"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-gamma",
      "section": "solar",
      "date": "2026-09-06",
      "source": "Discover Electronics",
      "url": "https://doi.org/10.1007/s44291-026-00268-x",
      "title": "混卤薄膜的辐照响应随剂量改变，15 kGy 与 25 kGy 结果相反",
      "fact": "研究比较三种铯甲脒铅卤薄膜在 0–25 kGy 伽马射线下的变化。含溴样品的 X 射线衍射分析显示，晶粒相干尺寸从约 51.5 nm 增至 15 kGy 时的 137 nm，到 25 kGy 时降至约 25.7 nm。",
      "analysis": "中等剂量下结晶改善不能外推至更大剂量。该试验针对薄膜，评估空间电池还应区分粒子类型、屏蔽条件与器件功率损失。",
      "tags": [
        "伽马辐照",
        "薄膜",
        "地面模拟"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "space-voltage",
      "section": "solar",
      "date": "2026-08-06",
      "source": "Applied Physics Letters",
      "url": "https://doi.org/10.1063/5.0343201",
      "title": "温度降到 240 K 以下，钙钛矿电池的电压增益为何受限？",
      "fact": "研究在 300–160 K 比较钙钛矿与砷化镓电池。随温度下降，砷化镓开路电压近似线性增加，钙钛矿器件的增益受限，并在低于 240 K 时出现 S 形电流电压曲线。",
      "analysis": "评估低温空间工况时，除开路电压外还要看最大功率点附近的曲线形状。低温台架试验未包含完整轨道环境。",
      "tags": [
        "低温",
        "空间电源",
        "砷化镓"
      ],
      "rank": 4,
      "topic": "space"
    },
    {
      "id": "devices-pnai",
      "section": "solar",
      "date": "2026-12-21",
      "source": "ACS Applied Materials & Interfaces",
      "url": "https://doi.org/10.1021/acsami.6c19311",
      "title": "埋底界面引入 PNAI 后，电池效率从 22.98% 提升至 26.16%",
      "fact": "研究人员在 SnO₂ 与钙钛矿之间引入 PNAI，转化残余 PbI₂，并用球差校正透射电镜跟踪热老化时的界面演变。器件在 85 °C 热处理 1500 小时后保留 93.4% 初始效率，连续运行 2600 小时后保留 92.3%。",
      "analysis": "热处理和连续运行属于两组试验。判断界面稳定性时，要分别记录温度、光照和负载。",
      "tags": [
        "单结",
        "埋底界面",
        "热稳定性"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "devices-covalent",
      "section": "solar",
      "date": "2026-12-20",
      "source": "Small",
      "url": "https://doi.org/10.1002/smll.77321",
      "title": "羟基化 C₆₀ 改善倒置电池界面结合，认证效率达 26.64%",
      "fact": "研究借助光解在 C₆₀ 表面引入稀疏羟基，为原子层沉积 SnO₂ 提供锚定位点。器件在湿热、热循环、湿冻测试中的效率损失均低于 5%，团队还报告了三个月户外测试结果。",
      "analysis": "三个月的户外记录有助于检查短期界面稳定性。长期可靠性仍需跨季节和不同气候条件的对照。",
      "tags": [
        "倒置单结",
        "户外测试",
        "原子层沉积"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "devices-triple",
      "section": "solar",
      "date": "2026-12-19",
      "source": "ACS Applied Electronic Materials",
      "url": "https://doi.org/10.1021/acsaelm.6c02113",
      "title": "半透明全钙钛矿三结电池，应把多少近红外光留给后级？",
      "fact": "设计分析比较两条路线。一条保留锡铅窄带隙底结，让三结自身尽量多吸光。另一条把最低带隙提高到约 1.5–1.6 eV，让近红外光透过并到达电气独立的后级电池。",
      "analysis": "比较两条路线时，要统一入射光谱并合计前后器件的输出。单独评价前层会漏掉透射光的用途。",
      "tags": [
        "三结",
        "叠层",
        "半透明",
        "设计分析"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "ai1",
      "showinwayId": "ai1",
      "section": "ai",
      "rank": 1,
      "title": "Gemini 默认轻量模型更换，语音交互与音乐编辑也有更新",
      "fact": "据第一财经 12 月 20 日报道，谷歌于北京时间 19 日推出 Helium，接替聊天窗口默认的 Hydrogen。同周更新还包括两款低延迟实时语音模型，以及支持局部修改歌词和乐器的 Lyria 4。",
      "analysis": "比较高频任务成本时，要把并行调用、重试和人工返工都算进每次成功交付的费用。",
      "date": "2026-12-20",
      "reported": "2026-12-20 08:33 北京时间",
      "source": "第一财经",
      "url": "https://www.yicai.com/news/103498170.html",
      "tags": [
        "模型更新"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s1",
      "showinwayId": "s1",
      "section": "semi",
      "rank": 1,
      "title": "台积电计划 2027 年与大陆车芯客户启动 N3A 合作",
      "fact": "据网易科技报道，罗镇球 12 月 19 日在地平线技术生态大会上介绍，台积电与大陆汽车芯片企业的 N7、N5 合作项目已进入量产。双方拟于 2027 年陆续开展 N3A 合作，应用方向包括高级别自动驾驶与数字座舱。",
      "analysis": "车规工艺从启动合作到批量交货，还要经过流片、可靠性验证与客户定点。",
      "date": "2026-12-20",
      "reported": "2026-12-20 08:46 北京时间",
      "source": "网易科技（新浪转载）",
      "url": "https://finance.sina.com.cn/stock/t/2026-12-20/doc-inketuvx8312862.shtml",
      "tags": [
        "车规芯片"
      ],
      "opinions": [
        {
          "who": "罗镇球（台积电中国总经理）",
          "when": "2026-12-19",
          "quote": "提供稳定、可靠的车规级先进工艺以及产能支持",
          "url": "https://finance.sina.com.cn/stock/t/2026-12-20/doc-inketuvx8312862.shtml"
        }
      ],
      "moreSources": []
    },
    {
      "id": "f1",
      "showinwayId": "f1",
      "section": "fin",
      "rank": 1,
      "title": "本周关注两期限 LPR 报价和 4000 亿元 MLF 到期",
      "fact": "中国证券报 20 日预告，12 月 21 日将发布新一期贷款市场报价利率，25 日有 4000 亿元中期借贷便利到期。新华财经汇总的央行数据显示，11 月末社会融资规模存量为 470.67 万亿元，同比增长 7%。本条按预告列示，未计入本月新报价或续做金额。",
      "analysis": "贷款定价与银行中期资金供给分别观察。计算净投放还要从新操作量中扣除到期量。",
      "date": "2026-12-20",
      "reported": "2026-12-20 13:40 北京时间",
      "source": "中国证券报（东方财富转载）",
      "url": "https://finance.eastmoney.com/a/202612203959828934.html",
      "tags": [
        "利率观察"
      ],
      "opinions": [],
      "moreSources": [
        {
          "name": "新华财经周报",
          "url": "https://www.cnfin.com/yw-lb/detail/20261220/4511534_1.html"
        }
      ]
    },
    {
      "id": "o1",
      "showinwayId": "o1",
      "section": "opt",
      "rank": 1,
      "title": "预印本回顾｜块体 KGW 展宽后，脉宽从 129 fs 缩至 57 fs",
      "fact": "Tianran Li 等在 12 月 17 日上线的预印本中报告，在 700–900 nm 波段，低于 50 nJ 的脉冲可以驱动块体 KGW 光谱展宽。700 nm 下展宽阈值约为 18 nJ。团队还展示了从 129 fs 到 57 fs 的脉冲压缩。",
      "analysis": "低单脉冲能量下的展宽有利于探索高重复频率光源后压缩。18 nJ 对应特定波长的展宽阈值，不能据此确定压缩实验的入射能量。",
      "date": "2026-12-17",
      "reported": "2026-12-17 05:59 北京时间",
      "source": "arXiv 预印本",
      "url": "https://arxiv.org/abs/2612.27581",
      "tags": [
        "非线性光学"
      ],
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-22": [
    {
      "id": "peem-gap",
      "section": "peem",
      "date": "2026-08-28",
      "source": "Applied Microscopy",
      "url": "https://doi.org/10.1186/s42649-026-00143-9",
      "title": "XPEEM 的功函数成像分辨率能否直接用于带隙测量？",
      "fact": "这篇局域带隙测量综述对照多种显微谱学手段。文中列举的能量过滤 XPEEM 可在小于 50 nm 的尺度上绘制化学态或功函数分布，但该指标来自特定光电子成像实验。",
      "analysis": "评价带隙图时，要检查是否直接确定了带边，以及空间分辨率如何标定。仅凭功函数变化无法确定局域带隙大小。",
      "tags": [
        "方法综述",
        "XPEEM",
        "功函数"
      ],
      "rank": 1
    },
    {
      "id": "peem-wall",
      "section": "peem",
      "date": "2026-08-21",
      "source": "Advanced Science",
      "url": "https://doi.org/10.1002/advs.77210",
      "title": "应变如何改变范德华异质结构中的磁畴密度？",
      "fact": "综述图 3c 回顾了 Fe₃GeTe₂/In₂Se₃ 的 XPEEM 成像。研究将畴壁增多与应变降低交换刚度、减小畴壁形成能联系起来，并报告居里温度下降约 20 K。",
      "analysis": "畴壁分布来自图像，交换刚度变化属于机制解释。跨样品比较时需要同时核对厚度和测量温度。",
      "tags": [
        "综述",
        "XPEEM",
        "范德华异质结"
      ],
      "rank": 2
    },
    {
      "id": "peem-nidca",
      "section": "peem",
      "date": "2026-07-24",
      "source": "Angewandte Chemie International Edition",
      "url": "https://doi.org/10.1002/anie.1508970",
      "title": "动量分辨 PEEM 探测银表面镍配位链的价带",
      "fact": "研究人员在 Ag(100) 上构筑镍与 9,10-二氰基蒽形成的线性配位链。在 90 K 下用 30 eV 的 p 偏振光采集动量图，按能量逐层积分得到价带谱，并结合其他谱学证据判断镍的形式氧化态为零。",
      "analysis": "图 3 的分子层、配位链及补充材料中的裸银参照可用来辨别基底贡献。判断价态还要结合独立谱学证据。",
      "tags": [
        "原始研究",
        "动量分辨PEEM",
        "镍配位链"
      ],
      "rank": 3
    },
    {
      "id": "peem-kagome",
      "section": "peem",
      "date": "2026-07-17",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-74096-8",
      "title": "激光 PEEM 在 CsCr₃Sb₅ 中分辨三种取向的畴",
      "fact": "研究团队用偏振激光 PEEM 在约 55 K 以下观察到与自旋密度波相关的三畴结构。弹性电阻测量还在约 64 K 发现旋转对称性破缺，作者认为这更符合电荷密度波有序。",
      "analysis": "两种温度特征来自互补测量。把图像的偏振差分信号与输运异常分开标注，有助于判断两类有序出现的先后。",
      "tags": [
        "原始研究",
        "激光PEEM",
        "磁有序"
      ],
      "rank": 4
    },
    {
      "id": "space-pass",
      "section": "solar",
      "date": "2026-09-12",
      "source": "Advanced Energy Materials",
      "url": "https://doi.org/10.1002/aenm.71574",
      "title": "空间光伏候选吸收层如何抑制碘离子迁移？",
      "fact": "作者将无机混卤钙钛矿列为叠层和空间光伏候选材料。刚性双硫脲分子 1,4-PBTU 通过氢键和配位作用钝化表面，最佳电池效率为 21.72%。未封装器件在 65 °C 下放置 800 小时后仍保留超过 90% 的初始效率。",
      "analysis": "这是地面恒温测试。空间应用还需检验真空、粒子辐照和反复温变下的性能。",
      "tags": [
        "候选材料",
        "地面热稳定性",
        "无机钙钛矿"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-amzero",
      "section": "solar",
      "date": "2026-08-26",
      "source": "Materials",
      "url": "https://doi.org/10.3390/ma19173618",
      "title": "从地面光谱换到 AM0，全钙钛矿叠层的最佳厚度如何变化？",
      "fact": "外量子效率模拟显示，在 AM0 光谱下，将全钙钛矿叠层的宽、窄带隙吸收层分别调至 310 和 1200 nm，预测短路电流密度从 18.56 增至 19.72 mA/cm²。AM1.5 下对应的优化厚度则为 356 和 1200 nm。",
      "analysis": "计算沿用了已有器件的开路电压和填充因子。实际增厚可能改变复合和输运，模拟的效率增益仍需制样验证。",
      "tags": [
        "AM0",
        "光学模拟",
        "叠层"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-shock",
      "section": "solar",
      "date": "2026-07-27",
      "source": "Advanced Energy Materials",
      "url": "https://doi.org/10.1002/aenm.71312",
      "title": "模拟低轨快速温变，复合钝化器件经 100 次循环保留 95% 初始效率",
      "fact": "团队把氧化铈纳米颗粒和苯乙基碘化铵用于界面处理。在 −80 至 80 °C 之间以每分钟 16 °C 的速率进行热冲击，处理组完成 100 次循环后保留 95% 的初始效率，优于不含氧化铈的对照。",
      "analysis": "快速温变能揭示界面热应力引起的失效。换算在轨可用时间还需考虑轨道温度曲线、辐照和运行负载。",
      "tags": [
        "低轨模拟",
        "热冲击",
        "界面钝化"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "devices-sam",
      "section": "solar",
      "date": "2026-12-21",
      "source": "ACS Energy Letters",
      "url": "https://doi.org/10.1021/acsenergylett.6c03255",
      "title": "毛细辅助涂布将自组装单分子层用于 105 cm² 宽带隙模组",
      "fact": "研究团队借助毛细作用沉积自组装单分子层，获得与旋涂相近的界面和光伏表现，同时减少材料与设备需求。宽带隙钙钛矿模组面积最大达 105 cm²，效率约 17%。",
      "analysis": "放大工艺时可分别统计边缘、中心和互连区的损失，判断成膜均匀性是否仍是效率瓶颈。",
      "tags": [
        "大面积模组",
        "SAM",
        "涂布"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "devices-bromide",
      "section": "solar",
      "date": "2026-12-21",
      "source": "ACS Applied Materials & Interfaces",
      "url": "https://doi.org/10.1021/acsami.6c19515",
      "title": "前驱体中 PbBr₂ 过量 25%，退火后电池效率仍可接近配比准确的对照",
      "fact": "研究利用富铅组分蒸气压的差异，在沉积后高温退火时选择性去除富铅相，同时改善结晶。起始 PbBr₂ 过量达 25% 的 CsPbBr₃ 电池经处理后，效率与化学计量配比对照相近。",
      "analysis": "提高配方容忍度有利于制程控制。用于叠层时，应先检查底电池和传输层能否承受这一步的温度。",
      "tags": [
        "宽带隙",
        "单结",
        "叠层候选"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "devices-snos",
      "section": "solar",
      "date": "2026-12-20",
      "source": "Small Methods",
      "url": "https://doi.org/10.1002/smtd.71302",
      "title": "硫改性氧化锡界面用于真空蒸镀 FAPbI₃ 电池",
      "fact": "研究在原子层沉积的 SnO₂ 表面形成氧硫化锡薄层，改善电子传输层与钙钛矿的界面。最佳纯 FAPbI₃ 蒸镀器件效率达到 18.63%，环境稳定性也有提高。",
      "analysis": "评价真空工艺能否放大，除最佳效率外，还要看不同位置的界面组分和器件性能分布。",
      "tags": [
        "单结",
        "真空蒸镀",
        "电子传输层"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "ai1",
      "showinwayId": "ai1",
      "section": "ai",
      "rank": 1,
      "title": "Voyager 计划拟向合作方提供 GPT-Ada 访问权",
      "fact": "Axios 援引知情人士称，OpenAI 正推进 Voyager 计划，其中包括尚未向公众和普通订阅用户开放的 GPT-Ada。报道还称，OpenAI 和 Anthropic 均向潜在合作方提出过付费使用未公开模型的方案。具体成交情况尚未获确认。",
      "analysis": "采购方能从提前访问中获得多少价值，取决于领先公开版本的时间、可调用规模和数据使用条款。",
      "date": "2026-12-21",
      "reported": "2026-12-21 21:45 北京时间",
      "source": "Axios",
      "url": "https://www.axios.com/2026/12/21/scoop-openai-anthropic-deals-unreleased-models",
      "tags": [
        "模型授权"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s1",
      "showinwayId": "s1",
      "section": "semi",
      "rank": 1,
      "title": "美国参众两院先后通过涉及先进芯片和半导体设备的出口管制立法",
      "fact": "美联社报道，美国参议院当地时间 12 月 20 日凌晨无异议通过三项法案，涉及先进 AI 芯片与半导体制造设备。其中 MATCH 要求联邦机构加强与盟友的协调。首篇报道时仍待众议院处理。北京时间 22 日 05:35，美联社后续报道确认众议院已通过相关法案，下一步送交总统签署。",
      "analysis": "判断设备供应商受到的影响，要逐项核实最终文本涵盖的产品、执行时间和盟友配套措施。",
      "date": "2026-12-21",
      "reported": "2026-12-21 03:46 北京时间",
      "source": "美联社",
      "url": "https://apnews.com/article/154d0d0aa1d72b540fdd49ca5e1e7cac",
      "tags": [
        "出口管制"
      ],
      "opinions": [],
      "moreSources": [
        {
          "name": "美联社众议院后续报道（12 月 22 日 05:35 北京时间）",
          "url": "https://apnews.com/article/c9e2cf6aa5d50855eb8328f43faa74f7"
        }
      ]
    },
    {
      "id": "f1",
      "showinwayId": "f1",
      "section": "fin",
      "rank": 1,
      "title": "美股三大指数收涨，标普 500 上涨 0.66%",
      "fact": "东方财富 Choice 汇总显示，美东时间周一，道指涨 0.45%，报 49799.83 点；标普 500 涨 0.66%，报 7349.16 点；纳斯达克综合指数涨 0.52%，报 25017.28 点。欧洲市场德国 DAX 和法国 CAC 40 分别上涨 1.26% 和 0.82%。",
      "analysis": "三个美国主要股指中标普 500 涨幅最大。判断涨势是否扩散，还需要比较等权指数和上涨家数。",
      "date": "2026-12-22",
      "reported": "2026-12-22 05:15 北京时间",
      "source": "东方财富 Choice",
      "url": "https://finance.eastmoney.com/a/202612223960607037.html",
      "tags": [
        "全球市场"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f2",
      "showinwayId": "f2",
      "section": "fin",
      "rank": 2,
      "title": "两期限 LPR 连续 19 个月持平，企业新贷款利率同比下降",
      "fact": "12 月 21 日公布的一年期 LPR 为 3.0%，五年期以上为 3.5%。据中新社报道，11 月企业新发放本外币贷款加权平均利率约为 2.9%，比上年同期低约 20 个基点。",
      "analysis": "LPR 是报价基准，新增贷款利率还受到银行资金成本、借款人结构与定价加减点影响。",
      "date": "2026-12-21",
      "reported": "2026-12-21 19:07 北京时间",
      "source": "中国新闻网",
      "url": "https://www.chinanews.com.cn/cj/2026/12-21/10752459.shtml",
      "tags": [
        "贷款定价"
      ],
      "opinions": [
        {
          "who": "庞溟（中国首席经济学家论坛成员）",
          "when": "12月21日",
          "quote": "尽管年内LPR未作调整，但实体经济融资成本依然保持在较低水平。",
          "url": "https://www.chinanews.com.cn/cj/2026/12-21/10752459.shtml"
        }
      ],
      "moreSources": [
        {
          "name": "中国证券报（中国经济网转载）",
          "url": "https://finance.ce.cn/bank12/scroll/202612/t20261222_3337484.shtml"
        }
      ]
    },
    {
      "id": "o1",
      "showinwayId": "o1",
      "section": "opt",
      "rank": 1,
      "title": "预印本回顾｜极紫外探针在二氧化钒薄膜中测到长寿命布里渊振荡",
      "fact": "Anya Grafov 等人用脉冲激发 VO₂ 薄膜中的纵向声波，再以高次谐波产生的多波长极紫外脉冲测量反射率。尽管极紫外光的吸收长度很短，实验仍记录到振幅大、持续时间长的振荡。数值模拟提示，表面纳米结构的尺寸接近探针波长，可能增强信号。",
      "analysis": "可在膜厚一致的条件下改变表面粗糙度，再按波长和入射角对比振荡包络，区分光学信号增强与声学衰减。",
      "date": "2026-12-18",
      "reported": "2026-12-18 13:15 北京时间",
      "source": "arXiv 预印本",
      "url": "https://arxiv.org/abs/2612.30052",
      "tags": [
        "超快声学"
      ],
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-23": [
    {
      "id": "peem-ir",
      "section": "peem",
      "date": "2026-12-21",
      "source": "Journal of the American Chemical Society",
      "url": "https://doi.org/10.1021/jacs.6c07471",
      "title": "XPEEM 元素分布图揭示铱膜与二氧化钛的接触区域",
      "fact": "团队比较多种铱和二氧化钛模型催化剂，发现铱膜上方的 TiO₂ 纳米颗粒可提高析氧反应的本征活性和抗腐蚀稳定性。研究将原位 XPEEM 元素成像与近边吸收谱、低能电子显微镜和 XPS 深度分析结合，追踪两种元素的化学态。",
      "analysis": "XPEEM 给出元素的空间分布。作者提出的肖特基接触模型还依赖能谱与深度信息，无法仅从图像亮暗推断界面电荷转移。",
      "tags": [
        "原始研究",
        "XPEEM",
        "催化界面"
      ],
      "rank": 1
    },
    {
      "id": "peem-spleed",
      "section": "peem",
      "date": "2026-08-01",
      "source": "e-Journal of Surface Science and Nanotechnology",
      "url": "https://doi.org/10.1380/ejssnt.2026-012",
      "title": "如何用两组散射能量下的强度图重建自旋极化？",
      "fact": "研究利用 SPLEED 型多通道探测器，在有效谢尔曼函数符号相反的两个散射能量下采集图像，校正探测器不均匀性和反射率变化。以 Au(111) 表面态为例，重建结果分辨出内外两支相反的切向自旋分量。",
      "analysis": "图像归一化时须保留每组能量的反射率信息。否则固定位置的探测器响应差异也可能进入自旋极化图。",
      "tags": [
        "方法研究",
        "自旋分辨光发射显微术",
        "Au(111)"
      ],
      "rank": 2
    },
    {
      "id": "peem-is",
      "section": "peem",
      "date": "2026-07-10",
      "source": "Vacuum and Surface Science",
      "url": "https://doi.org/10.1380/vss.69.358",
      "title": "同一台光发射显微镜如何切换实空间和动量空间？",
      "fact": "仪器论文介绍成像型自旋分辨光发射显微镜 iSPEM。研究团队将基于 PEEM 的电子透镜、双重成像能量分析器与多通道自旋探测器组合，使仪器能在两种成像模式间快速切换。",
      "analysis": "实空间图有助于选择样品区域，动量空间图显示相应电子态。跨模式比较时应记录选区、能量窗口和样品方位。",
      "tags": [
        "仪器",
        "PEEM",
        "动量空间"
      ],
      "rank": 3
    },
    {
      "id": "peem-crte",
      "section": "peem",
      "date": "2026-07-10",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-75472-0",
      "title": "不同晶相的超薄碲化铬，哪些能在零场冷却后看到磁畴？",
      "fact": "研究人员在 Cr L₃ 吸收边附近进行 XMCD-PEEM 测量。双层 Cr₁₊δTe₂ 和单层 CrTe 中出现方向相反的铁磁畴，少层 CrTe₃ 和单层 CrTe₂ 在相同测量中没有明显圆二色性对比。",
      "analysis": "没有明显磁对比还可能涉及磁矩方向和探测灵敏度。论文结合结构表征和其他磁性证据区分不同晶相。",
      "tags": [
        "原始研究",
        "XMCD-PEEM",
        "二维磁性"
      ],
      "rank": 4
    },
    {
      "id": "space-vacuum",
      "section": "solar",
      "date": "2026-12-18",
      "source": "IEEE ESPC 2026（日期为 DOI 登记日）",
      "url": "https://doi.org/10.1109/espc73204.2026.11825270",
      "title": "真空冷热循环 11 次后，混卤电池反超初始效率更高的富碘电池",
      "fact": "研究在真空中将温度从 −80 °C 循环至 120 °C。富碘电池效率从 20.1% 降至 17.0%，碘溴混卤电池从 17.9% 降至 17.7%，保留约 98.9% 的初始效率。",
      "analysis": "样品排序随循环改变，选择电源时需要并列比较初始和循环后输出。11 次地面循环尚不足以预测在轨寿命。",
      "tags": [
        "会议论文",
        "真空热循环",
        "混卤"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-insitu",
      "section": "solar",
      "date": "2026-12-18",
      "source": "IEEE ESPC 2026（日期为 DOI 登记日）",
      "url": "https://doi.org/10.1109/espc73204.2026.11825207",
      "title": "原位记录 100 keV 质子轰击后的室温恢复",
      "fact": "团队跟踪倒置三阳离子钙钛矿电池，最高质子注量为每平方厘米 5×10¹⁴ 个。较低注量每平方厘米 10¹³ 个时，器件在室温下出现明显性能恢复。研究还识别出位移损伤和电子传输层退化。",
      "analysis": "辐照结束后再运输和测试可能错过部分恢复过程。比较不同机构的保持率时，应核对停束至读数的时间。",
      "tags": [
        "会议论文",
        "质子辐照",
        "原位测试"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-pet",
      "section": "solar",
      "date": "2026-12-18",
      "source": "IEEE ESPC 2026（日期为 DOI 登记日）",
      "url": "https://doi.org/10.1109/espc73204.2026.11825269",
      "title": "柔性 PET 基底上，宽带隙空间光伏候选电池效率达到 19.1%",
      "fact": "约 1.75 eV 的倒置电池在 PET 上初始效率约 12%，经表面钝化后达到约 16%，再加减反射涂层后达到 19.1%。团队另在真空中用 600 keV 电子评估辐照稳定性。",
      "analysis": "19.1% 是优化后的器件效率。解读辐照测试还要区分吸收层本身与完整器件的变化。",
      "tags": [
        "会议论文",
        "柔性光伏",
        "电子辐照"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "space-solvent",
      "section": "solar",
      "date": "2026-08-27",
      "source": "Advanced Science",
      "url": "https://doi.org/10.1002/advs.77395",
      "title": "面向空间供电的 CsPbI₂Br 候选电池，怎样减少残留溶剂？",
      "fact": "研究通过调整溶剂组成削弱富 DMSO 的溶剂化壳层，改善薄膜结晶并降低表面粗糙度。处理后，全无机 CsPbI₂Br 电池效率从 12.7% 提高到 14.0%。",
      "analysis": "作者把空间光伏列为这种宽带隙材料的潜在用途。这里的成膜与效率数据尚不能说明真空或辐照耐受能力。",
      "tags": [
        "期刊论文",
        "候选材料",
        "全无机"
      ],
      "rank": 4,
      "topic": "space"
    },
    {
      "id": "space-lead",
      "section": "solar",
      "date": "2026-08-12",
      "source": "ChemSusChem",
      "url": "https://doi.org/10.1002/cssc.70947",
      "title": "空间光伏如何权衡含铅器件的封装与质量？",
      "fact": "这篇综述比较铅吸附、固定与回收技术，并专门讨论空间部署。作者指出，地面使用的厚重封装与回收方案很难直接移植到轻质空间电源，设计还要兼顾耐辐射和冷热循环。",
      "analysis": "比较单位质量功率时应将阻隔层与承载结构计入总质量，再按发射、运行和任务结束阶段分别评估铅管理需求。",
      "tags": [
        "期刊综述",
        "封装",
        "空间光伏"
      ],
      "rank": 5,
      "topic": "space"
    },
    {
      "id": "space-ptaa",
      "section": "solar",
      "date": "2026-06-02",
      "source": "Communications Engineering",
      "url": "https://doi.org/10.1038/s44172-026-00695-4",
      "title": "模拟空间温变时，双层空穴传输结构如何减轻界面应力？",
      "fact": "研究比较 PTAA、MeO-2PACz 和两者组成的双层结构，测试涵盖真空、AM0 光照和 −40 至 90 °C 热循环。双层器件循环后保留初始性能的 73%，作者将改善归因于聚合物减轻应力并抑制 δ 相转变。",
      "analysis": "研究关注空穴传输层与吸收层的热机械匹配。不同试验的温区和循环次数有别，保持率不能直接用来排名。",
      "tags": [
        "期刊论文",
        "AM0",
        "热循环"
      ],
      "rank": 6,
      "topic": "space"
    },
    {
      "id": "devices-anchor",
      "section": "solar",
      "date": "2026-12-22",
      "source": "ACS Nano",
      "url": "https://doi.org/10.1021/acsnano.6c11774",
      "title": "双向锚定改善宽带隙埋底界面，全钙钛矿叠层效率达 29.80%",
      "fact": "研究采用 ATFBA 同时作用于自组装单分子层和钙钛矿晶格。1.77 eV 单结电池效率为 21.02%，开路电压为 1.36 V。制成单片叠层后，孔径面积为 0.05 和 1.04 cm² 的器件效率分别为 29.80% 和 29.06%。",
      "analysis": "孔径面积扩大约 21 倍，效率相差 0.74 个百分点。后续放大到模组还需核算互连损失。",
      "tags": [
        "全钙钛矿叠层",
        "单结",
        "埋底界面"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "devices-iso",
      "section": "solar",
      "date": "2026-12-22",
      "source": "Journal of the American Chemical Society",
      "url": "https://doi.org/10.1021/jacs.6c21391",
      "title": "三足分子怎样同时固定在导电基底和钙钛矿之间？",
      "fact": "iso-PATAT-Cl 的两个锚定基团优先与透明导电氧化物结合，第三个朝向吸收层。研究报告 1.54 eV 电池效率为 25.8%，按 ISOS-L-1 连续光照 3600 小时后仍保留最高效率的 84%。",
      "analysis": "论文还通过二次离子质谱跟踪运行 1000 小时后的界面分子含量。分子保留与器件输出分别反映化学和电学稳定性。",
      "tags": [
        "单结",
        "界面锚定",
        "光照稳定性"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "devices-sn",
      "section": "solar",
      "date": "2026-12-22",
      "source": "ACS Applied Energy Materials",
      "url": "https://doi.org/10.1021/acsaem.6c03499",
      "title": "氟代碱基帮助锡铅混合电池抑制锡氧化",
      "fact": "2-氟腺嘌呤通过两个氮原子桥接相邻锡铅位点。最佳器件效率从对照的 11.10% 提高到 14.75%。未封装器件在相对湿度 60%–80% 的空气中避光保存 1000 小时后保留超过 80% 的初始效率。",
      "analysis": "储存数据可用于比较耐湿能力，评估叠层底电池还需看照明和负载共同作用下的变化。",
      "tags": [
        "锡铅混合",
        "单结",
        "耐湿性"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "devices-zinc",
      "section": "solar",
      "date": "2026-12-22",
      "source": "Small",
      "url": "https://doi.org/10.1002/smll.77241",
      "title": "锌酞菁单分子层改善倒置电池的紫外稳定性",
      "fact": "采用 M-210 的电池效率为 22.51%，填充因子为 81.85%。器件在 65 °C 测试 1000 小时后保留初始效率的 96%，另在连续紫外照射 100 小时后保留 92%。",
      "analysis": "热测试和紫外测试分开进行，不能把两组结果合并成同一器件连续经受复合应力的记录。",
      "tags": [
        "倒置单结",
        "自组装单分子层",
        "紫外稳定性"
      ],
      "rank": 4,
      "topic": "devices"
    },
    {
      "id": "ai1",
      "showinwayId": "ai1",
      "section": "ai",
      "rank": 1,
      "title": "Kimi K3.2 Flash 公布价格，缓存命中输入每百万 token 仅需 0.04 元",
      "fact": "月之暗面宣布将分批向 Kimi Work、Kimi Code、网页和移动端用户开放 K3.2 Flash。API 每百万 token 的常规输入价为 2 元，输出价为 8 元，命中缓存的输入按常规价格的 2% 收费。",
      "analysis": "假设输入 100 万、输出 25 万 token，全部输入命中缓存时费用为 2.04 元，其中输出占 2 元。长回答仍可能决定账单大小。",
      "date": "2026-12-22",
      "reported": "2026-12-22 10:11 北京时间",
      "source": "财联社",
      "url": "https://www.cls.cn/detail/2568503",
      "tags": [
        "模型定价"
      ],
      "opinions": [],
      "moreSources": [
        {
          "name": "新浪科技",
          "url": "https://finance.sina.com.cn/tech/shenji/2026-12-22/doc-inkeypka1858539.shtml"
        }
      ]
    },
    {
      "id": "s1",
      "showinwayId": "s1",
      "section": "semi",
      "rank": 1,
      "title": "欧盟和荷兰对美国芯片制造设备出口限制提出异议",
      "fact": "美联社报道，继参议院通过后，美国众议院当地时间 21 日通过涉及芯片及制造设备出口的法案。新浪财经报道表决结果为 331 票赞成、0 票反对。欧盟和荷兰就限制设备销售的条款表达异议。",
      "analysis": "设备商面临的实际约束还要看最终适用范围、当地许可政策和实施时间。",
      "date": "2026-12-22",
      "reported": "2026-12-22 16:46 北京时间",
      "source": "美联社",
      "url": "https://apnews.com/article/ba1fe950c5155986810fb0067e1c94e3",
      "tags": [
        "出口管制"
      ],
      "opinions": [],
      "moreSources": [
        {
          "name": "新浪财经",
          "url": "https://finance.sina.com.cn/stock/usstock/c/2026-12-23/doc-inkfafsx6871774.shtml"
        }
      ]
    },
    {
      "id": "f1",
      "showinwayId": "f1",
      "section": "fin",
      "rank": 1,
      "title": "纳指跌 1.08%，费城半导体指数跌逾 4%",
      "fact": "美东时间 22 日，纳指收于 24745.98 点，标普 500 跌 0.42% 至 7318.07 点，道指跌 0.04% 至 49781.23 点。据新浪财经，费城半导体指数和英伟达股价均跌逾 4%，标普全球评级将英伟达长期信用评级从 AA 下调至 AA-。",
      "analysis": "半导体板块跌幅比纳指大近 3 个百分点或更多。信用风险、政策变化与股价同日出现，单日行情难以拆分各自影响。",
      "date": "2026-12-23",
      "reported": "2026-12-23 05:10 北京时间",
      "source": "第一财经",
      "url": "https://www.yicai.com/news/103502319.html",
      "tags": [
        "美股"
      ],
      "opinions": [
        {
          "who": "标普全球评级（评英伟达，新浪财经转述）",
          "when": "美国当地12月22日",
          "quote": "潜在的出口管制违规行为及持续进行的调查带来了下行信用风险",
          "url": "https://finance.sina.com.cn/stock/usstock/c/2026-12-23/doc-inkfafsx6871774.shtml"
        }
      ],
      "moreSources": [
        {
          "name": "新浪财经",
          "url": "https://finance.sina.com.cn/stock/usstock/c/2026-12-23/doc-inkfafsx6871774.shtml"
        }
      ]
    },
    {
      "id": "o1",
      "showinwayId": "o1",
      "section": "opt",
      "rank": 1,
      "title": "预印本回顾｜超快激光如何让光学膜层界面产生吸收？",
      "fact": "Gruzdev 等提出，超快激光产生的自由载流子扩散后形成电荷分离，界面局部电场随之增强。在 Franz–Keldysh 效应作用下，界面可能形成数纳米厚的吸收层。作者用这一机制解释孤立缺陷模型难以涵盖的平底损伤坑与渐变折射率滤光片的高损伤阈值。",
      "analysis": "可在材料和总厚度相同的条件下比较突变与渐变界面，再将损伤坑深度与界面位置对照。这是对预印本机制的检验思路。",
      "date": "2026-12-19",
      "reported": "2026-12-19 06:28 北京时间",
      "source": "arXiv 预印本",
      "url": "https://arxiv.org/abs/2612.31718",
      "tags": [
        "激光损伤"
      ],
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-24": [
    {
      "id": "peem-alter",
      "section": "peem",
      "date": "2026-10-21",
      "source": "Journal of the Korean Physical Society",
      "url": "https://doi.org/10.1007/s40042-026-01731-4",
      "title": "交错磁体能带测量为何要先确认光斑覆盖了几个磁畴？",
      "fact": "这篇综述对照 MnTe、CrSb 和 RuO₂ 的光电子谱研究，讨论如何把 XMCD-PEEM 磁畴图与空间分辨能谱结合。作者还介绍了自旋分辨 PEEM、动量显微术与纳米束角分辨光电子谱在单畴测量中的用途。",
      "analysis": "不同取向的磁畴可能使空间平均谱中的自旋信号相互抵消。可先在磁畴图上标出能谱测量区域，再判断是否需要缩小光斑。",
      "tags": [
        "综述",
        "XMCD-PEEM",
        "交错磁性"
      ],
      "rank": 1
    },
    {
      "id": "peem-buffer",
      "section": "peem",
      "date": "2026-06-24",
      "source": "Physical Review Materials",
      "url": "https://doi.org/10.1103/hp66-tldh",
      "title": "在有台阶的 Bi₂Se₃ 上生长磁性多层膜，缓冲层厚度怎样影响磁畴？",
      "fact": "研究人员在 Bi₂Se₃ 与 Pt/CoB/Ru 多层膜之间加入钽或钼。所研究结构中，获得均匀垂直磁各向异性所需的缓冲层厚度分别为 1.5 和 0.9 nm。减小台阶影响后，XPEEM 分辨出清晰的面外磁畴。",
      "analysis": "厚度条件来自中子反射模型及磁性测量，XPEEM 用于检查磁畴分布。两种证据分别回答各层磁化取向和横向均匀性问题。",
      "tags": [
        "原始研究",
        "XPEEM",
        "磁性多层膜"
      ],
      "rank": 2
    },
    {
      "id": "peem-modes",
      "section": "peem",
      "date": "2026-06-20",
      "source": "ACS Nano",
      "url": "https://doi.org/10.1021/acsnano.6c06696",
      "title": "转动入射偏振，单个 MoOCl₂ 纳米结构中的热点如何改变？",
      "fact": "研究在同一纳米结构中分别激发局域等离激元与介质磁偶极模式。两者对应互相垂直的面内偏振方向。PEEM 测得介质模式下更强的光电子发射，作者将其与热点沿表面法向的分布联系起来。",
      "analysis": "比较两种模式时要同时看偏振和热点位置。即使光谱峰重叠，电子发射图也可能呈现不同的空间分布。",
      "tags": [
        "原始研究",
        "PEEM",
        "纳米光学"
      ],
      "rank": 3
    },
    {
      "id": "peem-shell",
      "section": "peem",
      "date": "2026-06-03",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.202523172",
      "title": "弯曲磁性纳米壳的几何形状如何改变畴壁位置？",
      "fact": "团队制备外部尺寸最小约 200 nm 的三维空心磁性纳米壳。结合 XMCD-PEEM 和微磁模拟，研究发现曲率及厚度不对称会改变磁化翻转过程，旋向相反的涡旋畴之间可形成轴对称奈尔畴壁。",
      "analysis": "显微图提供磁对比，模拟用于解释三维磁化排布和畴壁钉扎。判读投影图时应保留样品朝向与截面几何信息。",
      "tags": [
        "原始研究",
        "XMCD-PEEM",
        "三维磁性"
      ],
      "rank": 4
    },
    {
      "id": "space-spectra",
      "section": "solar",
      "date": "2026-06-20",
      "source": "Solar Energy Materials and Solar Cells",
      "url": "https://doi.org/10.1016/j.solmat.2026.114518",
      "title": "把粒子能谱和屏蔽条件纳入计算，轨道间的衰减预测差多少？",
      "fact": "半经验模型将屏蔽后的质子和电子能谱换算为随时间变化的损伤项。按论文设定，运行一年后，国际空间站类低轨与通信地球静止轨道场景的吸收层效率保持率分别为 73.9% 和 91.6%。",
      "analysis": "这组数值来自模型。实际组件的封装、材料层次和电学参数都需要单独校准，不能将其直接当作在轨寿命。",
      "tags": [
        "轨道模拟",
        "粒子能谱",
        "屏蔽"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-glass",
      "section": "solar",
      "date": "2026-06-20",
      "source": "Radiation Physics and Chemistry",
      "url": "https://doi.org/10.1016/j.radphyschem.2026.114169",
      "title": "高剂量伽马辐照后，如何分开玻璃变暗和电池本身的损失？",
      "fact": "团队对照三阳离子钙钛矿薄膜与完整电池。薄膜出现明显结构退化，而校正玻璃基底的辐照光学损失后，电池自身的短路电流密度降幅约为 17%。计算提示，覆盖层能部分抑制卤素离子逸出。",
      "analysis": "评价空间电池时，可单独测量辐照前后基底的透射光谱。17% 指校正后的短路电流变化，不能直接换算成效率降幅。",
      "tags": [
        "地面辐照",
        "伽马射线",
        "光学损失"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-vanadium",
      "section": "solar",
      "date": "2026-05-28",
      "source": "Small Science",
      "url": "https://doi.org/10.1002/smsc.70304",
      "title": "质子辐照后，氧化钒界面能否抑制金属铅形成？",
      "fact": "研究比较单独使用自组装单分子层和引入氧化钒的双层空穴传输结构。X 射线光电子谱显示，质子辐照后氧化钒中四价钒比例上升，双层器件中的金属铅信号受到抑制。",
      "analysis": "作者将这一变化解释为界面氧化还原缓冲作用。随着辐照剂量上升，双层结构最初的电荷提取优势也会减弱。",
      "tags": [
        "质子辐照",
        "空间电源",
        "界面缓冲"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "space-chain",
      "section": "solar",
      "date": "2026-05-04",
      "source": "Applied Physics Letters",
      "url": "https://doi.org/10.1063/5.0323660",
      "title": "模拟低轨质子辐照，6PACz 柔性电池保留约九成初始效率",
      "fact": "研究在倒置柔性电池中比较不同烷基链长的自组装分子。辐照后，6PACz 薄膜在所测样品中形貌保持较好，碳氮键断裂较少。相应器件初始效率约 24%，辐照后保留约 90%。",
      "analysis": "这里的 90% 是相对保持率。比较不同分子方案时，需对齐质子能量、注量和辐照后的测量时间。",
      "tags": [
        "低轨模拟",
        "柔性电池",
        "SAM"
      ],
      "rank": 4,
      "topic": "space"
    },
    {
      "id": "space-parylene",
      "section": "solar",
      "date": "2026-04-20",
      "source": "Solar RRL",
      "url": "https://doi.org/10.1002/solr.70339",
      "title": "4 μm 厚的柔性钙钛矿电池如何减少辐照引起的基底变色？",
      "fact": "研究采用耐辐射的派瑞林与 SU-8 复合基底。在 890 krad（Si）伽马射线总电离剂量下，超薄器件保留 99% 的初始效率。研究人员还观察到短路电流下降和填充因子上升。",
      "analysis": "总效率近乎不变时，电流与填充因子的变化可能相互抵消。判断材料损伤还需要单独查看基底透射率及电池各项电参数。",
      "tags": [
        "超薄柔性",
        "伽马射线",
        "基底"
      ],
      "rank": 5,
      "topic": "space"
    },
    {
      "id": "devices-resv",
      "section": "solar",
      "date": "2026-12-23",
      "source": "Small",
      "url": "https://doi.org/10.1002/smll.77379",
      "title": "白藜芦醇降低锡铅电池表面氧化，最佳效率达 22.79%",
      "fact": "研究在锡铅钙钛矿与 PCBM 之间引入白藜芦醇，表面四价锡占比从 31.4% 降至 16.2%，光致发光寿命从 181 ns 延长到 387 ns。器件最佳效率为 22.79%，稳态效率为 21.72%。",
      "analysis": "在氮气、85 °C 和一倍太阳光照下，未封装处理组运行 160 小时后保留 78% 初始效率，对照组为 69%。比较时应保留环境条件。",
      "tags": [
        "锡铅单结",
        "窄带隙",
        "叠层底电池材料"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "devices-zno",
      "section": "solar",
      "date": "2026-12-23",
      "source": "ACS Applied Materials & Interfaces",
      "url": "https://doi.org/10.1021/acsami.6c18890",
      "title": "SnO₂/ZnO 双层延长倒置电池保持八成初始效率的时间",
      "fact": "直接用原子层沉积 ZnO 替代 SnO₂ 可改善稳定性，但会降低效率。研究改用双层电子传输结构，在多种带隙器件上，保持至少八成初始效率的时长超过对照组的两倍。",
      "analysis": "空间分辨发光、深度能谱和计算共同支持 ZnO 阻挡碘离子的解释。这里比较的是达到同一衰减阈值所需的时间。",
      "tags": [
        "倒置单结",
        "双层传输层",
        "稳定性"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "devices-scale",
      "section": "solar",
      "date": "2026-12-23",
      "source": "Materials and Solidification",
      "url": "https://doi.org/10.26599/mas.2026.9580023",
      "title": "放大涂布面积时，为什么同一片湿膜会在不同位置先后结晶？",
      "fact": "这篇综述对照溶液法和气相沉积。湿膜流动、溶剂挥发、蒸气输运和过饱和度演化相互影响，使不同区域的成核、晶体生长和相转变进度不一致，最终影响模组输出。",
      "analysis": "工艺放大时可同步记录涂布方向和横向的干燥前沿，再把位置与成膜后的缺陷图、子电池电流对应起来。",
      "tags": [
        "综述",
        "大面积模组",
        "涂布结晶"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "devices-afmsa",
      "section": "solar",
      "date": "2026-12-23",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.80359",
      "title": "双齿分子桥改善宽带隙倒置单结，1.68 eV 器件效率达 23.12%",
      "fact": "研究以 AFMSA 调节咔唑类自组装单分子层与吸收层的结合。未封装器件在 ISOS-D-1I 条件下存储 1800 小时后，保留初始效率的 86.72%。",
      "analysis": "宽带隙电池可作为叠层顶电池候选。文中 1800 小时是存储测试时长，评估叠层运行还需对照带载光照结果。",
      "tags": [
        "宽带隙单结",
        "叠层顶电池材料",
        "界面"
      ],
      "rank": 4,
      "topic": "devices"
    },
    {
      "id": "devices-kinetics",
      "section": "solar",
      "date": "2026-12-23",
      "source": "ACS Applied Materials & Interfaces",
      "url": "https://doi.org/10.1021/acsami.6c18677",
      "title": "锡铅混合吸收层为何会在结晶早期出现成分不均？",
      "fact": "综述梳理锡、铅物种从前驱液配位到脱溶剂、成核和长大的速率差异，讨论中间相稳定性如何影响局部成分、氧化和界面复合。",
      "analysis": "放大窄带隙底电池时，可先找出成分偏差最早出现的步骤，再决定调整溶液配位还是干燥条件。",
      "tags": [
        "综述",
        "锡铅混合",
        "叠层底电池材料"
      ],
      "rank": 5,
      "topic": "devices"
    },
    {
      "id": "ai1",
      "showinwayId": "ai1",
      "section": "ai",
      "rank": 1,
      "title": "Claude 免费版默认模型切换至 Sonnet 5.6",
      "fact": "Anthropic 12 月 21 日宣布，claude.ai 免费用户默认使用 Sonnet 5.6。其每 token 价格与 Sonnet 5.5 相同，Opus 5.6 也沿用上代定价。公司称新版 Opus 在图表解读和空间理解上有所提升，尚待独立验证。",
      "analysis": "可让两个版本读取同一批密集图表，逐项记录数值错误、重试次数和总用量，再比较完成任务的费用。",
      "date": "2026-12-21",
      "reported": "2026-12-21（官网发布日）",
      "source": "Anthropic",
      "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
      "tags": [
        "模型更新"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s1",
      "showinwayId": "s1",
      "section": "semi",
      "rank": 1,
      "title": "博通据报正验证三星面板级封装工艺",
      "fact": "据界面新闻报道，三星在韩国天安第五厂区已有一条面板级封装产线，博通正在验证面向下一代 AI 芯片的工艺。三星还在评估第二条线的盈利能力、规模和建设时间，双方尚未独立确认相关安排。",
      "analysis": "矩形面板可利用的面积增加后，翘曲和对准误差仍会影响良率，从而改变每颗合格芯片的封装成本。",
      "date": "2026-12-23",
      "reported": "2026-12-23 20:40 北京时间",
      "source": "界面新闻（新浪转载）",
      "url": "https://finance.sina.com.cn/jjxw/2026-12-23/doc-inkfctuw7648208.shtml",
      "tags": [
        "先进封装"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "f1",
      "showinwayId": "f1",
      "section": "fin",
      "rank": 1,
      "title": "道指重回五万点上方，英伟达反弹 4.36%",
      "fact": "美东时间周三收盘，道指涨 0.65%，报 50106.46 点。纳指涨 1.14%，报 25028.96 点。标普 500 涨 0.82%，报 7378.44 点。财联社报道，费城半导体指数涨 1.75%，英伟达涨 4.36%。",
      "analysis": "临近假期，成交量变化可能放大单日波动。观察节后上涨家数和成交量，有助于判断涨势是否从权重股扩散。",
      "date": "2026-12-24",
      "reported": "2026-12-24 06:11 北京时间",
      "source": "财联社",
      "url": "https://www.cls.cn/detail/2571059",
      "tags": [
        "美股"
      ],
      "opinions": [],
      "moreSources": [
        {
          "name": "新浪财经",
          "url": "https://finance.sina.com.cn/stock/usstock/c/2026-12-24/doc-inkfeksh1343471.shtml"
        }
      ]
    },
    {
      "id": "f2",
      "showinwayId": "f2",
      "section": "fin",
      "rank": 2,
      "title": "美国 11 月核心 PCE 同比上涨 3.4%，环比上涨 0.2%",
      "fact": "据新浪财经，美国 11 月个人消费支出价格指数同比上涨 3.8%。剔除食品和能源后，核心指数同比涨幅从上月的 3.3% 升至 3.4%。香港电台报道，核心指数环比上涨 0.2%。",
      "analysis": "同比增幅会受到去年同期基数影响。结合连续三个月的环比读数，可以更好地判断近期物价是否加速。",
      "date": "2026-12-24",
      "reported": "2026-12-24 05:16 北京时间",
      "source": "新浪财经",
      "url": "https://finance.sina.com.cn/stock/usstock/c/2026-12-24/doc-inkfeksh1343471.shtml",
      "tags": [
        "通胀"
      ],
      "opinions": [
        {
          "who": "Bret Kenwell（eToro 美国投资分析师，财联社转述）",
          "when": "12月24日报道",
          "quote": "这些数据不至于让“圣诞老人行情”落空，但也难以支持美联储在2027年1月暂停加息。",
          "url": "https://www.cls.cn/detail/2571059"
        }
      ],
      "moreSources": [
        {
          "name": "香港电台",
          "url": "https://news.rthk.hk/rthk/ch/component/k2/1882657-20261224.htm"
        }
      ]
    },
    {
      "id": "o1",
      "showinwayId": "o1",
      "section": "opt",
      "rank": 1,
      "title": "高阶衍射如何调节单次太赫兹电场测量的时间窗？",
      "fact": "12 月 22 日发布的预印本利用反射光栅高阶衍射，将飞秒电光采样脉冲的延迟编码到不同空间位置，从一幅图像重建太赫兹波形。研究测试了多种商用光栅，在改变时间窗时取得相近的探测带宽，并测量了 α-乳糖一水合物的透射光谱。",
      "analysis": "比较不同衍射级次时，可固定探测脉冲能量与相机曝光，分别记录衍射效率、每像素对应的延迟及有效带宽。",
      "date": "2026-12-22",
      "reported": "2026-12-22 11:23 北京时间",
      "source": "arXiv 预印本",
      "url": "https://arxiv.org/abs/2612.36195",
      "tags": [
        "太赫兹光谱"
      ],
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-25": [
    {
      "id": "peem-beam",
      "section": "peem",
      "date": "2026-07-14",
      "source": "Chinese Physics B",
      "url": "https://doi.org/10.1088/1674-1056/ae896f",
      "title": "面向 TR-PEEM 的极紫外光源，为什么要兼顾重复频率和谱宽？",
      "fact": "综合极端条件实验装置开放阿秒束线综述介绍了高重复频率窄带极紫外辐射在时间分辨光电子发射显微术和角分辨光电子能谱中的应用，也讨论了长光路泵浦探测装置的阿秒精度延时锁定。",
      "analysis": "评估时间分辨成像能力时，应分别核对延时漂移、光脉冲宽度和样品处的仪器响应。延时锁定精度不能直接用作系统时间分辨率。",
      "tags": [
        "综述",
        "TR-PEEM",
        "极紫外光源"
      ],
      "rank": 1
    },
    {
      "id": "peem-spinspot",
      "section": "peem",
      "date": "2026-05-06",
      "source": "The Journal of Physical Chemistry C",
      "url": "https://doi.org/10.1021/acs.jpcc.6c01676",
      "title": "光斑之外 200 μm，PEEM 仍能看到分子自旋态转换",
      "fact": "研究团队用毫秒时间分辨的实时 PEEM 观察金单晶上的自旋交叉分子薄膜。连续光与飞秒可见光激发都在直接照明区外约 200 μm 处产生了高自旋态的谱学特征。远离光斑的分子更快回到低自旋基态。",
      "analysis": "作者根据转换时间尺度提出光热解释。实验采用飞秒脉冲激发，图像记录的是毫秒尺度的演化，不能据此推断飞秒尺度的传播速度。",
      "tags": [
        "实时PEEM",
        "自旋交叉",
        "光热效应"
      ],
      "rank": 2
    },
    {
      "id": "peem-strain",
      "section": "peem",
      "date": "2026-05-01",
      "source": "Physical Review Materials",
      "url": "https://doi.org/10.1103/rgyl-7zk5",
      "title": "用磁化矢量图比较热驱动和电驱动下的锰氧化物薄膜",
      "fact": "研究利用 XMCD 对比的光电子发射显微图像，重建 BaTiO₃ 基底上 La₀.₇Sr₀.₃MnO₃ 薄膜的磁化矢量分布。基底受热发生结构转变或受电场驱动切换铁电畴时，局域磁化响应随基底状态和样品而变。",
      "analysis": "对照局域矢量图与整体磁矩，可以检查不同区域的响应是否相互抵消。作者认为基底畴间的长程应变可能参与其中。",
      "tags": [
        "XMCD-PEEM",
        "磁化矢量",
        "磁电耦合"
      ],
      "rank": 3
    },
    {
      "id": "peem-patch",
      "section": "peem",
      "date": "2026-04-24",
      "source": "Physical Review Applied",
      "url": "https://doi.org/10.1103/p1lh-79xp",
      "title": "热发射谱反演出的功函数分布，怎样用 PEEM 验证？",
      "fact": "作者用均匀样品标定仪器响应，再从热电子能量分布中估计不同功函数区域的贡献。研究选取功函数随位置变化的电子化合物，将反演结果与 PEEM 功函数图和蒙特卡洛模拟进行比较。",
      "analysis": "谱线拟合主要给出各功函数分量的相对权重。若要判断低功函数区域的位置及连通性，仍需空间成像。",
      "tags": [
        "方法验证",
        "PEEM",
        "功函数"
      ],
      "rank": 4
    },
    {
      "id": "space-sb",
      "section": "solar",
      "date": "2026-09-15",
      "source": "The Oxford Journal of Student Scholarship",
      "url": "https://doi.org/10.65161/recsannwyh6fmvxjv",
      "title": "铅换成锑后，无机钙钛矿能否减少质子造成的位移损伤？",
      "fact": "这篇学生期刊论文用分子动力学与蒙特卡洛方法比较含铅、含锑两类钙钛矿。模型中 50–100 keV 质子造成的位移损伤最显著。Cs₃Sb₂I₉ 在低能段的 B 位原子位移略少，但两类材料均易损失碘。",
      "analysis": "计算针对材料中的原子位移。评价空间电池能否保持输出，还要验证缺陷形成后的电荷复合与完整器件性能。",
      "tags": [
        "学生期刊",
        "数值模拟",
        "质子辐照"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-dual",
      "section": "solar",
      "date": "2026-08-26",
      "source": "BAUST Journal",
      "url": "https://doi.org/10.66039/4_2_16",
      "title": "同一双吸收层电池怎样比较室内光、地面光和空间光谱？",
      "fact": "研究用 SCAPS-1D 模拟无铅双钙钛矿太阳能电池，调节吸收层厚度、掺杂和缺陷密度，并比较不同照明环境下的表现。论文报告优化设计的模拟效率为 33.50%，开路电压为 1.53 V。",
      "analysis": "这组优化值来自计算，不能当作 AM0 条件下的实测效率。比较不同光谱的输出还需说明各自的入射功率。",
      "tags": [
        "空间光谱",
        "SCAPS模拟",
        "无铅双钙钛矿"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-tin",
      "section": "solar",
      "date": "2026-06-08",
      "source": "International Journal of Wireless and Microwave Technologies",
      "url": "https://doi.org/10.5815/ijwmt.2026.03.20",
      "title": "锡基空间光伏的质子损伤峰会落在哪一层？",
      "fact": "研究先在 AM0 光谱下模拟 MASnI₃ 电池，再用 SRIM 分析 10–250 keV 质子垂直入射时的能量沉积。模型预测，50–150 keV 时损伤集中在吸收层及其与 TiO₂ 的界面附近，超过 200 keV 后更多损伤转移至背接触区域。",
      "analysis": "最敏感的能量区间取决于粒子穿过的材料和厚度。改变基底、封装或入射方向后，需重新计算损伤分布。",
      "tags": [
        "AM0",
        "无铅锡基",
        "质子输运模拟"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "devices-sam",
      "section": "solar",
      "date": "2026-12-24",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.80444",
      "title": "两种分子互补覆盖基底，钙钛矿单结效率达 27.08%",
      "fact": "研究把 4PADCB 与 PPO-PEAI 组合成互穿式自组装单分子层，借助膦酸基锚定基底，改善覆盖均匀性和空穴输运。最佳器件效率达 27.08%，未封装器件测试 1000 小时后保留初始效率的 92.1%。",
      "analysis": "评估这套工艺的放大潜力时，应比较整批器件的效率分布和良率，并检查大面积基底上的局部裸露区域。",
      "tags": [
        "单结",
        "SAM",
        "界面覆盖"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "devices-temp",
      "section": "solar",
      "date": "2026-12-24",
      "source": "Solar RRL",
      "url": "https://doi.org/10.1002/solr.70582",
      "title": "钙钛矿与 CIGSe 叠层的温度系数，能否直接沿用单结数据？",
      "fact": "在标称 1000 W/m² 光照下，单片钙钛矿/CIGSe 叠层的整体有效功率温度系数约为 −0.40%/K，CIGSe 单结约为 −0.37%/K。钙钛矿单结效率在约 305–310 K 达到峰值，温度响应呈非线性。",
      "analysis": "估算户外发电量时，可为钙钛矿单结分温区拟合。两端叠层还需考虑两子电池的电流匹配随温度发生的变化。",
      "tags": [
        "叠层",
        "单结",
        "温度系数"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "devices-cap",
      "section": "solar",
      "date": "2026-12-24",
      "source": "Nano Futures",
      "url": "https://doi.org/10.1088/2399-1984/aecee4",
      "title": "甲氧基配位强化二维与三维钙钛矿界面，器件效率达 25.98%",
      "fact": "研究对比两类间隔阳离子形成的二维覆盖层。MeO-PEAI 的甲氧基为未充分配位的铅提供额外结合位点，器件效率由对照组的 23.49% 提高至 25.98%。一倍太阳光下最大功率跟踪 1500 小时后，器件保留初始效率的 80%。",
      "analysis": "论文另报 85 °C 热老化 1000 小时后保留 90%。两组数据的温度、光照和负载不同，应分别比较。",
      "tags": [
        "二维覆盖层",
        "单结",
        "稳定性"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "devices-ald",
      "section": "solar",
      "date": "2026-12-24",
      "source": "Solar RRL",
      "url": "https://doi.org/10.1002/solr.70576",
      "title": "沉积氧化锡时依次通入水和臭氧，电池效率有何变化？",
      "fact": "研究在原子层沉积 SnO₂ 时比较三种氧化剂方案。采用气淬吸收层的电池中，依次使用水和臭氧的器件效率为 16.7%，单独用臭氧和水的器件分别为 15.3% 和 14.3%。顺序处理组运行 400 小时后保留初始性能的 85.1%。",
      "analysis": "在同一气淬工艺下对比三组样品，有助于分析电子传输层表面化学对迟滞和陷阱密度的影响。",
      "tags": [
        "单结",
        "原子层沉积",
        "气淬"
      ],
      "rank": 4,
      "topic": "devices"
    },
    {
      "id": "devices-outdoor",
      "section": "solar",
      "date": "2026-12-24",
      "source": "Solar RRL",
      "url": "https://doi.org/10.1002/solr.70578",
      "title": "户外测试怎样区分瞬时天气变化与器件长期衰减？",
      "fact": "这篇观点文章梳理钙钛矿电池户外测试的设备配置、实验设计与数据分析方法，重点讨论离子迁移给测量流程带来的影响。",
      "analysis": "可将测量前的偏压与光照历史和组件温度、辐照度一起记录，再比较相近工况下的输出，减少把可逆变化误判为老化的风险。",
      "tags": [
        "观点文章",
        "户外测试",
        "可靠性"
      ],
      "rank": 5,
      "topic": "devices"
    },
    {
      "id": "devices-roll",
      "section": "solar",
      "date": "2026-12-17",
      "source": "Advanced Science",
      "url": "https://doi.org/10.1002/advs.79114",
      "title": "84 cm² 柔性模组全程采用卷对卷狭缝涂布",
      "fact": "团队通过条带设计实现隔离和串联，省去激光划线与银栅沉积。四条带柔性模组在一倍太阳光下实测效率超过 5%，电致发光成像确认各条带都已工作并接通。",
      "analysis": "论文提出的超过 9% 效率来自拟合模型。缩小条带间距后，还要检验互连电阻、短路风险和实际量产良率。",
      "tags": [
        "大面积模组",
        "卷对卷",
        "狭缝涂布"
      ],
      "rank": 6,
      "topic": "devices"
    },
    {
      "id": "ai1",
      "showinwayId": "ai1",
      "section": "ai",
      "rank": 1,
      "title": "智谱开放 GLM-5.4 模型权重，总参数量为 7540 亿",
      "fact": "据 IT之家 12 月 23 日报道，智谱已在 Hugging Face 与 ModelScope 发布 GLM-5.4 权重。该模型采用 Loop Transformer 架构，11 月 23 日发布，12 月 2 日开放 API。",
      "analysis": "比较自行部署和调用 API 的费用时，应让两者处理相同的输入长度与并发请求，并把设备空闲时间计入成本。",
      "date": "2026-12-23",
      "reported": "2026-12-23 22:53 北京时间",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/046/592.htm",
      "tags": [
        "模型部署"
      ],
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s1",
      "showinwayId": "s1",
      "section": "semi",
      "rank": 1,
      "title": "SK 海力士计划 2027 年通过基金投资 100 亿美元",
      "fact": "据中央社转述监管披露和路透社报道，SK 海力士董事会 12 月 23 日批准投资计划，拟在 2027 年向人工智能和半导体领域投入 100 亿美元。公司计划按季度以现金拨款，并选聘外部资产管理机构。",
      "analysis": "基金管理人的投资范围和首批项目将决定资金流向。仅凭基金规模无法估算新增晶圆产能。",
      "date": "2026-12-24",
      "reported": "2026-12-24 11:02 北京时间",
      "source": "中央社",
      "url": "https://www.cna.com.tw/news/aopl/202612240056.aspx",
      "tags": [
        "产业投资"
      ],
      "opinions": [],
      "moreSources": [
        {
          "name": "路透社（MarketScreener 转载）",
          "url": "https://www.marketscreener.com/news/sk-hynix-says-it-will-invest-10-billion-in-ai-semiconductors-ce7959dad18eff25"
        }
      ]
    },
    {
      "id": "f1",
      "showinwayId": "f1",
      "section": "fin",
      "rank": 1,
      "title": "央行预告开展 2000 亿元一年期 MLF 操作，今日到期 4000 亿元",
      "fact": "央行 12 月 24 日预告，25 日将开展 2000 亿元一年期中期借贷便利操作。扣除到期的 4000 亿元，按计划该工具净回笼 2000 亿元。财联社统计，12 月买断式逆回购已净投放 2000 亿元。",
      "analysis": "若操作按预告完成，这两项中期工具在月度口径上大致相抵。年末短期资金成本还受跨年期限需求和其他操作影响。",
      "date": "2026-12-24",
      "reported": "2026-12-24 20:58 北京时间",
      "source": "财联社",
      "url": "https://www.cls.cn/detail/2572149",
      "tags": [
        "跨年流动性"
      ],
      "opinions": [
        {
          "who": "长江固收团队",
          "when": "12月24日报道",
          "quote": "银行对中长期负债的需求或有所提升",
          "url": "https://www.cls.cn/detail/2572149"
        }
      ],
      "moreSources": [
        {
          "name": "新华社（北京日报转载）",
          "url": "https://mobile.bjd.com.cn/pages/article/detail?id=s6b2d0a5ae4b0e42f8f04909b"
        }
      ]
    },
    {
      "id": "o1",
      "showinwayId": "o1",
      "section": "opt",
      "rank": 1,
      "title": "氧化铪超表面将 1030 nm 光转换为 206 nm 深紫外光",
      "fact": "Grafinger 等在预印本中报告，氧化铪超表面的梯度共振覆盖 870–1045 nm。采用 1030 nm 共振泵浦时，206 nm 五次谐波信号约为参考薄膜的 80 万倍。作者将其归因于泵浦共振和激发光与谐波在结构内部的空间重叠。",
      "analysis": "80 万倍描述相对参考膜的信号增强。评估能否作为深紫外光源，还需对照绝对输出功率、转换效率和损伤阈值。",
      "date": "2026-12-23",
      "reported": "2026-12-23 19:51 北京时间",
      "source": "arXiv 预印本",
      "url": "https://arxiv.org/abs/2612.38924",
      "tags": [
        "深紫外"
      ],
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-26": [
    {
      "id": "peem-gold",
      "section": "peem",
      "date": "2026-04-22",
      "source": "The Journal of Chemical Physics",
      "url": "https://doi.org/10.1063/5.0318924",
      "title": "T 形金纳米棒二聚体的两个共振模式为何呈现相反手性？",
      "fact": "研究在斜入射下考察两个杂化等离激元模式，短波与长波共振对应的手性信号分别为 0.46 和 −0.39。研究人员用圆偏振光激发，并通过时间分辨 PEEM 提取两个模式的退相干时间。",
      "analysis": "比较两幅圆二色性图时，需先确认激发波长与共振模式。信号随模式变号，不能仅凭单波长的亮暗判断结构手性。",
      "tags": [
        "TR-PEEM",
        "等离激元",
        "圆二色性"
      ],
      "rank": 1
    },
    {
      "id": "peem-copper",
      "section": "peem",
      "date": "2026-03-21",
      "source": "Nano Letters",
      "url": "https://doi.org/10.1021/acs.nanolett.6c00133",
      "title": "紫外光照射二维铜卤钙钛矿，沟槽为什么沿特定方向出现？",
      "fact": "在超高真空紫外照射下，含 PEA 和 iBuA 的两种铜氯钙钛矿分别形成四重和八重对称沟槽，含 MA 的样品没有出现有序图案。团队综合 PEEM、原子力显微镜和扫描透射电镜结果，将图案形成与定向铜氯键断裂、金属铜颗粒生成联系起来。",
      "analysis": "电子发射对比与表面高度来自不同测量。把两类图像配准，有助于判断信号变化是先于沟槽形成，还是伴随形貌变化出现。",
      "tags": [
        "PEEM",
        "光诱导图案",
        "二维材料"
      ],
      "rank": 2
    },
    {
      "id": "peem-wall",
      "section": "peem",
      "date": "2026-03-09",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.202525734",
      "title": "提高电流后，圆柱纳米线的畴壁从端部反弹",
      "fact": "研究用 XMCD-PEEM 观察纳秒电流脉冲下的磁畴演化。约 4×10¹¹ A/m² 的电流密度可驱动畴壁移动并使纳米线饱和。进一步提高电流时，畴壁在端部反弹，脉冲越长，反弹距离越大。",
      "analysis": "模型将反弹归因于自旋转移力矩与热梯度的竞争。比较驱动效率时，电流密度和脉宽需同时记录。",
      "tags": [
        "XMCD-PEEM",
        "畴壁",
        "纳米线"
      ],
      "rank": 3
    },
    {
      "id": "space-test",
      "section": "solar",
      "date": "2026-03-12",
      "source": "Energies",
      "url": "https://doi.org/10.3390/en19061432",
      "title": "空间光伏测试中，单项耐辐照数据还能说明什么？",
      "fact": "这篇观点文章汇总钙钛矿电池在电子、质子、伽马射线、中子、紫外光、冷热循环和超高真空下的研究，讨论缺陷恢复、封装与器件结构的作用，并指出大面积器件的复合环境测试仍缺统一规范。",
      "analysis": "整理不同实验的效率保持率时，可以先按粒子种类、注量、照后恢复时间与封装状态分组，避免直接比较条件相差很大的结果。",
      "tags": [
        "观点文章",
        "空间环境",
        "可靠性"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-orbit",
      "section": "solar",
      "date": "2026-02-12",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.202520433",
      "title": "低轨实测中，刚性准二维电池在 44 天测量期内维持约八成初始效率",
      "fact": "团队报告，表现最好的刚性电池在 44 天的在轨测量期内，效率维持在初始值约 80%。测量结束时距发射已近 100 天，经历约 1600 次轨道明暗交替。团队另用地面质子辐照和变温测试评估超薄柔性器件。",
      "analysis": "发射至测量结束的时间长于实际记录窗口。引用在轨稳定性时，应将 44 天测量区间与近百天任务历程分开。",
      "tags": [
        "在轨实验",
        "低地球轨道",
        "准二维"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-cspbi",
      "section": "solar",
      "date": "2026-01-20",
      "source": "Nano Letters",
      "url": "https://doi.org/10.1021/acs.nanolett.5c05407",
      "title": "同一剂量质子照射后，CsPbI₃ 电池的表面处理为何重要？",
      "fact": "研究用辛基碘化铵（OAI）在 CsPbI₃ 表面形成准二维结构，并以苯乙基碘化铵（PEAI）形成的分子层作对照。经 0.05 MeV、注量 2×10¹⁴ 个质子/cm² 的辐照，OAI 组效率下降约 19%，PEAI 处理的表面则出现明显电势偏移。",
      "analysis": "效率和表面电势是两种不同指标。判断界面退化是否主导输出损失，还需结合电压、电流与填充因子的变化。",
      "tags": [
        "地面辐照",
        "全无机",
        "界面处理"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "devices-pet",
      "section": "solar",
      "date": "2026-12-25",
      "source": "ACS Materials Au",
      "url": "https://doi.org/10.1021/acsmaterialsau.6c00363",
      "title": "塑料微沟槽电池如何把开路电压推到 100 V 以上？",
      "fact": "团队在压印微沟槽的 PET 基底上沉积电子与空穴传输层，每条沟槽构成一枚电池。串联后开路电压超过 100 V。在比较的三种配方中，铯与甲脒双阳离子薄膜可在低于 100 °C 的条件下成膜，针孔较少，空气稳定性也更好。",
      "analysis": "高电压主要来自串联单元数。比较这种结构与平面模组时，还要看有效面积、串联电阻和最大功率。",
      "tags": [
        "柔性模组",
        "微沟槽",
        "低温成膜"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "devices-ir",
      "section": "solar",
      "date": "2026-12-24",
      "source": "ACS Applied Energy Materials",
      "url": "https://doi.org/10.1021/acsaem.6c02284",
      "title": "刮涂柔性钙钛矿时，红外与热风怎样配合干燥？",
      "fact": "研究在 8 cm × 8 cm 的 PET 基底上刮涂，随后切成 2.5 cm × 2.5 cm 的基片制备器件。红外加速溶剂挥发与成核，热风带走蒸气。在 70 °C 热风条件下，最佳器件效率从未处理组的 13.75% 提高到 14.74%。",
      "analysis": "8 cm × 8 cm 指涂膜范围。论文报告的是裁切后制成的器件效率，不能用作整片模组效率。",
      "tags": [
        "刮涂",
        "大面积成膜",
        "柔性器件"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "devices-diselenide",
      "section": "solar",
      "date": "2026-12-24",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.76242",
      "title": "多氟二硒化物调节结晶，最佳电池效率达到 26.62%",
      "fact": "团队引入具有疏水性和动态成键能力的 MFDSe 分子。器件分别在 65 °C 和 85 °C 下测试 1000 小时，保留初始效率的 94.9% 和 83.8%。另一次最大功率点跟踪持续 1170 小时，效率保持率为 94.73%。",
      "analysis": "同样时长的变温结果显示温度对衰减影响明显。跟踪最大功率点的实验另有负载条件，应单独比较。",
      "tags": [
        "单结",
        "结晶",
        "稳定性"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "ai-scene",
      "section": "ai",
      "date": "2026-12-26",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/047/775.htm",
      "title": "英伟达研究人员开源用代码生成三维场景的智能体",
      "fact": "据 IT之家报道，英伟达研究人员 25 日介绍了 nano-code2video。它用代码构建可编辑的三维场景，团队还发布了配套的 nano-skill。",
      "analysis": "评估这类工具时，可以要求它只改动一个物体的位置，再检查其余物体、材质和相机设置能否保持一致。",
      "tags": [
        "开源智能体",
        "三维生成"
      ],
      "rank": 1,
      "reported": "2026-12-26 07:45:18 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-loop",
      "section": "ai",
      "date": "2026-12-25",
      "source": "IT之家",
      "url": "https://m.ithome.com/html/1047273.htm",
      "title": "马斯克调整 Grok 4.8 计划，改用循环模型",
      "fact": "据 IT之家转述，原拟留给 4.9 的 1.8 万亿参数循环模型将提前作为 4.8 推出，取代此前预告的 1.7 万亿参数非循环方案。25 日披露时模型仍在强化学习阶段。",
      "analysis": "循环执行会改变单次请求的计算量，评估服务成本还需看推理轮次和实际延迟。",
      "tags": [
        "模型预告"
      ],
      "rank": 2,
      "reported": "2026-12-25 09:09 北京时间",
      "opinions": [
        {
          "who": "埃隆·马斯克（IT之家转述）",
          "when": "2026-12-25",
          "quote": "他预计圣诞节后不久至少会推出一个测试版本。",
          "url": "https://m.ithome.com/html/1047273.htm"
        }
      ],
      "moreSources": []
    },
    {
      "id": "ai-zcode",
      "section": "ai",
      "date": "2026-12-25",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/047/736.htm",
      "title": "智谱 ZCode 公布 GLM-5.4 限时额度发放安排",
      "fact": "智谱宣布分两轮发放每账号 1 亿 token 的限量额度，第二轮计划于北京时间 12 月 27 日零时开启。每个账号和设备限领一次，额度仅限 ZCode 的 Start Plan 使用，12 月 28 日 9 时到期。",
      "analysis": "若用短期额度测算日常开发支出，需剔除活动补贴并记录正常计费下的输入、输出和缓存用量。",
      "tags": [
        "开发工具"
      ],
      "rank": 3,
      "reported": "2026-12-25 20:59:29 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-exynos",
      "section": "semi",
      "date": "2026-12-25",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/047/304.htm",
      "title": "三星 Exynos 2700 进入量产，处理器和内存改为并排封装",
      "fact": "据 IT之家援引 The Elec 和三星资料报道，Exynos 2700 采用第二代 2 nm 环绕栅极工艺。处理器与 DRAM 从上下堆叠改为并排布置。三星内部测试称热阻最高降低 20%。",
      "analysis": "热阻变化还需结合整机散热设计解读。可比较持续负载下的温度、频率和功耗，检验峰值能维持多久。",
      "tags": [
        "移动芯片",
        "封装"
      ],
      "rank": 1,
      "reported": "2026-12-25 10:12:46 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-contract",
      "section": "semi",
      "date": "2026-12-25",
      "source": "Tom’s Hardware",
      "url": "https://www.tomshardware.com/tech-industry/semiconductors/ai-tech-companies-now-seek-up-to-7-year-long-term-memory-supply-agreements-report-says-customers-from-mobile-automotive-industries-also-locking-down-multi-year-contracts-to-secure-memory-chips",
      "title": "部分 AI 企业据报寻求七年期存储芯片供货协议",
      "fact": "报道指部分客户提出签订七年协议，或将现有五年合同延长两年。三星与 SK 海力士均已披露长期供货安排，报道未确认所有延长期限的要求均已签约。",
      "analysis": "合同期限之外，定价调整条款和最低采购量会影响供需变化时双方各自承担的成本。",
      "tags": [
        "存储",
        "长期合同"
      ],
      "rank": 2,
      "reported": "2026-12-25 05:00 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-supply",
      "section": "semi",
      "date": "2026-12-25",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/047/741.htm",
      "title": "沐曦谈国产推理部署，关注整机零部件供应",
      "fact": "据 IT之家转述科创板日报采访，沐曦高级副总裁孙国梁介绍，国产芯片与模型厂商正在联合研发和优化，部署工作覆盖互联网企业、科研单位及行业客户。",
      "analysis": "交付进度还受网卡、交换芯片、硬盘和散热部件影响。单看 GPU 到货量难以判断整机可交付数量。",
      "tags": [
        "推理硬件",
        "供应链"
      ],
      "rank": 3,
      "reported": "2026-12-25 21:35:02 北京时间",
      "opinions": [
        {
          "who": "孙国梁（沐曦高级副总裁）",
          "when": "2026-12-25",
          "quote": "他预计 2027 年半导体供应链会非常紧张，整机厂商需要同时保障多类零部件供应。",
          "url": "https://www.ithome.com/1/047/741.htm"
        }
      ],
      "moreSources": []
    },
    {
      "id": "semi-import",
      "section": "semi",
      "date": "2026-12-24",
      "source": "Tom’s Hardware",
      "url": "https://www.tomshardware.com/tech-industry/semiconductors/chinas-chipmaking-equipment-imports-hit-a-record-usd31-5-billion-us-suppliers-pivot-to-southeast-asia-as-tight-asml-supply-limits-lithography-buys",
      "title": "中国前 11 个月晶圆制造设备进口额达 315 亿美元",
      "fact": "据 Tom’s Hardware 引用 SemiAnalysis 整理的海关数据，2026 年前 11 个月中国晶圆制造设备进口额为 315 亿美元，去年同期约 305 亿美元，同比增长约 3.3%。",
      "analysis": "进口金额同时受设备组合与单价影响。用它估算新增产能时，还需对照设备安装和产线投产时间。",
      "tags": [
        "晶圆设备"
      ],
      "rank": 4,
      "reported": "2026-12-24 22:30 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-ashare",
      "section": "fin",
      "date": "2026-12-25",
      "source": "澎湃新闻（东方财富转载）",
      "url": "https://finance.eastmoney.com/a/202612253964323135.html",
      "title": "创业板指跌 2.18%，沪深北三市逾 4700 股下跌",
      "fact": "上证综指收于 3557.74 点，深证成指跌 1.60% 至 10310.05 点，创业板指收于 2189.33 点。据澎湃新闻引用 Wind 统计，三市 734 家上涨、4786 家下跌，银行和保险相对走强。",
      "analysis": "金融权重股较强时，上证综指波动可能小于多数个股。可将涨跌家数和等权指数与市值加权指数对照。",
      "tags": [
        "A股",
        "市场广度"
      ],
      "rank": 1,
      "reported": "2026-12-25 15:24 北京时间",
      "opinions": [],
      "moreSources": [
        {
          "name": "证券时报网（新浪转载）",
          "url": "https://finance.sina.com.cn/jjxw/2026-12-25/doc-inkfirci6548715.shtml"
        }
      ]
    },
    {
      "id": "fin-tokyo",
      "section": "fin",
      "date": "2026-12-25",
      "source": "新浪财经",
      "url": "https://finance.sina.com.cn/stock/usstock/c/2026-12-25/doc-inkfirau0877078.shtml",
      "title": "东京 12 月核心 CPI 同比涨幅扩大至 3.1%",
      "fact": "据新浪财经，东京都区部剔除生鲜食品后的 CPI 同比增幅从 11 月的 2.9% 升至 3.1%。再剔除能源后，12 月同比增幅为 2.6%。",
      "analysis": "两个口径相差 0.5 个百分点。判断价格压力是否扩散，还需比较服务价格及随后发布的全国数据。",
      "tags": [
        "日本",
        "通胀"
      ],
      "rank": 2,
      "reported": "2026-12-25 14:23 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-yuan",
      "section": "fin",
      "date": "2026-12-25",
      "source": "中国经济网（新浪转载）",
      "url": "https://finance.sina.com.cn/jjxw/2026-12-25/doc-inkfikvm6601726.shtml",
      "title": "人民币对美元中间价调升 36 个基点",
      "fact": "中国外汇交易中心公布，12 月 25 日人民币汇率中间价为 1 美元兑 6.7004 元人民币，1 欧元兑 7.1619 元人民币，100 日元兑 4.1342 元人民币。",
      "analysis": "中间价是当日参考价。衡量交易时段内的波动还需对照在岸即期成交和离岸报价。",
      "tags": [
        "外汇"
      ],
      "rank": 3,
      "reported": "2026-12-25 12:23 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-us",
      "section": "fin",
      "date": "2026-12-24",
      "source": "美联社",
      "url": "https://apnews.com/article/ceabc709c06e206927e661735bf34927",
      "title": "美股节前缩短交易日收高，连续第二周上涨",
      "fact": "据美联社，圣诞节前的周四交易时段缩短，标普 500 指数上涨约 0.7%。美股连续两周收涨，周五因圣诞节休市。",
      "analysis": "节假日前后的可交易时长不同，比较成交活跃度时宜同时查看单位时间成交额。",
      "tags": [
        "美股",
        "假期"
      ],
      "rank": 4,
      "reported": "2026-12-24（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-spacer",
      "section": "opt",
      "date": "2026-12-25",
      "source": "Nano Letters",
      "url": "https://doi.org/10.1021/acs.nanolett.6c05320",
      "title": "六方氮化硼从两层增至三层，WS₂ 发光从淬灭转向增强",
      "fact": "团队用稳态发光和瞬态吸收研究 WS₂/hBN/MoS₂ 异质结构。间隔层不超过两层时 WS₂ 发光明显淬灭，达到三层后转为增强。即使间隔厚度超过约 5 nm，仍能观测到超快层间空穴转移。",
      "analysis": "研究把发光变化与能量转移和电荷转移引起的光掺杂联系起来。单看发光增强不足以判定层间转移已经停止。",
      "tags": [
        "瞬态吸收",
        "二维异质结"
      ],
      "rank": 1,
      "reported": "2026-12-25（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-xray",
      "section": "opt",
      "date": "2026-12-25",
      "source": "Chinese Physics B",
      "url": "https://doi.org/10.1088/1674-1056/aed335",
      "title": "飞秒激光驱动的超快 X 射线实验站怎样实现泵浦探测？",
      "fact": "这篇装置介绍梳理综合极端条件实验装置的超快 X 射线动力学实验站。驱动激光与激光打靶产生的 X 射线天然同步，可开展时间分辨衍射、成像和吸收谱测量，研究晶格动力学和相变。",
      "analysis": "同步方式有助于降低相对时间抖动。判断实验时间分辨率还需核对样品处脉宽和两束光的交叉几何。",
      "tags": [
        "泵浦探测",
        "X射线"
      ],
      "rank": 2,
      "reported": "2026-12-25（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-electron",
      "section": "opt",
      "date": "2026-12-24",
      "source": "Photonics Research",
      "url": "https://doi.org/10.1364/prj.613039",
      "title": "光场能否在飞行途中压缩自由电子束？",
      "fact": "研究人员在光子诱导近场电子显微术模型中计算光子介导的电子相互作用。均匀光学模式下出现有效吸引，有限光场中电子在通过时暂时压缩，离开后再度展开。",
      "analysis": "这是理论结果。验证时需要在不同传播距离测量电子束宽度，区分短暂的局域压缩和持续束缚。",
      "tags": [
        "理论研究",
        "PINEM"
      ],
      "rank": 3,
      "reported": "2026-12-24（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-delay",
      "section": "opt",
      "date": "2026-12-23",
      "source": "Optics Express",
      "url": "https://doi.org/10.1364/oe.619259",
      "title": "全平面镜延时扫描干涉仪实现超过 8 ps 的扫描范围",
      "fact": "研究人员将扬声器驱动的回射器与位置敏感探测器反馈结合，修正延时扫描非线性，最高扫描频率为 100 Hz。团队以少周期脉冲在 50 Hz 下采集二甲基亚砜瞬态受激拉曼谱，并演示 100 Hz 扫描成像。",
      "analysis": "全反射设计减少两臂色散失配。判断装置能否适配目标实验，还应分别看延时标定误差、扫描范围与光谱信噪比。",
      "tags": [
        "超快光谱",
        "延时扫描"
      ],
      "rank": 4,
      "reported": "2026-12-23（来源发布日）",
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-27": [
    {
      "id": "peem-corner",
      "section": "peem",
      "date": "2026-02-28",
      "source": "ACS Nano",
      "url": "https://doi.org/10.1021/acsnano.5c15772",
      "title": "矩形纳米天线的手性热点如何从一个角切换到另一个角？",
      "fact": "研究者用时间分辨 PEEM 追踪非手性矩形天线的等离激元本征模式。改变偏振与波长，模式干涉在不同角部产生局域手性。干涉式泵浦探测实验通过小于 1.37 fs 的脉冲延时切换热点并反转手性。",
      "analysis": "这里的延时描述两束脉冲的相对时序。判断热点寿命还要测量各模式的退相干过程。",
      "tags": [
        "TR-PEEM",
        "近场手性",
        "纳米天线"
      ],
      "rank": 1
    },
    {
      "id": "peem-bioi",
      "section": "peem",
      "date": "2026-02-11",
      "source": "Physical Review Materials",
      "url": "https://doi.org/10.1103/wcq2-gpmz",
      "title": "BiOI 纳米片中，导带下移与有效质量翻倍同时出现",
      "fact": "作者使用 50 fs 脉冲开展时间和动量分辨光电子发射显微测量，追踪光激发后的导带色散。拟合显示载流子有效质量增至约两倍，导带能量总体下降 160 meV。作者将这两项变化归因于大极化子形成。",
      "analysis": "只追踪能带底位置会漏掉曲率的变化。把同一动量范围内的色散曲线逐帧叠加，才能看清两项观测如何相互印证。",
      "tags": [
        "动量分辨PEEM",
        "BiOI",
        "极化子"
      ],
      "rank": 2
    },
    {
      "id": "peem-lithium",
      "section": "peem",
      "date": "2026-02-03",
      "source": "Advanced Materials Interfaces",
      "url": "https://doi.org/10.1002/admi.202500751",
      "title": "锂添加后，铜锌锡硫硒薄膜的功函数分布明显展宽",
      "fact": "研究者在前驱液中改变锂铜比。能量过滤 PEEM 显示，加入 1% 锂后，功函数分布宽度从 85 meV 增至 200 meV。二次离子质谱显示退火后锂分布均匀，同时观察到锡向表面迁移。",
      "analysis": "元素分布均匀的薄膜仍可有明显的局域电势差异。把功函数图与晶粒、锡富集区域配准，有助于定位分布展宽的来源。",
      "tags": [
        "能量过滤PEEM",
        "功函数",
        "CZTSSe"
      ],
      "rank": 3
    },
    {
      "id": "space-impulse",
      "section": "solar",
      "date": "2026-12-24",
      "source": "Solar Energy Materials and Solar Cells",
      "url": "https://doi.org/10.1016/j.solmat.2026.114912",
      "title": "170 keV 脉冲质子照射后，薄膜变化难辨，电池效率却下降 32%",
      "fact": "倒置 p-i-n 钙钛矿电池在地面辐照后仍有光伏响应，但填充因子和短路电流密度分别下降 22% 和 9%。玻璃上的独立薄膜未检出明显结构或光学变化。器件阻抗谱则显示输运阻力增加，界面电荷积累增强。",
      "analysis": "比较空间电池耐受性时，单测吸收层容易遗漏接触损失。短脉冲实验还需结合粒子通量与注量，才能与轨道长期暴露比较。",
      "tags": [
        "质子辐照",
        "倒置电池",
        "阻抗谱"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-laminate",
      "section": "solar",
      "date": "2026-01-14",
      "source": "Advanced Sustainable Systems",
      "url": "https://doi.org/10.1002/adsu.202501343",
      "title": "从单结到太空叠层，综述将柔性层压纳入电池选型",
      "fact": "作者梳理钙钛矿单结和叠层器件的材料与结构进展，并对照地面与空间使用条件，评述辐射耐受性、稳定性测试和极端环境中的柔性层压方法。",
      "analysis": "比较可展开阵列时，加入封装和支撑层后再计算单位质量功率，更能反映电池集成后的收益。文中汇总多项研究，没有给出统一的在轨寿命。",
      "tags": [
        "综述",
        "空间叠层",
        "柔性封装"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-buffer",
      "section": "solar",
      "date": "2026-01-10",
      "source": "Solar RRL",
      "url": "https://doi.org/10.1002/solr.202500762",
      "title": "模拟低轨质子辐照实验考察氧化镁缓冲层",
      "fact": "团队在 ZnO 与 CsPbI₂Br 之间加入溶液法制备的 MgO。质子辐照实验中，改性器件在 11 周后维持初始效率，对照组降至初值的 47%。另一项 10000 秒最大功率点偏压测试中，两组稳定效率分别为 15.3% 与 10.4%。",
      "analysis": "11 周对应地面研究的观察周期。对照不同文献时还要区分辐照后的恢复、持续工作与存放条件。",
      "tags": [
        "模拟低轨",
        "MgO",
        "界面工程"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "devices-scint",
      "section": "solar",
      "date": "2026-12-26",
      "source": "ACS Photonics",
      "url": "https://doi.org/10.1021/acsphotonics.6c02973",
      "title": "把钙钛矿电池直接做在闪烁体上，X 射线下输出翻倍",
      "fact": "研究比较了分离与一体化两种结构。用 50 kV、1.0 mA 的 X 射线源激发时，一体化器件最大功率密度为 10.85 μW/cm²，分离结构为 5.03 μW/cm²。模拟中闪烁光子收集比例从 14.73% 升至 18.58%。",
      "analysis": "闪烁体先将射线转换为可见光，再由电池收集。这里的功率密度取决于辐射源和耦合条件，不能直接与标准太阳光下的效率排名比较。",
      "tags": [
        "闪烁体",
        "弱光",
        "光学耦合"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "devices-anchor",
      "section": "solar",
      "date": "2026-12-24",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.76223",
      "title": "界面交联固定 PC₆₁BM 分子，器件效率达到 27.09%",
      "fact": "研究在钙钛矿与 PC₆₁BM 接触处原位交联，抑制富勒烯分子受热聚集，同时改善薄膜结晶和能级匹配。作者报告最优器件效率为 27.09%，并分别开展 85 °C 热老化、最大功率点跟踪和存储测试。",
      "analysis": "界面处理同时改变载流子提取与热聚集。比较热老化前后的形貌和填充因子，有助于分辨初始效率提升与长期稳定性的来源。",
      "tags": [
        "界面交联",
        "富勒烯",
        "热稳定性"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "devices-iodide",
      "section": "solar",
      "date": "2026-12-24",
      "source": "The Journal of Physical Chemistry Letters",
      "url": "https://doi.org/10.1021/acs.jpclett.6c03867",
      "title": "电沉积路线分两步优化，器件效率从 13.63% 提至 19.21%",
      "fact": "团队用过氧化氢预处理氢碘酸，改变二氧化铅转化所得碘化铅的骨架，减少后续钙钛矿膜内的空洞。预处理使最高效率升至 16.60%，加入碘化辛铵表面钝化后进一步升至 19.21%。",
      "analysis": "两组对照分别量化前驱层结构与表面处理的贡献。约 1000 小时后保持约九成效率的数据来自氮气存储，尚需光照运行验证。",
      "tags": [
        "电沉积",
        "碘化铅",
        "表面钝化"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "devices-pthree",
      "section": "solar",
      "date": "2026-12-24",
      "source": "Solar RRL",
      "url": "https://doi.org/10.1002/solr.70584",
      "title": "无掺杂 P3HT 电池用分子桥改善界面接触",
      "fact": "研究者引入带乙酰氨基的芳香酸连接界面，将光电转换效率从 13.25% 提高到 21.32%。界面疏水性改善后，未封装样品在低湿空气中存放 2500 小时仍保留初始效率的 92.1%。",
      "analysis": "低湿环境有利于单独观察接触层变化。判断这种方案能否用于户外模组，还要比较高湿、温度循环和连续负载下的表现。",
      "tags": [
        "P3HT",
        "分子桥",
        "无掺杂"
      ],
      "rank": 4,
      "topic": "devices"
    },
    {
      "id": "ai-weather",
      "section": "ai",
      "date": "2026-12-26",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/047/897.htm",
      "title": "英国气象局改进雨带定位，FastNet 新版总体误差下降约 13%",
      "fact": "英国气象局和艾伦·图灵研究所开发的 FastNet v2.0 使用约 31 公里网格。训练时分解不同尺度的天气特征并保留位置信息。与 10 公里网格业务模型相比，参评气象要素的总体均方根误差降低约 13%。",
      "analysis": "新版覆盖的要素较少。对于局地强降水预警，还应单列雨带位置偏差和漏报率。",
      "tags": [
        "天气预报",
        "空间尺度"
      ],
      "rank": 1,
      "reported": "2026-12-26 15:35:54 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-ling",
      "section": "ai",
      "date": "2026-12-26",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/047/889.htm",
      "title": "蚂蚁百灵开源 Ling-3.3-flash，支持百万词元上下文",
      "fact": "百灵团队公布多模态混合专家模型，总参数量 5600 亿，单次激活约 250 亿参数。团队披露其 Artificial Analysis 智能指数从上代的 30 分升至 41 分。",
      "analysis": "长文档任务可以分别检测跨段引用是否准确、工具调用是否成功，同时记录实际响应时间和费用。",
      "tags": [
        "多模态",
        "开源",
        "长上下文"
      ],
      "rank": 2,
      "reported": "2026-12-26 15:11:34 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-cluster",
      "section": "ai",
      "date": "2026-12-26",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/047/767.htm",
      "title": "马斯克披露 3.6 万亿参数循环模型的训练周期估算",
      "fact": "马斯克在 X 上给出 22 万张 GB300 同时参与训练的配置。此次讨论的是更大规模模型的训练能力，与此前披露的 1.8 万亿参数版本发布安排有别。",
      "analysis": "估算隐含约 440 万个 GPU 日。缺少训练词元量、有效利用率和故障时间，难以据此比较训练效率。",
      "tags": [
        "Grok",
        "集群训练"
      ],
      "rank": 3,
      "reported": "2026-12-26 06:59:49 北京时间",
      "opinions": [
        {
          "who": "埃隆·马斯克",
          "when": "2026-12-26",
          "quote": "他估计用上述规模的集群训练 3.6 万亿参数循环模型约需 20 天。",
          "url": "https://www.ithome.com/1/047/767.htm"
        }
      ],
      "moreSources": []
    },
    {
      "id": "semi-near",
      "section": "semi",
      "date": "2026-12-26",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/047/902.htm",
      "title": "新紫光公布近存计算芯片“天胜一号”点亮进展",
      "fact": "新紫光集团宣布，智遨通研发的 GPGPU 于 12 月 23 日在天津点亮，完成预定测试。设计集成计算、存储控制、存储和高速互联四类芯粒，尝试减少对 HBM3 和 HBM4 的依赖。",
      "analysis": "点亮验证了样片的基本功能。持续访存带宽、功耗和封装良率决定这一设计能否扩大部署。",
      "tags": [
        "近存计算",
        "芯粒",
        "GPGPU"
      ],
      "rank": 1,
      "reported": "2026-12-26 15:59:12 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-wear",
      "section": "semi",
      "date": "2026-12-26",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/047/896.htm",
      "title": "上海海思发布 Hi3322V，把无线连接交给独立处理核",
      "fact": "上海海思在武汉开发者大会上推出轻智能终端芯片。其 RISC-V 架构包含 266 MHz 主核和 64 MHz 连接核，主核深睡时仍能维持无线连接，另配 200 MHz Nano NPU。",
      "analysis": "可穿戴设备的续航取决于主核被唤醒的频率。比较不同设计时，应固定消息到达频率和传感器采样负载。",
      "tags": [
        "RISC-V",
        "可穿戴"
      ],
      "rank": 2,
      "reported": "2026-12-26 15:32:54 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-cell",
      "section": "semi",
      "date": "2026-12-24",
      "source": "Tom’s Hardware",
      "url": "https://www.tomshardware.com/pc-components/dram/samsung-and-sk-hynix-show-two-routes-beyond-todays-dram-limitations-at-iedm-2026-16-stacked-cells-from-one-a-capacitor-less-cell-from-the-other",
      "title": "IEDM 展示两条 DRAM 路线，三星堆叠 16 层，SK 海力士省去电容",
      "fact": "三星展示在芯片内垂直排列 16 层存储单元的方案，将电容横置。SK 海力士则利用晶体管本体存储电荷，研究无独立电容的单元。",
      "analysis": "前者需要控制多层制造中的一致性，后者要验证高温下电荷保持能力。两项研究都还需阵列级验证。",
      "tags": [
        "IEDM",
        "DRAM"
      ],
      "rank": 3,
      "reported": "2026-12-24 22:20 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-flash",
      "section": "semi",
      "date": "2026-12-23",
      "source": "Tom’s Hardware",
      "url": "https://www.tomshardware.com/pc-components/ddr5/trendforce-forecasts-mild-nand-flash-oversupply-and-improving-dram-supply-in-2027-stricter-us-government-rules-against-remote-ai-gpu-access-from-china-squeeze-cloud-service-provider-revenues-tightening-spending-plans",
      "title": "TrendForce 预计 2027 年 NAND 闪存或小幅过剩",
      "fact": "据 Tom’s Hardware 报道，TrendForce 下调对部分云服务商支出增长的预期，并预计明年 DRAM 供应紧张程度有所缓解，NAND 供应可能略高于需求。",
      "analysis": "要判断预测是否兑现，可分别跟踪企业级固态硬盘订单和服务器内存合约价，两种产品的采购周期并不同步。",
      "tags": [
        "NAND",
        "存储预测"
      ],
      "rank": 4,
      "reported": "2026-12-23 20:30 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-bond",
      "section": "fin",
      "date": "2026-12-26",
      "source": "财经杂志",
      "url": "https://finance.sina.com.cn/wm/2026-12-26/doc-inkfmykf5884207.shtml",
      "title": "央行四季度例会关注债市交易行为和流动性",
      "fact": "12 月 25 日公布的例会通稿提出保持流动性充裕，让社融和货币供应增长与经济增长、价格目标相匹配，并提示关注债市非理性交易。",
      "analysis": "观察跨年资金面时，可对照短端回购利率和长期国债收益率，区分短期资金需求与长期利率预期。",
      "tags": [
        "货币政策",
        "债券"
      ],
      "rank": 1,
      "reported": "2026-12-26 14:26 北京时间",
      "opinions": [
        {
          "who": "赵诣（中信证券固定收益分析师）",
          "when": "2026-12-26",
          "quote": "他认为例会明确了政策利率与存款准备金率的综合运用，具体操作窗口仍需观察。",
          "url": "https://finance.sina.com.cn/wm/2026-12-26/doc-inkfmykf5884207.shtml"
        }
      ],
      "moreSources": []
    },
    {
      "id": "fin-equity",
      "section": "fin",
      "date": "2026-12-26",
      "source": "新华财经",
      "url": "https://finance.eastmoney.com/a/202612263964893418.html",
      "title": "证监会与多部门讨论优化中央汇金稳市功能",
      "fact": "据新华财经，证监会与央行、国务院国资委、金融监管总局等交流稳市安排，涉及中央汇金的流动性保障、保险资金和年金入市政策以及长周期考核。",
      "analysis": "考核周期影响机构持仓期限。政策讨论尚未给出新增资金规模，后续可核对实施细则与机构持仓披露。",
      "tags": [
        "资本市场",
        "保险资金"
      ],
      "rank": 2,
      "reported": "2026-12-26 08:34 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-crude",
      "section": "fin",
      "date": "2026-12-26",
      "source": "国际金融报",
      "url": "https://finance.eastmoney.com/a/202612263964718556.html",
      "title": "假期国际油市，布伦特与 WTI 报价相差约 10 美元",
      "fact": "《国际金融报》周六汇总显示，WTI 报价约每桶 80 美元，布伦特在 90 美元附近，阿联酋穆尔班原油约 87 美元。报道同时关注主要产油国出口进度。",
      "analysis": "这些是节日期间汇总的参考报价。比较节后价差时，应核对合约月份与结算时点，避免把假期沿用的报价当作新成交。",
      "tags": [
        "原油",
        "国际市场"
      ],
      "rank": 3,
      "reported": "2026-12-26 07:04 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-spin",
      "section": "opt",
      "date": "2026-12-23",
      "source": "Physical Review B",
      "url": "https://doi.org/10.1103/vd92-dvdc",
      "title": "两种克尔几何分辨 DyCo₅ 的磁化转向",
      "fact": "研究在钴的 M 边共振处结合极向和横向极紫外磁光克尔测量，分别读取面外与面内分量，并以可见光测量辅助验证。飞秒激发和外场共同作用下，钴子晶格磁化从面外转向面内。",
      "analysis": "只看面外信号衰减，容易把矢量旋转解释为退磁。同步比较两个分量可以检验方向变化。",
      "tags": [
        "超快磁性",
        "MOKE"
      ],
      "rank": 1,
      "reported": "2026-12-23（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-glass",
      "section": "opt",
      "date": "2026-12-23",
      "source": "Scientific and Technical Journal of Information Technologies, Mechanics and Optics",
      "url": "https://doi.org/10.17586/2226-1494-2026-26-6-1118-1128",
      "title": "脉冲累积降低含钙钛矿量子点玻璃的加工阈值",
      "fact": "团队用 515 nm、224 fs 激光处理含混卤钙钛矿量子点的硼锗酸盐玻璃。样品静止时，增加脉冲数使改性阈值从 3.5 降至 2.4 J/cm²。研究还观察到未发生烧蚀的改性区域。",
      "analysis": "扫描写入时，速度和重复频率共同决定每个位置收到的脉冲数。复现实验应一并报告光斑尺寸和轨迹重叠率。",
      "tags": [
        "飞秒加工",
        "量子点"
      ],
      "rank": 2,
      "reported": "2026-12-23（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-alloy",
      "section": "opt",
      "date": "2026-12-23",
      "source": "Journal of Manufacturing and Materials Processing",
      "url": "https://doi.org/10.3390/jmmp0004739089",
      "title": "电子热导率随温度变化，如何影响镍基合金的飞秒烧蚀？",
      "fact": "研究以 Inconel 718 为对象，将温度相关的电子热导率引入双温分子动力学模型。模拟显示熔化可在 0.5 ps 内发生，电子与声子的非平衡阶段可持续 0.4 至 1.9 ps。",
      "analysis": "模型给出的熔化与热平衡时间存在重叠。设计泵浦探测实验时，可结合结构探针检验反射率变化是否伴随晶格失序。",
      "tags": [
        "双温模型",
        "飞秒烧蚀"
      ],
      "rank": 3,
      "reported": "2026-12-23（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-cu",
      "section": "opt",
      "date": "2026-12-23",
      "source": "The Journal of Physical Chemistry A",
      "url": "https://doi.org/10.1021/acs.jpca.6c07222",
      "title": "铜配合物配体位阻改变早期激发态弛豫",
      "fact": "研究比较不同取代基的一价铜菲咯啉配合物。空间位阻最大的一组未发生扁平化畸变，实验数据还提示其内转换快于位阻较小的同类分子。",
      "analysis": "筛选光敏剂时，除了比较最终激发态寿命，还需检查初始激发后有多少能量进入反应态。",
      "tags": [
        "光敏剂",
        "内转换"
      ],
      "rank": 4,
      "reported": "2026-12-23（来源发布日）",
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-28": [
    {
      "id": "peem-fe",
      "section": "peem",
      "date": "2026-12-15",
      "source": "Small Structures",
      "url": "https://doi.org/10.1002/sstr.70685",
      "title": "银和金上的铁蜂窝网络，局域配位相似，磁矩为何相差近一倍？",
      "fact": "研究团队在 90 K 下用 NanoESCA 光电子发射显微镜测量价带，采用 30 eV 的 p 偏振光，能量分辨率为 100 meV。独立的铁 L 边吸收谱显示两种衬底上铁的局域电子构型接近，但正入射磁圆二色测量给出的银基样品磁矩约为金基的一半。",
      "analysis": "PEEM 在这里提供电子结构信息。磁矩比较来自另一组磁性测量，解释差异还要考虑金属衬底与分子网络的相互作用。",
      "tags": [
        "PEEM",
        "价带",
        "XMCD"
      ],
      "rank": 1
    },
    {
      "id": "peem-ridge",
      "section": "peem",
      "date": "2026-02-16",
      "source": "The Analyst",
      "url": "https://doi.org/10.1039/d5an01158b",
      "title": "400 °C 加热一小时后，软 X 射线 PEEM 仍能读出指纹脊线",
      "fact": "作者在硅、不锈钢、铝、黄铜与玻璃上测试受热指纹。同步辐射软 X 射线 PEEM 利用残留钠的元素对比度识别脊线，多幅拼接后覆盖约 5 mm 宽。玻璃样品预先蒸镀钛以减少放电。",
      "analysis": "该方法依靠残余元素的空间分布恢复图案。对于绝缘样品，应先检查导电处理对局部信号和拼接连续性的影响。",
      "tags": [
        "X-PEEM",
        "钠元素",
        "图像拼接"
      ],
      "rank": 2
    },
    {
      "id": "peem-domain",
      "section": "peem",
      "date": "2026-02-02",
      "source": "Journal of the Physical Society of Japan",
      "url": "https://doi.org/10.7566/jpsj.95.033701",
      "title": "同一向列畴内，线二色对比在费米能级下方约 0.4 eV 反号",
      "fact": "研究用带能量选择狭缝的激光 PEEM 观察钠掺杂铁基超导体 Ba₁₋ₓNaₓFe₂As₂（x 约 0.08）。扫描能量后，同一畴的线二色信号变号。作者将其与两种铁 3d 轨道的谱权重随能量重新分配联系起来。",
      "analysis": "在不同能量切片里，亮畴和暗畴可能交换位置。追踪畴壁运动时应锁定能量窗口，并先对齐同一视场。",
      "tags": [
        "激光PEEM",
        "向列畴",
        "线二色性"
      ],
      "rank": 3
    },
    {
      "id": "space-peptide",
      "section": "solar",
      "date": "2026-12-03",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.75978",
      "title": "封装材料筛选｜肽网络经 500 次地面热循环后保留 95.9% 效率",
      "fact": "研究以室温氢键组装的超分子肽网络封装钙钛矿电池。ISOS-T-3 热循环后器件保留初始效率的 95.9%，另一组 ISOS-D-3 湿热老化 3200 小时后保留 94.4%。网络还可结合铅，减少器件破损后的泄漏。",
      "analysis": "这项地面实验为热循环封装筛选提供对照。散热机制涉及环境水，真空下能否维持作用需要另测，不能据此推算轨道寿命。",
      "tags": [
        "地面热循环",
        "封装",
        "环境水"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-shock",
      "section": "solar",
      "date": "2026-08-22",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.74771",
      "title": "从 −20 °C 到 100 °C，柔性埋底界面如何缓冲热冲击？",
      "fact": "研究者以含刚性锚定基团和柔性链段的 BSA 分子缓冲界面应变。改性器件经历 300 次瞬态热冲击后仍保持初始效率的 88%。同一研究还制备了 22.95 cm² 模组，认证效率为 23.95%。",
      "analysis": "热冲击结果和模组认证效率对应不同指标。地面循环未复现真空和辐射叠加环境，也不能据此断定模组获得了相同的循环寿命。",
      "tags": [
        "地面热冲击",
        "应变",
        "埋底界面"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-cosmic",
      "section": "solar",
      "date": "2026-02-24",
      "source": "Advances in Space Research",
      "url": "https://doi.org/10.1016/j.asr.2026.02.067",
      "title": "模拟宇宙线损伤时，吸收剂量和原子位移给出不同排序",
      "fact": "作者用 PHITS 计算银河宇宙线、太阳高能粒子与低轨辐射对 MAPbI₃、CsPbI₃ 和硅的影响。模拟中，CsPbI₃ 的吸收剂量低于 MAPbI₃，平均每个原子的位移次数却更高。两种钙钛矿在厚度不超过 500 nm 时位移损伤均减小。",
      "analysis": "吸收剂量描述单位质量沉积的能量，位移次数更直接反映晶格损伤。模型没有给出完整电池经辐照后的实测功率。",
      "tags": [
        "辐射模拟",
        "PHITS",
        "低轨"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "space-lilt",
      "section": "solar",
      "date": "2025-12-02",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.202517703",
      "title": "深空弱光模拟｜低于 250 K 后，全钙钛矿叠层的电流匹配受扰",
      "fact": "研究在 AM0、0.1 倍和 0.01 倍 AM0 下变温测量由 1.80 eV 与 1.27 eV 子电池构成的单片叠层。低于 250 K 时，高溴宽带隙层出现相分离，子电池失配加剧，电流电压曲线呈 S 形。升温后性能恢复。",
      "analysis": "这是低温弱光地面实验。只测回温后的效率会漏掉运行中的暂时损失，宜在降温和升温阶段分别保留完整曲线。",
      "tags": [
        "深空",
        "AM0",
        "叠层"
      ],
      "rank": 4,
      "topic": "space"
    },
    {
      "id": "devices-texture",
      "section": "solar",
      "date": "2026-12-26",
      "source": "Angewandte Chemie International Edition",
      "url": "https://doi.org/10.1002/anie.4040281",
      "title": "全绒面钙钛矿硅叠层放大至 220.46 cm²，效率达 29.52%",
      "fact": "团队设计带非共面苯基的咔唑类自组装分子，改善约 3 μm 高金字塔绒面上的锚定和狭缝涂布均匀性。1.05 cm² 器件效率为 33.86%，认证值为 33.42%。220.46 cm² 器件效率为 29.52%。",
      "analysis": "小面积认证值只对应小器件。比较放大损失时，应进一步核对有效面积、遮光和串联电阻。",
      "tags": [
        "钙钛矿硅叠层",
        "全绒面",
        "狭缝涂布"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "devices-module",
      "section": "solar",
      "date": "2026-12-26",
      "source": "Angewandte Chemie International Edition",
      "url": "https://doi.org/10.1002/anie.2561054",
      "title": "52.14 cm² 模组效率达 24.35%，埋底接触层同时调控结晶",
      "fact": "作者在自组装分子层与钙钛矿之间引入 MAc，提高 Me-4PACz 在氧化镍上的覆盖度并减轻前驱液冲刷。倒置电池效率为 27.26%，认证效率为 26.86%，认证准稳态输出为 26.48%。相应模组效率为 24.35%。",
      "analysis": "比较实验室单结与模组时，应区分扫描读数、准稳态输出和模组面积。覆盖均匀性可用跨区域光致发光图进一步检查。",
      "tags": [
        "单结",
        "大面积模组",
        "自组装分子层"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "devices-carbon",
      "section": "solar",
      "date": "2026-12-26",
      "source": "Small",
      "url": "https://doi.org/10.1002/smll.77282",
      "title": "碳电极 CsPbI₂Br 电池省去空穴传输层，效率达 16.46%",
      "fact": "研究把胺基化 Ti₃C₂Tₓ MXene 引入吸收层和 SnO₂ 接触界面，改善能级匹配与电子输运。优化后开路电压从 1.228 V 提至 1.356 V，效率从 11.80% 提至 16.46%，迟滞减弱。",
      "analysis": "两处同时改性带来明显电压增益。要定位主要贡献，可对比仅改性吸收层、仅处理界面与两者同时处理的器件。",
      "tags": [
        "无机钙钛矿",
        "碳电极",
        "MXene"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "ai1",
      "section": "ai",
      "date": "2026-12-28",
      "source": "爱范儿",
      "url": "https://www.ifanr.com/1704750",
      "title": "声湃限制 Claude 访问，用户主动播放请求也受影响",
      "fact": "爱范儿 12 月 28 日转述声湃 22 日的公告。平台抽查一年内部分音频分发记录，发现带有 Claude 爬虫标识的请求 11857 次，用户端请求 96 次。播放、下载、API 和 MCP 入口均已采取限制措施。",
      "analysis": "这两类数字统计的是请求次数，同一听众可能产生多次请求。判断节目发现渠道是否受损，还需跟踪独立听众、完整播放和新增订阅。",
      "tags": [
        "播客",
        "内容授权"
      ],
      "rank": 1,
      "reported": "2026-12-28 08:00 北京时间",
      "opinions": [],
      "moreSources": [],
      "showinwayId": "ai1"
    },
    {
      "id": "ai-b0",
      "section": "ai",
      "date": "2026-12-27",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/048/211.htm",
      "title": "国家数据局披露国内智算规模达 308 万 PFLOPS",
      "fact": "据 IT之家转引中青报 26 日从国家数据局获得的信息，国内面向训练和推理的智能算力规模已达 308 万 PFLOPS。明年相关工作将涉及数据产权、收益分配和合法取得数据的训练使用规则。",
      "analysis": "判断可用算力还要知道统计精度、集群利用率和跨节点通信效率。额定算力无法单独说明模型可服务的用户数量。",
      "tags": [
        "智能算力",
        "数据流通"
      ],
      "rank": 2,
      "reported": "2026-12-27 17:50:22 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-b7",
      "section": "ai",
      "date": "2026-12-27",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/048/017.htm",
      "title": "索尼向玩家说明 PlayStation 数据可能用于模型训练",
      "fact": "据 IT之家，索尼近期邮件提及已于 9 月 29 日生效的第十版隐私政策。文件列明，用户个人信息可能用于训练人工智能和机器学习模型，应用范围包括界面和游戏性能优化。",
      "analysis": "邮件通知日与规则生效日有间隔。平台披露的使用权限也不能证明某位玩家的数据已进入特定训练集。",
      "tags": [
        "隐私政策",
        "训练数据"
      ],
      "rank": 3,
      "reported": "2026-12-27 09:07:00 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-b4",
      "section": "ai",
      "date": "2026-12-27",
      "source": "IT之家",
      "url": "https://m.ithome.com/mip/html/1047995.htm",
      "title": "DeepSeek Harness 候选版加入会话全文检索",
      "fact": "0.4.0-rc.1 在侧栏支持检索会话标题、正文及工具调用记录，用户可为翻译、标题生成和自动审查分别指定辅助模型，也可配置多个本地工作目录。",
      "analysis": "跨目录检索能否准确找回某次工具执行记录，可以用同名文件和重复任务做对照。这次发布仍处于候选阶段。",
      "tags": [
        "开发工具",
        "会话检索"
      ],
      "rank": 4,
      "reported": "2026-12-27 07:00 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s1",
      "section": "semi",
      "date": "2026-12-27",
      "source": "央视财经（东方财富转载）",
      "url": "https://finance.eastmoney.com/a/202612273965149383.html",
      "title": "存储涨价何时传到电脑和手机？高盛给出两年预测",
      "fact": "央视财经 27 日转述高盛研究，称数据中心采购拉动今年全球存储芯片价格上涨约 300%。研究团队预计，新增产能投放后，2028 年第四季度存储价格或同比下降 15%。",
      "analysis": "终端涨幅取决于库存和零部件在整机成本中的占比。报告未列出各品类权重，HBM 与消费级闪存的价格路径可能不同。",
      "tags": [
        "存储周期",
        "消费电子"
      ],
      "rank": 1,
      "reported": "2026-12-27 03:16 北京时间",
      "opinions": [
        {
          "who": "大卫·梅里克团队（高盛，央视财经转述）",
          "when": "2026-12-27",
          "quote": "团队估计，受存储成本传导影响，到 2027 年底电脑和智能手机价格还可能分别上涨 10% 和 5%。",
          "url": "https://finance.eastmoney.com/a/202612273965149383.html"
        }
      ],
      "moreSources": [
        {
          "name": "新京报转述央视财经",
          "url": "https://www.bjnews.com.cn/detail/1798330427129291.html"
        }
      ],
      "showinwayId": "s1"
    },
    {
      "id": "semi-s0",
      "section": "semi",
      "date": "2026-12-27",
      "source": "SK 海力士（IT之家刊载）",
      "url": "https://www.ithome.com/1/048/012.htm",
      "title": "SK 海力士启动八层 HBM4E 量产，首批供客户验证",
      "fact": "公司 27 日宣布完成 HBM4E 开发。首款产品把八颗 32 Gb DRAM 堆叠为 32 GB 存储单元，计划配合不同客户的系统完成适配。",
      "analysis": "从量产批次到客户大规模采用，还隔着系统验证、良率爬升和加速器上市三个环节。",
      "tags": [
        "HBM4E",
        "量产"
      ],
      "rank": 2,
      "reported": "2026-12-27 08:42:30 北京时间",
      "opinions": [
        {
          "who": "金柱善（SK 海力士总裁）",
          "when": "2026-12-27",
          "quote": "公司将向多家客户提供量产产品用于验证，按其产品发布时间安排批量供货。",
          "url": "https://www.ithome.com/1/048/012.htm"
        }
      ],
      "moreSources": []
    },
    {
      "id": "f1",
      "section": "fin",
      "date": "2026-12-27",
      "source": "第一财经（新浪转载）",
      "url": "https://cj.sina.com.cn/articles/view/1733360754/6750fc7202001meru",
      "title": "美股三大指数周线收涨，年末短交易周迎来美联储纪要",
      "fact": "据第一财经 27 日展望，上周道指、纳指和标普 500 分别上涨 1.83%、1.20% 和 1.77%。美联储定于本周公布会议纪要，美股元旦休市。",
      "analysis": "年末成交清淡，少量调仓也可能带来较大波动。可以对照两年期美债收益率与利率期货，判断股市变化是否伴随政策预期调整。",
      "tags": [
        "美股",
        "美联储"
      ],
      "rank": 1,
      "reported": "2026-12-27 09:21 北京时间",
      "opinions": [
        {
          "who": "Joel Kruger（LMAX 集团市场策略师）",
          "when": "2026-12-27",
          "quote": "他认为年末流动性下降，投资者可能减持头寸、兑现收益，市场大幅波动的风险随之上升。",
          "url": "https://cj.sina.com.cn/articles/view/1733360754/6750fc7202001meru"
        }
      ],
      "moreSources": [],
      "showinwayId": "f1"
    },
    {
      "id": "fin-f3",
      "section": "fin",
      "date": "2026-12-28",
      "source": "新华财经",
      "url": "https://finance.eastmoney.com/a/202612283965365848.html",
      "title": "韩国央行在明年政策指引中删去进一步加息的表述",
      "fact": "新华财经报道，韩国央行在 2027 年货币信用政策报告中把通胀、经济增长与金融稳定列为决定利率路径的因素。该行仍预期通胀将在较长时间里高于目标。",
      "analysis": "删去倾向性措辞给政策留下更多选择。判断利率是否转向，还需核对后续通胀读数和正式利率决议。",
      "tags": [
        "韩国央行",
        "利率"
      ],
      "rank": 2,
      "reported": "2026-12-28 07:50 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-f0",
      "section": "fin",
      "date": "2026-12-28",
      "source": "央广财经",
      "url": "https://finance.eastmoney.com/a/202612283965357226.html",
      "title": "我国前 11 个月规模以上工业企业利润同比增长 14.8%",
      "fact": "央广财经汇总国家统计局数据，1 至 11 月规模以上工业企业利润同比增长 14.8%。同一早报也披露，截至 11 月底，全国日均词元调用量超过 1200 万亿。",
      "analysis": "前者是累计利润增速，后者是时点业务量。两者同步增长不足以说明算力需求对全部工业利润的贡献，要进一步查看分行业数据。",
      "tags": [
        "工业利润",
        "宏观数据"
      ],
      "rank": 3,
      "reported": "2026-12-28 07:00 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o1",
      "section": "opt",
      "date": "2026-12-24",
      "source": "arXiv 修订稿",
      "url": "https://arxiv.org/abs/2508.07500",
      "title": "800 nm 强场下，怎样从飞行时间谱还原局域电离率？",
      "fact": "12 月 24 日修订的 arXiv 第五版预印本重新分析已发表的离子谱。在 800 nm 线偏振光下，作者反演出氩、氧气和氮气随局域光强变化的光周期平均电离率，最高约 300 TW/cm²，并重新标定氩离子收集效率与峰值光强。",
      "analysis": "谱仪把焦区不同位置的离子累加起来。复现时可分别扰动微通道板收集效率和光强刻度，看哪一项更影响曲线形状。",
      "tags": [
        "强场电离",
        "数值反演",
        "预印本"
      ],
      "rank": 1,
      "reported": "2026-12-24 10:09 北京时间",
      "opinions": [],
      "moreSources": [],
      "showinwayId": "o1"
    },
    {
      "id": "opt-spin",
      "section": "opt",
      "date": "2026-12-26",
      "source": "ACS Physical Chemistry Au",
      "url": "https://doi.org/10.1021/acsphyschemau.6c00177",
      "title": "量子点自旋信号减弱，控制脉冲改变了什么？",
      "fact": "团队在泵浦和探测脉冲之间插入控制光，测量室温带电 CsPbCl₃ 与混卤量子点。近共振光把部分空穴重新激发至带电激子态，使能贡献自旋信号的量子点减少。强非共振光下还存在瞬态光场扰动。",
      "analysis": "用信号幅度估计自旋相干性时，要分别检查参与测量的粒子数和光场对探测过程的影响。",
      "tags": [
        "泵浦探测",
        "自旋相干"
      ],
      "rank": 2,
      "reported": "2026-12-26（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-micro",
      "section": "opt",
      "date": "2026-12-24",
      "source": "Chemical Reviews",
      "url": "https://doi.org/10.1021/acs.chemrev.6c00414",
      "title": "二维电子光谱走向微区，如何同时控制相位和空间分辨率？",
      "fact": "这篇综述梳理多维电子光谱和显微光谱的技术进展，讨论如何通过调控飞秒脉冲序列的相位与延时、结合傅里叶变换提取非线性响应，并归纳高空间分辨测量中的伪影来源。",
      "analysis": "微区系统调试时，可在相同样品上比较聚焦前后的相位稳定性和谱峰形状，再判断局域差异来自样品还是光路。",
      "tags": [
        "二维电子光谱",
        "显微光谱",
        "综述"
      ],
      "rank": 3,
      "reported": "2026-12-24（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-torsion",
      "section": "opt",
      "date": "2026-12-24",
      "source": "Journal of the American Chemical Society",
      "url": "https://doi.org/10.1021/jacs.6c20822",
      "title": "硝基扭转如何让光激发分子在 200 fs 内回到基态？",
      "fact": "极紫外时间分辨光电子谱研究发现，水溶液中的对硝基苯酚根受 400 nm 光激发后，在 70 fs 内形成扭曲分子内电荷转移构型，随后经锥形交叉在 200 fs 内回到基态。400 nm 和 240 nm 激发时均未观察到水合电子。",
      "analysis": "比较不同取代基时，结合电子逸出和分子内部弛豫两条路径，有助于解释相似分子为何光稳定性不同。",
      "tags": [
        "极紫外",
        "飞秒光电子谱"
      ],
      "rank": 4,
      "reported": "2026-12-24（来源发布日）",
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-29": [
    {
      "id": "peem-twin",
      "section": "peem",
      "date": "2026-01-17",
      "source": "e-Journal of Surface Science and Nanotechnology",
      "url": "https://doi.org/10.1380/ejssnt.2026-001",
      "title": "没有功函数反差，如何分辨铱薄膜中的孪晶？",
      "fact": "研究者在蓝宝石上外延生长约 60 nm 厚的 Ir(111) 薄膜。在 5 μm 视场内，两个孪晶取向对应镜面对称的光电子动量分布。把对比光阑移至选定动量位置，再切回 PEEM 实空间模式，即可得到互补的晶畴图像。",
      "analysis": "可以把两幅互补图作为内部对照。切换光阑后亮暗交换且边界位置不变，有助于将取向差异与照明不均区分开来。",
      "tags": [
        "动量选择PEEM",
        "孪晶",
        "铱薄膜"
      ],
      "rank": 1
    },
    {
      "id": "peem-step",
      "section": "peem",
      "date": "2025-12-22",
      "source": "Journal of Applied Physics",
      "url": "https://doi.org/10.1063/5.0302563",
      "title": "低温 PEEM 在原子台阶边缘看到的暗线意味着什么？",
      "fact": "作者用低温光电子发射显微镜研究准粒子干涉。干涉波长小于仪器的空间分辨尺度，图像中仍能看到台阶边缘的暗线。对比传递函数模拟将这一特征归因于局域态密度调制与成像系统、探测器响应共同作用。",
      "analysis": "实验检测到干涉留下的图像特征，尚未逐条分辨干涉条纹。若要从暗线宽度反推微观长度，需要先标定仪器响应。",
      "tags": [
        "低温PEEM",
        "准粒子干涉",
        "对比传递函数"
      ],
      "rank": 2
    },
    {
      "id": "peem-gap",
      "section": "peem",
      "date": "2025-12-04",
      "source": "Nanophotonics",
      "url": "https://doi.org/10.1515/nanoph-2025-0437",
      "title": "金纳米盘与反射镜之间的混合模式能保持多久的相干性？",
      "fact": "研究在金纳米盘阵列和反射镜之间引入氧化铝间隙，改变阵列几何参数，用耦合振子模型拟合模式色散。作者报告耦合强度达 123 meV，干涉时间分辨 PEEM 测得的退相干时间为 23 至 50 fs。",
      "analysis": "色散拟合和时间域成像给出的物理量不同。比较不同结构时，需将模式分裂与同一模式的时间衰减分别列出。",
      "tags": [
        "ITR-PEEM",
        "等离激元",
        "退相干"
      ],
      "rank": 3
    },
    {
      "id": "space-strain",
      "section": "solar",
      "date": "2026-08-25",
      "source": "Advanced Energy Materials",
      "url": "https://doi.org/10.1002/aenm.71497",
      "title": "锡铅电池的地面热循环试验，晶界网络如何缓解应变？",
      "fact": "研究者在锡铅钙钛矿中原位构建带动态氢键的超分子网络，调节含锡物种的配位并减轻成分偏析。器件效率达到 24.1%，50 次热循环后保留初值的 92.1%。独立的单太阳光最大功率点测试持续 450 小时，效率保持率为 84.7%。",
      "analysis": "两组保持率对应不同应力。将这种材料用于空间电池筛选，还要在真空下复测温变速率与带载工况的影响。",
      "tags": [
        "地面热循环",
        "锡铅钙钛矿",
        "应变"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-fatigue",
      "section": "solar",
      "date": "2026-03-09",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-70293-7",
      "title": "从 −80 °C 到 80 °C，热疲劳取决于循环次数还是停留时间？",
      "fact": "研究在地面加速温度循环中发现，玻璃和吸收层热膨胀不匹配会在界面与晶界引发损伤。团队用添加剂增强界面黏附和晶界结合，器件经 16 次极端循环后保留初始效率的 84%。多数损失出现在早期，热暴露时长影响更大。",
      "analysis": "比较不同实验的耐久性时，需要同时列出高低温停留时间、温度范围与坡度。单纯把次数换算成卫星绕行圈数会遗漏这些差异。",
      "tags": [
        "热疲劳",
        "地面加速试验",
        "界面黏附"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-rapid",
      "section": "solar",
      "date": "2026-01-14",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-025-68219-w",
      "title": "每分钟变温 10 °C，宽带隙电池的早期损失为何突出？",
      "fact": "团队对约 1.68 eV 宽带隙钙钛矿电池进行快速光热循环并将研究扩展到叠层。宽带隙电池初始阶段相对性能损失约 60%，随后进入伴随温度波动的缓慢退化阶段。原位散射和发光测量指向应变、相变及非辐射复合。",
      "analysis": "评估轨道明暗交替的潜在风险时，应保留最初几轮的原始功率数据。以预老化后效率为基准会掩盖这部分损失。",
      "tags": [
        "快速热循环",
        "宽带隙",
        "叠层"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "space-misse",
      "section": "solar",
      "date": "2025-11-06",
      "source": "Small",
      "url": "https://doi.org/10.1002/smll.202508232",
      "title": "空间站返航样品仍能发光，完整电池为何失去电响应？",
      "fact": "研究对比国际空间站 MISSE-15 和 MISSE-16 任务中的钙钛矿电池与薄膜。返航后吸收层仍有较强发光，作者将部分器件电响应丧失归因于离子迁移引发的接触损伤。采用不同紫外滤光片的五片薄膜中，紫外暴露最少的一片发光最强，其余样品未呈明确规律。",
      "analysis": "这项在轨暴露后的分析提醒我们，薄膜发光和器件输出需要分开验收。同步测量接触电阻和光电流有助于定位失效环节。",
      "tags": [
        "国际空间站",
        "在轨暴露",
        "返航分析"
      ],
      "rank": 4,
      "topic": "space"
    },
    {
      "id": "devices-aptms",
      "section": "solar",
      "date": "2026-12-28",
      "source": "The Journal of Physical Chemistry C",
      "url": "https://doi.org/10.1021/acs.jpcc.6c07313",
      "title": "硅烷添加剂把大面积钙钛矿模组输出从 100 W 提高到 105 W",
      "fact": "团队将 3-氨丙基三甲氧基硅烷（APTMS）加入制膜体系，通过与铅、碘物种相互作用调节结晶，促进晶粒贯穿膜厚。采用该工艺的商业尺寸模组输出功率比对照高 5 W，研究还比较了中国西北高寒地区电站的现场发电数据。",
      "analysis": "这组数据表示模组功率相对提高 5%。要比较不同电站的发电收益，仍需按装机容量、辐照量和运行时长归一化。",
      "tags": [
        "大面积模组",
        "APTMS",
        "户外实测"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "devices-ink",
      "section": "solar",
      "date": "2026-12-28",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.76305",
      "title": "在墨水阶段调节配位，倒置单结电池效率达 27.04%",
      "fact": "研究用超分子调节剂 AGuS 作用于含铅中间体和含碘物种。作者给出的碘空位形成能从 3.54 eV 提升到 3.74 eV。优化器件最高效率为 27.04%，反向扫描认证效率为 26.81%。",
      "analysis": "形成能有助于解释缺陷生成倾向。评价持续发电能力时，应另看最大功率点跟踪曲线，不能用反扫峰值替代稳态输出。",
      "tags": [
        "倒置单结",
        "前驱液",
        "碘空位"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "devices-ai",
      "section": "solar",
      "date": "2026-12-28",
      "source": "ACS Energy Letters",
      "url": "https://doi.org/10.1021/acsenergylett.6c03381",
      "title": "从分子图到实验筛选，四种候选盐均表现出钝化作用",
      "fact": "研究者利用 PubChem 分子图开展自监督学习，并借助语言模型提取已有钝化剂信息。采购的候选盐中，四种在目标溶剂中至少部分可溶并进入实验，其中 2-甲基丙烷-1,3-二胺二盐酸盐在宽带隙电池上表现最好。",
      "analysis": "可溶性直接决定候选材料能否进入制膜流程。比较筛选方法时，应同时披露采购、可溶和完成器件测试的分子数量。",
      "tags": [
        "宽带隙",
        "分子筛选",
        "钝化"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "ai-a5",
      "section": "ai",
      "date": "2026-12-28",
      "source": "IT之家",
      "url": "https://m.ithome.com/mip/html/1048787.htm",
      "title": "腾讯混元发布 Hypa 研究，把通用智能体用于机器人操作",
      "fact": "团队以 Hy4 为基础训练 Hy4-Hypa，将任务规划、工具调用和多步执行能力用于物理操作。研究同时比较 RoboDojo 与 RoboTwin 2.0 上的成功率及任务平均词元费用。",
      "analysis": "真实场景还会遇到抓取打滑和遮挡。若把失败后的重试次数计入每次成功操作的成本，更便于评估部署价值。",
      "tags": [
        "机器人",
        "智能体"
      ],
      "rank": 1,
      "reported": "2026-12-28 22:47 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-a3",
      "section": "ai",
      "date": "2026-12-28",
      "source": "IT之家",
      "url": "https://m.ithome.com/html/1048778.htm",
      "title": "Kimi K3.2 Flash 开放 API，可选五档推理强度",
      "fact": "月之暗面在 22 日推出模型后，于 28 日开放接口。推理强度从 low 到 max 共五档，常规输入和输出的每百万词元价格分别为 2 元和 8 元。官方建议日常使用 medium 或 high。",
      "analysis": "输出单价高于输入。测试不同档位时，同时记录答对率、生成长度与延迟，能看清高档位增加的成本是否划算。",
      "tags": [
        "Kimi",
        "API",
        "推理成本"
      ],
      "rank": 2,
      "reported": "2026-12-28 21:56 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-a2",
      "section": "ai",
      "date": "2026-12-28",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/048/780.htm",
      "title": "英伟达研究员披露下一款 Nemotron 的稀疏架构",
      "fact": "据 IT之家转述 MTS Markets 访谈，英伟达正在开发一款混合专家模型。披露的总参数量约 2 万亿，每个词元激活约 1000 亿参数。当前信息来自研发团队访谈。",
      "analysis": "激活比例约为 5%，这主要影响计算量。部署时仍需要为其余专家权重安排存储和传输。",
      "tags": [
        "Nemotron",
        "混合专家"
      ],
      "rank": 3,
      "reported": "2026-12-28 22:07:19 北京时间",
      "opinions": [
        {
          "who": "George Grigorev（英伟达预训练研究员）",
          "when": "2026-12-28",
          "quote": "他预计这款旗舰模型将在 2027 年晚些时候推出。",
          "url": "https://www.ithome.com/1/048/780.htm"
        }
      ],
      "moreSources": []
    },
    {
      "id": "ai-a1",
      "section": "ai",
      "date": "2026-12-28",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/048/766.htm",
      "title": "图灵量子发布 QuSlim 1.0，披露 GLM-5.3 压缩测试",
      "fact": "据公司披露，软件结合量子优化方法、模型结构调整和能力恢复，将约 7530 亿参数的 GLM-5.3 缩减约 1836 亿个参数，降幅为 24.38%。公司还在八并发长输入条件下估算推理成本。",
      "analysis": "压缩后的参数量可以直接对照，实际节省的费用还取决于硬件、吞吐量和任务精度。需在相同质量门槛下复测。",
      "tags": [
        "模型压缩",
        "推理"
      ],
      "rank": 4,
      "reported": "2026-12-28 20:47:34 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-a0",
      "section": "semi",
      "date": "2026-12-28",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/048/773.htm",
      "title": "摩尔线程预告 MTT S6000，尚未形成销售收入",
      "fact": "摩尔线程 28 日公告，拟在 29 至 30 日的 MUSA 开发者大会上发布新一代云端训练和推理 GPU 及相关基础设施。公司称，截至披露日仍在进行客户技术对接与订单需求沟通。",
      "analysis": "从公开展示到形成收入，要继续核对客户验证、实际订单、交付和验收时间。",
      "tags": [
        "国产GPU",
        "MUSA"
      ],
      "rank": 1,
      "reported": "2026-12-28 21:35:38 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-s1",
      "section": "semi",
      "date": "2026-12-28",
      "source": "IT之家",
      "url": "https://m.ithome.com/mip/html/1048777.htm",
      "title": "SK 海力士探索将 DRAM 直接堆到 GPU 上方",
      "fact": "据 IT之家转述韩国经济新闻援引业内人士的报道，SK 海力士正为名为 sHBM 的存储方案安装验证设备，计划 2027 年推出原型。样品时间表尚待公司确认。",
      "analysis": "垂直堆叠可缩短互连距离，同时增加热量从计算芯片传出的难度。样品验证应同时给出持续带宽和工作温度。",
      "tags": [
        "垂直堆叠",
        "DRAM",
        "先进封装"
      ],
      "rank": 2,
      "reported": "2026-12-28 21:49 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-s0",
      "section": "semi",
      "date": "2026-12-28",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/048/709.htm",
      "title": "英伟达系统级测试团队传出调整消息",
      "fact": "据 IT之家转述 Business Insider 对知情人士的采访，英伟达本月较早时调整了系统级测试部门的管理安排。该部门在接近客户实际负载的环境中验证制成芯片。报道未提供公司正式确认。",
      "analysis": "系统级测试覆盖仿真难以完全复现的软硬件组合。判断组织变化能否缩短交付周期，还需看回归测试耗时和故障复现率。",
      "tags": [
        "GPU",
        "系统测试"
      ],
      "rank": 3,
      "reported": "2026-12-28 18:31:06 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-s6",
      "section": "semi",
      "date": "2026-12-28",
      "source": "IT之家",
      "url": "https://m.ithome.com/mip/html/1048549.htm",
      "title": "韩国显示产业协会预计明年全球显示市场仅增长 0.1%",
      "fact": "据韩联社报道，协会 28 日预计 2027 年全球显示市场为 1296 亿美元。驱动芯片等零部件涨价抬高面板成本，整机厂商则因半导体采购费用上升而控制面板预算。",
      "analysis": "高端折叠屏需求增加能否抵消中低端产品出货下降，应分开观察面板单价、产品组合和销量。",
      "tags": [
        "显示面板",
        "成本"
      ],
      "rank": 4,
      "reported": "2026-12-28 16:38 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-f2",
      "section": "fin",
      "date": "2026-12-29",
      "source": "央广财经",
      "url": "https://finance.eastmoney.com/a/202612293966136447.html",
      "title": "美股周一收低，纳指跌幅大于道指和标普 500",
      "fact": "央广财经汇总美国当地时间 28 日收盘数据，道指跌 0.11% 至 50481.92 点，纳指跌 0.38% 至 25090.63 点，标普 500 跌 0.16% 至 7418.97 点。同期芯片股承压。",
      "analysis": "三大指数的行业权重不同。判断跌势是否集中于科技板块，还应比较等权指数和个股涨跌家数。",
      "tags": [
        "美股",
        "收盘"
      ],
      "rank": 1,
      "reported": "2026-12-29 07:00 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-e4",
      "section": "fin",
      "date": "2026-12-29",
      "source": "路透社（泛欧交易所转载）",
      "url": "https://live.euronext.com/en/financial-news/stocks-falter-chip-worries-yen-hits-five-month-low",
      "title": "美元指数盘中升至 106.40，现货黄金跌逾 1%",
      "fact": "路透社经泛欧交易所发布的盘中报道显示，美元指数上涨 0.25%，欧元兑美元跌至 1.067，现货黄金下跌 1.38% 至每盎司 3589.19 美元。报道提及避险需求与美联储利率预期。",
      "analysis": "报价来自同一盘中时点。若要分辨美元计价和实际利率变化的影响，可比较其他币种的黄金价格及通胀保值债券收益率。",
      "tags": [
        "美元",
        "黄金",
        "盘中"
      ],
      "rank": 2,
      "reported": "2026-12-29 03:51 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-f1",
      "section": "fin",
      "date": "2026-12-29",
      "source": "新华财经",
      "url": "https://finance.eastmoney.com/a/202612293966295747.html",
      "title": "日本央行会议意见摘要提及日元贬值的通胀风险",
      "fact": "据新华财经，日本央行 12 月会议意见摘要显示，多位委员关注日元走弱可能带来的通胀压力。讨论涉及海外利率路径和进口成本向国内物价的传导。",
      "analysis": "委员意见并不直接决定下次会议结果。可将进口价格、企业提价和服务通胀放在一起观察。",
      "tags": [
        "日本央行",
        "日元"
      ],
      "rank": 3,
      "reported": "2026-12-29 07:56 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-f4",
      "section": "fin",
      "date": "2026-12-28",
      "source": "中国人民银行（东方财富转载）",
      "url": "https://finance.eastmoney.com/a/202612283965651249.html",
      "title": "央行预告 29 日开展 2000 亿元七天期逆回购",
      "fact": "人民银行 28 日公布招标安排，拟以固定数量、利率招标和多重价位中标方式，开展 2000 亿元七天期逆回购操作。",
      "analysis": "这是预告金额。计算当天净投放还要核对实际中标结果和同日到期金额。",
      "tags": [
        "逆回购",
        "流动性"
      ],
      "rank": 4,
      "reported": "2026-12-28 17:00 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-f5",
      "section": "fin",
      "date": "2026-12-29",
      "source": "新华财经",
      "url": "https://finance.eastmoney.com/a/202612293966260888.html",
      "title": "明年起我国对 936 项商品实施进口暂定税率",
      "fact": "国务院关税税则委员会 28 日公布调整方案。自 2027 年 1 月 1 日起，936 项商品适用低于最惠国税率的进口暂定税率，涉及部分关键零部件、原料和矿产资源品。",
      "analysis": "企业采购成本能下降多少，需按税号、原产地和当前适用税率逐项计算。",
      "tags": [
        "进口关税",
        "原材料"
      ],
      "rank": 5,
      "reported": "2026-12-29 07:34 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-intra",
      "section": "opt",
      "date": "2026-12-27",
      "source": "Bulletin of the Korean Chemical Society",
      "url": "https://doi.org/10.1002/bkcs.70312",
      "title": "胶体量子点中，如何单独追踪导带电子的弛豫？",
      "fact": "一篇小型综述汇总带内跃迁的超快光谱研究。作者讨论了电子在导带子能级间的弛豫、电子向表面配体振动模式的能量转移，以及尺寸和自掺杂密度对多载流子相互作用的影响。",
      "analysis": "常规带间激发同时引入电子和空穴。结合带内激发与二维红外测量，可减少两种载流子弛豫相互耦合造成的解释歧义。",
      "tags": [
        "量子点",
        "二维红外",
        "综述"
      ],
      "rank": 1,
      "reported": "2026-12-27（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-thz",
      "section": "opt",
      "date": "2026-12-23",
      "source": "Applied Physics Letters",
      "url": "https://doi.org/10.1063/5.0360353",
      "title": "静态霍尔信号更强，太赫兹发射也会增强吗？",
      "fact": "研究在 MgO 基底上比较 Co₂MnSb 薄膜。覆盖 5 nm MgO 时，15 nm 与 25 nm 厚样品的太赫兹振幅接近，静态输运表现却有差异。改用铂覆盖层后太赫兹发射明显增强。",
      "analysis": "结果与额外的自旋电荷转换通道相符。定量归因前，还要排除铂层改变光吸收、电磁耦出和界面性质的影响。",
      "tags": [
        "太赫兹",
        "自旋输运"
      ],
      "rank": 2,
      "reported": "2026-12-23（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-phonon",
      "section": "opt",
      "date": "2026-12-23",
      "source": "Reports on Progress in Physics",
      "url": "https://doi.org/10.1088/1361-6633/aed2da",
      "title": "强太赫兹脉冲驱动晶格时，何时可以忽略环境的记忆效应？",
      "fact": "研究将受驱声子模式以外的晶格自由度视为环境，并在钛酸锶软模上进行分子动力学检验。驱动场频谱覆盖的环境响应区间缺少明显结构时，马尔可夫近似能准确描述该模式。",
      "analysis": "估算脉冲沉积热量前，应先比较驱动光谱和环境响应。改变激发带宽可能使同一材料进入不同的动力学区间。",
      "tags": [
        "太赫兹",
        "声子",
        "理论模拟"
      ],
      "rank": 3,
      "reported": "2026-12-23（来源发布日）",
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-30": [
    {
      "id": "peem-brain",
      "section": "peem",
      "date": "2025-11-24",
      "source": "Proceedings of the National Academy of Sciences",
      "url": "https://doi.org/10.1073/pnas.2521349122",
      "title": "脑组织切片成像如何兼顾突触分辨率和采集速度？",
      "fact": "研究者将锇染色的超薄切片放在镀金硅基底上，用商用 PEEM 分辨突触结构。在较低分辨率下，紫外激光照明使采集速率达到每秒十亿体素量级，未观察到热损伤。",
      "analysis": "两个指标来自不同分辨率条件。估算大体积成像耗时，还需计入切片间配准和视场拼接。",
      "tags": [
        "PEEM",
        "紫外激光",
        "连接组"
      ],
      "rank": 1
    },
    {
      "id": "peem-hot",
      "section": "peem",
      "date": "2025-11-17",
      "source": "ACS Photonics",
      "url": "https://doi.org/10.1021/acsphotonics.5c02320",
      "title": "金纳米三角形和圆盘混合时，哪一种更快失去相干性？",
      "fact": "研究者改变金纳米三角形与圆盘的混合比例，考察法布里–珀罗腔内的强耦合。光电子发射显微实验和模拟均显示，尖端较锐的三角形退相干更快。团队另用瞬态吸收测量研究热载流子转移。",
      "analysis": "局域模式衰减和整个阵列的载流子响应对应不同空间尺度。比较两种时间常数时需要保留结构比例和腔体条件。",
      "tags": [
        "PEEM",
        "热载流子",
        "强耦合"
      ],
      "rank": 2
    },
    {
      "id": "peem-sound",
      "section": "peem",
      "date": "2025-11-12",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-025-64934-6",
      "title": "声表面波能否单独推动磁畴壁？",
      "fact": "团队用 XMCD-PEEM 记录无外加磁场条件下磁畴壁沿声表面波传播方向移动。实验测得最高平均速度约为 12 m/s，微磁模拟提出了声波向畴壁传递线动量的机制。",
      "analysis": "模拟预估速度可达每秒百米量级。实际器件的速度上限仍需在不同声波强度和钉扎条件下测定。",
      "tags": [
        "XMCD-PEEM",
        "声表面波",
        "畴壁"
      ],
      "rank": 3
    },
    {
      "id": "space-amzero",
      "section": "solar",
      "date": "2026-12-29",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.80520",
      "title": "空间光谱下，刚性钙钛矿硅叠层认证效率达 27.02%",
      "fact": "团队在自组装单层中引入 F-PEAAc，改善分子取向与界面覆盖。刚性叠层在 AM1.5G 下认证效率为 32.57%，在 AM0 下为 27.02%。柔性器件在 AM0 下测得 25.88%，另在 0.75 cm 弯曲半径下保持初始功率的 87.9%。",
      "analysis": "AM0 测试提供地外太阳光谱下的转换效率。弯曲、连续照明及辐射暴露回答不同问题，仍需轨道实测检验长期输出。",
      "tags": [
        "AM0",
        "钙钛矿硅叠层",
        "柔性"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-cycle",
      "section": "solar",
      "date": "2026-08-05",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.74438",
      "title": "界面偶极调控后，地面热循环 200 次保留 89.3% 效率",
      "fact": "研究将 4-氨基吡啶加入 Me-4PACz，通过酸碱作用抑制聚集、改善覆盖。器件在 85 °C 老化 1000 小时后保留初始效率的 90.1%，另一项热循环测试后保留 89.3%。研究还报告了 655.2 cm² 模组的认证效率 20.11%。",
      "analysis": "热循环数据可用于筛选空间电池接触层。模组认证与耐久性测试应分别解读，尚不能据此判断整块模组的在轨寿命。",
      "tags": [
        "地面热循环",
        "界面偶极",
        "模组"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-vac",
      "section": "solar",
      "date": "2025-04-24",
      "source": "APL Energy",
      "url": "https://doi.org/10.1063/5.0251216",
      "title": "真空与 AM0 光照交替时，如何追踪电池电压变化？",
      "fact": "团队对三种裸电池和一种封装电池进行原位开路电压监测，依次切换 AM0 光照与黑暗、空气与真空，考察器件结构及暴露顺序对响应的影响。",
      "analysis": "用光照切换和抽真空的时间戳分别对齐电压曲线，有助于分析可逆变化。开路电压仍需与带载功率配合评估。",
      "tags": [
        "真空",
        "AM0",
        "原位监测"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "devices-tandem",
      "section": "solar",
      "date": "2026-12-29",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.76169",
      "title": "钙钛矿硅叠层省去互联处的透明导电氧化物",
      "fact": "研究发现，膦酸自组装层在透明导电氧化物与纳米晶硅上的最高占据分子轨道位置相近，功函数变化却明显不同。团队据此设计互联接触，异质结和隧穿氧化层钝化接触底电池对应的叠层效率分别超过 31% 和 30%。",
      "analysis": "同一种分子在不同基底上形成的界面偶极可能不同。筛选接触层时，应在实际底电池表面测量功函数。",
      "tags": [
        "叠层",
        "互联层",
        "自组装单层"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "devices-aln",
      "section": "solar",
      "date": "2026-12-29",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.80509",
      "title": "阿仑膦酸填补埋底界面缺陷，倒置电池认证效率达 26.39%",
      "fact": "研究用阿仑膦酸修复空穴传输层覆盖不均的问题，并借助与铅离子的配位调控结晶。改性电池最高效率为 26.71%，连续跟踪最大功率点 1400 小时后保持初值的 93.3%。",
      "analysis": "认证效率与长期运行保持率可分别比较。评估户外表现还要核对照明、温度和封装条件。",
      "tags": [
        "倒置单结",
        "埋底界面",
        "稳定性"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "devices-life",
      "section": "solar",
      "date": "2026-12-29",
      "source": "ACS Energy Letters",
      "url": "https://doi.org/10.1021/acsenergylett.6c03023",
      "title": "工作状态下测载流子寿命，调制发光多看到一个特征频率",
      "fact": "作者通过强度调制光致发光谱在指定注入水平下提取寿命。测完整电池时，电容响应会影响调制光电压谱。调制发光除观察到两者共有的两个特征频率外，还分辨出与寿命相关的第三个频率。",
      "analysis": "载流子寿命随注入水平改变。对比瞬态和频域测量前，应先匹配稳态背景光及样品工作点。",
      "tags": [
        "IMPLS",
        "载流子寿命",
        "原位表征"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "devices-flex",
      "section": "solar",
      "date": "2026-12-29",
      "source": "ACS Energy Letters",
      "url": "https://doi.org/10.1021/acsenergylett.6c02720",
      "title": "柔性电池以 4 mm 半径弯折五万次后保留 91.9% 效率",
      "fact": "团队利用动态键交换减轻层间剪切疲劳。在半径 4 mm、每分钟 300 次的弯折测试中，柔性钙钛矿电池完成五万次循环后保留初始效率的 91.9%。",
      "analysis": "弯折半径和加载速度共同影响层间应力。比较柔性器件时，需要同时记录循环次数与这两项条件。",
      "tags": [
        "柔性电池",
        "剪切疲劳"
      ],
      "rank": 4,
      "topic": "devices"
    },
    {
      "id": "ai1",
      "section": "ai",
      "date": "2026-12-29",
      "source": "字节跳动 Seed",
      "url": "https://seed.bytedance.com/zh/blog/seedworld-%E4%B8%96%E7%95%8C%E6%A8%A1%E5%9E%8B%E5%8F%91%E5%B8%83",
      "title": "字节跳动开放 SeedWorld 企业预览，机器人可在可控场景中训练",
      "fact": "Seed 团队 29 日宣布邀请企业试用 SeedWorld 1.0 Preview。用户可以指定物体位置和运动路径、切换镜头并设定事件规则。团队报告，用生成场景强化训练后，机器人在部分实机任务中的成功率提高。",
      "analysis": "固定相机和初始布局，每次只改一个障碍物的位置，可以检验策略是否适应环境变化。真实接触和摩擦仍需单独验证。",
      "tags": [
        "世界模型",
        "机器人"
      ],
      "rank": 1,
      "reported": "2026-12-29（官网发布日）",
      "opinions": [],
      "moreSources": [
        {
          "name": "IT之家",
          "url": "https://www.ithome.com/1/049/429.htm"
        }
      ],
      "showinwayId": "ai1"
    },
    {
      "id": "ai-a7",
      "section": "ai",
      "date": "2026-12-29",
      "source": "IT之家",
      "url": "https://m.ithome.com/html/1049410.htm",
      "title": "安卓版 Google 应用出现 Gemini 离线对话线索",
      "fact": "据 IT之家转述 Android Authority 的应用分析，测试代码中出现下载本地模型、离线对话的相关信息。谷歌尚未正式公布适用机型和上线安排。",
      "analysis": "端侧运行是否实用，还需看模型占用空间、持续推理功耗及断网后可用的功能。",
      "tags": [
        "端侧模型",
        "Gemini"
      ],
      "rank": 2,
      "reported": "2026-12-29 21:41 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-a6",
      "section": "ai",
      "date": "2026-12-29",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/048/850.htm",
      "title": "国家计算机病毒协同分析平台开放智能体工具",
      "fact": "国家计算机病毒应急处理中心宣布，用户可通过智能体对话界面调用协同分析平台，提交可疑文件检测或批量查询文件信誉。",
      "analysis": "对于包含内部资料的文件，使用前应先核对上传范围、留存规则和机构的数据管理要求。",
      "tags": [
        "智能体",
        "文件检测"
      ],
      "rank": 3,
      "reported": "2026-12-29 09:30:16 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "s1",
      "section": "semi",
      "date": "2026-12-29",
      "source": "东方财富天天基金",
      "url": "https://fund.eastmoney.com/a/202612293967012135.html",
      "title": "富创精密拟竞购江苏镨芯 12.7481% 股权，底价 5.51 亿元",
      "fact": "据天天基金汇总的 29 日公告，大基金二期挂牌转让江苏镨芯部分股权。富创精密计划公开竞价，希望加强半导体设备气体传输系统的研发能力。",
      "analysis": "挂牌底价只提供报价起点。少数股权能否促成联合研发，还要看交易结果和双方后续技术安排。",
      "tags": [
        "半导体设备",
        "股权转让"
      ],
      "rank": 1,
      "reported": "2026-12-29 20:34 北京时间",
      "opinions": [],
      "moreSources": [],
      "showinwayId": "s1"
    },
    {
      "id": "semi-s1",
      "section": "semi",
      "date": "2026-12-29",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/049/227.htm",
      "title": "摩尔线程展示“庐山”晶圆，发布夸娥 3.0 集群方案",
      "fact": "在 MUSA 开发者大会上，摩尔线程展示“庐山”工程首片晶圆，并介绍采用液冷设计、面向十万卡规模的夸娥 3.0 集群方案。",
      "analysis": "验证超大集群的训练能力，需要披露持续运行期间的有效吞吐量、通信开销与故障恢复时间。",
      "tags": [
        "国产GPU",
        "集群"
      ],
      "rank": 2,
      "reported": "2026-12-29 16:43:38 北京时间",
      "opinions": [
        {
          "who": "张建中（摩尔线程创始人）",
          "when": "2026-12-29",
          "quote": "他预计 2027 年具备竞争力的模型参数规模将超过 5 万亿，并主张依靠芯片研发缩小算力差距。",
          "url": "https://www.ithome.com/1/049/227.htm"
        }
      ],
      "moreSources": []
    },
    {
      "id": "semi-s4",
      "section": "semi",
      "date": "2026-12-29",
      "source": "IT之家",
      "url": "https://m.ithome.com/html/1049067.htm",
      "title": "马斯克回应 SpaceX 采购英伟达芯片价格问题",
      "fact": "北京时间 29 日 13 时 33 分，马斯克在 X 平台回应有关 SpaceX 获得特殊采购折扣的报道。公开回应未附合同或采购清单。",
      "analysis": "批量订单的实际成本还受到供货时间、配置和服务条款影响，外界暂难独立比较。",
      "tags": [
        "芯片采购",
        "英伟达"
      ],
      "rank": 3,
      "reported": "2026-12-29 14:22 北京时间",
      "opinions": [
        {
          "who": "埃隆·马斯克（SpaceX 首席执行官）",
          "when": "2026-12-29",
          "quote": "据他了解，SpaceX 的采购价格与其他客户一致。",
          "url": "https://m.ithome.com/html/1049067.htm"
        }
      ],
      "moreSources": []
    },
    {
      "id": "f1",
      "section": "fin",
      "date": "2026-12-30",
      "source": "财联社（新浪转载）",
      "url": "https://news.sina.com.cn/o/2026-12-30/doc-inkfwcqu0923364.shtml",
      "title": "美股连续第二天收跌，约 58% 的标普 500 成分股下跌",
      "fact": "综合财联社和美联社报道，美东时间 29 日纳指跌 0.6% 至 24936.33 点，标普 500 跌 0.3% 至 7393.40 点，道指跌约 0.1% 至 50455.94 点。大型科技股回落拖累主要指数。",
      "analysis": "纳指跌幅较大，个股下跌范围也超过半数。可对照等权指数，判断权重股对整体跌幅的贡献。",
      "tags": [
        "美股",
        "科技股"
      ],
      "rank": 1,
      "reported": "2026-12-30 06:12 北京时间",
      "opinions": [
        {
          "who": "Ken Polcari（SlateStone Wealth 首席市场策略师）",
          "when": "2026-12-30",
          "quote": "他预计年末余下几个交易日波动区间可能较窄，投资者在新年重新评估业绩后，市场方向或更清楚。",
          "url": "https://news.sina.com.cn/o/2026-12-30/doc-inkfwcqu0923364.shtml"
        }
      ],
      "moreSources": [
        {
          "name": "美联社",
          "url": "https://apnews.com/article/a258be904578b15928e8122c9aebd531"
        }
      ],
      "showinwayId": "f1"
    },
    {
      "id": "fin-f4",
      "section": "fin",
      "date": "2026-12-30",
      "source": "新华财经",
      "url": "https://finance.eastmoney.com/a/202612303967489439.html",
      "title": "美国七年期国债标售 440 亿美元，投标倍数降至五年低位",
      "fact": "据新华财经，美国此次七年期国债标售得标利率接近 5%，尾部利差达到三年来高位，一级交易商承接比例上升。",
      "analysis": "单次拍卖可能受到年末资金安排影响。后续需比较不同期限国债的投标倍数和二级市场收益率。",
      "tags": [
        "美债",
        "利率"
      ],
      "rank": 2,
      "reported": "2026-12-30 07:39 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-f1",
      "section": "fin",
      "date": "2026-12-30",
      "source": "新华财经",
      "url": "https://finance.eastmoney.com/a/202612303967488863.html",
      "title": "国资委明确支持中央企业开展股票回购注销与增持",
      "fact": "新华财经报道，国资委就中央企业常态化稳市机制明确支持回购注销和股票增持。证监会同时在研究主动 ETF 联接基金及第二批主动 ETF 产品。",
      "analysis": "注销直接改变股本，增持改变持股结构。评估落地情况时，应分别追踪已注销股份与实际增持金额。",
      "tags": [
        "央企",
        "回购",
        "ETF"
      ],
      "rank": 3,
      "reported": "2026-12-30 07:47 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "o1",
      "section": "opt",
      "date": "2026-12-28",
      "source": "arXiv 预印本",
      "url": "https://arxiv.org/abs/2612.44742",
      "title": "硅内部超快加工，哪些波长更有利于自聚焦先于能量耗散？",
      "fact": "Richter 等在 28 日提交的预印本中比较克尔效应引起的相位积累与多光子吸收造成的能量损失。三组硅克尔系数文献值最多相差约七倍，计算均指向 1.95 至 2.15 μm 的有利窗口。",
      "analysis": "该窗口来自理论模拟。设计实验还需根据目标深度、脉宽和入射强度估算有效作用距离，不能直接据此指定加工阈值。",
      "tags": [
        "强场光学",
        "硅",
        "预印本"
      ],
      "rank": 1,
      "reported": "2026-12-28 20:19 北京时间",
      "opinions": [],
      "moreSources": [],
      "showinwayId": "o1"
    },
    {
      "id": "opt-shear",
      "section": "opt",
      "date": "2026-12-29",
      "source": "Physical Review Letters",
      "url": "https://doi.org/10.1103/jdf2-r5hr",
      "title": "硅晶体尚未熔化时，飞秒激发已能产生相干剪切波",
      "fact": "研究者获取不同延时和深度的应变分布，在低于熔化阈值的激发条件下观察到剪切波从表面向晶体内部传播。模拟支持约 5.8 km/s 的传播速度，低于约 8.4 km/s 的纵波声速。",
      "analysis": "分析延时扫描中的回波时，采用不同声速会得到不同的传播深度。可用应变图中的传播斜率校验波型。",
      "tags": [
        "飞秒激光",
        "应变",
        "硅"
      ],
      "rank": 2,
      "reported": "2026-12-29（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-radical",
      "section": "opt",
      "date": "2026-12-29",
      "source": "The Journal of Physical Chemistry A",
      "url": "https://doi.org/10.1021/acs.jpca.6c07468",
      "title": "四联噻吩自由基阳离子通过什么路径耗散激发能？",
      "fact": "团队对溶液中经化学氧化的四联噻吩衍生物进行超快瞬态吸收测量。激发至 D₁ 或 D₂ 后均快速形成 D₁ 态布居，随后在皮秒尺度非辐射衰减。计算提出中央碳碳键旋转可通向 D₁ 与 D₀ 的锥形交叉。",
      "analysis": "两种泵浦条件下的共同衰减支持弛豫路径汇合。键旋转的作用来自计算解释，后续可通过限制分子构象检验。",
      "tags": [
        "瞬态吸收",
        "自由基阳离子"
      ],
      "rank": 3,
      "reported": "2026-12-29（来源发布日）",
      "opinions": [],
      "moreSources": []
    }
  ],
  "2026-12-31": [
    {
      "id": "peem-switch",
      "section": "peem",
      "date": "2025-11-05",
      "source": "Physical Review B",
      "url": "https://doi.org/10.1103/h8j7-4f2z",
      "title": "间隔 3 ps 的第二束光，能把 GdFe 磁化方向翻回来吗？",
      "fact": "作者用 PEEM 和克尔显微镜比较双脉冲作用后的磁畴。第一束光略高于单脉冲翻转阈值时，延迟 3 ps、能量密度约为首束六成的第二束光可使磁化再次翻转。间隔短于约 2 ps 时，两束光的作用叠加，未见二次翻转。",
      "analysis": "要区分一次翻转与两次翻转，需把同一位置的初始磁畴、单脉冲结果和双脉冲结果逐一比较。",
      "tags": [
        "PEEM",
        "全光磁翻转",
        "双脉冲"
      ],
      "rank": 1
    },
    {
      "id": "peem-sphere",
      "section": "peem",
      "date": "2025-10-16",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.202513849",
      "title": "氧化铁薄膜的磁畴能跨过纳米球阵列边界吗？",
      "fact": "研究者在自组装二氧化硅纳米球及相邻平面上生长 Fe₃O₄ 薄膜。XMCD-PEEM 显示面内磁畴延伸到两类区域。球冠区域的净磁化较低，但磁畴取向与附近平面区域一致。",
      "analysis": "磁对比变弱时，局部曲率也会改变磁化矢量沿入射方向的投影。对照形貌和不同入射方向的图像有助于解释信号差异。",
      "tags": [
        "XMCD-PEEM",
        "磁畴",
        "曲率"
      ],
      "rank": 2
    },
    {
      "id": "peem-slit",
      "section": "peem",
      "date": "2025-10-04",
      "source": "Light: Science & Applications",
      "url": "https://doi.org/10.1038/s41377-025-01951-6",
      "title": "纳米线间隙中的光场如何暴露加工缺陷？",
      "fact": "团队用高空间分辨 PEEM 对耦合纳米线对的狭缝模式成像，在较弱扰动下获得近场的准三维分布，并识别出会改变局域场、却难由常规手段察觉的加工缺陷。",
      "analysis": "比较相邻热点强度时，可用结构显微图和近场图交叉定位，检验局部增强是否与缝宽变化相伴。",
      "tags": [
        "PEEM",
        "光学近场",
        "纳米狭缝"
      ],
      "rank": 3
    },
    {
      "id": "space-fracture",
      "section": "solar",
      "date": "2026-12-17",
      "source": "ACS Energy Letters",
      "url": "https://doi.org/10.1021/acsenergylett.6c03365",
      "title": "地面热循环后，埋底接触层还保留多少断裂能？",
      "fact": "研究以含乙烯基的 STC 分子热交联构建接触层，多层结构表观断裂能增加 129%。经过 100 次热循环，平均断裂能仍约为初值的 72%。另在 1.55 eV 吸收层器件上，运行 1400 小时后效率保持率约为 85%。",
      "analysis": "72% 衡量界面抗断裂能力，85% 衡量电池运行效率。筛选空间电池接触层时应分别跟踪力学和电学指标。",
      "tags": [
        "地面热循环",
        "断裂能",
        "埋底界面"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-strain",
      "section": "solar",
      "date": "2026-11-12",
      "source": "ACS Energy Letters",
      "url": "https://doi.org/10.1021/acsenergylett.6c02653",
      "title": "酞菁锌缓冲界面应变，电池经 200 次热循环后保持 95% 效率",
      "fact": "研究在正置钙钛矿电池中引入非离子型酞菁锌衍生物，降低非辐射复合并改善薄膜均匀性。器件认证效率为 26.74%。在 85 °C、一个太阳光强下，效率降至初值八成的时间为 1358 小时。",
      "analysis": "恒温照明和冷热交替检验不同的失效过程。这些地面数据可用于筛选耐温变材料，轨道辐照下的表现仍需另测。",
      "tags": [
        "应变缓冲",
        "地面热循环",
        "酞菁锌"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-halogen",
      "section": "solar",
      "date": "2026-10-25",
      "source": "ACS Energy Letters",
      "url": "https://doi.org/10.1021/acsenergylett.6c01702",
      "title": "超宽带隙电池在 −40 至 85 °C 之间循环 206 次",
      "fact": "研究以卤键分子稳定超宽带隙钙钛矿电池。一个样品在上述温度范围内循环后保持初始效率的 95%，团队另用独立样品开展约 40 °C 的最大功率点跟踪。",
      "analysis": "这里采用电池级热循环协议。评估空间叠层顶电池，还需测量温变过程中上下子电池的电流匹配和封装应力。",
      "tags": [
        "超宽带隙",
        "热循环",
        "地面试验"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "space-amzero",
      "section": "solar",
      "date": "2026-06-19",
      "source": "Advanced Theory and Simulations",
      "url": "https://doi.org/10.1002/adts.70450",
      "title": "模拟地外光谱与质子辐照，双钙钛矿溴化物表现如何？",
      "fact": "研究者比较 Cs₂AgIrX₆ 的氯、溴、碘三种组分，计算得到溴化物的直接带隙为 1.57 eV。以其作为吸收层，电池模型在 AM1.5G 和 AM0 下分别给出 31.91% 和 29.23% 的效率，并用 SRIM 分析质子辐照。",
      "analysis": "两个效率均为计算预测。验证空间适用性还需要实际制备电池，测量辐照前后同一光谱下的功率变化。",
      "tags": [
        "AM0",
        "数值模拟",
        "质子辐照"
      ],
      "rank": 4,
      "topic": "space"
    },
    {
      "id": "devices-fast",
      "section": "solar",
      "date": "2026-12-30",
      "source": "ACS Energy Letters",
      "url": "https://doi.org/10.1021/acsenergylett.6c03458",
      "title": "5 秒形成自组装单层，700 cm² 模组效率达 18.83%",
      "fact": "团队以 0.05 mM 稀溶液抑制分子聚集，快速形成均匀空穴选择接触。小电池认证效率为 26.38%，有效面积分别为 14.40 和 700 cm² 的模组效率为 23.75% 和 18.83%。封装模组运行 1000 小时后保持初值的 93% 以上。",
      "analysis": "五秒对应接触层形成时间。判断产线能否提速，还需把供液、干燥和后续成膜时间计入，并检查大面积覆盖均匀性。",
      "tags": [
        "大面积模组",
        "自组装单层"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "devices-uv",
      "section": "solar",
      "date": "2026-12-30",
      "source": "Advanced Energy Materials",
      "url": "https://doi.org/10.1002/aenm.71999",
      "title": "二维钙钛矿模组加装光转换膜，30 天户外发电量提高约 6%",
      "fact": "研究人员将 MAPbBr₃ 纳米晶嵌入 PVC，制成独立的下转换涂层。调节混合溶剂后，薄膜光致发光量子产率达 58.77%。户外测试中，模组在不同辐照度下均有电流增益，电压未见下降。",
      "analysis": "约 6% 是测试期累计发电收益的相对变化。比较不同地区的收益时，还要考虑紫外光谱和涂层老化。",
      "tags": [
        "二维钙钛矿",
        "户外发电",
        "光转换"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "devices-sgh",
      "section": "solar",
      "date": "2026-12-29",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.80585",
      "title": "调控氧化锡埋底界面，促进钙钛矿沿（111）取向生长",
      "fact": "团队以甘氨胆酸钠水合物调节氧化锡胶体与结晶过程，减少界面缺陷并抑制离子迁移。器件效率达到 26.33%，未封装样品经 395 nm 紫外照射 440 小时后保持初始效率的 91.6%。",
      "analysis": "单波长照射有助于分离紫外应力。与户外结果对照时，应给出光强和累计剂量。",
      "tags": [
        "单结",
        "氧化锡",
        "结晶取向"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "ai-a1",
      "section": "ai",
      "date": "2026-12-30",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/049/815.htm",
      "title": "千问发布 Qwen-Image-3.5，重点改善连续编辑的一致性",
      "fact": "阿里公布的新版模型将文字生成图像、以图生图和多轮编辑结合在一起。团队称，在连续调整画面时，模型能更好地保留此前的文字和无需修改的区域。",
      "analysis": "评估多轮编辑时，可以固定原始底图，逐轮记录目标区域的修改成功率和其他区域的意外变化。",
      "tags": [
        "图像生成",
        "多轮编辑"
      ],
      "rank": 1,
      "reported": "2026-12-30 16:04:43 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-a3",
      "section": "ai",
      "date": "2026-12-30",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/049/656.htm",
      "title": "Qwen-Audio-4 开放实时语音、合成和识别接口",
      "fact": "阿里发布三类语音模型，其中实时交互版本支持双向同时收发语音，平台公布的起步价为每分钟 0.18 元。公司称部分后训练使用了自研真武芯片。",
      "analysis": "实时对话中，插话后系统停止播放的时间直接影响体验。测试时可同时记录首句延迟和打断后的任务恢复率。",
      "tags": [
        "实时语音",
        "推理服务"
      ],
      "rank": 2,
      "reported": "2026-12-30 12:20:19 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-a0",
      "section": "ai",
      "date": "2026-12-30",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/049/808.htm",
      "title": "Seedance 下一版或加强智能体能力",
      "fact": "据 IT之家转述晚点 LatePost，字节跳动计划在 2027 年春节前后推出 Seedance 3.0，研发方向包括加强智能体功能。截至报道时，具体发布时间和能力范围尚待官方确认。",
      "analysis": "要判断多步制作能否减少人工返工，可跟踪同一项目内分镜修改后角色与场景的一致性。",
      "tags": [
        "视频生成",
        "智能体"
      ],
      "rank": 3,
      "reported": "2026-12-30 15:51:12 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-a5",
      "section": "semi",
      "date": "2026-12-30",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/050/011.htm",
      "title": "联想 P7 主机将 80 GB 内存分配给两类计算芯片",
      "fact": "正式版 P7 搭载此芯 P1 和后摩 M50，分别配置 32 GB 和 48 GB 内存，配套 1 TB 固态硬盘，售价 19999 元。系统支持 INT4 与 INT8 混合精度推理。",
      "analysis": "两个内存区的分配方式会影响模型装载。评估可运行的模型规模时，需要查看权重和缓存各自放在哪一侧。",
      "tags": [
        "端侧推理",
        "异构计算"
      ],
      "rank": 1,
      "reported": "2026-12-30 20:20:23 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-s3",
      "section": "semi",
      "date": "2026-12-30",
      "source": "IT之家",
      "url": "https://m.ithome.com/mip/html/1049829.htm",
      "title": "三星电子氮化镓功率代工业务传出调整计划",
      "fact": "据 IT之家转述韩国媒体 TheElec，三星考虑将尚未量产的氮化镓功率器件产线设备出售给 DB HiTek，部分设计公司开始寻找替代代工厂。交易及退出时间尚待确认。",
      "analysis": "更换代工厂涉及外延片、工艺参数和可靠性重新验证，客户交付时间可能比设备处置进度更早受到影响。",
      "tags": [
        "GaN",
        "功率器件",
        "代工"
      ],
      "rank": 2,
      "reported": "2026-12-30 16:34 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-s1",
      "section": "semi",
      "date": "2026-12-30",
      "source": "IT之家",
      "url": "https://m.ithome.com/html/1049442.htm",
      "title": "谷歌扩大 TPU 对外供应，Meta 租用计划引关注",
      "fact": "据 IT之家转述路透社消息人士，Meta 同意租用谷歌与黑石合资企业 Crux AI 明年大部分 TPU 算力。谷歌和 Crux AI 拒绝置评，Meta 在报道时尚未回应。",
      "analysis": "租用算力与采购芯片对应不同交付方式。估算可用规模还需看数据中心上线进度和客户实际分配到的时长。",
      "tags": [
        "TPU",
        "云计算"
      ],
      "rank": 3,
      "reported": "2026-12-30 07:03 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-f1",
      "section": "fin",
      "date": "2026-12-31",
      "source": "新华财经",
      "url": "https://finance.eastmoney.com/a/202612313968717577.html",
      "title": "美联储纪要显示，多数官员仍预计明年需要加息",
      "fact": "新华财经报道，美联储 12 月会议纪要显示，几乎所有与会者在各自基准预测下倾向进一步提高联邦基金利率目标区间，理由包括通胀回落停滞和经济韧性。",
      "analysis": "这是附带经济条件的判断，尚未确定具体操作时间。可结合后续通胀数据和短期利率期货检验市场预期。",
      "tags": [
        "美联储",
        "会议纪要"
      ],
      "rank": 1,
      "reported": "2026-12-31 07:56 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-f2",
      "section": "fin",
      "date": "2026-12-31",
      "source": "央广财经",
      "url": "https://finance.eastmoney.com/a/202612313968537195.html",
      "title": "道指跌破五万点，美股三大指数跌幅均超过 0.8%",
      "fact": "美东时间 30 日收盘，道指跌 0.98% 至 49962.51 点，纳指跌 0.83% 至 24729.82 点，标普 500 跌 0.84% 至 7331.44 点。",
      "analysis": "三大指数跌幅接近。判断年末卖压是否广泛，还需要看行业分布、成交额和个股涨跌家数。",
      "tags": [
        "美股",
        "收盘"
      ],
      "rank": 2,
      "reported": "2026-12-31 06:58 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-f3",
      "section": "fin",
      "date": "2026-12-30",
      "source": "经济参考报",
      "url": "https://finance.eastmoney.com/a/202612303967262345.html",
      "title": "人民银行跨年资金安排覆盖隔夜和七天两个期限",
      "fact": "经济参考报梳理 29 日操作，央行开展 1030 亿元隔夜逆回购，满足一级交易商全部需求，同日另开展 2000 亿元七天期逆回购。",
      "analysis": "隔夜与七天资金的到期日不同。评估假期前后的资金供给，应分别扣除相应到期量。",
      "tags": [
        "逆回购",
        "跨年流动性"
      ],
      "rank": 3,
      "reported": "2026-12-30 01:42 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-disk",
      "section": "opt",
      "date": "2026-12-30",
      "source": "Nano Letters",
      "url": "https://doi.org/10.1021/acs.nanolett.6c04896",
      "title": "单颗金纳米盘振动时，共振能量和线宽同时摆动",
      "fact": "研究者在 500 至 900 nm 范围内测量标称尺寸 178 nm 的单颗金纳米盘。瞬态消光谱显示，等离激元共振能量与线宽均出现振荡。研究将两者主要归因于颗粒体积的相干变化，并从线宽估算出亚纳米尺度径向位移。",
      "analysis": "固定波长的曲线会同时受到峰位和线宽变化影响。用全谱拟合分开两个量，更容易判断呼吸模式的振幅。",
      "tags": [
        "瞬态消光",
        "相干振动",
        "单颗粒"
      ],
      "rank": 1,
      "reported": "2026-12-30（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-formamide",
      "section": "opt",
      "date": "2026-12-30",
      "source": "The Journal of Chemical Physics",
      "url": "https://doi.org/10.1063/5.0362780",
      "title": "强飞秒激光下，甲酰胺分子碎裂有几条路径？",
      "fact": "团队通过冷靶反冲离子动量谱和符合测量识别三条两体及两条三体碎裂通道。对生成 H⁺、NH₂⁺ 和 CO⁺ 的通道，除协同碎裂外，还观察到先释放 H⁺ 或先释放 NH₂⁺ 的两条顺序路径。",
      "analysis": "相同的最终碎片组合可以来自不同解离顺序。判断反应路径需要比较动量关联，单看离子产额会漏掉这种差异。",
      "tags": [
        "强场物理",
        "动量谱"
      ],
      "rank": 2,
      "reported": "2026-12-30（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-xenon",
      "section": "opt",
      "date": "2026-12-29",
      "source": "Plasma Physics and Controlled Fusion",
      "url": "https://doi.org/10.1088/1361-6587/aed042",
      "title": "氙微滴与气体靶为何产生不同的软 X 射线响应？",
      "fact": "粒子模拟比较高功率飞秒激光作用于含微米级液氙滴的气溶胶和喷气靶。结果显示微滴中碰撞电离贡献显著，喷气靶则以光场电离为主。作者据此解释此前实验中气溶胶靶更强的软 X 射线发射。",
      "analysis": "电离通道的差异来自模拟。要验证其贡献，可在相同激光条件下改变液滴尺寸，跟踪辐射产额与电荷态分布。",
      "tags": [
        "软X射线",
        "粒子模拟"
      ],
      "rank": 3,
      "reported": "2026-12-29（来源发布日）",
      "opinions": [],
      "moreSources": []
    }
  ],
  "2027-01-01": [
    {
      "id": "peem-momentum",
      "section": "peem",
      "date": "2026-04-10",
      "source": "Vacuum and Surface Science",
      "url": "https://doi.org/10.1380/vss.69.202",
      "title": "方法综述｜给光电子动量显微镜加上自旋过滤器，能多看到什么？",
      "fact": "文章梳理由光电子发射显微镜、能量分析器与二维投影探测器组成的系统。仪器可以从选定微区获取等能面与价带色散，接入自旋过滤器后还可并行记录二维自旋分辨分布。",
      "analysis": "比较两幅自旋图前，需要确认能量切片、视场和动量范围一致。选区对应的实空间位置决定了谱图是否混合多个晶畴。",
      "tags": [
        "PEEM",
        "动量显微镜",
        "自旋分辨",
        "综述"
      ],
      "rank": 1
    },
    {
      "id": "peem-liquid",
      "section": "peem",
      "date": "2025-12-11",
      "source": "e-Journal of Surface Science and Nanotechnology",
      "url": "https://doi.org/10.1380/ejssnt.2025-052",
      "title": "同一液晶样品的磁结构和分子取向如何对照？",
      "fact": "团队用 PEEM 对铁磁铁膜上的顺磁液晶氮氧自由基体系成像，提取宏观磁结构的持续性图，再与同一样品偏光显微图中分子取向结构的持续性图比较。",
      "analysis": "持续性图记录不同尺度上结构特征的出现和消失。若要进一步判断局部磁畴是否跟随分子取向，还需要把两类图像在空间上配准。",
      "tags": [
        "PEEM",
        "液晶",
        "拓扑分析"
      ],
      "rank": 2
    },
    {
      "id": "peem-ssh",
      "section": "peem",
      "date": "2025-12-10",
      "source": "Science Advances",
      "url": "https://doi.org/10.1126/sciadv.aea3844",
      "title": "纳米狭缝交替排列，PEEM 直接观察链端局域模式",
      "fact": "研究者以亚纳米精度控制狭缝谐振器之间交替变化的间距，构成强耦合等离激元 SSH 链。光电子发射显微图像显示，带隙中的拓扑模式局域在链端，与模型预期一致。",
      "analysis": "复现实验时可以对照不同终止方式下的链端与链内强度分布，检验局部几何变化能否解释增强。",
      "tags": [
        "PEEM",
        "等离激元",
        "SSH模型"
      ],
      "rank": 3
    },
    {
      "id": "space-network",
      "section": "solar",
      "date": "2026-10-30",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.75585",
      "title": "温度在 15 至 100 °C 间循环，晶界网络如何缓冲应力？",
      "fact": "研究者让 LA-NHS 在晶界原位聚合，形成可通过二硫键交换释放应力的网络。电池经 150 次温度循环后保持初始效率的 91.71%，另一项 85 °C 老化试验中，1500 小时后保持 85.72%。",
      "analysis": "该地面试验覆盖高温段，可用于筛选接触与晶界材料。验证轨道适用性还需加入低温、真空和辐射应力。",
      "tags": [
        "热循环",
        "地面筛选",
        "晶界"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-tin",
      "section": "solar",
      "date": "2026-10-14",
      "source": "Angewandte Chemie International Edition",
      "url": "https://doi.org/10.1002/anie.4404754",
      "title": "氧化锡纳米晶表面重构后，电池经 500 次热循环衰减很小",
      "fact": "团队用声化学产生的羟基自由基处理氧化锡纳米晶，钝化缺氧位点并提高胶体稳定性。论文报告器件在 ISOS-T-3 协议下循环 500 次后性能变化很小，另制备了效率 21.45%、面积约 110 cm² 的模组。",
      "analysis": "模组效率和热循环结果分别回答放大与耐久性问题。评价空间模组时，需核对循环试样面积、互联结构和封装条件。",
      "tags": [
        "地面热循环",
        "氧化锡",
        "ISOS"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-oxide",
      "section": "solar",
      "date": "2026-09-24",
      "source": "Science",
      "url": "https://doi.org/10.1126/science.aei2836",
      "title": "从 −65 到 85 °C，微型模组循环千次后保留 95.7% 性能",
      "fact": "团队在氧化镍与钙钛矿之间引入薄而连续的氧化锡层，抑制界面反应，再用偶极分子调节能级以提取空穴。微型模组在上述地面热循环中展现出较高的性能保持率。",
      "analysis": "该研究同时处理接触层化学稳定性和电荷提取。温度跨度虽大，仍不能仅凭循环次数折算卫星在轨年限。",
      "tags": [
        "微型模组",
        "温度循环",
        "界面偶极"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "space-cascade",
      "section": "solar",
      "date": "2025-11-14",
      "source": "Aerospace",
      "url": "https://doi.org/10.3390/aerospace12111015",
      "title": "模拟低轨辐照时，吸收层自身还会产生哪些次级粒子？",
      "fact": "研究利用 GEANT4 模拟质子、电子、中子和伽马射线与不同铅碘钙钛矿的相互作用。模型中 CsPbI₃ 产生的部分次级粒子能量更高，MAPbI₃ 在质子入射下产生的次级电子更多。",
      "analysis": "模拟提示材料组成会改变次级粒子能谱。要估算完整器件的损伤，还需把封装层贡献及粒子能量沉积分布纳入计算。",
      "tags": [
        "低轨",
        "辐射模拟",
        "GEANT4"
      ],
      "rank": 4,
      "topic": "space"
    },
    {
      "id": "devices-scale",
      "section": "solar",
      "date": "2026-12-31",
      "source": "Angewandte Chemie International Edition",
      "url": "https://doi.org/10.1002/anie.5746755",
      "title": "双位点离子调控扩大到 778.4 cm² 模组，效率达 18.57%",
      "fact": "团队同时调节多类带电缺陷，减少陷阱辅助复合。倒置小电池最高效率 27.03%，认证稳态效率 26.78%。大面积模组连续运行超过 1200 小时后仍保持初始输出功率的 92% 以上。",
      "analysis": "比较制造放大损失时，应核对组件面积定义和互联死区。小电池的认证数据与模组的运行结果应分开记录。",
      "tags": [
        "大面积模组",
        "倒置单结",
        "缺陷钝化"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "devices-tto",
      "section": "solar",
      "date": "2026-12-31",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.80350",
      "title": "无铟互联层用于钙钛矿与 TOPCon 叠层，效率达 31.96%",
      "fact": "作者采用掺钽氧化锡作为互联层，调整沉积工艺以减轻对下层钝化接触的损伤。1 cm² 叠层电池效率达到 31.96%，未封装器件在一个太阳光强的 LED 下跟踪最大功率点，T90 为 880 小时。",
      "analysis": "这一结果给出了无铟互联的器件验证。扩大面积时还需比较横向电阻、透光率及沉积均匀性。",
      "tags": [
        "TOPCon",
        "叠层",
        "无铟互联"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "devices-alumina",
      "section": "solar",
      "date": "2026-12-31",
      "source": "Small",
      "url": "https://doi.org/10.1002/smll.77362",
      "title": "氧化铝纳米颗粒改善锡铅底电池，全钙钛矿叠层效率达 29.51%",
      "fact": "研究将氧化铝纳米颗粒用于窄带隙电池，改善薄膜热传导并降低残余应力。锡铅单结效率达 23.25%，开路电压为 0.89 V。相应叠层器件连续工作 600 小时后保留初始效率的 90%。",
      "analysis": "接触层同时改变电输运与散热。若要分离两者贡献，可在相同工作温度下比较光强依赖的电压和填充因子。",
      "tags": [
        "全钙钛矿叠层",
        "氧化铝",
        "锡铅"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "devices-facet",
      "section": "solar",
      "date": "2026-12-31",
      "source": "Angewandte Chemie International Edition",
      "url": "https://doi.org/10.1002/anie.3374862",
      "title": "分子构型影响晶面钝化，开路电压提高 60 mV",
      "fact": "研究对比 Z-GABA 与结构相近的分子。计算显示羧酸根和氨基协同锚定有利于界面吸附。优化器件的开路电压从 1.116 V 提高到 1.176 V，效率达 26.34%。封装后跟踪最大功率点 1000 小时，效率保持率为 90.2%。",
      "analysis": "把同一分子用于不同制膜工艺时，晶面比例可能改变吸附行为。对照取向分布有助于解释不同批次的电压增益。",
      "tags": [
        "单结",
        "分子构型",
        "晶面钝化"
      ],
      "rank": 4,
      "topic": "devices"
    },
    {
      "id": "ai-a0",
      "section": "ai",
      "date": "2026-12-31",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/050/221.htm",
      "title": "中国电信开源星辰 Xing4.1-Flash，披露国产集群训练配置",
      "fact": "星辰 AGI 实验室 12 月 30 日开放模型。团队称训练采用 8192 张昇腾 910C 和 MindSpore，模型共有 2850 亿参数，单次激活 170 亿，支持百万词元上下文。",
      "analysis": "比较训练效率还要知道训练词元数、有效吞吐量与中断时间。长上下文任务则可单独比较检索准确率和显存占用。",
      "tags": [
        "国产算力",
        "混合专家"
      ],
      "rank": 1,
      "reported": "2026-12-31 12:25:13 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-a1",
      "section": "ai",
      "date": "2026-12-31",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/050/217.htm",
      "title": "元戎启行合并两条预训练研发路线",
      "fact": "据 IT之家转引蓝鲸科技对内部信的报道，元戎启行将 Superfluid Lab 与纯视觉预训练团队合并，由首席科学家阮翀负责下一代基础模型与多平台交付。",
      "analysis": "共用训练资源后，团队能否更快适配不同车辆平台，可以比较相同模型版本的验证周期和实际交付时间。",
      "tags": [
        "智能驾驶",
        "预训练"
      ],
      "rank": 2,
      "reported": "2026-12-31 11:57:32 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-a6",
      "section": "ai",
      "date": "2026-12-31",
      "source": "IT之家",
      "url": "https://m.ithome.com/html/1050232.htm",
      "title": "腾讯在跨年全员信中披露混元日调用量",
      "fact": "马化腾、刘炽平及腾讯总办署名的全员信称，混元每日词元调用量已超过 100 万亿。信中还提及 WorkBuddy 企业办公与小微个人助理的产品进展。",
      "analysis": "调用量会受到上下文长度和重复调用影响。判断工具实际使用程度，还需区分活跃用户数量、付费比例与每项任务的调用次数。",
      "tags": [
        "混元",
        "企业应用"
      ],
      "rank": 3,
      "reported": "2026-12-31 13:29 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-s3",
      "section": "semi",
      "date": "2026-12-31",
      "source": "IT之家",
      "url": "https://m.ithome.com/mip/html/1050094.htm",
      "title": "博通与 Frore 为 3000 W 加速器定制液冷板",
      "fact": "Frore 当地时间 12 月 28 日公布合作，面向博通 3.5D XDSiP 平台按芯片功耗分布设计 LiquidJet 冷板。厂商披露的计算热点与高带宽内存热通量分别为 400 和 100 W/cm²。",
      "analysis": "两处局部热通量相差四倍。比较散热能力时，需同时核对最高结温、冷却液入口温度和泵功耗。",
      "tags": [
        "液冷",
        "先进封装"
      ],
      "rank": 1,
      "reported": "2026-12-31 09:19 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-s0",
      "section": "semi",
      "date": "2026-12-31",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/050/370.htm",
      "title": "三星电机基板扩产传出英伟达投资计划",
      "fact": "据 IT之家转述韩国经济日报，英伟达拟投入合计 9 万亿韩元，支持三星电机在韩国世宗和釜山扩充封装基板产能。报道预计 2027 年 1 月签约，交易条款仍待正式披露。",
      "analysis": "签约到量产之间还需设备安装、良率提升与客户认证。判断产能释放时间应跟踪两座工厂各自的进度。",
      "tags": [
        "封装基板",
        "供应链"
      ],
      "rank": 2,
      "reported": "2026-12-31 15:10:04 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-s2",
      "section": "semi",
      "date": "2026-12-31",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/050/321.htm",
      "title": "三星拟在 DRAM 制造中优先验证高数值孔径 EUV",
      "fact": "据韩国媒体 Chosun Biz 报道，三星电子计划在 2027 年集中验证 High-NA EUV 工艺，目标为 2028 年用于 DRAM 量产。该时间表来自业内消息。",
      "analysis": "更高分辨率可减少部分图形化步骤，实际成本取决于曝光吞吐量、掩模投入与良率。",
      "tags": [
        "DRAM",
        "光刻"
      ],
      "rank": 3,
      "reported": "2026-12-31 14:51:45 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-a2",
      "section": "semi",
      "date": "2026-12-31",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/050/145.htm",
      "title": "小米将内存价格列为 2027 年重点关注事项",
      "fact": "小米集团总裁卢伟冰在 12 月 31 日的年度总结中谈及存储涨价对手机业务的压力，并将内存价格、AI 应用及跨设备体验列为新年关注重点。",
      "analysis": "观察品牌厂商如何应对成本上涨，可以比较同价位新品的内存配置与首发价变化。",
      "tags": [
        "内存",
        "消费电子"
      ],
      "rank": 4,
      "reported": "2026-12-31 10:22:25 北京时间",
      "opinions": [
        {
          "who": "卢伟冰（小米集团总裁）",
          "when": "2026-12-31",
          "quote": "他预计新一年内存价格仍会走高，并将 2026 年第三季度形容为从业以来压力最大的季度。",
          "url": "https://www.ithome.com/1/050/145.htm"
        }
      ],
      "moreSources": []
    },
    {
      "id": "fin-f3",
      "section": "fin",
      "date": "2027-01-01",
      "source": "中新经纬",
      "url": "https://finance.eastmoney.com/a/202701013969630336.html",
      "title": "美股以四连跌收官，标普 500 全年上涨 6.14%",
      "fact": "2026 年全年，道指、标普 500 和纳指分别上涨 3.03%、6.14% 和 5.38%。据中新经纬汇总，苹果全年上涨 24%，英伟达下跌 27.4%。美联社也记录了最后一个交易日主要指数回落。",
      "analysis": "大型科技股表现分散。把年末几天的走势和全年收益分开看，有助于识别个股权重对指数的影响。",
      "tags": [
        "美股",
        "年度回顾"
      ],
      "rank": 1,
      "reported": "2027-01-01 07:11 北京时间",
      "opinions": [],
      "moreSources": [
        {
          "name": "美联社",
          "url": "https://apnews.com/article/5100e06c7dfd3bae4fc2b18021c0b273"
        }
      ]
    },
    {
      "id": "fin-f2",
      "section": "fin",
      "date": "2027-01-01",
      "source": "国际金融报",
      "url": "https://finance.eastmoney.com/a/202701013969632335.html",
      "title": "A 股最后一个交易日普涨，沪深京成交约 1.32 万亿元",
      "fact": "12 月 31 日，上证指数收于 3610.97 点，涨 0.76%。深证成指涨 1.68%，创业板指涨 1.45%。三市成交较前一日增加超过 600 亿元，4759 只股票上涨。",
      "analysis": "指数和上涨家数同时回升。节后可继续观察日均成交额及上涨家数，判断资金参与程度是否持续。",
      "tags": [
        "A股",
        "市场宽度"
      ],
      "rank": 2,
      "reported": "2027-01-01 07:22 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-f0",
      "section": "fin",
      "date": "2027-01-01",
      "source": "东方财富Choice数据",
      "url": "https://finance.eastmoney.com/a/202701013969613635.html",
      "title": "2026 年现货金价下跌 17.01%，WTI 原油全年涨逾四成",
      "fact": "据东方财富年度汇总，现货白银全年跌 40.49%。在最后一个交易日的报道时点，现货黄金上涨 1.40% 至每盎司 3575.54 美元，WTI 原油连续合约上涨 5.59% 至每桶 80.63 美元。",
      "analysis": "原油连续合约与贵金属现货采用不同计价方式。比较长期持有收益时，需要单独处理期货换月成本。",
      "tags": [
        "原油",
        "贵金属"
      ],
      "rank": 3,
      "reported": "2027-01-01 06:15 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-wave",
      "section": "opt",
      "date": "2026-12-31",
      "source": "The Journal of Physical Chemistry B",
      "url": "https://doi.org/10.1021/acs.jpcb.6c08036",
      "title": "电子态转移后，碳碳键扭转的相干振动仍持续数皮秒",
      "fact": "研究者用飞秒时间分辨光电子谱改变孤立 TDMAE 分子的激发波长。在 239.5 nm 激发下，价态布居依次转入多个里德伯态。与低频碳碳键扭转有关的波包跨电子态保留相干性，并在数皮秒内退相干。",
      "analysis": "追踪电子态之间的振动相干性时，可比较各光电子能窗中振荡的相位与频率，并与非振荡布居衰减分开拟合。",
      "tags": [
        "飞秒光电子谱",
        "相干振动"
      ],
      "rank": 1,
      "reported": "2026-12-31（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-grating",
      "section": "opt",
      "date": "2026-12-31",
      "source": "Photonic Sensors",
      "url": "https://doi.org/10.26599/phos.2026.9560036",
      "title": "飞秒写入时调整浸油折射率，减少光纤光栅模式串扰",
      "fact": "团队通过改变浸油折射率减小像差造成的焦点展宽，压缩蓝宝石衍生光纤中折射率调制的横向范围。模式交叉耦合抑制比超过 15 dB，研究者还制备了三通道级联阵列并验证最高 900 °C 的温度循环。",
      "analysis": "焦点尺寸会影响写入区域与高阶模式的重叠。比较高温传感通道时，可同时追踪反射带宽与升降温过程的重复性。",
      "tags": [
        "飞秒加工",
        "光纤光栅"
      ],
      "rank": 2,
      "reported": "2026-12-31（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-absorption",
      "section": "opt",
      "date": "2026-12-29",
      "source": "APS Open Science",
      "url": "https://doi.org/10.1103/571g-sy3x",
      "title": "提高飞秒激光强度，复合材料从饱和吸收转向反饱和吸收",
      "fact": "研究者在含金纳米颗粒、二硒化钼和还原氧化石墨烯的复合材料上进行 Z 扫描。使用 800 nm、70 fs、1 kHz 脉冲时，随峰值强度提高，响应由饱和吸收经过两种机制共存的区间，转为反饱和吸收主导。",
      "analysis": "同一种材料在不同光强下可能产生相反的透射变化。复现实验需要同步报告光斑尺寸、脉宽与峰值强度。",
      "tags": [
        "非线性光学",
        "Z扫描"
      ],
      "rank": 3,
      "reported": "2026-12-29（来源发布日）",
      "opinions": [],
      "moreSources": []
    }
  ],
  "2027-01-02": [
    {
      "id": "peem-plasmon",
      "section": "peem",
      "date": "2025-11-10",
      "source": "Vacuum and Surface Science",
      "url": "https://doi.org/10.1380/vss.68.605",
      "title": "双色双光子 PEEM 如何追踪金属与有机层界面的传播波？",
      "fact": "研究者以尺寸可控的贵金属团簇考察局域等离激元与表面等离激元极化子的耦合。双光子光电子谱显示，银和金团簇分别从约 9 个和 21 个原子开始显现等离激元响应。双色双光子 PEEM 进一步成像了界面传播过程。",
      "analysis": "团簇尺寸阈值来自能谱，传播信息来自空间成像。两种测量结合，有助于区分光源局域增强和传播过程的变化。",
      "tags": [
        "双光子PEEM",
        "纳米团簇",
        "界面光学"
      ],
      "rank": 1
    },
    {
      "id": "peem-strain",
      "section": "peem",
      "date": "2025-09-26",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-025-62978-2",
      "title": "铁电衬底极化后，超薄铁膜的磁化方向旋转约 45°",
      "fact": "研究人员利用偏振 X 射线 PEEM 比较铁膜磁畴和 BaTiO₃ 铁电畴，并结合微磁模拟研究界面耦合。极化产生的 c 畴消除了局部剪切应变贡献，铁膜磁化方向随之旋转约 45°。",
      "analysis": "比较极化前后的磁对比时，应先对齐同一区域的铁电畴，再判断磁化转向是否跟随应变变化。",
      "tags": [
        "XPEEM",
        "磁电耦合",
        "剪切应变"
      ],
      "rank": 2
    },
    {
      "id": "peem-mote",
      "section": "peem",
      "date": "2025-09-25",
      "source": "The Journal of Physical Chemistry C",
      "url": "https://doi.org/10.1021/acs.jpcc.5c06130",
      "title": "MoTe₂ 升温时，能带重构和载流子散射如何对应？",
      "fact": "变温角分辨光电子谱显示，130 K 以上费米面拓扑发生重构，250 K 以上拓扑表面态消失。时间分辨 PEEM 则显示 Td 相的载流子散射增强，作者将其与能隙闭合及外尔点联系起来。",
      "analysis": "两处温度特征对应不同的电子结构变化。分析实空间动力学时，可分别比较跨越两个温区前后的能量分布。",
      "tags": [
        "TR-PEEM",
        "ARPES",
        "相变"
      ],
      "rank": 3
    },
    {
      "id": "space-blade",
      "section": "solar",
      "date": "2026-12-09",
      "source": "Advanced Functional Materials",
      "url": "https://doi.org/10.1002/adfm.80163",
      "title": "刮涂模组接受热循环与湿热测试，埋底界面如何减少漏电？",
      "fact": "团队用混合溶剂调节 Me-4PACz 的聚集，改善刮涂 PTAA 层的针孔与润湿问题。在空气中制备的 15.32 cm² 模组效率为 21.34%。研究还报告封装器件在 ISOS-L-2 下跟踪最大功率点 946 小时后保持约 90% 的效率。",
      "analysis": "946 小时是光照运行测试时长。论文另做了地面热循环和湿热试验，三种条件下的保持率应分别比较。",
      "tags": [
        "地面可靠性",
        "刮涂",
        "热循环"
      ],
      "rank": 1,
      "topic": "space"
    },
    {
      "id": "space-cba",
      "section": "solar",
      "date": "2026-11-29",
      "source": "Advanced Energy Materials",
      "url": "https://doi.org/10.1002/aenm.71884",
      "title": "未封装倒置电池在 −20 至 50 °C 间循环 200 小时",
      "fact": "研究在 Me-4PACz 和钙钛矿之间引入双羧基分子 CBA，改善前驱液润湿和界面接触。未封装器件经 200 小时温度循环后保持初始效率的 83.74%。另一个封装器件在最大功率点运行 1200 小时后保持 81.23%。",
      "analysis": "200 小时表示累计时长，不能由此得出循环次数。空间使用还需检验更宽温区和真空条件下的接触稳定性。",
      "tags": [
        "地面热循环",
        "界面分子",
        "倒置电池"
      ],
      "rank": 2,
      "topic": "space"
    },
    {
      "id": "space-mini",
      "section": "solar",
      "date": "2026-09-15",
      "source": "Nature Communications",
      "url": "https://doi.org/10.1038/s41467-026-77703-w",
      "title": "微型模组从 −40 到 85 °C 循环 200 次后保持 95.1% 性能",
      "fact": "团队先在室温下预反应调节墨水，再以热退火协调聚合和结晶。10.24 cm² 刚性与柔性微型模组的效率分别为 23.25% 和 20.59%。研究另报告 655.2 cm² 子模组的认证效率为 21.07%。",
      "analysis": "地面热循环结果对应微型模组。大面积子模组的认证效率不能直接说明其互联和封装经受了同样的温变试验。",
      "tags": [
        "微型模组",
        "热循环",
        "柔性"
      ],
      "rank": 3,
      "topic": "space"
    },
    {
      "id": "space-vacuum",
      "section": "solar",
      "date": "2025-12-12",
      "source": "Solar RRL",
      "url": "https://doi.org/10.1002/solr.202500753",
      "title": "超高真空下的首轮温度循环为何值得单独记录？",
      "fact": "作者在约 10⁻⁸ Pa、150 至 430 K 的平台上监测 FAPbI₃。首轮循环中分解尤其明显，原位光电子谱和质谱记录到离子损失及气体释放。五轮后器件仍保留超过八成效率，但短路电流密度下降，界面出现离子迁移。",
      "analysis": "这项空间环境地面模拟表明，仅比较试验首尾效率会漏掉首轮化学变化。同步记录气体释放与电流有助于定位失效时段。",
      "tags": [
        "超高真空",
        "空间环境模拟",
        "原位表征"
      ],
      "rank": 4,
      "topic": "space"
    },
    {
      "id": "space-shield",
      "section": "solar",
      "date": "2025-10-23",
      "source": "Moore and More",
      "url": "https://doi.org/10.1007/s44275-025-00031-6",
      "title": "低轨质子环境模拟比较四种柔性电池封装材料",
      "fact": "作者将质子辐照损伤模型和光电器件模拟结合，比较四种聚合物。在研究覆盖的入射能量范围内，聚酰亚胺的质子阻挡表现最好，模拟器件在辐照后也保持较高输出。",
      "analysis": "结论来自计算。用于卫星选材时，还要按相同面密度比较透光、弯折和温度循环后的功率。",
      "tags": [
        "低轨",
        "质子模拟",
        "聚酰亚胺"
      ],
      "rank": 5,
      "topic": "space"
    },
    {
      "id": "devices-rigid",
      "section": "solar",
      "date": "2026-12-29",
      "source": "Advanced Materials",
      "url": "https://doi.org/10.1002/adma.76267",
      "title": "57.3 cm² 模组认证效率达 23.04%，湿热千小时后保持 96.1%",
      "fact": "研究用三氟甲磺酸铝限制离子迁移并稳定晶格。模组在 60 °C、一个太阳光强下跟踪最大功率点 1500 小时后保持初始效率的 95.5%。另两项测试分别为 85 °C、85% 相对湿度下老化 1000 小时和紫外照射 300 小时，保持率分别为 96.1% 和 80.5%。",
      "analysis": "紫外照射时间更短，保持率却更低。后续应核对照射光谱和累计剂量，避免直接用三组时长推算户外寿命。",
      "tags": [
        "模组",
        "湿热",
        "紫外稳定性"
      ],
      "rank": 1,
      "topic": "devices"
    },
    {
      "id": "devices-topcon",
      "section": "solar",
      "date": "2026-12-29",
      "source": "Small",
      "url": "https://doi.org/10.1002/smll.77421",
      "title": "宽带隙层加入 CNTEMPO，双面绒面 TOPCon 叠层效率达 32.98%",
      "fact": "团队通过氢键和配位作用调节前驱体，促进晶粒生长，缓解残余拉伸应力并钝化铅相关缺陷。单片叠层器件在一个太阳光强下跟踪最大功率点 500 小时后保持初始效率的 92.4%。",
      "analysis": "在绒面硅上评价添加剂时，可以分别检查金字塔尖端、侧壁和谷底的膜厚及发光均匀性。",
      "tags": [
        "钙钛矿硅叠层",
        "TOPCon"
      ],
      "rank": 2,
      "topic": "devices"
    },
    {
      "id": "devices-mix",
      "section": "solar",
      "date": "2026-12-29",
      "source": "ACS Applied Energy Materials",
      "url": "https://doi.org/10.1021/acsaem.6c03607",
      "title": "混合分子接触层让迟滞指数从 7.1% 降至 2.6%",
      "fact": "研究把吡啶甲酰胺衍生物 FP 与 MeO-4PACz 混合，调节埋底空穴选择接触。单电池最高效率由 25.18% 提升至 26.51%，13 cm² 集成微型模组最高效率为 23.80%。",
      "analysis": "未封装器件约 1100 小时后保持九成以上效率的数据来自室温存放。若要比较工作寿命，还需带载光照测试。",
      "tags": [
        "单结",
        "微型模组",
        "迟滞"
      ],
      "rank": 3,
      "topic": "devices"
    },
    {
      "id": "ai-a4",
      "section": "ai",
      "date": "2027-01-01",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/050/790.htm",
      "title": "River AI 开放 2.66 万亿参数基座模型权重",
      "fact": "据 IT之家转述 River AI 于 12 月 31 日发布的技术介绍，四人团队在 GB300 集群上用约 60 天完成 River-1-Base 的端到端构建。模型每次激活约 528 亿参数。",
      "analysis": "团队规模和日历时间不能单独说明训练成本。比较同类模型还需披露训练词元总量、实际卡时及数据准备范围。",
      "tags": [
        "开放权重",
        "混合专家"
      ],
      "rank": 1,
      "reported": "2027-01-01 17:10:45 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-a0",
      "section": "ai",
      "date": "2027-01-01",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/050/682.htm",
      "title": "Grok 5 测试版向 Ultra 订阅用户和受邀者开放",
      "fact": "北京时间 1 月 1 日凌晨，SpaceXSI 开放 Grok 5 测试版。发布方称，换用新模型后，Grok Bot 首次响应速度提高约 60%。",
      "analysis": "首次响应与完整任务耗时是两个指标。对多轮工具调用任务，应分别记录首次输出、等待工具返回和最终完成时间。",
      "tags": [
        "Grok",
        "推理延迟"
      ],
      "rank": 2,
      "reported": "2027-01-01 08:01:35 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "ai-a2",
      "section": "ai",
      "date": "2027-01-01",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/050/681.htm",
      "title": "微软 Office 负责人回顾 Excel 中 Copilot 的早期表现",
      "fact": "微软 Office 负责人 Sumit Chauhan 在访谈中讨论了早期 Copilot 执行电子表格任务时遇到的准确性问题。微软此前也提醒用户关注需要精确计算的使用场景。",
      "analysis": "评估表格助手时，可用已知答案检查跨表引用、舍入规则和汇总结果，并保留可复算的公式。",
      "tags": [
        "Excel",
        "办公助手"
      ],
      "rank": 3,
      "reported": "2027-01-01 07:57:28 北京时间",
      "opinions": [
        {
          "who": "Sumit Chauhan（微软 Office 负责人）",
          "when": "2027-01-01",
          "quote": "乔汉认为早期版本在实际数据处理上未达到预期，细小的数值偏差也可能影响整本工作簿。",
          "url": "https://www.ithome.com/1/050/681.htm"
        }
      ],
      "moreSources": []
    },
    {
      "id": "semi-s5",
      "section": "semi",
      "date": "2027-01-01",
      "source": "IT之家",
      "url": "https://m.ithome.com/html/1050841.htm",
      "title": "第三方项目让苹果芯片 Mac 使用外接显卡渲染桌面",
      "fact": "据 IT之家，开发者 Jeff Geerling 于当地时间 12 月 31 日展示 Windfall 项目。演示涵盖外接显卡驱动桌面、硬件视频编解码和多显示器输出。",
      "analysis": "这是第三方驱动演示。判断可用范围时，需核对具体显卡、系统版本和应用兼容性。",
      "tags": [
        "外接显卡",
        "AppleSilicon"
      ],
      "rank": 1,
      "reported": "2027-01-01 23:16 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-s3",
      "section": "semi",
      "date": "2027-01-01",
      "source": "IT之家",
      "url": "https://www.ithome.com/1/050/771.htm",
      "title": "AMD 发布锐龙芯片组驱动，覆盖 AM4、AM5 与 Threadripper",
      "fact": "据 IT之家转述更新日志，8.12.22.220 版驱动适用于 64 位 Windows 10 和 Windows 11，修复电源管理、平台安全及远程管理相关问题。",
      "analysis": "此次更新列出了既有平台的维护内容。新品是否支持某款主板，仍应以厂商公布的处理器兼容列表为准。",
      "tags": [
        "AMD",
        "芯片组"
      ],
      "rank": 2,
      "reported": "2027-01-01 15:14:57 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "semi-s1",
      "section": "semi",
      "date": "2027-01-01",
      "source": "IT之家",
      "url": "https://m.ithome.com/html/1050673.htm",
      "title": "AMD 新一代图形芯片工程样品传出测试消息",
      "fact": "IT之家转述 Wccftech 与论坛消息，代号 AlphaTrion2 的 GPU 可能正在测试不同计算单元配置。部分样品据称使用已有产品标识，目前未获 AMD 正式确认。",
      "analysis": "早期样品的设备标识和启用单元数量都可能变化，暂不宜据此推算零售型号与性能。",
      "tags": [
        "GPU",
        "工程样品"
      ],
      "rank": 3,
      "reported": "2027-01-01 07:06 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-g0",
      "section": "fin",
      "date": "2027-01-02",
      "source": "中国证券报",
      "url": "https://finance.eastmoney.com/a/202701013969884051.html",
      "title": "券商一月组合已覆盖 90 只股票",
      "fact": "据中国证券报截至发稿时的统计，美的集团与恒立液压在已公布的券商月度组合中获推荐次数最多，入选标的共 90 只。",
      "analysis": "该统计衡量的是研究机构关注度。确认资金是否同步配置，还需对照后续持仓与成交披露。",
      "tags": [
        "A股",
        "券商研究"
      ],
      "rank": 1,
      "reported": "2027-01-02 04:07 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-g2",
      "section": "fin",
      "date": "2027-01-01",
      "source": "中国证券报·中证金牛座",
      "url": "https://finance.eastmoney.com/a/202701013969888790.html",
      "title": "北京部分柜台元旦出现小克重投资金条缺货",
      "fact": "中国证券报记者走访北京黄金零售市场发现，部分柜台的标准 5 克和 10 克金条缺货，小克重金条手续费超过 2%，部分在售工艺产品的溢价更高。",
      "analysis": "走访覆盖范围有限。对比零售价格时，还要区分基础金价、加工费和回购价差。",
      "tags": [
        "黄金",
        "零售溢价"
      ],
      "rank": 2,
      "reported": "2027-01-01 21:51 北京时间",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "fin-b0",
      "section": "fin",
      "date": "2027-01-01",
      "source": "中国外汇（新浪财经转载）",
      "url": "https://finance.sina.com.cn/roll/2027-01-01/doc-inkhawaq0006708.shtml",
      "title": "外汇局披露 2026 年企业外汇套保率升至 36.6%",
      "fact": "国家外汇管理局局长朱鹤新在《中国外汇》撰文介绍，企业外汇套保率从 2025 年的 30% 升至 36.6%，外汇储备规模保持在 3.3 万亿美元以上。",
      "analysis": "套保率上升 6.6 个百分点。评估企业实际汇率风险时，还要看币种、期限和收付款敞口是否匹配。",
      "tags": [
        "外汇",
        "套期保值"
      ],
      "rank": 3,
      "reported": "2027-01-01 07:55 北京时间",
      "opinions": [
        {
          "who": "朱鹤新（国家外汇管理局局长）",
          "when": "2027-01-01",
          "quote": "他提出继续丰富外汇市场产品和参与主体，有序发放合格境内机构投资者额度。",
          "url": "https://finance.sina.com.cn/roll/2027-01-01/doc-inkhawaq0006708.shtml"
        }
      ],
      "moreSources": []
    },
    {
      "id": "opt-pump",
      "section": "opt",
      "date": "2026-12-31",
      "source": "Journal of the American Chemical Society",
      "url": "https://doi.org/10.1021/jacs.6c20470",
      "title": "双泵浦 X 射线瞬态吸收捕捉第二次激发形成的中间体",
      "fact": "研究者对水溶性铱光催化剂 Irsppy 连续两次激发，直接观察到第二个光子诱导的自由基阳离子。没有牺牲电子供体时，该中间体存在超过 5 μs，加入供体后阳离子迅速被还原。",
      "analysis": "比较两次泵浦之间的延时和第二次激发后的探测延时，可分别约束前驱态积累与中间体恢复过程。",
      "tags": [
        "双泵浦",
        "X射线瞬态吸收"
      ],
      "rank": 1,
      "reported": "2026-12-31（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-ir",
      "section": "opt",
      "date": "2026-12-31",
      "source": "Journal of the American Chemical Society",
      "url": "https://doi.org/10.1021/jacs.6c18149",
      "title": "原位多探针瞬态吸收分辨铱催化位点的早期氧化过程",
      "fact": "在含钌光敏剂和过硫酸盐受体的体系中，团队观察到铱 L₃ 边向高能方向移动 1.1 eV，并伴随第一配位壳层配位数增加。作者据此提出额外水配体结合形成七配位铱物种。",
      "analysis": "吸收边位移和局部配位变化提供两类证据。结合不同探测边的延时曲线，有助于区分光敏剂与催化中心的电子转移。",
      "tags": [
        "原位光谱",
        "铱配合物"
      ],
      "rank": 2,
      "reported": "2026-12-31（来源发布日）",
      "opinions": [],
      "moreSources": []
    },
    {
      "id": "opt-helium",
      "section": "opt",
      "date": "2026-12-29",
      "source": "Physical Review Research",
      "url": "https://doi.org/10.1103/rbz2-4g2d",
      "title": "飞秒脉冲序列追踪超流氦中的集体激发",
      "fact": "研究者测量超流氦四的时间分辨光学双折射，观察到旋子对响应以及两条较弱的谱特征。其中接近两倍 maxon 能量的信号与旋子响应反相振荡，在数皮秒内衰减。",
      "analysis": "该弱信号可能来自 maxon 对或三旋子态。现有结果尚不足以唯一确定来源，比较相位与衰减有助于进一步检验。",
      "tags": [
        "相干控制",
        "超流氦",
        "双折射"
      ],
      "rank": 3,
      "reported": "2026-12-29（来源发布日）",
      "opinions": [],
      "moreSources": []
    }
  ]
};

const editions = {
  "2026-12-03": {
    "cutoff": "09:35",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "AI 基础设施向轨道和企业工作流扩张，实时语音模型继续压低交互延迟；与此同时，芯片流向与会计披露进入美国国会审查焦点。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "先进制程竞争同时转向本地化产能、High NA 量产准备和合规审查；公告性投资与岗位数字必须和真实量产、良率及交付进度分开判断。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "美股在利率上行中出现防御与 AI 板块分化，美元和美债收益率走强；日元接近干预敏感区，霍尔木兹航运风险推升油价，黄金则受弱于预期的就业数据支撑。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "超快光学的进展集中在更短脉冲、更准测量和更高可用性：软 X 射线阿秒脉冲、硬 X 射线秒表、芯片飞秒激光与全光电子控制正在补齐不同环节。"
      }
    ],
    "signals": [
      {
        "title": "算力边界与治理边界同时外扩",
        "text": "Nvidia 与 SpaceX 把加速计算推向轨道，OpenAI 把代理接入 Salesforce 工作流；但芯片流向和会计披露正受到更严格的国会质询，扩张速度与合规成本需要一起评估。",
        "refs": [
          "ai1",
          "ai3",
          "ai4"
        ]
      },
      {
        "title": "利率仍是跨资产定价核心",
        "text": "美债收益率与美元同步走强，美股内部转向防御，黄金仅因就业数据弱于预期反弹；日元和原油则同时进入政策敏感区。",
        "refs": [
          "f1",
          "f2",
          "f3",
          "f4",
          "f5"
        ]
      },
      {
        "title": "超快仪器开始比“测量与可用性”",
        "text": "48 as 软 X 射线脉冲、170 as 硬 X 射线直接测量和芯片飞秒激光分别解决产生、诊断和集成问题；下一步应看长期稳定性、复现性和真实实验采用。",
        "refs": [
          "o1",
          "o2",
          "o3"
        ]
      }
    ],
    "trends": [
      {
        "title": "AI 基础设施向轨道与企业流程双向扩张",
        "basis": "Nvidia 与 SpaceX 公布轨道计算参考架构，OpenAI 将代理接入 Salesforce 的销售、营销和收入工作流，实时语音模型则进一步降低交互等待。",
        "counter": "轨道项目可能受发射、散热和监管约束而延后；企业代理也可能因权限、错误率和审计要求停留在有限场景。",
        "watch": "关注轨道系统是否进入在轨验证、企业代理的付费采用与人工复核比例，以及实时语音在复杂工具调用中的稳定性。",
        "refs": [
          "ai1",
          "ai2",
          "ai3"
        ]
      },
      {
        "title": "先进制程进入量产准备与合规审查并行期",
        "basis": "High NA EUV 完成首次晶圆曝光，台积电预告 A14 细节；与此同时，Nvidia 的芯片流向和会计披露受到美国国会质询。",
        "counter": "设备曝光和会议参数不等于量产良率；国会质疑也不等于违规认定，两者都可能停留在流程层面。",
        "watch": "关注 High NA 的稳定曝光与缺陷数据、A14 客户流片、美国出口管制执法进展和企业客户流向披露。",
        "refs": [
          "s1",
          "s2",
          "s4",
          "ai4"
        ]
      },
      {
        "title": "美国高利率与强美元的约束仍在",
        "basis": "10 年期美债实际收益率升至 5.076%，美元指数收于 104.85，市场持续计入美联储加息；美股内部转向防御。",
        "counter": "若非农、就业和消费数据明显转弱，加息预期可能回落，美元与收益率同步走强的局面也会松动。",
        "watch": "关注 CME FedWatch 概率、10 年期实际收益率、美元指数及 2 年期与 10 年期利差。",
        "refs": [
          "f1",
          "f2",
          "f5"
        ]
      },
      {
        "title": "能源地缘风险向通胀和利率传导",
        "basis": "霍尔木兹海峡航运袭击推升布伦特和 WTI 结算价，油价上涨同时支撑美元并挑战降息叙事；日元也进入干预敏感区。",
        "counter": "若袭击未影响实际出口和运输、地区紧张降温，风险溢价可能快速回吐；口头警告也不必然触发日本干预。",
        "watch": "关注霍尔木兹通行、伊朗能源设施安全、布伦特与 WTI 价差、美国通胀预期及日本央行措辞。",
        "refs": [
          "f2",
          "f3",
          "f4"
        ]
      },
      {
        "title": "超快光学从单项纪录转向计量与系统可用性",
        "basis": "48 as 软 X 射线脉冲、170 as 硬 X 射线直接测量、芯片飞秒激光和石墨烯全光控制，分别补齐产生、诊断、集成与操控环节。",
        "counter": "实验室纪录可能依赖特定条件和较低重复频率，距离稳定仪器、量产器件或实际材料实验仍有差距。",
        "watch": "关注长期 CEP 稳定性、脉冲能量与重复频率、封装耦合损耗、跨实验室复现和真实 pump–probe 实验采用。",
        "refs": [
          "o1",
          "o2",
          "o3",
          "o4"
        ]
      }
    ],
    "disclaimer": "本页“分析”栏为编者综合判断，不构成投资建议；市场有风险，决策需独立核实。"
  },
  "2026-12-02": {
    "cutoff": "08:05",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "竞争焦点从模型榜单转向分发与科研工作流：OpenAI 更贴近 AWS，Google 把开放模型送进细胞实验室，Nvidia 则用系统级合作绑定推理需求。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "芯片出口治理从销售许可延伸到部署位置与远程访问，同时异构推理和智能体服务器成为算力供给的新接口。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "风险偏好回升撞上强经济数据与油价冲击：美股反弹，但收益率、美元和日元干预预期同时收紧。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "超快光子学的共同方向是降低系统边界成本：片上高能量飞秒光源、万齿光梳整形与少环腔增强双梳，都在压缩稳定性和集成复杂度。"
      }
    ],
    "signals": [
      {
        "title": "AI 分发权正在重新分配",
        "text": "OpenAI 的安全模型改为与 AWS 同日发布，说明云渠道不再只是转售入口，而是产品交付与客户服务的组成部分。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "芯片合规成为全球云服务成本",
        "text": "Nvidia 将境外新兴云服务的 GPU 身份与位置核验纳入强制要求，出口管制由此进入客户运维与审计流程。",
        "refs": [
          "s2"
        ]
      },
      {
        "title": "超快仪器开始比“系统可用性”",
        "text": "本期三条集成化工作分别展示直接驱动太赫兹、万齿宽带整形和半小时无失锁；下一步应看长期漂移、良率与复现，而非单项纪录。",
        "refs": [
          "o1",
          "o2",
          "o3"
        ]
      }
    ],
    "trends": [
      {
        "title": "AI 分发与基础设施相互锁定",
        "basis": "OpenAI 将安全模型与 AWS 同日交付并联合驻场，Nvidia 同时把服务器、软件与异构推理纳入一个交付界面。",
        "refs": [
          "ai1",
          "ai2",
          "s3"
        ],
        "counter": "若客户要求多云可移植、监管限制独家捆绑，封闭式分发可能被迫退回开放接口。",
        "watch": "观察后续模型跨云发布的时间差、联合服务收费方式，以及 Dynamo/OpenShell 是否出现事实标准。"
      },
      {
        "title": "出口管制从许可走向持续审计",
        "basis": "Nvidia 要求境外新兴云服务核验 GPU 身份与位置，并扩大远程访问规则执行。",
        "refs": [
          "s2"
        ],
        "counter": "若豁免与定义模糊、客户数据保护阻力上升，强制范围可能收窄或延后。",
        "watch": "关注生效日期、neocloud 定义、BIS 数据调取流程与境外云厂商的成本披露。"
      },
      {
        "title": "风险资产修复受制于利率与油价",
        "basis": "AI 股三连涨，但强就业数据推升收益率和美元，霍尔木兹海峡袭击又抬高油价。",
        "refs": [
          "f1",
          "f2",
          "f3"
        ],
        "counter": "若增长数据转弱或航运风险快速降温，收益率与油价可同时回落，重新支持估值扩张。",
        "watch": "重点看周五非农、12 月 9 日联储决议、美元兑日元 160–161 区间与油运保险成本。"
      },
      {
        "title": "集成超快仪器进入工程验证期",
        "basis": "片上飞秒光源可直接驱动太赫兹光谱，万齿光梳整形与三环双梳分别解决带宽和锁定复杂度。",
        "refs": [
          "o1",
          "o2",
          "o3"
        ],
        "counter": "若封装、泵浦效率或长期漂移改善有限，桌面系统仍可能在可靠性与总成本上占优。",
        "watch": "跟踪第三方复现、连续运行时长、晶圆级良率、封装后噪声，以及真实用户场景中的停机时间。"
      }
    ],
    "disclaimer": "本页“分析”栏为编者综合判断，不构成投资建议；市场有风险，决策需独立核实。"
  },
  "2026-12-01": {
    "cutoff": "22:35",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "头条在踩刹车，资本开支在踩油门——安全减速与投入加速同日并存。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "管制升级到制造与算力访问两端，成熟节点与第二供应源承接溢出。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "美联储加息预期与 AI 估值重估拉锯，美元接近峰值争论升温。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "集成化拐点信号密集：超快光源与精密测量走向芯片级系统。"
      }
    ],
    "signals": [
      {
        "title": "AI 算力与产业投资的联动",
        "text": "Anthropic/OpenAI 同日宣布自我限速，但韩国出口翻倍、台积电营收高增证明 capex 未减；限的是能力节奏，不是订单。",
        "refs": [
          "ai1",
          "ai3",
          "s10",
          "f4"
        ]
      },
      {
        "title": "政策预期正在重塑市场定价",
        "text": "美联储 12/9 加息被完全定价；监管合规成本作为护城河开始进入股价——Anthropic 延期日宣布当天股价创 IPO 后新高。",
        "refs": [
          "f1",
          "ai3",
          "f4"
        ]
      },
      {
        "title": "科研成果要看应用验证",
        "text": "片上纳焦飞秒激光追平商用光纤激光器、单微梳皮米测距创纪录：集成超快光子学进入可用性验证阶段，而非仅参数刷新。",
        "refs": [
          "o1",
          "o3",
          "o2"
        ]
      }
    ],
    "trends": [
      {
        "title": "AI“安全减速”与“资本开支加速”的对冲",
        "basis": "Anthropic/OpenAI 同日自我限速（ai1、ai2），但韩国出口翻倍（s10）、台积电 10 月营收 +59.7%（s1）、Nvidia 千亿美元自建算力承诺（ai4 背景）证明订单未减；Button 指出限的是能力节奏而非 capex（ai3）。",
        "refs": [
          "ai1",
          "ai3",
          "s10",
          "s1"
        ],
        "counter": "若“限速”演变为立法层面的算力上限（Amodei 提及但不偏好），capex 逻辑才会真正受损；或 AI 货币化连续不及预期触发资本开支下修。",
        "watch": "1 月 Anthropic 是否如期恢复预训练；国会是否接住五项原则； hyperscaler 下一季 capex 指引。"
      },
      {
        "title": "芯片管制升级到“制造+算力访问”，盟友体系出现裂缝",
        "basis": "16nm 代工冻结（s1）、马新算力许可（s4）、MATCH Act（s2）三线并进；荷兰公开反对域外执法，JPMorgan 的 ASML -10% 仅是条件情景。",
        "refs": [
          "s1",
          "s4",
          "s2"
        ],
        "counter": "许可通道实际放行部分订单、MATCH Act 全院搁浅，则管制升级概率回落；中国国产代工良率突破快于预期则替代加速。",
        "watch": "12/10 台积电 11 月营收；BIS 许可审批案例；MATCH Act 全院日程；荷兰替代框架。"
      },
      {
        "title": "宏观处于“好消息=坏消息”临界点",
        "basis": "12/9 加息完全定价（f1）、10 年期 5%（f3）、日元 160 干预线与霍尔木兹袭击（f6、f9）构成通胀路径的外生开关；策略师倾向美元接近峰值（f3）。",
        "refs": [
          "f1",
          "f3",
          "f6",
          "f9"
        ],
        "counter": "非农走弱+油价回落→加息预期降温→风险资产与黄金同涨的“金发姑娘”窗口；反之强数据→连续加息→纳指二次探底。",
        "watch": "12/5 非农薪资分项；12/9 点阵图；日本财务省干预动作；海峡通行量。"
      },
      {
        "title": "AI 估值体系分层：护城河溢价与叙事折价并存",
        "basis": "OpenAI 私募融资难（ai6）与 Anthropic 公开股价创新高（ai3、f4）分裂；金属矿业 -25%（f10）显示远期叙事退潮；Saxo 指出公开市场不再自动认可私募估值（f4）。",
        "refs": [
          "ai6",
          "f4",
          "f10",
          "ai3"
        ],
        "counter": "若监管转向反垄断（两家寡头协调产品上限的隐患），护城河溢价逻辑反转；OpenAI 轮以超预期条款关闭则分层叙事弱化。",
        "watch": "OpenAI 轮最终条款；Anthropic 放量持续性；12/4 黄仁勋作证后的开放模型监管口径（f5）。"
      },
      {
        "title": "超快光学“集成化拐点”：从台式仪器到芯片级系统",
        "basis": "EPFL 片上纳焦飞秒激光追平商用光纤激光器（o1）、清华单微梳皮米测距（o3）、Heriot-Watt 万齿梳整形（o4）、SLAC/巴黎理工计量与诊断突破（o2、o5）、Menlo 组件化（o7）同向。",
        "refs": [
          "o1",
          "o3",
          "o4",
          "o2",
          "o7"
        ],
        "counter": "集成源长期可靠性/成本验证失败，则替代推迟；传统光纤激光器厂商（含 Menlo 部分产品线）以降价与集成反击。",
        "watch": "独立复现与产业授权动向；OCT/光子 ADC/芯片级 LiDAR/太赫兹光谱的采纳案例；国内团队（清华、上大）后续工程化进展。"
      }
    ],
    "disclaimer": "本页“分析”栏为编者综合判断，不构成投资建议；具名观点均附原始出处。单源与传闻级信息已在条目内标注。"
  },
  "2026-12-04": {
    "cutoff": "11:10",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "name": "AI 发展",
        "en": "AI DEVELOPMENT",
        "core": "本期看三类不同的 AI 消息：八家企业的密码迁移承诺、Ai2 网页代理的评测结果，以及运动相机用户对自动剪辑的实际使用。"
      },
      {
        "id": "semi",
        "num": "02",
        "name": "半导体",
        "en": "SEMICONDUCTORS",
        "core": "从英伟达出口交易的文件保全，到硅光子收购和光刻测量合作，三则消息分别聚焦监管、设计服务和制造。"
      },
      {
        "id": "fin",
        "num": "03",
        "name": "世界金融市场",
        "en": "GLOBAL MARKETS",
        "core": "美国初领和续领失业救济人数走势有别。另一张卡片列出同日美股三大指数的收盘表现。"
      },
      {
        "id": "opt",
        "num": "04",
        "name": "超快光学",
        "en": "ULTRAFAST OPTICS",
        "core": "用同一石英晶体比较两种驱动脉宽，可以直接看到谐波光谱由分立变连续。"
      }
    ],
    "researchNotes": {
      "peem": "本期从铁 L 吸收边的能量扫描入手，看同一磁畴怎样产生正、负或接近零的 PEEM 对比。",
      "solar": "太空光伏收录地面质子辐照实验和空间环境鉴定综述。器件与模组并读单结与叠层的认证效率，以及大面积模组的产线和现场指标。"
    },
    "cover": [
      "太空用三结电池怎样耐辐照？地面叠层怎样提高效率？",
      "原站 6 条新闻逐项收录，另有自动剪辑、硅光子收购和光刻测量 3 条报道。5 篇研究选读覆盖磁畴成像、太空辐照、叠层效率与大面积模组。",
      "space-three",
      "tandem-redox",
      "bfo-xmcd",
      "st-pic"
    ],
    "signals": [
      {
        "title": "谁在承诺迁移，谁在制定标准？",
        "text": "八家企业的联署支持采用 NIST 已发布的标准。追踪具体进展时，可以从供应商公布的产品支持日期入手。",
        "refs": [
          "pqc-statement"
        ]
      },
      {
        "title": "出口审查从芯片型号追到交易文件",
        "text": "英伟达收到的保全函列出了许可、客户审查和最终用途三类记录。它们分别对应授权范围、交易对象和实际使用。",
        "refs": [
          "nv-hearing"
        ]
      },
      {
        "title": "低初领与收盘分化同时出现",
        "text": "初领降至 18.1 万，续领却升至 173 万，两项数据对应不同统计周。12 月 4 日晚的非农就业、失业率与工资数据，为判断当周的低初领是否对应更强招聘提供了独立参照。",
        "refs": [
          "us-claims",
          "us-close"
        ]
      },
      {
        "title": "AM0 光照下，辐照组和对照组同时衰减",
        "text": "两组最终效率保持率都在 87% 左右。无质子对照提供了判断额外辐照损伤所需的基准。",
        "refs": [
          "space-three"
        ]
      },
      {
        "title": "查看 PEEM 的磁畴对比时，标明光子能量",
        "text": "铁酸铋样品的同一磁畴能随激发能量发生明暗翻转。把单张图与吸收谱和相邻能量的图并读，有助于解释磁畴边界和取向。",
        "refs": [
          "bfo-xmcd"
        ]
      }
    ],
    "trends": [
      {
        "title": "窄带隙子电池的界面改进能否延伸到大面积叠层？",
        "basis": "同一种界面处理使研究团队在锡铅单结和全钙钛矿叠层上分别获得 25.2% 和 30.8% 的认证效率。",
        "counter": "面积放大后，膜层均匀性、片电阻与互连损失都可能改变输出功率。",
        "watch": "跟踪后续实验报告的有效面积、认证口径，以及大面积器件运行时的功率保持率。",
        "refs": [
          "tandem-redox"
        ]
      },
      {
        "title": "密码迁移何时对终端用户可见？",
        "basis": "联合声明覆盖操作系统、云基础设施和互联网服务提供商。",
        "counter": "一部分旧系统升级依赖第三方，发布时间可能相差很大。",
        "watch": "比较各家正式发布的支持版本和迁移日程。",
        "refs": [
          "pqc-statement"
        ]
      },
      {
        "title": "芯片分销商将需要保留哪些证明？",
        "basis": "此次保全函要求英伟达保存客户身份、许可和最终用途资料。",
        "counter": "特定交易的调查范围未必会扩展到其他交易方。",
        "watch": "跟踪委员会的书面回应和后续正式规则。",
        "refs": [
          "nv-hearing"
        ]
      },
      {
        "title": "观察招聘能否印证初领回落",
        "basis": "初领数据描述新发生的救济申领，同周公布的续领数据对应更早的统计周。",
        "counter": "新申领减少也可能与续领增加并存。",
        "watch": "对照就业报告中的新增岗位、前值修订、失业率和平均时薪，并比较公布前后的短端利率与股市涨跌家数。",
        "refs": [
          "us-claims",
          "us-close"
        ]
      },
      {
        "title": "石英极紫外源离泵浦探测还有多远？",
        "basis": "石英中的 6.5 飞秒驱动脉冲产生连续极紫外光谱。",
        "counter": "即便谱宽足够，光子通量或长期稳定性仍可能限制实验。",
        "watch": "关注目标能区的通量、长期输出变化与脉冲时域测量。",
        "refs": [
          "quartz-euv"
        ]
      }
    ],
    "disclaimer": "四个新闻栏目参考 Showinway 12 月 4 日同期简报，保留原始报道、补充来源和具名观点。研究选读按期刊在线日期标注。归档补充了当日已公开的资料。",
    "showinway": true
  },
  "2026-12-05": {
    "cutoff": "09:00",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "从 AI 开发到部署，Ditchley 公布的原则把人的责任放在中心。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "凤凰城园区第五座先进晶圆厂已动土，后续供给取决于设备与工艺进度。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "11 月岗位小幅减少。阅读本次报告，还要算入前两个月合计 7.8 万人的下修。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "一项紫外皮秒光源实验同时报告了脉冲宽度、转换效率与八小时输出波动。"
      }
    ],
    "showinway": true,
    "researchNotes": {
      "peem": "两篇 12 月论文用不同方式读谱：一篇记录硅超表面的电子能量和弛豫，另一篇扫描入射光子能量识别膜窗下的液态水。",
      "solar": "太空光伏关注辐照后的测量时点和器件各层的损伤。器件与模组并读刮刀涂布与狭缝涂布两条路线。"
    },
    "cover": [
      "PEEM 读出液态水吸收谱，太空光伏实验追踪辐照后 24 小时",
      "本期还收录美国 11 月就业数据、台积电凤凰城新厂动土和百瓦级紫外皮秒光源。",
      "water-peem",
      "proton-recovery",
      "f1",
      "o1"
    ],
    "signals": [
      {
        "title": "前值修订改变了就业增长的起点",
        "text": "单看 11 月减少的 6,000 个岗位，会漏掉前两个月合计下修的 7.8 万个岗位。",
        "refs": [
          "f1"
        ]
      },
      {
        "title": "AI 原则的落实可以查到具体责任人",
        "text": "产品审批、上线监测和事故处置是检验机构承诺的三个具体环节。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "晶圆厂与光源的交付各有下一关",
        "text": "晶圆厂从动土走到量产需要工艺认证，紫外光源从实验室走到加工现场还需应用测试。",
        "refs": [
          "s1",
          "o1"
        ]
      },
      {
        "title": "辐照后多久读数，会改变保持率",
        "text": "同一批质子实验区分首次测量与 24 小时暗置后的测量，提供了比较器件恢复的基准。",
        "refs": [
          "proton-recovery"
        ]
      }
    ],
    "trends": [
      {
        "title": "岗位数与失业率为何可能一起下降？",
        "basis": "两项数字由不同调查产生，前两个月的岗位数也被下修。",
        "counter": "样本变化和后续修订都可能改变单月读数。",
        "watch": "跟踪家庭调查的参与率和单位调查修订值，再结合短期利率表现。",
        "refs": [
          "f1"
        ]
      },
      {
        "title": "从共同原则到产品责任",
        "basis": "Ditchley 公布了面向开发与使用环节的治理原则。",
        "counter": "机构之间的流程和披露尺度可能不同。",
        "watch": "看机构是否公开测试安排，以及负责人何时有权干预。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "凤凰城新增晶圆厂何时贡献供给？",
        "basis": "台积电确认第五座先进厂开始施工。",
        "counter": "工具交期和客户认证可能拉长投产周期。",
        "watch": "跟踪装机、试产、认证与量产公告。",
        "refs": [
          "s1"
        ]
      },
      {
        "title": "百瓦级紫外光源怎样进入实际加工？",
        "basis": "实验已给出八小时稳定性和基频到紫外的转换效率。",
        "counter": "材料上的光斑和热积累会随工况变化。",
        "watch": "查看相同重复频率下的加工结果与更长时间的输出记录。",
        "refs": [
          "o1"
        ]
      }
    ],
    "disclaimer": "新闻与论文均附来源。重点信号及趋势为编者解读，市场数据供资讯阅读。"
  },
  "2026-12-06": {
    "referencePending": true,
    "cutoff": "09:06",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "name": "AI 发展",
        "en": "AI DEVELOPMENT",
        "num": "01",
        "core": "本期跟踪两家实验室为自有系统设定的迁移期限。"
      },
      {
        "id": "semi",
        "name": "半导体",
        "en": "SEMICONDUCTORS",
        "num": "02",
        "core": "10 月销售数据采用三个月移动平均，跨月比较须考虑统计窗口重叠。"
      },
      {
        "id": "fin",
        "name": "世界金融市场",
        "en": "GLOBAL MARKETS",
        "num": "03",
        "core": "本期回看周五收盘，比较大盘指数与成分股的涨跌家数。"
      },
      {
        "id": "opt",
        "name": "超快光学",
        "en": "ULTRAFAST OPTICS",
        "num": "04",
        "core": "近期方法选读关注一个测量问题：能否利用光束旁瓣，估计亚波长等离子体丝的直径？"
      }
    ],
    "cover": [
      "PEEM 看见缺陷增多，也看见它们很少跳迁",
      "本期比较人工自旋冰的缺陷运动、卫星叠层电池的轨道模拟，以及两条钙钛矿模组制造路线。",
      "kagome-peem",
      "orbit-model",
      "roll-module"
    ],
    "researchNotes": {
      "peem": "两篇论文分别用 PEEM 观察磁体阵列的时间演化，以及检验介质波导中的光学近场机制。",
      "solar": "太空栏关注入射角和工作温度如何改变叠层设计。器件与模组栏比较电子传输层的快速制备与柔性基底的连续制造。"
    },
    "signals": [
      {
        "title": "缺陷数目与可迁移缺陷数相差多远？",
        "text": "在更细长的磁体阵列中，类磁单极缺陷比例升高，却少有可以确认的跳迁。要解释长程有序能否建立，需要统计实际发生的位置交换。",
        "refs": [
          "kagome-peem"
        ]
      },
      {
        "title": "面积、效率和寿命分别在哪个样品上测得？",
        "text": "本期两项模组研究同时报告了多个面积或测试条件。把有效面积、效率和老化条件逐一对应到样品，才能比较工艺。",
        "refs": [
          "roll-module",
          "sno2-module"
        ]
      },
      {
        "title": "指数下跌时，多数成分股也可能收涨",
        "text": "周五标普 500 指数与成分股涨跌家数给出不同方向的读数。两者分别反映资本加权表现和涨跌覆盖面。",
        "refs": [
          "friday-close"
        ]
      }
    ],
    "trends": [
      {
        "title": "轨道模拟怎样用器件测量来检验？",
        "basis": "模型将轨道中的太阳入射角和温度历程转换为叠层电池的光学响应与预计输出。",
        "counter": "实际器件的温度、辐照老化与姿态偏差可能改变输出。",
        "watch": "比较同一器件在不同温度及不同入射角下的子电池电流，再检验模型给出的匹配厚度。",
        "refs": [
          "orbit-model"
        ]
      },
      {
        "title": "从小模组到大面板，哪些量需要重测？",
        "basis": "微沟槽架构同时展示了较小模组的效率与千平方厘米面板的可制造性。",
        "counter": "面积增大可能改变电阻损失、成膜均匀性和封装缺陷分布。",
        "watch": "跟踪大面板独立测得的面积、额定功率以及户外运行曲线。",
        "refs": [
          "roll-module",
          "sno2-module"
        ]
      }
    ],
    "disclaimer": "截至本期截稿，Showinway 尚未发布 12 月 6 日清单。早版新闻由本站核对原始发布或报道，18:00 复查。分析为编者解读。"
  },
  "2026-12-07": {
    "cutoff": "09:07",
    "referencePending": true,
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "name": "AI 发展",
        "en": "AI DEVELOPMENT",
        "num": "01",
        "core": "悉尼展示日的议程将代理评测放到公司任务和可重复判分的语境中。"
      },
      {
        "id": "semi",
        "name": "半导体",
        "en": "SEMICONDUCTORS",
        "num": "02",
        "core": "本期看先进封装重布线的实验尺寸，以及尺寸达标之后还需验证什么。"
      },
      {
        "id": "fin",
        "name": "世界金融市场",
        "en": "GLOBAL MARKETS",
        "num": "03",
        "core": "本周美国议息会议附带经济预测。北京时间周四凌晨先公布决定，再举行记者会。"
      },
      {
        "id": "opt",
        "name": "超快光学",
        "en": "ULTRAFAST OPTICS",
        "num": "04",
        "core": "原位 X 射线图像区分了激光钻孔的早期形貌和最终饱和深度。"
      }
    ],
    "researchNotes": {
      "peem": "一篇研究在两类磁成像之间核对畴壁，另一篇用电磁场的相位关系解释近场 PEEM 图像。",
      "solar": "太空光伏讨论空间封装后的热循环与辐照。器件与模组收录紫外耐久性实验和两种面积的钙钛矿／硅叠层。"
    },
    "cover": [
      "室温以上的手性磁畴如何成像？紫外稳定性如何比？",
      "本期从两组实验读起：用互补显微方法辨认磁畴，用累计紫外剂量比较器件耐久性。金融栏列出本周议息会议的北京时间。",
      "cr-chiral",
      "uv-micropillars",
      "fomc-calendar"
    ],
    "signals": [
      {
        "title": "从磁畴形貌到畴壁类型，需要互补证据",
        "text": "XMCD-PEEM 给出磁畴对比，作者再结合洛伦兹透射电镜与模拟判定畴壁类型。读图时值得分别追踪各项证据。",
        "refs": [
          "cr-chiral"
        ]
      },
      {
        "title": "把紫外剂量与保持率写在一起",
        "text": "铷基微柱实验给出 43.6 kWh/m² 的累计紫外剂量。用它与其他稳定性论文比较时，还需要同时记下湿度和光谱。",
        "refs": [
          "uv-micropillars",
          "space-thermal-review"
        ]
      },
      {
        "title": "收窄连线和增大器件面积都需要重新验证均匀性",
        "text": "重布线实验报告晶圆尺寸与图形尺寸，叠层实验报告两种面积和两种效率口径。两项研究都说明为何应把尺度和具体测量并列展示。",
        "refs": [
          "packaging-rdl",
          "bp1-tandem"
        ]
      }
    ],
    "trends": [
      {
        "title": "地面紫外结果怎样用于空间器件筛选？",
        "basis": "微柱器件在给定湿度和紫外剂量下表现出较高保持率，空间综述则列出了热循环、界面应力和粒子辐照的影响。",
        "counter": "空气中的湿度、光谱和温度历程与轨道任务不同。",
        "watch": "看后续实验是否在空间封装和热循环条件下复测同一批器件，并报告累计剂量。",
        "refs": [
          "uv-micropillars",
          "space-thermal-review"
        ]
      },
      {
        "title": "叠层器件放大后，效率差多少来自测试口径？",
        "basis": "BP1 研究同时给出了小面积电池的认证效率和较大面积电池的稳态效率。",
        "counter": "只有两个不同面积、不同口径的数值，还无法单独确定面积因素的贡献。",
        "watch": "跟踪同一批器件的稳态功率、认证面积和跨面积分布。",
        "refs": [
          "bp1-tandem"
        ]
      }
    ],
    "disclaimer": "早版截稿时，Showinway 尚未发布 12 月 7 日稿件或来源清单。本站依据各条所列来源选编，18:00 复查。市场日历按预定时间列示。"
  },
  "2026-12-08": {
    "cutoff": "10:32",
    "tzLabel": "北京时间（UTC+8）",
    "showinway": true,
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "本期四则消息分别跟进工作资料的跨平台迁移、开放语音模型、推理缓存与智能眼镜发售。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "企业级存储收入快速增长，笔记本面板订单仍在消化库存。两条产品报道进一步说明大尺寸封装和旧内存复用各走到了哪一步。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "跟踪美国 12 月 7 日股市与商品结算，并读 CoreWeave 融资条款和美联储 10 月消费信贷数据。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "阿秒瞬态吸收揭示 CIGS 中的振荡。另补录四篇近期预印本，分别给出电子衍射、能谱校准、激光模式和高速探测器的新结果。"
      }
    ],
    "researchNotes": {
      "peem": "本期收录单层 WSe₂ 的时间分辨光电子谱、腐蚀层 XMCD-PEEM 和有机晶体的光诱导相变成像。",
      "solar": "太空光伏补充电子辐照与低轨复合应力实验。器件与模组覆盖锡铅单结、叠层及半透明和大面积模组。"
    },
    "cover": [
      "质子辐照后，恢复效率的钙钛矿电池还能稳定供电吗？",
      "本期对照辐照后的效率与连续运行结果，并读百平方厘米刮涂模组、锡铅叠层和时间分辨 PEEM。四栏新闻涵盖原站 18 个选题。",
      "cs-radiation",
      "ito-sn-pb",
      "blade-100cm",
      "wse2-edge"
    ],
    "signals": [
      {
        "title": "推理系统正在重新分配内存和存储的工作",
        "text": "MiniMax 把部分缓存移到 SSD，Penguin 则把旧 DDR4 接入服务器。两者都试图扩大可用容量，实际收益取决于数据访问速度；企业级 SSD 收入同时受到价格和补库影响。",
        "refs": [
          "ai3",
          "s1",
          "s3"
        ]
      },
      {
        "title": "订单走到交付，需要同时具备融资和封装产能",
        "text": "CoreWeave 公布股权融资定价，Intel 的大尺寸封装据报进入初产。两项进展分别发生在资金和硬件环节，尚需用交付量、回款及客户采用情况验证。",
        "refs": [
          "f2",
          "s2"
        ]
      },
      {
        "title": "超快实验中，首先要认清测得的量",
        "text": "CIGS 的 19 飞秒是振荡周期，电子衍射记录的是波的空间结构，而电子能谱校准论文给出模型残差。将这些量写清，才能判断哪些结果可与器件性能相联系。",
        "refs": [
          "o1",
          "o2",
          "o3"
        ]
      },
      {
        "title": "辐照恢复与薄膜放大需要不同的对照",
        "text": "铯含量改变质子辐照后的损伤与恢复；刮涂速度影响常规模组的均匀性。前者应追踪恢复后的连续运行，后者应报告面积定义和放大损失。",
        "refs": [
          "cs-radiation",
          "blade-100cm"
        ]
      }
    ],
    "trends": [
      {
        "title": "企业级 SSD 的增长有多少来自容量需求？",
        "basis": "五大品牌收入环比增长 48.2%，同时有涨价和补库因素。推理系统开始把部分缓存转给 SSD。",
        "counter": "若一次性补库结束，出货容量与营收的增长节奏可能分化。",
        "watch": "连续观察交付容量、单位容量合约价，以及卸载前后的尾部延迟。",
        "refs": [
          "s1",
          "ai3",
          "s3"
        ]
      },
      {
        "title": "跨平台工作资料何时真正可携带？",
        "basis": "企业联署支持上下文互通，开放权重语音工具也给本地部署提供了选择。",
        "counter": "厂商对权限和指令的解释若有差异，同一份资料换到另一平台可能无法正确复用。",
        "watch": "用同一套知识库对照跨厂商导入、权限继承及撤销效果。",
        "refs": [
          "ai1",
          "ai2"
        ]
      },
      {
        "title": "算力融资何时转化为可确认收入？",
        "basis": "CoreWeave 公布融资，对照同日科技股走势及大型封装进展，订单、筹资和供货处于不同阶段。",
        "counter": "若客户提前付款或设备按时交付，资金压力会比单看负债推断的更轻。",
        "watch": "跟进交易交割、客户预付款及交付后的收入确认。",
        "refs": [
          "f1",
          "f2",
          "s2"
        ]
      },
      {
        "title": "议息周里，股市、黄金与原油如何消化新数据？",
        "basis": "美股和原油在 12 月 7 日收低，黄金从当日高点回落。美联储公布的 10 月消费信贷增速也比前月低。",
        "counter": "意外的政策指引或实际航运中断，会使不同市场改变方向。",
        "watch": "对照当地 12 月 8 至 9 日议息会议声明前后的报价，标明品种、时刻和结算口径。",
        "refs": [
          "f1",
          "f3",
          "f4",
          "f5"
        ]
      },
      {
        "title": "超快实验结果离整机性能还有哪一步？",
        "basis": "阿秒吸收测到了材料振荡，电子能谱校准给出了模拟误差，锗探测器则给出了固定偏压和光电流下的实测带宽。",
        "counter": "漂移、样品差异和封装损耗都可能改变系统中的表现。",
        "watch": "关注时域信号复现、能谱仪噪声测量及不同器件批次的带宽分布。",
        "refs": [
          "o1",
          "o3",
          "o5"
        ]
      }
    ],
    "disclaimer": "新闻选题参照 Showinway 同期简报，各条附原始出处。研究选读按期刊首次在线日期标注，市场数据对应文中时点。"
  },
  "2026-12-09": {
    "cutoff": "10:06",
    "tzLabel": "北京时间（UTC+8）",
    "showinway": true,
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "分析：图像生成、科研检索与持久智能体同时向可编辑、可追溯和可运维的工作流程推进。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "分析：高端存储涨价与先进制程管制并行，图形化和功率器件路线仍在验证阶段。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "分析：美股大盘反弹但小盘走弱，澳洲利率与中国贸易数据提示地区政策和需求分化。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "分析：强场动力学、激光压缩与集成光学分别带来新证据，器件可扩展性仍须单独验证。"
      }
    ],
    "researchNotes": {
      "peem": "本期选读金纳米柱膜与银纳米线的超快局域场 PEEM 成像，第二篇于 2026 年 3 月在线发表。",
      "solar": "本期对照地面粒子辐照、高空飞行和叠层模组研究。"
    },
    "cover": [
      "芯片许可与存储价格，研究器件的辐照表现",
      "本期覆盖原站四个新闻栏目，并选读 PEEM 与钙钛矿光伏论文。",
      "ai1",
      "s1",
      "space-balloon"
    ],
    "signals": [
      {
        "title": "AI工作流从生成走向可控与可查",
        "text": "分析：图像分层编辑和科研检索模型表明输出之后的修改与证据定位正成为竞争点。",
        "refs": [
          "ai1",
          "ai2"
        ]
      },
      {
        "title": "芯片供给的约束来自价格也来自许可",
        "text": "分析：内存涨价与出口审批同时影响交付，需分别观察合约价和实际投片。",
        "refs": [
          "s1",
          "s2"
        ]
      },
      {
        "title": "市场反弹呈结构分化",
        "text": "分析：美股大型科技带动指数，但小盘走弱，央行与贸易数据还需继续验证需求。",
        "refs": [
          "f1",
          "f2",
          "f3"
        ]
      }
    ],
    "trends": [
      {
        "title": "智能体的持续运行",
        "basis": "LangChain展示持久智能体架构，OpenAI扩大金融机构使用。",
        "counter": "运行可靠性或数据治理成本拖慢实际落地。",
        "watch": "观察可量化的生产率及故障率。",
        "refs": [
          "ai3",
          "ai4"
        ]
      },
      {
        "title": "高端存储与供应许可",
        "basis": "三星DRAM涨价报道与台积电暂停部分出货报道同时出现。",
        "counter": "消费需求回落或许可快速获批减轻压力。",
        "watch": "关注合约价、出口许可和投片量。",
        "refs": [
          "s1",
          "s2"
        ]
      },
      {
        "title": "大盘反弹的市场广度",
        "basis": "标普上涨而罗素2000下跌。",
        "counter": "后续小盘补涨、行业扩散。",
        "watch": "跟踪市场广度及议息后的收益率变化。",
        "refs": [
          "f1",
          "f4"
        ]
      },
      {
        "title": "光学器件的实验到系统距离",
        "basis": "铌酸钽相控阵和复合金属光栅显示实验改进。",
        "counter": "封装与系统级条件削弱实验优势。",
        "watch": "关注跨批次、长时运行及系统验证。",
        "refs": [
          "o2",
          "o4"
        ]
      }
    ],
    "disclaimer": "新闻选题参考 Showinway 同期简报，研究选读注明期刊与日期。分析为编者判断。"
  },
  "2026-12-10": {
    "cutoff": "17:56",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "分析：企业智能体争夺工作入口，安全干预、群体协调和推理资源核算成为落地条件。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "分析：数字孪生进入晶圆厂设计，现货存储价格与先进制程许可风险显示供应链分化。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "分析：美联储加息后市场剧烈波动但美股收盘近乎持平，能源与其他央行政策各有方向。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "分析：液相阿秒测量与微梳频率合成拓展方法边界，材料超快响应和电子光子纠缠提供新证据。"
      }
    ],
    "researchNotes": {
      "peem": "本期选读偏振干涉仪、二维材料动力学和 XPEEM 多模式物镜。论文发表时间为 2025 年 10 月至 2026 年 3 月。",
      "solar": "太空光伏收录三篇综述。器件与模组收录钙钛矿／硅模组与钙钛矿／有机叠层。"
    },
    "cover": [
      "美联储加息，液相电子再碰撞进入阿秒测量",
      "本期收录原站同日四个栏目，并提供 PEEM 与钙钛矿研究选读。",
      "fed-dec",
      "o1",
      "module-car"
    ],
    "signals": [
      {
        "title": "企业智能体向协作治理走",
        "text": "分析：Google扩大工作入口，Anthropic展示多智能体协调失灵；部署规模越大，权限和规则越重要。",
        "refs": [
          "google-agent",
          "ai2"
        ]
      },
      {
        "title": "存储现货下跌不等于高端芯片宽松",
        "text": "分析：NAND现货抛售与先进制程许可风险同时存在，不宜把半导体看成单一景气周期。",
        "refs": [
          "s2",
          "s3"
        ]
      },
      {
        "title": "加息后的平盘隐藏高波动",
        "text": "分析：美联储上调利率与远期预测，美股盘中大跌后回升，下一步需验证通胀和利率预期。",
        "refs": [
          "fed-dec",
          "f2"
        ]
      }
    ],
    "trends": [
      {
        "title": "多模型工作入口之争",
        "basis": "Google将Gemini agent嵌入Workspace并提供其他模型选项。",
        "counter": "权限、价格或用户信任限制跨模型使用。",
        "watch": "观察实际开放范围和企业采用率。",
        "refs": [
          "google-agent",
          "ai2"
        ]
      },
      {
        "title": "芯片供应链分层",
        "basis": "Rapidus推进数字孪生，NAND现货跌价，汽车芯片许可受阻。",
        "counter": "审批进展或终端需求变化缓解局部压力。",
        "watch": "看实际出货、现货库存与良率。",
        "refs": [
          "s1",
          "s2",
          "s3"
        ]
      },
      {
        "title": "利率路径与资产波动",
        "basis": "美联储加息及2027年中位预测上移，股市收盘接近平盘。",
        "counter": "后续通胀下行使政策预期缓和。",
        "watch": "跟踪通胀、收益率及股市广度。",
        "refs": [
          "fed-dec",
          "f2",
          "f3"
        ]
      },
      {
        "title": "超快测量从孤立材料走向复杂环境",
        "basis": "液相阿秒干涉与TaTe₂时间分辨谱分别拓展测量对象和解释方法。",
        "counter": "模型假设或实验条件限制可移植性。",
        "watch": "关注独立复现及其他溶液和材料体系。",
        "refs": [
          "o1",
          "o3"
        ]
      }
    ],
    "disclaimer": "新闻选题参考 Showinway 同期简报，研究选读注明期刊与日期。分析为编者判断。",
    "showinway": true
  },
  "2026-12-11": {
    "cutoff": "09:06",
    "tzLabel": "北京时间（UTC+8）",
    "referencePending": true,
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "name": "AI 发展",
        "en": "AI DEVELOPMENT",
        "core": "当期选题等待原站发布后补充。"
      },
      {
        "id": "semi",
        "num": "02",
        "name": "半导体",
        "en": "SEMICONDUCTORS",
        "core": "英伟达提出芯片管理方案。"
      },
      {
        "id": "fin",
        "num": "03",
        "name": "世界金融市场",
        "en": "GLOBAL MARKETS",
        "core": "美股当日收低。"
      },
      {
        "id": "opt",
        "num": "04",
        "name": "超快光学",
        "en": "ULTRAFAST OPTICS",
        "core": "当期选题等待原站发布后补充。"
      }
    ],
    "researchNotes": {
      "peem": "本期三篇选读涉及干涉时间分辨成像、各向异性近场及近场成像评述，在线日期为 2026 年 1 月至 6 月。",
      "solar": "空间光伏选读包括综述与模拟研究，器件栏目聚焦钙钛矿／有机叠层。部分论文首次在线时间为 2025 年。"
    },
    "cover": [
      "PEEM 观察近场演化，钙钛矿叠层关注界面与稳定性",
      "原站当期暂未发布，先刊已核实的新闻与研究。",
      "peem-vortex",
      "solar-supermolecular",
      "stock-selloff"
    ],
    "signals": [
      {
        "title": "空间应用需比较完整器件",
        "text": "空间叠层评估涉及子电池、互连和轨道条件。",
        "refs": [
          "space-array-review"
        ]
      }
    ],
    "trends": [
      {
        "title": "光学近场的时间分辨测量",
        "basis": "时间分辨 PEEM 为局域场提供空间和时间信息。",
        "counter": "泵浦探测重叠与时间分辨率限制可解析的动力学。",
        "watch": "跟踪脉宽、时间零点和空间校准。",
        "refs": [
          "peem-moocl",
          "peem-vortex"
        ]
      }
    ],
    "disclaimer": "原站当期尚未发布，本期先刊已核实内容，晚间复查。"
  },
  "2026-12-12": {
    "cutoff": "09:03",
    "tzLabel": "北京时间（UTC+8）",
    "referencePending": true,
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "name": "AI 发展",
        "en": "AI DEVELOPMENT",
        "core": "跟进 AI 保障措施的立法讨论。"
      },
      {
        "id": "semi",
        "num": "02",
        "name": "半导体",
        "en": "SEMICONDUCTORS",
        "core": "当期选题等待原站发布后补充。"
      },
      {
        "id": "fin",
        "num": "03",
        "name": "世界金融市场",
        "en": "GLOBAL MARKETS",
        "core": "美股在前日大幅下跌后趋稳。"
      },
      {
        "id": "opt",
        "num": "04",
        "name": "超快光学",
        "en": "ULTRAFAST OPTICS",
        "core": "反铁磁序的激光激发动力学受到关注。"
      }
    ],
    "researchNotes": {
      "peem": "本期选读工作态铁电器件成像、表面电子发射及二维材料 PEEM 评述，部分论文于 2025 年在线。",
      "solar": "太空光伏本期收录三篇模拟或理论研究；器件与模组关注涂布、成膜及微型模组。"
    },
    "cover": [
      "工作态 PEEM 与钙钛矿薄膜如何关联器件表现？",
      "原站当期尚未发布，先刊已核实内容。",
      "peem-ferro",
      "solar-slot-die",
      "market-friday"
    ],
    "signals": [
      {
        "title": "太空光伏需结合粒子条件",
        "text": "模拟研究依赖辐照谱和缺陷参数，应与具体地面实验对照。",
        "refs": [
          "space-proton-model",
          "space-tin-model"
        ]
      }
    ],
    "trends": [
      {
        "title": "器件放大与成膜控制",
        "basis": "狭缝涂布和自动化平台都关注薄膜形成。",
        "counter": "环境波动及面积扩大可能改变薄膜均匀性。",
        "watch": "对照涂布条件、面积和器件稳定性。",
        "refs": [
          "solar-slot-die",
          "solar-robot"
        ]
      }
    ],
    "disclaimer": "原站当期暂未发布，已核实内容先行刊登，晚间复查。"
  },
  "2026-12-13": {
    "cutoff": "17:58",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "name": "AI 发展",
        "en": "AI DEVELOPMENT",
        "core": "模型发布加速，自动化研发的安全评估也在变化。"
      },
      {
        "id": "semi",
        "num": "02",
        "name": "半导体",
        "en": "SEMICONDUCTORS",
        "core": "区域云设备租赁、封装扩产与消费存储需求出现不同走向。"
      },
      {
        "id": "fin",
        "num": "03",
        "name": "世界金融市场",
        "en": "GLOBAL MARKETS",
        "core": "周五油价回落，航空股走强，标普全周仍下跌。"
      },
      {
        "id": "opt",
        "num": "04",
        "name": "超快光学",
        "en": "ULTRAFAST OPTICS",
        "core": "从氙荧光流场成像到时间晶体理论与腔内涡旋光源。"
      }
    ],
    "researchNotes": {
      "peem": "三篇 PEEM 选读介绍磁对比、同步辐射能量扫描和二维磁性薄片，均于 2025 年在线发表。",
      "solar": "太空光伏选读涵盖质子防护实验与轨道环境模拟；器件栏目关注结晶、界面和叠层。"
    },
    "cover": [
      "模型迭代提速，飞秒成像捕捉湍流混合",
      "本期还关注存储需求、原油与航空股，以及 PEEM 磁成像和钙钛矿光伏的辐照防护。",
      "ai-research-pace",
      "o1",
      "peem-dark",
      "space-barrier"
    ],
    "signals": [
      {
        "text": "Astra 扩展了视频处理能力，Anthropic 则调整风险评级。部署前需同时复测任务效果和安全边界。",
        "refs": [
          "ai1",
          "ai2"
        ],
        "title": "模型更新带来新的验收问题"
      },
      {
        "text": "出租算力设备可能延长回款周期，封装扩产需要先行投入，消费存储厂商则需控制库存。",
        "refs": [
          "s1",
          "s3",
          "s4"
        ],
        "title": "芯片企业面临不同的资金需求"
      },
      {
        "text": "周五航空股受益于燃料成本下降预期，但标普和黄金的周度表现仍偏弱。",
        "refs": [
          "f1",
          "f2",
          "f3"
        ],
        "title": "油价下跌提振航空股"
      },
      {
        "title": "空间器件的辐照防护需要分辨作用机制",
        "text": "质子屏蔽和辐照后阻隔层防挥发作用发生在不同环节。",
        "refs": [
          "space-barrier",
          "space-mitigation"
        ]
      }
    ],
    "trends": [
      {
        "title": "企业如何跟上模型更新",
        "basis": "新版本扩展应用范围，安全评估也随之调整。",
        "refs": [
          "ai1",
          "ai2"
        ],
        "counter": "客户若延后迁移，频繁发布未必带来收入增长。",
        "watch": "关注迁移率、客户复测和风险报告。"
      },
      {
        "title": "算力设备的所有权可能变化",
        "basis": "英伟达研究租赁模式，英特尔推进封装产能建设。",
        "refs": [
          "s1",
          "s4"
        ],
        "counter": "租赁若仅面向少数客户，采购仍将占主导。",
        "watch": "核对合同、出口许可和封装交付量。"
      },
      {
        "title": "存储市场需分开看需求与专利风险",
        "basis": "消费级 NAND 增长承压，部分存储产品又进入专利调查程序。",
        "refs": [
          "s2",
          "s3"
        ],
        "counter": "企业客户订单可能弥补消费端缺口。",
        "watch": "跟踪库存、季度合约价和调查范围。"
      },
      {
        "title": "收益率变化影响不同资产",
        "basis": "股市和黄金周五回升，比特币仍有延续周跌势的可能。",
        "refs": [
          "f1",
          "f3",
          "f4"
        ],
        "counter": "若美债收益率继续下降，市场风险偏好可能回升。",
        "watch": "比较周线收盘、通胀读数与美债走势。"
      },
      {
        "title": "超快光学研究动态过程",
        "basis": "氙荧光实验逐帧记录混合过程，时间晶体模型预测扰动后的瞬态响应。",
        "refs": [
          "o1",
          "o2"
        ],
        "counter": "前者仅据公开摘要，后者仍待实验检验。",
        "watch": "关注全文数据、独立复现与噪声影响。"
      },
      {
        "title": "从磁对比图像到材料解释",
        "basis": "紫外 PEEM 和同步辐射 XAS-PEEM 分别提供磁对比和能量选择。",
        "counter": "成像条件与材料的磁各向异性会改变图像反差。",
        "watch": "结合偏振、光子能量扫描和磁畴方向解释。",
        "refs": [
          "peem-dark",
          "peem-ssrf"
        ]
      }
    ],
    "disclaimer": "新闻选题及来源参考 Showinway 12 月 13 日简报。超快光学依据预刊公开摘要，研究选读标注实际发表日期。分析为编者判断。",
    "showinway": true
  },
  "2026-12-14": {
    "cutoff": "18:02",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "name": "AI 发展",
        "en": "AI DEVELOPMENT",
        "core": "Azure 服务中断引发可靠性讨论，模型发布和数学证明面临不同的验证要求。"
      },
      {
        "id": "semi",
        "num": "02",
        "name": "半导体",
        "en": "SEMICONDUCTORS",
        "core": "NAND 价格承压，HBM 量产、硬盘订单和海外制造成本各有变化。"
      },
      {
        "id": "fin",
        "num": "03",
        "name": "世界金融市场",
        "en": "GLOBAL MARKETS",
        "core": "关注午间 A 股、央行净投放和以芯片作担保的融资。"
      },
      {
        "id": "opt",
        "num": "04",
        "name": "超快光学",
        "en": "ULTRAFAST OPTICS",
        "core": "四篇预刊涉及可调光源、混沌光频梳、悬浮传感与双波长输出。"
      }
    ],
    "researchNotes": {
      "peem": "三篇近期选读关注磁结构寿命、光伏吸收层及 MXene 化学成像，另补录 8 月和 6 月的两项外场调控实验。",
      "solar": "太空光伏比较热循环、质子辐照与叠层电流匹配。器件栏另补录一项 64 cm² 模组损耗成像实验。"
    },
    "cover": [
      "Azure 多地服务中断，AI 芯片融资规模扩大",
      "本期还关注存储市场分化、光纤激光器调谐，以及 PEEM 如何揭示光伏材料表面的变化。",
      "ai1",
      "f2",
      "o1",
      "peem-kesterite"
    ],
    "signals": [
      {
        "title": "云服务故障与模型发布如何把关",
        "text": "Azure 中断暴露出多地服务共享组件的风险，Anthropic 则解释了公司如何判断模型能否发布。",
        "refs": [
          "ai1",
          "ai2"
        ]
      },
      {
        "title": "闪存价格与高带宽内存良率分化",
        "text": "NAND 合约价承压，设计技术出口政策仍有变数，长鑫 HBM3E 则进入量产阶段。",
        "refs": [
          "s1",
          "s2",
          "s3"
        ]
      },
      {
        "title": "芯片融资要看租约覆盖",
        "text": "A 股午间多数个股上涨，但芯片抵押贷款的偿付取决于租金和设备价值。",
        "refs": [
          "f1",
          "f2"
        ]
      },
      {
        "refs": [
          "space-cycle",
          "space-current"
        ],
        "title": "热循环试验要看测量对象",
        "text": "衍射扫描记录晶体结构，器件循环测量输出功率。两者覆盖的温区不同，解读时需要分开。"
      },
      {
        "refs": [
          "solar-map",
          "solar-organic"
        ],
        "title": "单结放大后，互连也会损失功率",
        "text": "顶电池结晶优化能提高单结电压，模组还需要测量各子电池之间的电阻损耗。"
      }
    ],
    "trends": [
      {
        "title": "云服务能否承受共享组件故障",
        "basis": "Azure 多地受影响，华为也提到算力设备供给约束，服务恢复需要软件与硬件两方面的准备。",
        "refs": [
          "ai1",
          "s5"
        ],
        "counter": "如果故障源于一次变更且可快速回滚，客户可能只调整发布流程。",
        "watch": "跟进微软故障报告、异地恢复演练与多云采购。"
      },
      {
        "title": "模型验证需要多种证据",
        "basis": "实验室讨论发布门槛，数学手稿面临外部评审，用户反馈则揭示使用中的依赖问题。",
        "refs": [
          "ai2",
          "ai3",
          "ai5"
        ],
        "counter": "形式验证通过后，可读性和实际使用风险仍可能推迟采用。",
        "watch": "观察同行评议、Lean 验证范围与产品依赖调查。"
      },
      {
        "title": "不同存储产品的需求走势拉开",
        "basis": "NAND 价格面临下调，设计授权存在不确定性，希捷则已获得四个季度的订单。",
        "refs": [
          "s1",
          "s3",
          "s4"
        ],
        "counter": "企业级采购可能消化部分消费市场的库存压力。",
        "watch": "对照一季度合约价、长江存储扩产与正式政策。"
      },
      {
        "title": "芯片租赁能否覆盖债务",
        "basis": "芯片担保融资扩大，智能体调用量与 HBM 供给影响设备使用率和残值。",
        "refs": [
          "f2",
          "ai4",
          "s2"
        ],
        "counter": "若推理需求快速增加，设备续租率可能好于预期。",
        "watch": "跟踪租约期限、残值担保与信用利差。"
      },
      {
        "title": "光源和传感器向小型测量系统集成",
        "basis": "光栅调谐、随机频梳和双波长输出扩展光源选择，双光纤光阱展示了芯片集成方案。",
        "refs": [
          "o1",
          "o2",
          "o3",
          "o4"
        ],
        "counter": "四项结果尚处预刊阶段，长期性能还需复核。",
        "watch": "对照正式发表数据、第三方复现、输出功率与稳定性。"
      },
      {
        "basis": "电压可以切换磁畴构型，聚磁器可以在样品局部放大磁场。",
        "watch": "比较多次循环中相同位置的磁畴变化，并校准样品处的实际磁场。",
        "title": "PEEM 实验从观察磁畴延伸到控制局部磁态",
        "counter": "样品应变和局部场分布会改变切换条件。",
        "refs": [
          "peem-voltage",
          "peem-flux"
        ]
      },
      {
        "basis": "低温实验观察到子电池发光耦合的迹象，计算给出了不同光学条件下的效率差异。",
        "watch": "结合温度扫描、发光和量子效率测量检验模型。",
        "title": "叠层电池的发光也参与电流匹配",
        "counter": "如果发射效率较低或两结电流已接近匹配，收益可能有限。",
        "refs": [
          "space-current",
          "solar-balance"
        ]
      }
    ],
    "disclaimer": "新闻选题参考 Showinway 12 月 14 日简报。部分报道据公开导语、周报及补充报道整理，具名观点均为转述。光学预刊依据公开摘要，研究选读按实际在线日期标注。",
    "showinway": true
  },
  "2026-12-15": {
    "cutoff": "21:41",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "name": "AI 发展",
        "en": "AI DEVELOPMENT",
        "core": "云业务增长带来资金需求，智能体开始参与日程安排和消费决策。"
      },
      {
        "id": "semi",
        "num": "02",
        "name": "半导体",
        "en": "SEMICONDUCTORS",
        "core": "日本后段工厂、NAND 投片量与离子注入设备的三项动向仍待落实。"
      },
      {
        "id": "fin",
        "num": "03",
        "name": "世界金融市场",
        "en": "GLOBAL MARKETS",
        "core": "美股周一回落，亚洲市场盘中走弱，国内逆回购需区分期限。"
      },
      {
        "id": "opt",
        "num": "04",
        "name": "超快光学",
        "en": "ULTRAFAST OPTICS",
        "core": "观察混合拉曼光谱的时间门、孤子压缩的失配阈值及多时间尺度成像。"
      }
    ],
    "researchNotes": {
      "solar": "太空光伏补录 5 月至 7 月的地面实验和模拟。器件与模组关注有机叠层的温度响应、宽带隙单结和大面积互连。",
      "peem": "本期回顾 2026 年 2 月至 6 月的三篇实验论文，比较近常压、双光子与动量选择成像。"
    },
    "cover": [
      "甲骨文提前交付数据中心，云收入与资本开支同步增长",
      "本期还关注存储厂商的扩产计划、混合拉曼光谱测温，以及银电极迁移和光伏辐照研究。",
      "ai1",
      "s2",
      "o1",
      "peem-ag",
      "space-flux"
    ],
    "signals": [
      {
        "title": "云平台扩张要看回款速度",
        "text": "甲骨文云收入同比增长八成，但建设支出提前使当季自由现金流转负。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "韩国股市盘中跌幅大于日本",
        "text": "美股收跌后，日韩股市盘中均走弱。判断行业影响要比较同期行业权重与个股表现。",
        "refs": [
          "f1",
          "fin-us-close"
        ]
      },
      {
        "title": "光谱拟合要保留门控参数",
        "text": "对氧组分比进行定量时，记录不同门延迟下的背景和有效信号，才能比较拟合结果。",
        "refs": [
          "o1"
        ]
      },
      {
        "refs": [
          "space-flux",
          "space-model"
        ],
        "text": "实验显示质子通量会影响损伤程度，模拟则提示粒子能量也会改变能量沉积。比较试验时需要同时列出能量、通量和累计注量。",
        "title": "辐照测试还要记录粒子到达的快慢"
      },
      {
        "refs": [
          "solar-temperature"
        ],
        "text": "两种电池的温度系数方向相反，串联后输出功率的变化有所减缓。",
        "title": "单结器件和串联系统的温度响应有差别"
      }
    ],
    "trends": [
      {
        "title": "基础设施扩张与付款节奏",
        "basis": "甲骨文提前交付使支出前移，存储厂商的海外后段项目尚在讨论。",
        "counter": "若客户加快付款，云厂商需要外部融资的时间可能缩短。",
        "watch": "比较经营现金流与资本支出，并跟踪建厂预算何时落实。",
        "refs": [
          "ai1",
          "s1"
        ]
      },
      {
        "title": "智能体从提供信息走向执行任务",
        "basis": "Gemini 与 Skydive 可代办部分事务，零售商也记录到更多 AI 相关访问和订单。",
        "counter": "消费者可能仅用 AI 比价，最终仍然自己选购。",
        "watch": "跟踪同一商家的下单率、退货率和人工纠错次数。",
        "refs": [
          "ai2",
          "ai3",
          "ai5"
        ]
      },
      {
        "title": "存储厂商如何分配投资",
        "basis": "海外后段生产和本土设备验证正在评估，三星据报对扩大 NAND 晶圆产能持谨慎态度。",
        "counter": "消费电子订单回升可能改变扩产安排。",
        "watch": "关注预算批准、设备验收以及按比特计算的实际出货量。",
        "refs": [
          "s1",
          "s2",
          "s3"
        ]
      },
      {
        "title": "跨时间尺度测量需要独立标定",
        "basis": "拉曼光谱用时间门筛选信号，转移成像通过扫频序列设定帧间隔。",
        "counter": "缩短采集窗口也会降低有效信号强度。",
        "watch": "比较门延迟扫描、相邻帧串扰与重复测量误差。",
        "refs": [
          "o1",
          "o3"
        ]
      },
      {
        "counter": "光电子产额也受局部电场、激发条件和电子收集范围影响，仅靠亮暗难以确定来源。",
        "basis": "银电极实验用局部光电子能谱辅助判断化学变化，二硫化钨实验用动量选择分辨晶畴。",
        "refs": [
          "peem-ag",
          "peem-ws2"
        ],
        "watch": "比较同一区域的能谱、动量选择图和常规图像，核对反差是否随选择条件变化。",
        "title": "PEEM 如何区分形貌相似的区域"
      }
    ],
    "disclaimer": "新闻选题参考 Showinway 12 月 15 日简报。半导体计划均据媒体转述，光学研究依据期刊预刊摘要，具名观点为转述。研究选读按实际在线发表日期标注。",
    "showinway": true
  },
  "2026-12-16": {
    "cutoff": "11:41",
    "tzLabel": "北京时间（UTC+8）",
    "referencePending": true,
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "name": "AI 发展",
        "en": "AI DEVELOPMENT",
        "core": "企业 AI 使用差距扩大，音乐生成工具开始支持分轨修改。"
      },
      {
        "id": "semi",
        "num": "02",
        "name": "半导体",
        "en": "SEMICONDUCTORS",
        "core": "关注封装键合设备和移动存储的进展。"
      },
      {
        "id": "fin",
        "num": "03",
        "name": "世界金融市场",
        "en": "GLOBAL MARKETS",
        "core": "美股收跌，国内关注隔夜逆回购和人民币中间价。"
      },
      {
        "id": "opt",
        "num": "04",
        "name": "超快光学",
        "en": "ULTRAFAST OPTICS",
        "core": "显微焦点脉冲表征、光电子同步和飞秒光栅测温。"
      }
    ],
    "researchNotes": {
      "peem": "四篇研究覆盖磁畴、石墨电子发射、亚飞秒近场和低温仪器设计。",
      "solar": "太空光伏从地影降温、分子退化和重离子实验切入。器件与模组比较两种硅叠层电池及 96 cm² 模组。"
    },
    "cover": [
      "用 PEEM 读出磁畴和近场，追踪低轨电池进入地影后的应力",
      "本期还比较显微焦点的脉冲表征与光电子计时，并关注从单结电池到大面积模组的效率变化。",
      "peem-oxide",
      "peem-spiral",
      "space-eclipse",
      "opt-phase"
    ],
    "signals": [
      {
        "title": "测量磁畴时也要核对电阻变化",
        "text": "在模型氧化物薄膜中，磁畴变化不足以解释电流增强。需要将磁畴图和磁阻数据对照。",
        "refs": [
          "peem-oxide"
        ]
      },
      {
        "title": "低轨热循环应覆盖降温段",
        "text": "模型提示，进入地影后传输层和电极附近可能出现局部应变能峰值。",
        "refs": [
          "space-eclipse"
        ]
      },
      {
        "title": "同样运行千小时，测试条件有何差别？",
        "text": "一组器件在 85 °C 下跟踪最大功率点，另一组约 50 °C 下固定电压。比较保持率前还要核对面积和初始输出。",
        "refs": [
          "solar-yb",
          "solar-contact"
        ]
      }
    ],
    "trends": [
      {
        "title": "从光源到探测器分别校准时间响应",
        "basis": "显微焦点测量能反映光路色散，光电子实验则揭示外触发抖动可能进入到达时间分布。",
        "counter": "优化单个同步通道后，样品处的脉冲展宽仍可能限制测量。",
        "watch": "同时记录焦点脉冲、互相关及完整探测系统的响应。",
        "refs": [
          "opt-phase",
          "opt-timing"
        ]
      },
      {
        "title": "从局部电流分布追踪模组放大损失",
        "watch": "在同批样品上比较局部电流图、发光图与串联子电池输出，定位限制整片功率的区域。",
        "basis": "蒸镀接触层改善了局部电流均匀性，另一项研究通过发光成像检查富碘化铅区域。",
        "refs": [
          "solar-contact",
          "solar-module96"
        ],
        "counter": "两项实验的器件结构与面积不同，局部均匀性也无法单独解释互连和封装损耗。"
      }
    ],
    "disclaimer": "本期由本站独立采编，研究日期按在线记录标注。文中区分实测结果、数值模拟和仪器设计值。"
  },
  "2026-12-17": {
    "referencePending": true,
    "cutoff": "09:08",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "name": "AI 发展",
        "en": "AI DEVELOPMENT",
        "core": "实时对话模型、就业追踪和防御工具的开放范围。"
      },
      {
        "id": "semi",
        "num": "02",
        "name": "半导体",
        "en": "SEMICONDUCTORS",
        "core": "美光与苹果扩大采购合作，台积电海外布局与存储现货价格受到关注。"
      },
      {
        "id": "fin",
        "num": "03",
        "name": "世界金融市场",
        "en": "GLOBAL MARKETS",
        "core": "美股反弹，金银期货走低，美国零售额环比持平。"
      },
      {
        "id": "opt",
        "num": "04",
        "name": "超快光学",
        "en": "ULTRAFAST OPTICS",
        "core": "相干振动、电荷分离和飞秒激光材料加工。"
      }
    ],
    "cover": [
      "从相干振动到电荷分离，如何捕捉分子变形的瞬间？",
      "本期还关注四光子 PEEM 的近场增强、超薄叠层电池的空间辐照表现，以及美光与苹果的存储合作。",
      "opt-ivs",
      "peem-q",
      "space-geo",
      "semi-micron"
    ],
    "researchNotes": {
      "peem": "近三个月可核验且未刊的直接相关研究不足，回溯至 9 月上旬，选读静电畴、催化表面和飞秒近场三项实验。",
      "solar": "空间选读区分器件、薄膜及添加剂筛选，器件栏比较 65 cm² 模组、有机叠层和硅叠层。"
    },
    "signals": [
      {
        "title": "非线性信号峰值取决于激发条件",
        "text": "在 100 fs 激发下，光电子产额随腔品质因子先升后降，比较实验时需要同时记录脉宽。",
        "refs": [
          "peem-q"
        ]
      },
      {
        "title": "对照辐照结果要先看测量对象",
        "text": "功率、薄膜吸收和金属铅比例分别反映不同层面的变化。",
        "refs": [
          "space-geo",
          "space-mapbi",
          "space-additive"
        ]
      },
      {
        "title": "存储采购与现货行情分化",
        "text": "长期采购承诺扩大之际，部分 DRAM 现货报价仍在下降。",
        "refs": [
          "semi-micron",
          "semi-memory"
        ]
      }
    ],
    "trends": [
      {
        "title": "从单结效率走向模组可靠性",
        "basis": "组氨酸研究比较单结和模组，硅叠层研究报告冷热循环后的性能。",
        "counter": "恒温热应力与反复冷热循环对应的失效路径可能不同。",
        "watch": "对比认证面积、封装条件和工作点跟踪时间。",
        "refs": [
          "solar-his",
          "solar-aza"
        ]
      },
      {
        "title": "不同时间尺度的光谱需要交叉验证",
        "basis": "分子振动和电荷分离可通过两类光谱追踪，纳米颗粒冷却还受界面影响。",
        "counter": "不同材料的振动与热响应可能重叠，单一时间常数难以区分机制。",
        "watch": "比较激发强度依赖和不同探测波段的响应。",
        "refs": [
          "opt-ivs",
          "opt-heat"
        ]
      }
    ],
    "disclaimer": "本期独立采编。空间辐照等效时间为地面试验条件，不能直接当作在轨寿命。PEEM 选读为 9 月上旬补录。"
  },
  "2026-12-18": {
    "referencePending": true,
    "cutoff": "09:04",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "name": "AI 发展",
        "en": "AI DEVELOPMENT",
        "core": "AI 资助计划进入实验验证，交通配时与金融问答扩大应用。"
      },
      {
        "id": "semi",
        "num": "02",
        "name": "半导体",
        "en": "SEMICONDUCTORS",
        "core": "美光发布季报，低功耗存储与磷化铟供应出现新动向。"
      },
      {
        "id": "fin",
        "num": "03",
        "name": "世界金融市场",
        "en": "GLOBAL MARKETS",
        "core": "美股和油价走高，美国初请失业救济人数回落。"
      },
      {
        "id": "opt",
        "num": "04",
        "name": "超快光学",
        "en": "ULTRAFAST OPTICS",
        "core": "钙钛矿偏振切换、飞秒激光放大和碱基对弛豫。"
      }
    ],
    "cover": [
      "用 PEEM 比较钙钛矿晶粒光照前后的变化",
      "本期还关注准二维纳米片的皮秒偏振切换、空间电池的温度循环和美光季度业绩。",
      "peem-grain",
      "opt-switch",
      "space-am0",
      "semi-micron"
    ],
    "researchNotes": {
      "peem": "近三个月内筛得两篇未刊且可核验的相关论文，另补录 8 月 24 日的光催化成像实验。",
      "solar": "近期未重复的空间研究不足，补录 7 至 9 月的辐照和 AM0 测试。器件栏覆盖倒置单结、硅叠层与印刷模组。"
    },
    "signals": [
      {
        "title": "归一化改变图谱的读法",
        "text": "比较晶粒的带隙内态时，需要同时保留价带峰强和原始计数。",
        "refs": [
          "peem-grain"
        ]
      },
      {
        "title": "明暗顺序影响效率保持率",
        "text": "累计光照相同也可能得到不同结果，宽带隙电池在暗态恢复的时间值得单独记录。",
        "refs": [
          "space-cadence",
          "space-am0"
        ]
      },
      {
        "title": "区分交易时点与业绩披露",
        "text": "美光股价在业绩发布前上涨，盘后公布的收入应与此前预期对照。",
        "refs": [
          "fin-us",
          "semi-micron"
        ]
      }
    ],
    "trends": [
      {
        "title": "局部成分与电子态需要同一区域的证据",
        "basis": "晶粒光电子谱、解理面终止层和两相界面的研究都依赖空间定位。",
        "counter": "测量深度与能量窗口不同，邻近区域的信号也可能重叠。",
        "watch": "保存扫描位置、能量窗口和光照历史，比较重复测量。",
        "refs": [
          "peem-grain",
          "peem-termination",
          "peem-titania"
        ]
      },
      {
        "title": "空间试验逐步纳入器件运行过程",
        "basis": "质子辐照提供电流损失信息，带负载温度循环又显示两结的不同限制。",
        "counter": "地面单项实验不能完整反映轨道环境。",
        "watch": "核对注量、覆盖层、温度范围和最大功率点跟踪条件。",
        "refs": [
          "space-proton15",
          "space-am0"
        ]
      }
    ],
    "disclaimer": "本期独立采编。研究选读标明在线日期，地面试验与模型结果均按各自条件解读。"
  },
  "2026-12-19": {
    "referencePending": true,
    "cutoff": "09:06",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "name": "AI 发展",
        "en": "AI DEVELOPMENT",
        "core": "模型推理成本、旧芯片利用与浮式数据中心试验。"
      },
      {
        "id": "semi",
        "num": "02",
        "name": "半导体",
        "en": "SEMICONDUCTORS",
        "core": "关注深沟槽隔离、定制存储和电容扩产计划。"
      },
      {
        "id": "fin",
        "num": "03",
        "name": "世界金融市场",
        "en": "GLOBAL MARKETS",
        "core": "美股继续反弹，日本央行加息，国际油价分化。"
      },
      {
        "id": "opt",
        "num": "04",
        "name": "超快光学",
        "en": "ULTRAFAST OPTICS",
        "core": "泵浦能量如何改变瞬态信号，以及锁模结构的取舍。"
      }
    ],
    "cover": [
      "改变泵浦能量后，载流子寿命还可直接比较吗？",
      "从砷化铟的长短时间分量到锑掺杂锗的透射反号，本期还关注空间电池热循环后的带载表现。",
      "opt-inas",
      "opt-ge",
      "space-run"
    ],
    "researchNotes": {
      "peem": "近三个月可核验且未刊的论文不足，回溯至 7 月底至 9 月上旬。包括一篇涉及 TR-PEEM 的方法综述和三篇研究。",
      "solar": "空间方向收录 12 月的极端热循环研究，近三个月去重后不足，补录 9 月近空间飞行和 8 月低轨模拟。器件与模组三篇均于 12 月 18 日上线。"
    },
    "signals": [
      {
        "title": "激发条件能改变可见的弛豫通道",
        "text": "砷化铟实验在相同探测窗口改变激发能量后，慢复合分量被更快的过程掩盖。",
        "refs": [
          "opt-inas"
        ]
      },
      {
        "title": "热循环结束后还要复测工作状态",
        "text": "宽带隙电池在重新光照和提取电荷后，潜在损伤可能进一步显现。",
        "refs": [
          "space-run"
        ]
      },
      {
        "title": "高带宽内存与消费闪存的节奏分化",
        "text": "美光推进定制 HBM 项目，同时提示部分消费 NAND 库存偏高。",
        "refs": [
          "semi-hbm"
        ]
      }
    ],
    "trends": [
      {
        "title": "超快实验开始区分激发与观测条件",
        "basis": "砷化铟的拟合时间和掺锑锗的信号符号都随激发改变。",
        "counter": "简并实验同时改变泵浦与探测波长，无法仅凭信号反号锁定单一机制。",
        "watch": "对照固定探测能量下的激发扫描、吸收光子密度和表面态。",
        "refs": [
          "opt-inas",
          "opt-ge"
        ]
      },
      {
        "title": "空间光伏验证从单项效率扩展到运行过程",
        "basis": "高空飞行校准、明暗热循环与循环后带载复测提供不同证据。",
        "counter": "飞行高度、辐照和温度历程各不相同，三者无法直接换算寿命。",
        "watch": "同时追踪最大功率、暗态恢复时间和子电池电流。",
        "refs": [
          "space-run",
          "space-flight",
          "space-iodine"
        ]
      }
    ],
    "disclaimer": "本期由本站独立采编。论文按在线记录标注日期，计划项目和媒体转述均注明来源。"
  },
  "2026-12-20": {
    "referencePending": true,
    "cutoff": "09:08",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "name": "AI 发展",
        "en": "AI DEVELOPMENT",
        "core": "模型接入与科研监督同步推进，实验设计中的关键选择能否被复核？"
      },
      {
        "id": "semi",
        "num": "02",
        "name": "半导体",
        "en": "SEMICONDUCTORS",
        "core": "从玻璃通孔到 HBM 封装，分清技术样品、投资计划和实际产能。"
      },
      {
        "id": "fin",
        "num": "03",
        "name": "世界金融市场",
        "en": "GLOBAL MARKETS",
        "core": "欧洲股票反弹，黄金周线承压，英国零售量高于预期。"
      },
      {
        "id": "opt",
        "num": "04",
        "name": "超快光学",
        "en": "ULTRAFAST OPTICS",
        "core": "光子关联、水合电子和铜烧蚀分别展示了相关性、时间延迟和模型参数的作用。"
      }
    ],
    "cover": [
      "热循环如何改变钙钛矿晶相？",
      "从薄膜在不同温区的失效路径，到深空模型所需的低温参数，再看镍颗粒下方的氧化物如何改变还原过程。",
      "space-strain",
      "space-lunar",
      "peem-nickel"
    ],
    "researchNotes": {
      "peem": "近三个月内收录一篇原位 XPEEM 实验及两篇综述，分别关注镍颗粒氧化态、氧化亚铜晶面电荷与人工自旋冰。",
      "solar": "太空光伏收录四篇 12 月和 11 月上线的文章，区分地面实验和综述。器件与模组聚焦免掺杂传输层、柔性器件与硅叠层。"
    },
    "signals": [
      {
        "title": "载体下层也能改变颗粒状态",
        "text": "原位 XPEEM 发现，下层含氧化锆时，镍在还原和反应阶段仍会保留氧化组分。",
        "refs": [
          "peem-nickel"
        ]
      },
      {
        "title": "低温和高温下的失效路径不同",
        "text": "调整 MABr 用量可抑制低温 δ 相，却可能增加高温下生成 PbI₂ 的风险。",
        "refs": [
          "space-strain"
        ]
      },
      {
        "title": "高带宽内存需要两类产能配合",
        "text": "三星泰勒规划涉及底部逻辑裸片，美光马西项目聚焦堆叠封装。",
        "refs": [
          "semi-taylor",
          "semi-marcy"
        ]
      }
    ],
    "trends": [
      {
        "title": "评估空间电源需要记录温度历程",
        "basis": "热循环会改变晶相，恒温老化记录的是固定温度下的性能保持率。",
        "counter": "各研究的吸收层配方和样品尺度不同，不能直接比较寿命。",
        "watch": "关注同一封装模组在低温、升降温和持续带载下的功率变化。",
        "refs": [
          "space-strain",
          "space-cesium",
          "space-lunar"
        ]
      },
      {
        "title": "局域成像需要独立的光谱证据",
        "basis": "镍颗粒的价态由吸收谱判断，氧化亚铜晶面电荷迁移的解释结合了光电子能谱和光电压。",
        "counter": "局部强度也会随表面结构及发射条件改变。",
        "watch": "核对同一位置的能谱、参照区域和延时曲线。",
        "refs": [
          "peem-nickel",
          "peem-facets"
        ]
      }
    ],
    "disclaimer": "本站独立采编。论文按首次在线日期排列，综述与实验分别标注。市场行情保留来源时点，投资规划及发布预告仍可能调整。"
  },
  "2026-12-21": {
    "showinway": true,
    "cutoff": "09:10",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "比较高频任务成本时，要把并行调用、重试和人工返工都算进每次成功交付的费用。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "车规工艺从启动合作到批量交货，还要经过流片、可靠性验证与客户定点。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "贷款定价与银行中期资金供给分别观察。计算净投放还要从新操作量中扣除到期量。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "低单脉冲能量下的展宽有利于探索高重复频率光源后压缩。18 nJ 对应特定波长的展宽阈值，不能据此确定压缩实验的入射能量。"
      }
    ],
    "signals": [
      {
        "title": "默认模型影响高频任务的开销",
        "text": "Helium 进入默认入口，响应速度与任务完成率将共同决定使用成本。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "车规芯片导入更先进工艺",
        "text": "已量产的是 N7 和 N5 项目，N3A 对应下一阶段合作。",
        "refs": [
          "s1"
        ]
      },
      {
        "title": "报价和流动性分开观察",
        "text": "本周先看两期限贷款报价，再看中期借贷便利续做规模与到期量的差额。",
        "refs": [
          "f1"
        ]
      },
      {
        "title": "低能量展宽与脉冲压缩",
        "text": "判断后压缩能否复现，要同时核对泵浦波长、单脉冲能量和色散补偿。",
        "refs": [
          "o1"
        ]
      }
    ],
    "trends": [
      {
        "title": "默认模型影响高频任务的开销",
        "basis": "据第一财经 12 月 20 日报道，谷歌于北京时间 19 日推出 Helium，接替聊天窗口默认的 Hydrogen。同周更新还包括两款低延迟实时语音模型，以及支持局部修改歌词和乐器的 Lyria 4。",
        "counter": "遇到复杂请求时，切换大模型和反复重试会增加费用。",
        "watch": "用固定任务集跟踪成功率、最慢一组请求的耗时和总费用。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "车规芯片导入更先进工艺",
        "basis": "据网易科技报道，罗镇球 12 月 19 日在地平线技术生态大会上介绍，台积电与大陆汽车芯片企业的 N7、N5 合作项目已进入量产。双方拟于 2027 年陆续开展 N3A 合作，应用方向包括高级别自动驾驶与数字座舱。",
        "counter": "验证进度和合规要求都可能改变项目时间表。",
        "watch": "跟踪首次流片、车规认证及量产订单。",
        "refs": [
          "s1"
        ]
      },
      {
        "title": "报价和流动性分开观察",
        "basis": "中国证券报 20 日预告，12 月 21 日将发布新一期贷款市场报价利率，25 日有 4000 亿元中期借贷便利到期。新华财经汇总的央行数据显示，11 月末社会融资规模存量为 470.67 万亿元，同比增长 7%。本条按预告列示，未计入本月新报价或续做金额。",
        "counter": "即便贷款报价不变，跨年资金需求仍可能抬高短期拆借成本。",
        "watch": "对照一年期和五年期以上 LPR、MLF 净投放及 DR007。",
        "refs": [
          "f1"
        ]
      },
      {
        "title": "两侧界面都影响器件老化",
        "basis": "PNAI 改变埋底残余相，羟基化 C₆₀ 增强与氧化锡的结合。两项研究都提供了加速老化结果。",
        "counter": "温湿度和加载方式有别，不能用单个保持率给两种工艺排序。",
        "watch": "比较相同封装、相同温度和最大功率跟踪条件下的衰减曲线。",
        "refs": [
          "devices-pnai",
          "devices-covalent"
        ]
      }
    ],
    "researchNotes": {
      "peem": "近三个月跨期去重后收录两篇涉及 PEEM 的综述，另补 9 月 16 日的磁显微方法综述和 7 月 27 日的异质结 TR-PEEM 实验。",
      "solar": "空间方向近三个月去重后收录两篇应用相关论文，补录 9 月 6 日伽马辐照与 8 月 6 日低温实验。本期无新增在轨数据。器件与模组三篇于 12 月 19–21 日上线。"
    },
    "cover": [
      "钙钛矿电池的两侧界面，怎样经受热与湿的考验？",
      "一项研究处理埋底界面的残余碘化铅，另一项改进富勒烯与氧化锡的结合。本期还比较低温电压曲线，追踪车规芯片工艺进展。",
      "devices-pnai",
      "devices-covalent",
      "space-voltage",
      "s1"
    ],
    "disclaimer": "四栏新闻选题参考 Showinway 2026 年 12 月 21 日简报，由本站核对来源并撰写。研究栏目独立采编，综述和预印本均已标明。市场信息仅供参考。"
  },
  "2026-12-22": {
    "showinway": true,
    "cutoff": "09:00",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "未公开模型的提前访问价值取决于开放时间差和合同权限。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "关注两院表决之后的签署程序和盟友执行安排。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "欧美股指收涨，国内 LPR 与实际贷款定价需要分开观察。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "二氧化钒表面形貌可能延长极紫外测量中可见的振荡。"
      }
    ],
    "signals": [
      {
        "title": "企业可能单独采购模型的提前访问权",
        "text": "两家公司据报都向合作方提出过付费方案，实际合同条件仍待确认。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "出口管制立法推进至总统签署环节",
        "text": "两院先后表决，跨国设备供应仍取决于各方执行规则。",
        "refs": [
          "s1"
        ]
      },
      {
        "title": "贷款报价不变，实际融资成本仍可变化",
        "text": "12 月 LPR 延续上月水平，11 月新增企业贷款利率同比下降。两项数据的统计周期和口径不同。",
        "refs": [
          "f2"
        ]
      }
    ],
    "trends": [
      {
        "title": "企业可能单独采购模型的提前访问权",
        "basis": "Axios 援引知情人士称，OpenAI 正推进 Voyager 计划，其中包括尚未向公众和普通订阅用户开放的 GPT-Ada。报道还称，OpenAI 和 Anthropic 均向潜在合作方提出过付费使用未公开模型的方案。具体成交情况尚未获确认。",
        "counter": "若模型迅速面向公众开放，提前采购的价值就会缩小。",
        "watch": "跟踪公开发布日期、合同期限和使用限制。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "出口管制立法推进至总统签署环节",
        "basis": "美联社报道，美国参议院当地时间 12 月 20 日凌晨无异议通过三项法案，涉及先进 AI 芯片与半导体制造设备。其中 MATCH 要求联邦机构加强与盟友的协调。首篇报道时仍待众议院处理。北京时间 22 日 05:35，美联社后续报道确认众议院已通过相关法案，下一步送交总统签署。",
        "counter": "实施细则、豁免安排与各地执行时间差会改变实际覆盖范围。",
        "watch": "核对签署状态、生效日期、设备清单及盟友的配套规定。",
        "refs": [
          "s1"
        ]
      },
      {
        "title": "贷款报价不变，实际融资成本仍可变化",
        "basis": "12 月 21 日公布的一年期 LPR 为 3.0%，五年期以上为 3.5%。据中新社报道，11 月企业新发放本外币贷款加权平均利率约为 2.9%，比上年同期低约 20 个基点。",
        "counter": "若银行负债成本上升，贷款利率进一步下行的空间可能缩小。",
        "watch": "比较新增贷款加权平均利率、银行负债成本和净息差的变化。",
        "refs": [
          "f2"
        ]
      }
    ],
    "researchNotes": {
      "peem": "近三个月检索结果经跨期去重、排除预印本及仅在参考文献中提及 PEEM 的文章后不足。本期补录 8 月两篇综述、7 月两篇原始实验。",
      "solar": "近三个月空间方向可核实且未刊的文章不足，补录 9 月至 7 月的候选材料、AM0 模拟与低轨热冲击实验。器件与模组均于 12 月 20–21 日上线。"
    },
    "cover": [
      "宽带隙模组做到 105 cm²，界面怎样涂得均匀？",
      "毛细辅助涂布为自组装单分子层提供了放大方案。本期也关注太空光谱下的叠层厚度选择，以及极紫外探针如何看见二氧化钒中的声波。",
      "devices-sam",
      "space-amzero",
      "o1"
    ],
    "disclaimer": "四栏新闻选题参考 Showinway 2026 年 12 月 22 日简报，由本站核对并补充后续报道。研究栏目独立采编，论文标注上线日期。市场信息仅供参考。"
  },
  "2026-12-23": {
    "showinway": true,
    "cutoff": "09:06",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "缓存命中输入的价格大幅降低，长回答的成本仍取决于输出量。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "欧盟和荷兰对设备出口限制提出异议，后续关注许可范围。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "半导体股跌幅超过大盘，道指接近平收。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "局部电场可能改变膜层界面的吸收，预印本提出一种损伤机制。"
      }
    ],
    "signals": [
      {
        "title": "输出长度可能比缓存命中率更影响总费用",
        "text": "常规输入与输出单价相差四倍，缓存折扣只覆盖命中的输入部分。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "设备出口限制的执行范围仍有分歧",
        "text": "美国国会已完成表决，欧盟与荷兰对设备出口条款提出异议。",
        "refs": [
          "s1"
        ]
      },
      {
        "title": "半导体股跌幅明显大于大盘",
        "text": "费城半导体指数跌逾 4%，道指接近平收。",
        "refs": [
          "f1"
        ]
      }
    ],
    "trends": [
      {
        "title": "输出长度可能比缓存命中率更影响总费用",
        "basis": "月之暗面宣布将分批向 Kimi Work、Kimi Code、网页和移动端用户开放 K3.2 Flash。API 每百万 token 的常规输入价为 2 元，输出价为 8 元，命中缓存的输入按常规价格的 2% 收费。",
        "counter": "长文档反复使用且回答很短时，缓存仍能明显降低费用。",
        "watch": "按任务记录缓存命中量、生成长度、重试次数和单次成功成本。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "设备出口限制的执行范围仍有分歧",
        "basis": "美联社报道，继参议院通过后，美国众议院当地时间 21 日通过涉及芯片及制造设备出口的法案。新浪财经报道表决结果为 331 票赞成、0 票反对。欧盟和荷兰就限制设备销售的条款表达异议。",
        "counter": "若最终规则明确豁免部分产品，相关设备商的订单风险可能降低。",
        "watch": "跟踪正式文本、荷兰许可安排与设备商订单指引。",
        "refs": [
          "s1"
        ]
      },
      {
        "title": "半导体股跌幅明显大于大盘",
        "basis": "美东时间 22 日，纳指收于 24745.98 点，标普 500 跌 0.42% 至 7318.07 点，道指跌 0.04% 至 49781.23 点。据新浪财经，费城半导体指数和英伟达股价均跌逾 4%，标普全球评级将英伟达长期信用评级从 AA 下调至 AA-。",
        "counter": "若盈利预期保持稳定，板块与大盘的表现差距可能收窄。",
        "watch": "对照费城半导体指数与纳指走势，并跟踪分析师盈利预测调整。",
        "refs": [
          "f1"
        ]
      }
    ],
    "researchNotes": {
      "peem": "首篇为 12 月 21 日上线的 XPEEM 实验。近三个月内未重复且可核实的正式论文不足，补录 8 月和 7 月的探测方法、仪器与材料研究。",
      "solar": "前三篇为 10 月 5–9 日欧洲空间电源会议论文，12 月 18 日是 DOI 登记日，首次上线日未确认。近三个月可核实的未刊期刊论文不足，另补 8 月和 6 月的三篇期刊文章。器件与模组四篇均于 12 月 22 日上线。"
    },
    "cover": [
      "经历真空冷热循环，哪种电池能留下更多功率？",
      "富碘与混卤器件在 11 次循环后效率排序逆转。本期还关注全钙钛矿叠层的面积效应，以及 XPEEM 如何定位铱膜上的催化界面。",
      "space-vacuum",
      "devices-anchor",
      "peem-ir"
    ],
    "disclaimer": "新闻选题参考 Showinway 2026 年 12 月 23 日简报，由本站核对来源并撰写。研究栏目独立采编，会议论文日期口径见栏目说明。市场信息仅供参考。"
  },
  "2026-12-24": {
    "showinway": true,
    "cutoff": "09:09",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "单价不变时，读图错误和重试次数仍会影响实际成本。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "博通的工艺验证与三星的扩产评估处于不同阶段。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "美股三大指数反弹，美国核心 PCE 同比涨幅扩大。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "商用反射光栅可以调节单次采样的时间窗。"
      }
    ],
    "signals": [
      {
        "title": "模型单价持平，任务账单仍会变化",
        "text": "输出长度、工具调用和返工次数都会影响总用量。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "客户验证与扩产决策需分开跟踪",
        "text": "现有产线承担工艺验证，新增产线仍在评估。",
        "refs": [
          "s1"
        ]
      },
      {
        "title": "芯片股反弹，核心通胀同比仍在上行",
        "text": "费城半导体指数跑赢纳指，同时美国 11 月核心 PCE 同比涨幅扩大至 3.4%。",
        "refs": [
          "f1",
          "f2"
        ]
      }
    ],
    "trends": [
      {
        "title": "模型单价持平，任务账单仍会变化",
        "basis": "Anthropic 12 月 21 日宣布，claude.ai 免费用户默认使用 Sonnet 5.6。其每 token 价格与 Sonnet 5.5 相同，Opus 5.6 也沿用上代定价。公司称新版 Opus 在图表解读和空间理解上有所提升，尚待独立验证。",
        "counter": "若新版增加核查步骤，准确率提高也可能伴随更高的用量。",
        "watch": "跟踪图表读取准确率、重试率和每次成功任务的总费用。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "客户验证与扩产决策需分开跟踪",
        "basis": "据界面新闻报道，三星在韩国天安第五厂区已有一条面板级封装产线，博通正在验证面向下一代 AI 芯片的工艺。三星还在评估第二条线的盈利能力、规模和建设时间，双方尚未独立确认相关安排。",
        "counter": "若设备利用率和良率达不到目标，第二条线可能推迟。",
        "watch": "关注客户认证、设备订单及量产良率。",
        "refs": [
          "s1"
        ]
      },
      {
        "title": "芯片股反弹，核心通胀同比仍在上行",
        "basis": "美东时间周三收盘，道指涨 0.65%，报 50106.46 点。纳指涨 1.14%，报 25028.96 点。标普 500 涨 0.82%，报 7378.44 点。财联社报道，费城半导体指数涨 1.75%，英伟达涨 4.36%。 同期公布的 11 月核心 PCE 同比升幅较上月扩大 0.1 个百分点。",
        "counter": "如果市场继续上调利率预期，高估值股票仍可能承压。",
        "watch": "对照节后市场上涨家数、成交量和短期美债收益率。",
        "refs": [
          "f1",
          "f2"
        ]
      }
    ],
    "researchNotes": {
      "peem": "近三个月内可核实且未刊的正式论文不足，收录 10 月交错磁性综述，另补 6 月三项成像实验。",
      "solar": "空间方向近期未重复的研究不足，补录 6 月至 4 月的轨道建模和辐照实验。两篇 6 月文章按 OpenAlex 收录的出版日标注，出版商页面未能独立确认首次上线日。器件与模组五篇均于 12 月 23 日上线。"
    },
    "cover": [
      "锡铅电池表面氧化减轻后，发光寿命和效率如何变化？",
      "从白藜芦醇界面处理到双层氧化物阻挡碘离子，本期关注材料表征如何对应器件输出，也讨论单次太赫兹采样中的时间窗调节。",
      "devices-resv",
      "devices-zno",
      "o1"
    ],
    "disclaimer": "新闻选题参考 Showinway 2026 年 12 月 24 日简报，由本站核实来源并撰写。研究栏目独立采编，预印本及日期口径已标明。市场信息仅供参考。"
  },
  "2026-12-25": {
    "showinway": true,
    "cutoff": "09:08",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "评估自行部署的费用时，需把高峰负载和闲置时间一起计入。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "基金拨款和晶圆厂设备订单要分别跟踪。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "两项中期资金工具预计相抵，跨年短期利率仍需观察。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "五次谐波的相对增强和深紫外光源的绝对输出是两个指标。"
      }
    ],
    "signals": [
      {
        "title": "权重开放后，负载决定部署成本",
        "text": "开放权重使用户可以实测本地部署的吞吐量和资源占用。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "产业基金与建厂开支分开核算",
        "text": "董事会批准的是通过基金投资的计划，拨款将分季度进行。",
        "refs": [
          "s1"
        ]
      },
      {
        "title": "中期投放相抵，跨年资金价格仍可能波动",
        "text": "按预告测算，MLF 的净回笼额与买断式逆回购月内净投放额相同。",
        "refs": [
          "f1"
        ]
      }
    ],
    "trends": [
      {
        "title": "权重开放后，负载决定部署成本",
        "basis": "据 IT之家 12 月 23 日报道，智谱已在 Hugging Face 与 ModelScope 发布 GLM-5.4 权重。该模型采用 Loop Transformer 架构，11 月 23 日发布，12 月 2 日开放 API。",
        "counter": "若请求集中在少数时段，闲置设备可能抵消每次调用节省的费用。",
        "watch": "对照相同任务下的峰值显存、吞吐量和每次成功请求的总成本。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "产业基金与建厂开支分开核算",
        "basis": "据中央社转述监管披露和路透社报道，SK 海力士董事会 12 月 23 日批准投资计划，拟在 2027 年向人工智能和半导体领域投入 100 亿美元。公司计划按季度以现金拨款，并选聘外部资产管理机构。",
        "counter": "如果主要配置金融资产，设备订单短期内可能变化有限。",
        "watch": "关注管理人遴选、季度实际拨款与首批被投企业。",
        "refs": [
          "s1"
        ]
      },
      {
        "title": "中期投放相抵，跨年资金价格仍可能波动",
        "basis": "央行 12 月 24 日预告，25 日将开展 2000 亿元一年期中期借贷便利操作。扣除到期的 4000 亿元，按计划该工具净回笼 2000 亿元。财联社统计，12 月买断式逆回购已净投放 2000 亿元。",
        "counter": "如果跨年逆回购覆盖资金需求，短期利率上行压力可能减弱。",
        "watch": "核对实际操作量、14 天逆回购规模和 R007 与 DR007 的利差。",
        "refs": [
          "f1"
        ]
      }
    ],
    "researchNotes": {
      "peem": "近三个月检索结果经跨期去重和论文类型核对后不足，本期补录 7 月至 4 月的束线综述与三项实验。束线综述日期按 OpenAlex 收录记录标注。",
      "solar": "近三个月内未重复且可核实的空间光伏论文不足，补录 9 月、8 月和 6 月的三篇模拟研究，均无在轨实测。器件与模组收录 12 月 24 日上线的五篇文章及 12 月 17 日的卷对卷制造实验。"
    },
    "cover": [
      "光斑外 200 μm，为什么仍能看到自旋态转换？",
      "实时 PEEM 记录分子薄膜中激发与弛豫的空间差异。本期还比较单结和叠层电池的温度响应，并解读超表面深紫外五次谐波实验。",
      "peem-spinspot",
      "devices-temp",
      "o1"
    ],
    "disclaimer": "四栏新闻选题参考 Showinway 2026 年 12 月 25 日简报，由本站核实来源并撰写。研究栏目独立采编。金融操作按公告时点区分预告与结果。"
  },
  "2026-12-26": {
    "cutoff": "09:06",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "循环模型调整发布计划，开源工具尝试把三维场景变成可编辑代码。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "手机芯片封装调整散热路径，存储客户寻求更长期的供货安排。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "亚洲市场交投受假期影响，关注 A 股涨跌家数与东京通胀数据。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "从瞬态吸收、X 射线探测到延时扫描，区分测到的信号与论文提出的机制。"
      }
    ],
    "signals": [
      {
        "title": "延长供货期是采购方的要求",
        "text": "部分客户提出七年合同，实际锁定的供货量还取决于双方签约和最低采购条款。",
        "refs": [
          "semi-contract"
        ]
      },
      {
        "title": "电池效率要对照实际测试面积",
        "text": "8 cm 见方的刮涂薄膜被裁切后才用于制备器件，整膜和小器件的测试口径不同。",
        "refs": [
          "devices-ir"
        ]
      },
      {
        "title": "稳态发光和瞬态吸收提供互补信息",
        "text": "WS₂ 发光增强后，较厚的氮化硼间隔层仍允许超快空穴转移。",
        "refs": [
          "opt-spacer"
        ]
      }
    ],
    "trends": [
      {
        "title": "硬件交付受多个环节约束",
        "basis": "存储长约涉及未来芯片供应，沐曦则强调网卡、交换芯片和散热部件对整机交付的影响。",
        "counter": "延长协议未必增加年度采购量，零部件供应节奏也可能不同。",
        "watch": "核对实际签约量、配套部件交期与整机验收时间。",
        "refs": [
          "semi-contract",
          "semi-supply"
        ]
      },
      {
        "title": "在轨数据与加速试验要分别解读",
        "basis": "低轨任务记录了 44 天的实际运行表现，受控质子照射则比较表面处理的作用。",
        "counter": "两项实验采用不同器件与环境，保持率无法直接换算。",
        "watch": "对齐器件结构、累积注量、温度和恢复时间，再比较最大功率。",
        "refs": [
          "space-orbit",
          "space-cspbi"
        ]
      }
    ],
    "researchNotes": {
      "peem": "近三个月内可核实且未刊的正式论文不足，按首发时间补录 4 月和 3 月的三项实验，涵盖手性近场、铜卤薄膜和磁畴壁。",
      "solar": "空间方向近期论文跨期去重后不足，补录 3 月至 1 月的综述、低轨与地面实验。器件与模组三篇均于 12 月 24–25 日上线。"
    },
    "cover": [
      "隔开两层半导体，发光增强意味着电荷转移停止了吗？",
      "从三层氮化硼带来的发光变化，到微沟槽塑料电池的百伏输出，本期也回顾一项低轨光伏实验，区分实际测量窗口和卫星任务时长。",
      "opt-spacer",
      "devices-pet",
      "space-orbit"
    ],
    "disclaimer": "本站独立采编。新闻保留来源和报道时点，研究选读按正式上线日期标注。模型预告和采购意向以实际发布与签约为准。",
    "referencePending": true
  },
  "2026-12-27": {
    "cutoff": "09:05",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "从雨带位置预测到百万词元检索，模型指标需要对应具体任务。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "近存芯片完成点亮，DRAM 研究探索立体堆叠与无电容单元。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "央行关注债市交易，多部门讨论中长期资金入市安排，国际油市进入假期。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "双分量测量追踪磁化转向，飞秒加工实验量化多脉冲累积效应。"
      }
    ],
    "signals": [
      {
        "title": "独立薄膜与完整器件给出不同信号",
        "text": "质子照射后，填充因子的相对降幅超过短路电流密度，界面输运值得单独检查。",
        "refs": [
          "space-impulse"
        ]
      },
      {
        "title": "存储单元向两个方向缩小",
        "text": "三星把更多单元堆到垂直方向，SK 海力士尝试省去独立电容。",
        "refs": [
          "semi-cell"
        ]
      },
      {
        "title": "气象模型保留多尺度位置特征",
        "text": "FastNet 的评估结果表明，预报误差还受训练方法影响，比较时应统一参评要素。",
        "refs": [
          "ai-weather"
        ]
      }
    ],
    "trends": [
      {
        "title": "空间光伏测试需要覆盖完整接触结构",
        "basis": "脉冲质子实验显示独立薄膜与整机表现不同，氧化镁缓冲层也改变了另一组器件的辐照后表现。",
        "counter": "两项实验的材料和辐照条件不同，不能横向比较寿命。",
        "watch": "关注相同注量下的封装对照、偏压和恢复时间。",
        "refs": [
          "space-impulse",
          "space-buffer"
        ]
      },
      {
        "title": "超快测量用多个观测量区分机制",
        "basis": "BiOI 研究同时追踪导带位置和曲率，磁化研究分别测量面内与面外分量。",
        "counter": "多通道测量仍受不同探测灵敏度与时间响应限制。",
        "watch": "关注各通道的时间零点标定和拟合不确定度。",
        "refs": [
          "peem-bioi",
          "opt-spin"
        ]
      }
    ],
    "researchNotes": {
      "peem": "近三个月可核实的新论文经跨期去重后不足三篇，本期回溯至 2026 年 2 月，选取三项直接采用 PEEM 的实验。",
      "solar": "太空光伏近三个月检得一篇未刊且可核实的论文，日期按 OpenAlex 收录的发表日列示，与 DOI 注册日一致。另补录 1 月综述和地面模拟实验。器件与模组收录 12 月 24 至 26 日的四篇论文。"
    },
    "cover": [
      "质子照射后，为什么薄膜看似完好，电池效率却下降了 32%？",
      "从独立薄膜到完整器件，阻抗谱揭示了界面电荷的变化。本期还关注纳米天线的手性切换和飞秒激发后的磁化转向。",
      "space-impulse",
      "peem-corner",
      "opt-spin"
    ],
    "disclaimer": "本站独立采编。新闻按来源发布时间列示，研究条目链接至原论文。市场信息仅供参考。",
    "referencePending": true
  },
  "2026-12-28": {
    "showinway": true,
    "cutoff": "09:05",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "播客平台调整音频访问规则，游戏用户收到模型训练数据政策通知。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "HBM4E 进入客户验证，消费电子价格仍受存储成本影响。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "美股迎来年末短交易周，韩国央行收窄前瞻指引。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "从强场离子计数到量子点自旋信号，如何区分测量响应与材料动力学？"
      }
    ],
    "signals": [
      {
        "title": "播客主动访问也受限",
        "text": "声湃同时限制爬虫与用户端请求，节目发现和收听入口随之缩小。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "新增产能何时改变存储价格",
        "text": "高盛的回落预测取决于新增供给能否追上数据中心的采购需求。",
        "refs": [
          "s1",
          "semi-s0"
        ]
      },
      {
        "title": "年末交易时间缩短",
        "text": "美联储纪要碰上假期，流动性偏低可能放大少量调仓造成的价格变化。",
        "refs": [
          "f1"
        ]
      }
    ],
    "trends": [
      {
        "title": "内容平台能否区分抓取与授权收听？",
        "basis": "声湃抽样中，带爬虫标识的音频请求远多于用户端请求，两类访问目前均受限制。",
        "counter": "如果平台能单独验证用户授权，主动收听入口可能恢复。",
        "watch": "比较授权规则改变前后的实际播放、转介流量和订阅增量。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "存储涨价向终端传导有时差",
        "basis": "高盛预计终端价格可能继续上涨至 2027 年底，产能增加后存储价格有望于 2028 年回落。",
        "counter": "若数据中心订单增速持续超过扩产速度，价格回落可能推迟。",
        "watch": "跟踪新增晶圆产能、各类存储合约价和终端库存。",
        "refs": [
          "s1",
          "semi-s0"
        ]
      },
      {
        "title": "假期行情能否反映利率预期？",
        "basis": "美股三大指数上周收涨，本周纪要公布后市场又将迎来元旦休市。",
        "counter": "若通胀讨论符合预期，短端利率可能变化有限，股价仍可能因获利了结而波动。",
        "watch": "对照两年期美债收益率、利率期货定价和股票成交量。",
        "refs": [
          "f1"
        ]
      }
    ],
    "researchNotes": {
      "peem": "12 月新文在方法段明确使用 PEEM 测量价带。近三个月经 DOI 去重后不足三篇，补录 2 月两项研究。铁基超导论文日期据 OpenAlex，期刊卷期为 3 月。",
      "solar": "太空光伏区分地面材料筛选与空间工况模拟。近三个月未刊研究不足，除 12 月封装论文外，补录 8 月热冲击、2 月宇宙线模拟及 2025 年 12 月深空弱光研究。宇宙线论文日期按 OpenAlex 列示。器件与模组三篇均于 12 月 26 日上线。"
    },
    "cover": [
      "从 1.05 到 220.46 平方厘米，叠层电池怎样铺满硅绒面？",
      "狭缝涂布把叠层电池做大，热冲击实验检验界面能否承受温差。本期也追踪八层 HBM4E 的客户验证和播客平台的访问限制。",
      "devices-texture",
      "space-shock",
      "semi-s0",
      "ai1"
    ],
    "disclaimer": "四栏新闻选题参考 Showinway 2026 年 12 月 28 日简报，由本站核实来源、改写并增补。科研栏目独立采编。市场分析仅供参考。"
  },
  "2026-12-29": {
    "cutoff": "09:07",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "机器人操作、推理档位与模型压缩都在检验单位任务的实际成本。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "摩尔线程预告新 GPU，存储和测试环节面临散热与系统验证问题。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "美元走强，黄金和美股承压，国内关注跨年流动性和关税调整。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "带内激发、自旋输运和受驱声子研究分别考察能量如何在不同通道间转移。"
      }
    ],
    "signals": [
      {
        "title": "模组输出功率提高 5%",
        "text": "大面积模组对照测试给出 5 W 的差值，长期发电收益还要看现场数据。",
        "refs": [
          "devices-aptms"
        ]
      },
      {
        "title": "推理预算可以按任务调整",
        "text": "Kimi 接口开放五档推理，腾讯的机器人研究也把任务成功率与调用费用放在一起比较。",
        "refs": [
          "ai-a3",
          "ai-a5"
        ]
      },
      {
        "title": "美元与黄金反向变动",
        "text": "路透盘中报价显示美元指数走高，黄金回落，市场同时在评估利率和避险需求。",
        "refs": [
          "fin-e4"
        ]
      }
    ],
    "trends": [
      {
        "title": "电池耐久性评价需要记录完整温度历程",
        "basis": "两项循环实验都发现早期损失集中，极端温度下的停留时间也影响结果。",
        "counter": "不同器件的材料和温变协议有差异，地面循环无法覆盖轨道辐照和真空条件。",
        "watch": "对照最初几轮的带载功率、温变速率、高低温停留时间及返航后的接触损伤。",
        "refs": [
          "space-fatigue",
          "space-rapid",
          "space-misse"
        ]
      },
      {
        "title": "新一代算力产品的交付取决于系统验证",
        "basis": "摩尔线程仍在对接客户，垂直堆叠内存方案也处于样品验证准备阶段。",
        "counter": "研发日程和客户导入可能调整，媒体披露的原型时间仍有不确定性。",
        "watch": "跟踪持续负载温度、系统测试结果、订单及客户验收进展。",
        "refs": [
          "semi-a0",
          "semi-s1",
          "semi-s0"
        ]
      }
    ],
    "researchNotes": {
      "peem": "近三个月未刊且首发日可核实的论文不足，按日期补录 2026 年 1 月和 2025 年 12 月的三项实验，关注孪晶取向、准粒子干涉和近场退相干。",
      "solar": "近三个月空间方向经跨期去重后不足，回溯至 2026 年 8 月、3 月、1 月的地面热循环研究，另收录 2025 年 11 月国际空间站返航分析。器件与模组三篇均于 2026 年 12 月 28 日上线。"
    },
    "cover": [
      "从 100 W 到 105 W，大面积钙钛矿模组怎样改善成膜？",
      "硅烷添加剂帮助晶粒贯穿膜厚，研究团队还对比了高寒电站的现场表现。另看空间站返航器件与地面热循环实验，区分发光、接触和功率损失。",
      "devices-aptms",
      "space-misse",
      "space-fatigue"
    ],
    "disclaimer": "本期由本站独立采编。新闻列明报道时间，论文链接至期刊原文。市场数据区分盘中与收盘，分析仅供参考。",
    "referencePending": true
  },
  "2026-12-30": {
    "showinway": true,
    "cutoff": "22:03",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "世界模型让机器人重复练习同一场景，实机验证仍是关键。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "富创精密计划竞购气体传输系统企业股权，摩尔线程展示新晶圆。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "美股连续两日收低，美国七年期国债拍卖需求转弱。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "从硅内部自聚焦到剪切波传播，区分理论预测与实测信号。"
      }
    ],
    "signals": [
      {
        "title": "机器人训练场景可以重复设置",
        "text": "固定布局和事件规则后，研究者可以单独改变物体轨迹，比较策略反应。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "设备企业寻求研发合作",
        "text": "富创精密拟以少数股权投资切入气体传输系统研发，实际合作范围尚待明确。",
        "refs": [
          "s1"
        ]
      },
      {
        "title": "科技权重股承压",
        "text": "纳指跌幅高于道指，标普 500 中约 58% 的股票同步收低。",
        "refs": [
          "f1"
        ]
      }
    ],
    "trends": [
      {
        "title": "模拟场景能否提高真机成功率？",
        "basis": "Seed 团队报告使用可控场景训练后，部分机器人任务的实机表现改善。",
        "counter": "摩擦与接触动力学的仿真偏差可能限制效果。",
        "watch": "跟踪独立复测、实机任务覆盖面和单位任务推理成本。",
        "refs": [
          "ai1"
        ]
      },
      {
        "title": "股权合作能否转化为设备订单？",
        "basis": "拟竞购的江苏镨芯股权占 12.7481%，挂牌底价 5.51 亿元。",
        "counter": "竞价可能未能成交，联合研发也需要时间。",
        "watch": "核对摘牌结果、最终价格与下游客户验证。",
        "refs": [
          "s1"
        ]
      },
      {
        "title": "年末美股调整能否延续？",
        "basis": "三大指数连续第二日回落，科技股较为集中的纳指跌幅更大。",
        "counter": "若减仓主要集中在年末，节后行业表现差距可能收窄。",
        "watch": "对照美债收益率、等权指数与上涨家数。",
        "refs": [
          "f1",
          "fin-f4"
        ]
      }
    ],
    "researchNotes": {
      "peem": "近三个月可核实且未刊的论文不足，补录 2025 年 11 月三项实验。本次 OpenAlex 实时查询限流，使用此前检索记录与期刊、Crossref 和 PubMed 数据核查。",
      "solar": "12 月 29 日新文报告 AM0 光谱下的叠层效率。空间方向近三个月去重后不足，补录 2026 年 8 月地面热循环和 2025 年 4 月真空实验。器件与模组四篇均于 12 月 29 日上线。"
    },
    "cover": [
      "同一款刚性叠层电池，换成空间光谱后效率是多少？",
      "在地面标准光谱和 AM0 光谱下，刚性钙钛矿硅叠层的认证效率分别为 32.57% 和 27.02%。本期还关注机器人场景生成与硅内部的超快激发。",
      "space-amzero",
      "ai1",
      "o1"
    ],
    "disclaimer": "四栏新闻选题参考 Showinway 2026 年 12 月 30 日简报，由本站核实、撰写并增补。研究栏目独立采编。市场分析仅供参考。"
  },
  "2026-12-31": {
    "cutoff": "09:07",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "图像模型关注多轮修改的一致性，实时语音模型开放双向交互。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "本地推理主机采用分区内存，云端客户通过租赁获取专用加速器。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "美联储纪要披露加息倾向，美股三大指数收低，国内关注跨年流动性。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "单颗粒全谱测量分开共振峰位与线宽变化，动量符合测量区分碎裂顺序。"
      }
    ],
    "signals": [
      {
        "title": "接触层形成时间缩短至 5 秒",
        "text": "稀溶液抑制分子聚集，研究将快速自组装用于两种面积的模组。",
        "refs": [
          "devices-fast"
        ]
      },
      {
        "title": "力学保持率与效率保持率分开看",
        "text": "接触层热循环后的断裂能和整机运行功率来自不同试验。",
        "refs": [
          "space-fracture"
        ]
      },
      {
        "title": "美股主要指数同步回落",
        "text": "道指收于五万点以下，三大指数跌幅接近。",
        "refs": [
          "fin-f2"
        ]
      }
    ],
    "trends": [
      {
        "title": "模组改进能否带来更多户外发电量？",
        "basis": "快速成膜研究报告不同面积的模组效率，光转换涂层研究记录了 30 天户外发电收益。",
        "counter": "器件结构、入射光谱和测试时长均有差异，不能直接叠加两种改善效果。",
        "watch": "跟踪全年归一化发电量、封装老化和批次成品率。",
        "refs": [
          "devices-fast",
          "devices-uv"
        ]
      },
      {
        "title": "空间电池的可靠性需要哪些对照？",
        "basis": "接触层断裂能和电池效率都可能随温度循环下降。",
        "counter": "地面热循环无法覆盖真空和辐射同时作用的环境。",
        "watch": "比较同批器件经热循环、辐照和组合测试后的功率、接触电阻及断裂能。",
        "refs": [
          "space-fracture",
          "space-strain",
          "space-halogen"
        ]
      }
    ],
    "researchNotes": {
      "peem": "近三个月可核实且尚未收录的论文不足，补录 2025 年 11 月至 10 月三项实验。OpenAlex 实时请求受限，另用此前检索记录、Crossref、PubMed 与期刊资料核查。",
      "solar": "近三个月的三篇地面热循环论文用于空间材料筛选，另补录 6 月直接研究 AM0 与质子辐照的模拟。四篇均未报告在轨发电实测。器件与模组三篇于 12 月 29 至 30 日上线。"
    },
    "cover": [
      "5 秒形成接触层，钙钛矿模组放大到 700 cm² 后表现如何？",
      "从快速自组装到户外光转换膜，本期对照组件效率与累计发电收益。超快光学栏目关注单颗金纳米盘振动时，共振峰如何同时移动和展宽。",
      "devices-fast",
      "devices-uv",
      "opt-disk"
    ],
    "disclaimer": "本期由本站独立采编。消息人士提供的业务计划尚待企业确认，市场数据仅供参考。",
    "referencePending": true
  },
  "2027-01-01": {
    "cutoff": "09:01",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "星辰披露训练集群配置，腾讯公布调用规模，自动驾驶团队整合预训练资源。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "从液冷板到封装基板，局部热流与工厂投产时间都影响加速器交付。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "美股全年收涨，A 股最后一个交易日放量，原油与贵金属年度走势分化。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "光电子谱追踪跨电子态的相干振动，飞秒加工借助焦点调控降低模式串扰。"
      }
    ],
    "signals": [
      {
        "title": "大面积模组持续运行超过 1200 小时",
        "text": "778.4 cm² 模组效率为 18.57%，持续运行后仍保留初始输出的 92% 以上。",
        "refs": [
          "devices-scale"
        ]
      },
      {
        "title": "液冷板按局部热流设计",
        "text": "计算芯片热点与高带宽内存的局部热通量相差四倍。",
        "refs": [
          "semi-s3"
        ]
      },
      {
        "title": "指数收涨掩盖科技股分化",
        "text": "美股三大指数全年均收涨，苹果和英伟达的年涨跌幅相差超过 50 个百分点。",
        "refs": [
          "fin-f3"
        ]
      }
    ],
    "trends": [
      {
        "title": "叠层电池的接触层同时影响电学和热学表现",
        "basis": "掺钽氧化锡用于降低互联沉积损伤，氧化铝颗粒则用于改善锡铅电池接触与散热。",
        "counter": "两项研究采用不同底电池和运行条件，效率数字不能单独说明哪种接触方案更好。",
        "watch": "比较同面积器件的界面复合、工作温度与长期功率。",
        "refs": [
          "devices-tto",
          "devices-alumina"
        ]
      },
      {
        "title": "怎样比较面向空间应用的热循环数据？",
        "basis": "三组材料研究采用不同温度范围、试样尺寸和循环次数。",
        "counter": "循环次数多的实验可能覆盖更窄的温度区间，地面测试也缺少轨道粒子环境。",
        "watch": "核对温变速率、端点停留时间和封装结构，再结合辐射能量沉积评估。",
        "refs": [
          "space-network",
          "space-tin",
          "space-oxide",
          "space-cascade"
        ]
      }
    ],
    "researchNotes": {
      "peem": "近三个月可核实且未刊的文章不足，补录 2026 年 4 月方法综述和 2025 年 12 月两项实验。OpenAlex 实时查询受限，结合此前检索记录、期刊资料、Crossref 与 PubMed 核查。综述日期按期刊标注。",
      "solar": "太空光伏近三个月去重后不足，选取 2026 年 10 月两项地面热循环研究，补录 9 月微型模组实验与 2025 年 11 月低轨辐射模拟。四篇均非在轨实测。器件与模组四篇于 2026 年 12 月 31 日上线。"
    },
    "cover": [
      "从 27.03% 的单电池到 778.4 cm² 模组，放大后表现如何？",
      "新研究给出大面积模组效率与超过 1200 小时的运行数据。本期还关注无铟互联层、锡铅底电池，以及跨电子态保留的振动相干性。",
      "devices-scale",
      "devices-tto",
      "opt-wave"
    ],
    "disclaimer": "本期由本站独立采编。供应链计划以正式披露为准，市场数据区分年末交易日和全年表现。",
    "referencePending": true
  },
  "2027-01-02": {
    "cutoff": "09:08",
    "tzLabel": "北京时间（UTC+8）",
    "sectors": [
      {
        "id": "ai",
        "num": "01",
        "en": "AI DEVELOPMENT",
        "name": "AI 发展",
        "core": "开放权重、首次响应和表格计算准确性，分别反映模型部署与实际使用的不同环节。"
      },
      {
        "id": "semi",
        "num": "02",
        "en": "SEMICONDUCTORS",
        "name": "半导体",
        "core": "第三方外接显卡方案展示桌面渲染，AMD 更新现有平台驱动。"
      },
      {
        "id": "fin",
        "num": "03",
        "en": "GLOBAL MARKETS",
        "name": "世界金融市场",
        "core": "企业外汇套保率上升，北京部分小克重金条供应偏紧。"
      },
      {
        "id": "opt",
        "num": "04",
        "en": "ULTRAFAST OPTICS",
        "name": "超快光学",
        "core": "双泵浦与多探针瞬态吸收分别追踪第二次激发和催化中心的早期变化。"
      }
    ],
    "signals": [
      {
        "title": "第二次激发的中间体可单独追踪",
        "text": "无牺牲电子供体时，自由基阳离子存在超过 5 微秒，加入供体后恢复加快。",
        "refs": [
          "opt-pump"
        ]
      },
      {
        "title": "真空下首轮温变值得单独监测",
        "text": "原位测试在第一次循环即检测到明显分解，末端效率没有反映全部化学变化。",
        "refs": [
          "space-vacuum"
        ]
      },
      {
        "title": "企业外汇套保率提高",
        "text": "2026 年套保率较上年增加 6.6 个百分点。",
        "refs": [
          "fin-b0"
        ]
      }
    ],
    "trends": [
      {
        "title": "怎样分离多步光激发中的重叠信号？",
        "basis": "双泵浦实验区分两次光激发，多探针实验对照不同催化位点的变化。",
        "counter": "反应体系和中间体寿命各异，不能直接套用相同的延时窗口。",
        "watch": "关注单泵浦对照、供体浓度与不同吸收边的恢复时间。",
        "refs": [
          "opt-pump",
          "opt-ir"
        ]
      },
      {
        "title": "空间电池的地面筛选还缺哪些条件？",
        "basis": "热循环、超高真空监测和质子模拟分别揭示不同的材料与封装风险。",
        "counter": "温度范围、暴露顺序和封装材料不同，单项试验很难预测联合应力下的寿命。",
        "watch": "跟踪同批器件在真空、变温和辐照组合条件下的工作功率。",
        "refs": [
          "space-cba",
          "space-vacuum",
          "space-shield"
        ]
      }
    ],
    "researchNotes": {
      "peem": "近三个月可核实、未重复的文章不足，按期刊日期补录 2025 年 11 月和 9 月的三篇研究，分别涉及界面传播、磁弹耦合和变温载流子动力学。",
      "solar": "近三个月选出两篇地面温度循环研究。因空间方向去重后不足，补录 2026 年 9 月的微型模组测试及 2025 年的真空实验与质子模拟。本期没有在轨实测。器件与模组三篇均于 2026 年 12 月 29 日上线。"
    },
    "cover": [
      "第二束泵浦光到达后，铱催化剂发生了什么？",
      "双泵浦 X 射线瞬态吸收捕捉到第二次激发产生的阳离子。本期还比较了真空热循环中的钙钛矿分解与模组在光照、湿热和紫外条件下的输出变化。",
      "opt-pump",
      "space-vacuum",
      "devices-rigid"
    ],
    "disclaimer": "本期由本站独立采编。工程样品信息尚待厂商确认，市场数据仅供参考。",
    "referencePending": true
  }
};

# SKIM 项目宣传网页

> 仓库状态：设计前脚手架  
> 最后更新：2026-12-08

本仓库当前**不包含 SKIM 的实际页面内容，也不进行公开部署**。仓库只保留：

- 完整的宣传网页规划与素材核对
- 内容无关的 Vite + TypeScript 构建骨架
- 素材清单检查脚本
- 构建结果校验脚本
- 后续设计的素材目录

## 快速开始

```bash
npm install
npm run dev
```

## 常用命令

```bash
npm run check:assets   # 检查网页要求的图片、视频和数据是否已放入 public/
npm run typecheck      # TypeScript 类型检查
npm run build          # 生成 dist/
npm run verify         # 类型检查、构建并检查构建结果
```

素材准备完成后，使用严格模式检查：

```bash
node scripts/check-assets.mjs --strict
```

## 仓库结构

```text
.
├── README.md
├── content/
│   └── asset-manifest.json
├── public/
│   ├── assets/
│   ├── data/
│   └── media/
├── scripts/
│   ├── check-assets.mjs
│   └── verify-dist.mjs
├── src/
│   ├── main.ts
│   └── styles.css
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 设计原则

- `src/` 只保留空白页面入口，不预设论文内容模块
- `public/assets/` 用于正式图片
- `public/media/` 用于网页压缩后的视频
- `public/data/` 用于 Token、时延和任务阶段数据
- `content/asset-manifest.json` 记录素材来源、当前状态和目标输出路径
- 图纸和视频原始包不直接提交到仓库，避免仓库膨胀

---
# SKIM 项目宣传网页规划

> 最后更新：2026-12-07

本文档汇总 SKIM 项目宣传网页的参考案例、所需材料和页面内容，用于后续视觉设计、素材准备和前端实现。

---

## 一、两个已有的介绍网站

### 1. TACO 项目主页

- 地址：<https://taco-wm.github.io/>
- 定位：标准学术项目主页
- 主要特点：
  - Hero 区域包含标题、作者、单位和论文链接
  - 按 Abstract、Contributions、Method、Results、Citation 组织内容
  - 使用大量实验视频、图片和定量表格
  - 信息完整，适合正式展示论文结果
  - 页面包含 TACO 主题装饰和轻量交互

可借鉴内容：

- 学术信息组织方式
- 论文结果表和消融表的展示方式
- 真机视频、多任务视频和泛化视频的分组方式
- 项目链接、BibTeX 和作者信息布局

### 2. ProgressFlip 项目主页

- 地址：<https://progressflip.github.io/>
- 定位：叙事型、交互式论文项目主页
- 主要特点：
  - 全幅背景视频 Hero
  - At a Glance 使用可播放、可拖动的时间轴解释论文核心现象
  - Method 使用逐帧叠加动画讲解框架
  - Policy 展示多视角同步真机视频
  - Baselines 使用同一时钟并排播放多方法视频
  - Relative Progress 将曲线、视频帧和关键阶段联动
  - Results 使用动态柱状图、原始表格和可折叠完整数据
  - 白底与浅米色分区，橙金色作为统一强调色

可借鉴内容：

- 把论文核心洞察变成可操作的交互动画
- 用同一任务、同一时间轴对比不同方法
- 视频、曲线、阶段和指标保持同步
- 先给结论，再展开数据；完整表格默认折叠
- 只使用一种主强调色，避免视觉风格过于杂乱

---

## 二、需要准备的宣传材料

### 1. 项目视觉素材

- [ ] SKIM Logo
- [ ] SKIM 标题字标或主视觉
- [ ] 项目统一色板
- [ ] 作者、单位和项目链接信息
- [ ] 正式发布后的 BibTeX

建议格式：

- Logo：SVG 或透明背景 PNG
- 标题图：SVG、PNG 或高分辨率 WebP

### 2. 论文图片原件

- [ ] Figure 1：SKIM Overview
- [ ] Figure 2：VQA 与 Embodied Agent 的上下文目标差异
- [ ] Figure 3：SKIM Framework
- [ ] Figure 4：Real-World Results
- [ ] Table I：Simulation Results
- [ ] Table II：Adaptive Retention Ablation
- [ ] 论文中其他需要展示的可视化图片

格式要求：

- 优先提供 SVG、PDF 或原始高清 PNG
- 避免使用从 PDF 截取的低分辨率图片
- Figure 3 最好提供可分层版本，便于制作逐步骤动画
- 表格优先提供原始数据，以便制作响应式网页表格

### 3. 真机宣传视频

推荐主案例：

- **Organize Tabletop / 12-Object Arrangement**

选择理由：

- 论文中最典型的长时程任务
- 能直观展示历史上下文持续增长的问题
- 有最有说服力的 Token 与时延数据
- Full History 需要约 20.1M Tokens
- SKIM 使用约 4.3M Tokens
- Token 减少约 78.6%
- 时延从约 81.7 分钟降至 20.2 分钟
- 时延降低约 75.3%

需要准备：

- [ ] 最完整、最清晰的真机执行视频
- [ ] 如可用，提供头部相机视频
- [ ] 如可用，提供左右腕部相机视频
- [ ] 原始视频文件和压缩后的网页版本
- [ ] 任务阶段名称及对应时间点
- [ ] 每个阶段的缩略图
- [ ] 成功或失败说明

格式要求：

- 原始素材：MP4 或 MOV，尽量保证清晰度和完整时间长度
- 网页素材：H.264 MP4、16:9 或 4:3
- 如录制多视角，所有视角应共用同一时间轴

### 4. Baselines 仿真视频

推荐使用同一仿真任务和相同初始状态，并排展示：

- Full History
- Sliding Window
- Agent Self-Summarization
- SKIM-Zero 或 SKIM-Adapt

如果只有三组素材，优先保留：

1. Full History
2. Sliding Window
3. SKIM

需要准备：

- [ ] 所有方法使用同一任务、同一起点和相近时间长度
- [ ] 每个视频对应的成功率
- [ ] 输入 Token 数
- [ ] 推理时延
- [ ] 完成阶段数
- [ ] 具体失败原因
- [ ] 失败发生的大致时间点

推荐任务：

- 首选 **RoboCasa365**
- 备选 **LIBERO-10**

选择原则：

- RoboCasa365 的任务更接近真实的家庭与桌面操作，场景和视觉表现更适合宣传视频
- 最终任务应以“视频是否能清楚呈现方法差异”为准，不必固定为某一个 benchmark
- 优先选择能明显看到 baseline 卡住、重复、丢失历史线索或执行变慢的任务
- 如果 RoboCasa365 的各方法在执行视频中差异不够明显，再改用 LIBERO-10

LIBERO-10 作为备选的原因：

- 论文中该任务的长时程成功率差异较明显
- Policy Orchestration 的成功率从 61.67% 提升到 73.33%
- Code-as-Policy 的成功率从 51.67% 提升到 65.00%
- 输入 Tokens 和时延也有清晰对照
- 视频更容易说明窗口方法的关键历史丢失问题

### 5. Token 消耗统计

需要用于 Context Consumption 章节。

至少需要以下一种数据：

- [ ] 每一步的累计输入 Token
- [ ] 每个任务阶段的 Token 汇总
- [ ] 每一步或每一阶段的推理时延
- [ ] 每个方法的上下文记录数量
- [ ] 每个任务阶段的起止时间
- [ ] 成功、失败和重试标记

推荐文件格式：

- CSV
- JSON
- Excel

建议字段：

```text
method
task
episode
step
time_sec
stage
input_tokens
latency_sec
records_count
success
```

如果缺少逐步日志，可以使用阶段的累计值，但页面需要注明统计口径，不能把模拟曲线写成真实实验结果。

### 6. 结果数据

- [ ] Table I 原始数值
- [ ] Table II 原始数值
- [ ] 组件消融结果
- [ ] Figure 4 高清原图
- [ ] 各任务成功率
- [ ] 平均成功率
- [ ] 输入 Token
- [ ] 推理时延
- [ ] 实验任务数量和 episode/trial 数量说明

核心结果包括：

- 仿真输入 Token 减少 **52.4%**
- 仿真时延降低 **24.4%**
- 仿真成功率提升 **8.3 个百分点**
- 真机平均成功率从 **69.7% 提升至 85.0%**
- 真机输入 Token 减少 **71.9%**
- 真机时延降低 **52.5%**

### 7. 论文与引用信息

- [ ] 论文 PDF
- [ ] arXiv 地址或正式发表地址
- [ ] 作者顺序
- [ ] 单位和共同贡献说明
- [ ] Code 仓库地址
- [ ] BibTeX

注意：

- 当前论文为匿名评审版本
- Camera-ready 之前不应自行编造正式 BibTeX

### 8. 当前素材包核对结果

已检查 `SKIM_RSS2027_5_1 (1).zip`。当前核心静态素材基本齐全，但真实视频和原始时序日志尚未提供。

#### 已有素材

- Figure 1：`fig1_1205.pdf`，当前 SKIM Overview，高清矢量 PDF
- Figure 2：`motivation-v33.pdf`，当前 VQA 与 Embodied Agent 目标差异图
- Figure 3：`fig3.pdf`，当前 SKIM Framework
- Figure 4：`Real-Results-Combined.pdf`，当前真机任务、成功率、Token 和时延组合图
- Table I：完整 LaTeX 源数据位于 `sec/2_method.tex`
- Table II：完整 LaTeX 源数据位于 `sec/3_experiments.tex`
- Baseline 汇总图：`table2.pdf`
- Component Ablation 图：`table5.pdf`
- 上下文选择案例：`Figure3_1129.pdf`
- 长时程 Token 消耗图：内层包 `sec/fig4-long-horizon-trace.svg/png`
- 仿真与真机任务图：`Figure5_compact.pdf`
- 可编辑方法图：内层包 `sec/lac-figures-editable.drawio`

#### 仍缺少素材

- Hero 真机背景视频
- Organize Tabletop / 12-Object Arrangement 完整真机视频
- 头部相机、左右腕相机视频
- 仿真 baseline 同步视频
- 任务阶段缩略图与对应时间点
- 原始逐帧 Token、时延和记录数量日志
- 独立 SKIM Logo 或透明背景标题素材
- Figure 3 动画分帧
- 正式作者、arXiv 地址和 BibTeX

#### 使用原则

- 外层压缩包当前文件作为网页素材的最终来源
- 内层包保留较多旧名 `LAC / NC`，仅用于可编辑图、额外图表和 Token 消耗设计参考
- 旧版 Figure 不直接进入网页，避免版本和命名不一致
- Table I 和 Table II 使用原始 LaTeX 数据制作响应式网页表格，不重新编造数值

---

## 三、需要制作的网页内容

### 总体结构

```text
Hero
Overview
At a Glance
Method
Policy
Baselines
Context Consumption
Results
Conclusion
BibTeX
Footer
```

页面采用单页滚动结构，整体参考 ProgressFlip 的叙事和交互方式，同时保留 SKIM 论文自身的视觉语言。

---

### 1. Hero

目标：

- 第一眼说明 SKIM 解决的问题
- 用真机视频建立可信度
- 保留完整论文元信息

展示内容：

- 标题：**Selection, Not Compression: Adaptive Context Management for Embodied Agents in Long-Horizon Manipulation**
- 方法名：**SKIM: Selective Key Information Management**
- 一句话洞察：

  > Long-horizon manipulation does not need the whole history. It needs the right memory at the right decision.

- 可折叠摘要
- 作者、单位和贡献标注
- Paper、Code、Video、BibTeX 按钮

展示形式：

- 左侧文字
- 右侧全幅真机背景视频
- 可轮播 2 至 3 个 Organize Tabletop 片段
- 底部显示视频片段标签、进度和暂停按钮
- 背景使用深色遮罩，保证文字可读

---

### 2. Overview

目标：

- 用一段视频快速介绍完整任务与方法

展示内容：

- 项目介绍视频
- 或复用 Hero 中最好的真机片段

展示形式：

- 16:9 大视频播放器
- 自定义播放、暂停、拖动和倍速
- 视频下方可放一行任务说明

---

### 3. At a Glance

目标：

- 成为整个页面的核心交互模块
- 直观展示 Full、Window、NC/SKIM 三种记忆策略

故事设定：

- 机器人在一个长任务上持续推进
- 每完成一个阶段，视觉、文本、动作和经验记忆继续累积
- 机器人到达新的决策节点
- 三种方法因为保留的记忆不同，产生不同结果

三方法表现：

#### Full History

- 历史记录持续增长
- 决策时需要在大量记忆中查找
- 信息完整，但查找慢、推理慢
- 任务最终可能完成，但执行时间明显增加

动画表现：

- 巨量记忆卡片堆叠
- 查找光标缓慢移动
- 出现等待、延迟和 Token 计数持续上涨

#### Sliding Window

- 只保留最近记录
- 早期关键帧、指令或失败恢复信息被移出窗口
- 当前画面看起来正常，但下一步缺少必要历史
- 最终任务无法正确完成

动画表现：

- 窗口向前移动
- 早期关键记忆变灰并掉落
- 到达决策节点时出现“missing memory”提示

#### NC / SKIM

- 只保留关键视觉、任务计划、动作反馈和经验记录
- 当前观测不受影响
- 静态前缀保持稳定
- 进入新节点时，必要记忆被立即找回

动画表现：

- 大量重复记录淡出
- 少量关键记录被高亮保留
- 当前节点快速完成决策
- Token 和查找时间保持较低

交互方式：

- 所有方法共用一条时间轴
- 时间轴可播放、暂停和拖动
- 机器人人物或记忆光标可被拖动
- 点击任务节点，可暂停并展开三方法对照
- 每个方法显示：
  - 当前保留记录数量
  - 累计 Tokens
  - 当前查找时间
  - 是否正确完成当前节点

底部总结卡：

1. **Full：Complete but slow**
2. **Window：Cheap but forgetful**
3. **NC/SKIM：Selective and efficient**

---

### 4. Method

目标：

- 用逐步动画解释 Select、Render 和 Retention Policy

展示形式：

- 使用 Figure 3 制作 12 至 15 帧逐步叠加动画
- 每帧配一句解释
- 底部提供进度圆点与重播按钮

动画顺序：

#### 第一阶段：Mixed History

- 多视角视觉历史
- 文本计划
- 动作反馈
- 经验记忆
- 展示上下文随任务长度增长

#### 第二阶段：Select

- 各模态独立评分
- 计算累计覆盖率
- 排序并保留最小关键子集
- 删除冗余记录时不修改原始历史

#### 第三阶段：Render

- 静态前缀放在最前
- 保留历史按时间顺序排列
- 当前观测放在尾部
- 保持 KV Cache 可复用
- 保留完整的调用与结果配对

#### 第四阶段：Retention Policy

- SKIM-Zero：使用预设覆盖率阈值
- SKIM-Adapt：使用轻量策略动态调整阈值

方法动画下方放置三张解释卡：

1. **Select what matters**
2. **Render without breaking the cache**
3. **Adapt retention to the task stage**

---

### 5. Policy

目标：

- 用最有说服力的真机视频展示方法效果

推荐任务：

- **Organize Tabletop / 12-Object Arrangement**

展示内容：

- 第三人称完整任务视频
- 如可用，头部与双腕相机
- 阶段缩略图与时间点
- 当前阶段 Token 和时延

展示形式：

- 中央大画面
- 右侧三个辅助视角
- 自定义播放器
- 1×、2×、4× 倍速
- 下方阶段缩略图可点击跳转

阶段示例：

1. 抓取第一个物体
2. 移动到目标区域
3. 处理遮挡与重试
4. 依次整理多个物体
5. 完成任务

---

### 6. Baselines

目标：

- 在同一仿真任务中展示方法差异

推荐任务：

- 首选 **RoboCasa365**
- 备选 **LIBERO-10**

任务选择规则：

- 先检查 RoboCasa365 的候选任务视频是否能在较短时间内展示失败、恢复或延迟差异
- 如果 RoboCasa365 中有 baseline 明显失败而 SKIM 完成同一任务，优先采用 RoboCasa365
- 如果 RoboCasa365 的几种方法都完成得较接近、画面差异不明显，则采用 LIBERO-10
- 最终只展示一组最清楚的同任务对照视频，不为了覆盖更多 benchmark 而牺牲叙事效果

推荐方法：

- Full History
- Sliding Window
- Agent Self-Summarization
- SKIM-Zero 或 SKIM-Adapt

展示形式：

- 2×2 或四栏并排视频
- 所有视频使用同一时钟
- 提供统一播放、暂停、拖动和倍速控制
- 某路视频失败后定格，并显示失败位置

每个视频下方显示：

- 成功或失败
- 完成阶段数
- 输入 Tokens
- 推理时延
- 一句失败原因

重点表现：

- Full：结果正确但速度慢
- Window：丢失关键历史后出错
- Self-Summarization：摘要耗时或遗漏细节
- SKIM：以更少上下文维持任务连续性

---

### 7. Context Consumption

目标：

- 替代常见的 Relative Progress 模块
- 展示实验过程中 Token、时延和记忆数量的变化

主图：

- 横轴：任务阶段或时间
- 纵轴：累计输入 Tokens
- 建议使用对数刻度
- 同时提供 Tokens、Latency、Records 三个指标切换

对照曲线：

- Full History
- Sliding Window
- Agent Self-Summarization
- NC/SKIM

交互：

- 拖动时间轴时同步更新视频帧
- 显示当前任务阶段
- 显示累计 Tokens
- 显示当前推理时延
- 显示当前保留的记录数量
- 点击阶段可查看实际保留了什么：
  - 视觉帧
  - 文本计划
  - 动作反馈
  - 经验记忆

页面必须注明：

- 数据来自哪个任务和 episode
- 是否为逐步实测数据
- 是否为阶段汇总数据

---

### 8. Results

目标：

- 使用论文原始图片和原始数据，不做二次推断

展示结构：

```text
Results
├─ 核心指标卡
├─ Figure 4：Real-World Results
├─ Table I：Simulation Results
├─ Table II：Adaptive Retention Ablation
└─ Component Ablation
```

核心指标卡：

- 仿真 Token 减少 **52.4%**
- 仿真时延降低 **24.4%**
- 仿真成功率提升 **8.3 个百分点**
- 真机成功率 **69.7% → 85.0%**
- 真机 Token 减少 **71.9%**
- 真机时延降低 **52.5%**

展示原则：

- 高清原图直接展示
- 表格按原始数据重排为响应式 HTML
- 默认只展示主要结果
- 完整表格通过“Full tables”折叠展开
- SKIM 所在行使用统一强调色
- 不添加论文中不存在的指标
- 不修改论文中的数值、任务名和统计口径

---

### 9. Conclusion

展示形式：

- 窄版纯文本
- 不使用动画或复杂卡片

展示内容：

- SKIM 用选择性上下文替代压缩
- 稳定前缀支持 KV Cache 复用
- SKIM-Adapt 按任务阶段动态调整阈值
- 仿真和真机同时降低 Token、时延并提升成功率
- 当前限制：固定任务目标与桌面操作平台
- 后续工作：执行中目标变化和更广泛具身平台

---

### 10. BibTeX

展示形式：

- 独立引用卡片
- 等宽字体代码块
- Copy 按钮

当前状态：

- 匿名评审阶段可显示“Camera-ready citation pending”
- 正式发布后替换为最终 BibTeX

---

## 四、视觉与交互规范

### 视觉风格

- 白色与浅米色背景交替
- 深色正文与深棕色标题
- 橙金色作为统一主强调色
- 红色表示失败
- 蓝色表示接管或选择
- 绿色表示恢复或成功
- 标题使用无衬线展示字体
- 数据、标签和阶段编号使用等宽字体

### 页面节奏

```text
吸引注意 → 快速理解 → 相信方法 → 验证结果 → 收束引用
```

### 交互原则

- 每个交互都必须服务于论文论点
- 视频与曲线使用统一时间轴
- 默认自动播放，用户操作后暂停
- 进入视口时再加载和播放
- 支持减少动态效果的系统偏好
- 移动端将多栏内容折叠为单栏

---

## 五、实现优先级

### P0：先完成完整叙事骨架

- [ ] Hero
- [ ] At a Glance
- [ ] Method 静态版本
- [ ] Context Consumption 数据图
- [ ] Results 核心图表
- [ ] Conclusion
- [ ] BibTeX 占位

### P1：接入真实媒体与数据

- [ ] 最佳真机视频
- [ ] Baselines 仿真同步视频
- [ ] 逐步 Token 与 Latency 数据
- [ ] Figure 1 至 Figure 4 高清原图
- [ ] Table I、Table II 原始数据

### P2：完成交互与视觉打磨

- [ ] At a Glance 时间轴动画
- [ ] Method 逐帧动画
- [ ] 多视角视频同步
- [ ] 多方法视频同步
- [ ] 曲线与视频帧联动
- [ ] 图表动画
- [ ] 移动端适配
- [ ] 性能优化

---

## 六、完成标准

- 页面在桌面端和移动端均可正常浏览
- Hero、At a Glance、Context Consumption 三个核心模块叙事连贯
- 所有真机视频使用真实实验素材
- Baselines 视频来自相同任务与相同测试设置
- Token 消耗图明确标注数据来源和统计口径
- Results 只使用论文原始图片和原始数值
- 所有视频、图片和数据均可在页面正常加载
- 页面无资源 404、无控制台错误
- 最终部署后可从公网地址直接访问

---

## 仓库维护说明

- 后续网页设计从 `src/main.ts` 开始，不直接复制旧 TACO 页面结构。
- 正式素材进入 `public/` 前先在 `content/asset-manifest.json` 中登记。
- 未提供视频或原始时序数据时，不制作伪实验动画。
- 发布前运行 `npm run verify`，并人工检查桌面端和移动端。
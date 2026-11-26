# Literature refresh / 文献更新 · 2026-11-26

[English index](../README.md) · [中文目录](../README.zh-CN.md) · [Previous refresh / 上次更新](literature-update-2026-10-28.md)

This refresh adds **8 publications** and **3 dataset entries**, verifies newly available code/weights for **BRACE**, and corrects **SGNet (JDD)** from a placeholder to released code. The catalog now contains **425 unique publications, 211 with public code, 136 with pretrained weights, and 32 datasets**. New records include Chinese titles and summaries, source-based citations, and applicable signal/dataset/collection annotations.

本次新增 **8 篇文献**、**3 个数据集条目**，核实 **BRACE** 已发布代码与权重，并将 **SGNet (JDD)** 从待发布修正为代码已公开。更新后共有 **425 篇独立文献、211 篇有公开代码、136 篇有预训练权重、32 个数据集**。新增记录同步中文标题、摘要、基于一手元数据的引文，以及适用的信号、数据集关联与专题标签。

`literature_updated` is **2026-11-26**. The last full code/weight audit (`checked`) remains **2026-10-11**. The summary and classification audit dates still refer to their earlier full revisions; this refresh does not replace those snapshots.

文献更新日期为 **2026-11-26**；最近一次全面代码／权重核验日期仍为 **2026-10-11**。摘要与分类审计日期继续对应此前的完整修订，本次增量更新不替代历史审计快照。

## New publications / 新增文献

All availability checks below were made on **2026-11-26**. “No public code verified” describes this search, not proof that no implementation exists elsewhere. Conference labels are used only where supported by primary sources; challenge names alone do not establish a proceedings venue.

下表开放状态均在 **2026-11-26** 检查。“未核实到公开代码”仅描述本次检索结果。会议标签以一手来源为依据，不根据挑战赛名称推断正式出版会场。

| Publication / 文献 | Primary category / 主分类 | Sources and release evidence / 来源与发布依据 |
|:--|:--|:--|
| **RAWPrism** | Burst & HDR / 连拍与 HDR | [arXiv 2611.34359](https://arxiv.org/abs/2611.34359), [full text](https://arxiv.org/html/2611.34359v1), [matching paper repository under first author's account / 第一作者账户下的同名论文仓库](https://github.com/TianYi-Hu-AIer/rawprism-code). The source tree contains the shared fusion model, training and inference modules. The README links a [weights release](https://github.com/TianYi-Hu-AIer/rawprism-code/releases/tag/v1.0-weights) with a 132,957,786-byte ZIP asset. **weights**. The final checkpoint must be assembled from its two components. / 源码与权重包已发布，最终检查点需由两个组件合并。 |
| **Dem2TA** | Machine vision / 机器视觉 | [arXiv 2611.27209](https://arxiv.org/abs/2611.27209), [full text](https://arxiv.org/html/2611.27209v1). The paper's `cipi666/Dem2TA` repository link returned 404 and repository search did not verify an implementation. **no-code**. Task supervision and representation alignment determine the primary classification, despite the demosaicing frontend. / 论文仓库链接返回 404；主要贡献服务下游感知，因此归机器视觉。 |
| **LG-FiLM** | End-to-end ISP / 端到端 ISP | [arXiv 2611.25639](https://arxiv.org/abs/2611.25639), [full text](https://arxiv.org/html/2611.25639v1). **no-code**. Scene-dependent mixture-of-affine-experts modulation is automatic adaptation; no user-editing control is inferred. / 自动场景适配不作为显式用户编辑控制。 |
| **CRAW** | RAW compression / RAW 压缩 | [arXiv 2611.24805](https://arxiv.org/abs/2611.24805), [official repository](https://github.com/coolsyn2000/CRAW), [checkpoint manifest](https://github.com/coolsyn2000/CRAW/blob/main/checkpoints/README.md). Source includes RAW coding, train/evaluation and whole-frame inference. Both linked Ours-S/Ours-M Google Drive pages returned 200 and displayed checkpoint filenames. **weights**. FP16 releases contain inference state; the bitstream and decoder variant must match. Mobile collection, without treating a measured patch-level speedup as a universal full-image latency claim. / 代码及两组权重入口已核实；码流与解码器型号须一致，不外推图块测试速度。 |
| **When Is the Expensive Method Worth It? A Content-Driven Analysis of Classical Bayer Demosaicing** | Reports & evaluation / 报告与评测 | [arXiv 2611.20854](https://arxiv.org/abs/2611.20854), [full text](https://arxiv.org/html/2611.20854v1). **no-code**. Included as an ISP-stage evaluation study: six classical methods, controlled mosaicing, content descriptors and leave-one-image-out method selection. It is not presented as a neural demosaicing model. / 作为 ISP 阶段评测研究收录，明确其比较的是经典方法。 |
| **LC-ISP** | End-to-end ISP; dataset / benchmark type / 端到端 ISP；文献类型为数据集／基准 | [arXiv 2611.19284](https://arxiv.org/abs/2611.19284), [official repository](https://github.com/CVL-UESTC/LC-ISP). The arXiv comment identifies the current repository; the HTML paper also contains an older `LabShuHangGU` link that returned 404. Current source contains `dual_stage_isp.py`, training/evaluation and Base/Medium/Lite configs. **code**; no baseline checkpoints were found in the README, source tree or releases. / 使用摘要页指向的现行仓库，训练评测代码已公开，未核实到基线权重。 |
| **Learned Smartphone ISP on Mobile GPUs: Mobile AI 2026 Challenge Report** | Reports & benchmarks / 报告与基准 | [arXiv 2611.05008](https://arxiv.org/abs/2611.05008), [full text](https://arxiv.org/html/2611.05008v1). **no-code** for the reported ISP models. The paper links conversion/workshop tools, which are not a release of the competing networks. Stored as arXiv pending verified proceedings metadata, and included in the mobile collection. / 转换工具不作为参赛模型实现；暂以 arXiv 收录，并加入移动端专题。 |
| **ILLRAW** | Machine vision / 机器视觉 | [arXiv 2611.02995](https://arxiv.org/abs/2611.02995), [full text](https://arxiv.org/html/2611.02995v1). The arXiv comment states **Accepted to ACCV 2026**. **no-code**. Direct RAW feature adaptation for detection; not a full RAW-to-sRGB ISP. / 摘要页注明 ACCV 2026 接收，方法直接适配 RAW 检测特征。 |

## Existing releases / 已有条目的发布状态

| Work / 工作 | Change and evidence / 变更与依据 |
|:--|:--|
| **BRACE** | **coming-soon → weights**, **arXiv → NeurIPS 2026**. The [official README](https://github.com/ZZH-qwq/BRACE) announces code/models on 2026-11-08 and gives NeurIPS metadata. The tree contains restoration, training/evaluation and configurations. The [Hugging Face model API](https://huggingface.co/api/models/ZZH-qwq/BRACE) lists public, ungated `syn.pth` and `real.pth`. The Bricker dataset is also public. The authors warn that released data differs from the paper version; this caveat is retained in both languages. / 已发布代码与模型，保留公开数据与论文版本差异的说明。 |
| **SGNet (JDD)** | **coming-soon → code**. The [author repository](https://github.com/laulampaul/sgnet) includes `model/sgnet.py`, data preparation and train/test shell scripts. The README's TODO list concerns remaining DF2K models/losses, not the absence of all code. No pretrained checkpoint links or releases were found. / 修正将待办列表误读为整个实现尚未公开的旧备注。 |
| **AID** | Status unchanged. The [repository notice](https://github.com/DY112/AID) says full code release is prohibited. Its [demo](https://github.com/DY112/AID/tree/main/demo) reads saved illumination results; it does not release the learned model. Demo files are not counted as a full implementation or weights. / 演示读取预存照明结果，不视为完整模型已发布。 |

All **13 previously coming-soon entries** were checked through their GitHub trees. The other entries—C2LUT, ELMformer, EGUOT-ISP, ISPW / LiteISP-in-the-wild, RIECR, RDDM, ASRD, ChameleonTuner, BinRVR and VJDD—still had placeholder/documentation-only repositories, with no verified model implementation release. Their statuses remain unchanged. AID is discussed separately above. BRACE and SGNet are the two verified upgrades.

复核了此前全部 **13 个待发布条目**的 GitHub 文件树。除上表所列项目外，C2LUT、ELMformer、EGUOT-ISP、ISPW / LiteISP-in-the-wild、RIECR、RDDM、ASRD、ChameleonTuner、BinRVR 和 VJDD 仍为占位或文档仓库，未核实到完整模型实现发布；AID 的特殊情况见上表。确认升级的是 BRACE 与 SGNet。

## Dataset entries / 数据集条目

| Dataset / 数据集 | Release and scope / 发布与范围 |
|:--|:--|
| **Bricker** | [Public Hugging Face dataset](https://huggingface.co/datasets/ZZH-qwq/Bricker); API confirms public/ungated RAW arrays and metadata. The official BRACE README lists synthetic 1,000/100 train/test and real 250/40 train/test samples, each with five RAW frames and ground truth. / 公开 RAW 数组与元数据已核实，规模采用作者发布说明。 |
| **LC-ISP** | [Author download instructions](https://github.com/CVL-UESTC/LC-ISP#dataset), Baidu code **j4g6**. The revised public split has 48,546 training and 5,400 validation samples; do not silently substitute the paper's original split. / 采用修订后的公开划分，并保留提取码。 |
| **RAWPrism** | [Author download instructions](https://github.com/TianYi-Hu-AIer/rawprism-code#data), Baidu code **zdpb**. Paper scope: 422 MEF scenes, 150 MFF pairs, 1,500 FMB-derived IVIF samples. The visible RAW in the infrared track is reconstructed, unlike the captured RAW in the other tracks. / 区分实拍 RAW 与红外分支中重建的可见光 RAW。 |

The two Baidu share pages returned **403** from this environment. Their entries link to the authors' public download instructions; the shared archive contents and download permissions were **not independently verified**. Bricker file listings were verified through the public Hugging Face API. No datasets or model binaries were downloaded or executed.

本环境访问两个百度分享页均返回 **403**。目录链接到作者公开的下载说明，**未独立核验百度压缩包内容与下载权限**；Bricker 的文件列表通过公开 Hugging Face API 核实。未下载或执行数据集及模型二进制文件。

## Search scope / 检索范围

Queried the arXiv Atom API for submissions from **2026-10-28 through 2026-11-26**, sorted newest first, using `image signal processing`, `image signal processor`, `neural ISP`, `RAW image`, `RAW-to-sRGB`, `RAW-to-RGB`, `RAW video`, `RAW denoising`, `burst super-resolution`, `color constancy`, `demosaicing` and `remosaicing`. The combined query returned **34 records**. Candidate titles/identities were compared with the existing catalog, then abstracts/full text and author repositories were examined. GitHub repository searches supplemented links given in papers. New BibTeX entries preserve arXiv author/title/year/identifier metadata; they do not invent conference pages or DOIs.

使用上述关键词检索 **2026-10-28 至 2026-11-26** 的 arXiv 新投稿，按时间倒序筛选，合并查询得到 **34 条记录**。先与已有目录去重，再核对摘要、全文及作者仓库；用 GitHub 仓库检索补充论文中的链接。新增 BibTeX 保留 arXiv 作者、标题、年份与编号，不补造会议页码或 DOI。

Excluded unrelated uses of “raw image/video,” RAW-domain Gaussian splatting, and adjacent work without a verified camera-RAW contribution within this refresh's scope. For example, PBSR synthesizes pseudo-bursts from a single photograph, Spectrify primarily studies hyperspectral generation, and RetinexGS studies 3D Gaussian reconstruction. This is a targeted refresh, not exhaustive coverage of all conference and journal releases.

排除“原始图像／视频”的无关用法、RAW 域高斯泼溅，以及本次未核实到符合收录范围的相机 RAW 贡献的相邻工作。例如 PBSR 从单张照片生成伪连拍，Spectrify 主要研究高光谱生成，RetinexGS 研究三维高斯重建。本次不宣称穷尽全部会议及期刊的新发布内容。

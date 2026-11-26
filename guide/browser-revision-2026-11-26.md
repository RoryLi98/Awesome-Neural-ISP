# Browsing revision / 网页浏览修订 · 2026-11-26

[English index](../README.md) · [中文目录](../README.zh-CN.md)

The library now supports compact browsing and expanded reading, source-backed publication chronology, separately tracked catalog/resource updates, independent publication types and subtopics, local reading lists, BibTeX copying/export and links from datasets back to associated publications. Both languages share stable paper IDs, saved papers and reading-mode preferences in the same browser.

论文库增加紧凑浏览与展开阅读、基于来源的首次发表排序、分别记录的收录／资源更新入口、独立的文献类型与子方向、本地待读收藏、BibTeX 复制与导出，以及数据集反查文献。同一浏览器中的中英文页面共用稳定文献编号、收藏和阅读模式偏好。

## Chronology / 时间记录

- **327 / 425** publications have first-submission dates checked against the arXiv Atom API. Matching titles were checked before importing dates. The source URL is retained for every date. Dates refer to the earliest arXiv submission, even when the paper was subsequently published in a later conference year. The remaining records use their stored publication year for ordering; a fabricated month/day is never shown.
- **8** additions and **5** code/weight resource changes are tracked for 2026-11-26. Earlier catalog events have not been reconstructed. These views show only recorded events, with an explanatory note.
- Date sources and event sources are stored separately in `data/catalog.yaml`; publication, collection and release dates are not interchangeable. `checked`, `summary_updated` and the historical full-classification audit date remain unchanged.

- **327 / 425 篇**已通过 arXiv Atom API 核实首次投稿日期，并在导入前核对标题；每条日期保留来源。首次投稿可能早于正式会议年份。其余文献按已有发表年份参与排序，页面不展示补造的月日。
- 记录了 2026-11-26 的 **8 项新增、5 项代码／权重资源变更**；未反推更早事件。对应入口仅显示已记录的事件，并提供说明。
- 日期来源与事件来源分别保存。全面链接核验、摘要修订和历史完整分类审计日期不因网页改版而更新。

## Classification / 分类

Task navigation, cross-task collections and general reference reports have distinct sidebar groups. A task and collection can be combined. Publication types and subtopics are independent filters with source excerpts, not extra copies of papers. There are **63** publications with reviewed type annotations and **48** with reviewed subtopics. Unreviewed entries remain explicitly selectable as not annotated. Existing model/training/signal/control coverage is also shown; architectural tags may describe documented auxiliary components rather than a whole backbone.

任务导航、跨任务专题与综合报告分别分组，任务与专题可组合筛选。文献类型和子方向是有依据摘录的独立维度，不复制论文。当前 **63 篇**有经复核的文献类型，**48 篇**有子方向。未复核条目可通过“尚未标注”筛选；现有模型、训练、信号和控制标签也显示覆盖数量。架构标签可能描述辅助组件，不据此认定整个骨干类型。

**LC-ISP is corrected from reports to end-to-end ISP**, with dataset/benchmark types, following the existing rule that task-specific dataset papers belong to their benchmarked task. Historical audit files remain snapshots of their original date. General challenge/survey/evaluation records retain their reference grouping and gain independent type annotations.

**LC-ISP 从报告类修正到端到端 ISP**，类型标为数据集／基准，符合“特定任务数据集论文按其服务任务归类”的现有规则。历史审计文件保留原始日期快照。综合挑战、综述与评测记录保留参考分组，并独立标注文献类型。

## Reading and reuse / 阅读与复用

Compact mode presents the official title, Chinese assistance where applicable, a short contribution summary and consistently placed paper/code/weights/personal actions. Details retain the full available summary, evidence-based component tags, source dates and download caveats. Reading mode opens all details; a single-paper URL opens its target regardless of stale filters. Existing `topic` collection links and `#paper-…` links remain supported.

紧凑模式保留正式标题、适用的中文辅助译名、简短贡献介绍，以及位置一致的论文／代码／权重／个人操作。详情保留已有完整总结、组件标签、来源日期和下载备注。阅读模式展开全部详情；单篇链接始终显示目标文献，并兼容已有专题及文献锚点链接。

Saved papers stay in local browser storage, without an account or server. Export uses the complete filtered selection, including papers beyond the first displayed page, and includes only records with source-backed BibTeX (**250** available). A message reports the number exported relative to the selected records; missing citations are never fabricated. Clipboard failures open a selectable manual-copy dialog. If local storage is unavailable, the current visit still supports an in-memory list and reports the limitation.

收藏保存在本地浏览器，无需账户或服务器。导出针对完整筛选结果，包含尚未分页显示的条目，仅导出有来源的 BibTeX（当前 **250 篇**）；提示实际导出数与选择总数，不补造缺失引文。剪贴板不可用时打开可手动选取的复制窗口。本地存储不可用时仍支持本次访问中的临时清单，并给出说明。

## Verification / 验证

Data validation and regression checks cover source-backed dates, independent type annotations, LC-ISP's primary task, bilingual payload consistency, publication identity, existing taxonomy and resource exports. Node tests cover first-publication chronology, missing dates, independent event views, share URLs and citation integrity. Browser checks cover both languages, compact/reading modes, recent views, task/collection filters, dataset reverse links, saved papers, an actual BibTeX download and single-paper sharing; desktop and phone layouts are inspected for overflow.

数据校验与回归检查覆盖日期来源、独立类型、LC-ISP 主分类、双语数据一致性、文献身份、原有分类及资源导出。Node 测试覆盖首次发表排序、缺失日期、独立事件入口、分享链接和引文完整性。浏览器检查覆盖双语、两种阅读模式、更新入口、任务／专题组合、数据集反查、收藏、实际 BibTeX 下载及单篇分享，并检查桌面和手机布局溢出。

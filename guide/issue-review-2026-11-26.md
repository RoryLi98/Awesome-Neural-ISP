# Link issue review / 链接问题复核 · 2026-11-26

[English index](../README.md) · [中文目录](../README.zh-CN.md)

The repository has four open issues, all automated weekly link reports. Their seven distinct reported URLs were fetched again on **2026-11-26**. Every URL returned **HTTP 200**, with a matching page title. No URL replacement or removal was warranted. This verifies the reported pages; it does not claim that model binaries were downloaded or run, that dataset access requires no registration, or that transient failures cannot recur.

仓库有四个未关闭 issue，均为自动生成的每周链接报告。**2026-11-26** 重新请求其中涉及的七个不同链接，均返回 **HTTP 200**，页面标题与对应资源一致，因此保留原链接。此次核实针对报告中的页面，不代表下载或运行了模型，不代表数据集无需注册，也不保证暂时性故障不会再次发生。

| Issue | Reported problem / 原报告问题 | Current verification / 当前核验 |
|:--|:--|:--|
| [#5](https://github.com/RoryLi98/Awesome-Neural-ISP/issues/5) | DND returned 503; MAI 2021 CodaLab timed out. / DND 返回 503，MAI 2021 赛题超时。 | Both return 200. DND identifies the Darmstadt Noise Dataset; CodaLab identifies the Mobile AI 2021 Learned Smartphone ISP Challenge. / 两者均恢复，页面身份对应。 |
| [#6](https://github.com/RoryLi98/Awesome-Neural-ISP/issues/6) | CodaLab and the NeurIPS 2023 LLF-LUT paper timed out. / CodaLab 与 LLF-LUT 论文页超时。 | Both return 200; NeurIPS displays the matching official title. / 两者均恢复，NeurIPS 页面标题匹配。 |
| [#7](https://github.com/RoryLi98/Awesome-Neural-ISP/issues/7) | MAI 2021 CodaLab timed out. / MAI 2021 赛题超时。 | Returns 200 and displays the correct competition. / 返回 200，赛题对应。 |
| [#8](https://github.com/RoryLi98/Awesome-Neural-ISP/issues/8) | Four GitHub resource pages returned 503, repeated in README and WEIGHTS. / 四个 GitHub 资源页返回 503，在两个导出文件中重复出现。 | All four return 200 with the matching repository/path title. / 四个页面均恢复，仓库及路径标题对应。 |

## Verified URLs / 核验链接

- [Style-AWB model download script](https://github.com/birdortyedi/lighting-as-style-awb-correction/blob/master/models/download.py)
- [GCP-Net committed checkpoint](https://github.com/GuoShi28/GCP-Net/blob/main/experiments/gcpnet_model/600000_G.pth)
- [LED pretrained-model documentation](https://github.com/Srameo/LED/blob/main/docs/pretrained-models.md)
- [VD_raw baseline checkpoint](https://github.com/tju-chengyijia/VD_raw/blob/main/model_dir_cwb/nets/checkpoint_000040.tar)
- [MAI 2021 Learned Smartphone ISP Challenge](https://competitions.codalab.org/competitions/28054)
- [LLF-LUT NeurIPS 2023 publication](https://papers.nips.cc/paper_files/paper/2023/hash/b3a08d179347e33414badadf100e4e8d-Abstract-Conference.html)
- [Darmstadt Noise Dataset](https://noise.visinf.tu-darmstadt.de/)

## Checker changes / 检查器调整

The weekly check reduces concurrency from **8 to 4**, increases the timeout from **30 to 60 seconds**, increases retries from **2 to 3**, and waits at least **3 seconds** between retries. HTTP 503 and timeouts remain failures if retries are exhausted; they are not accepted or excluded to suppress reports. The workflow checks both language editions and preserves its Markdown report as a downloadable Actions artifact.

每周检查并发从 **8 降到 4**，超时从 **30 秒增至 60 秒**，重试从 **2 次增至 3 次**，重试之间至少等待 **3 秒**。重试后仍存在的 503 与超时继续作为失败报告，不通过接受状态码或排除 URL 隐藏错误。工作流同时检查中英文页面，并将 Markdown 报告保存为 Actions 可下载附件。

The official **lychee v0.24.2** Windows release was verified against its published SHA-256 checksum and run locally against the seven reported URLs with this configuration and a stricter `--accept '200..=299'` override: **7 successful, 0 timeouts, 0 errors, 0 excluded**. Thus none passed merely because the normal checker accepts bot-blocking HTTP 403/429 responses.

已使用官方 **lychee v0.24.2** Windows 发行包核验公开 SHA-256 校验和，并以当前配置及更严格的 `--accept '200..=299'` 检查这七个链接：**7 个成功、0 个超时、0 个错误、0 个排除项**。没有链接仅因常规配置接受反爬 403／429 状态而通过。

The GitHub issues remain open until the maintainer closes them. This review makes no remote issue changes and does not imply that the revised workflow has already run on GitHub.

GitHub issue 保持未关闭，等待维护者处理；此次仅在本地核验并修改检查配置，不代表修订后的工作流已经在 GitHub 执行。

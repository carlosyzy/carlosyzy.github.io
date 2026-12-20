# Boo Engine 静态文档网

## 文档结构

使用文档位于 pages/docs/core，遵循源码模块分类：图形渲染（Shader、材质）、场景、组件（渲染组件 / 其他组件，各自分 UI 与 3D）、动画、资产、声音等。动画系统放在组件系统与资产系统之间；动画和骨骼数据资产仍归资产系统。

## 首页场景视频

images/promo 下的 space、field、city、ocean 四组 MP4 与 JPG，分别展示完整场景流程：太空 72 秒，其余 48 秒。720p、30 fps、正常 1 倍速、正向播放、无音轨；首页每次随机选一个自动循环。首页不显示播放或暂停按钮。视频为 H.264/yuv420p，moov 前置。

MyDream Windows 工程中执行 `powershell -File Windows/capture-promos.ps1 -FFmpeg <支持libx264的ffmpeg.exe绝对路径>` 可重新录制。引擎使用统一固定时钟逐帧更新与渲染，每秒 30 帧，镜头与 shader 时间同步。完整流程只按原始顺序编码。原始 BGRA 文件共约 24 GB，每次录制覆盖对应文件；可用 -Frames 与 -Output 指定目录。

H5 是此静态站的项目名称，不表示引擎提供 Web 运行后端。

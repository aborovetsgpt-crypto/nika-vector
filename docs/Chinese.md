# Nika Vector 位图描摹工具

[Русский](../README.md) · [English](English.md) · **简体中文** · [支持项目](../SUPPORT.md)

**[下载 0.6.1](https://github.com/aborovetsgpt-crypto/nika-vector/releases/download/v0.6.1/Nika_Vector.html) · [发布说明](https://github.com/aborovetsgpt-crypto/nika-vector/releases/tag/v0.6.1)** · [历史版本](../versions/) · [SHA-256 校验值](../SHA256SUMS)

**Nika Vector** 可将 PNG、JPEG 和 WebP 位图转换为可编辑的 SVG 路径。你可以在 Adobe Illustrator、CorelDRAW、Inkscape、Affinity Designer、Figma 或其他支持导入 SVG 的编辑器中继续调整标志、纹样和线稿。只需一个 HTML 文件，即可在浏览器中离线使用。图片在本机处理。界面为俄语，内置俄语、英语和简体中文帮助。

![用程序生成的条纹测试图](../examples/waves.svg)

## 第一次导出 SVG

1. 点击上方下载链接，将 **Nika_Vector.html** 保存到本机，用现代浏览器打开。
2. 将图片拖入窗口。在 **Ширина** 中设置宽度（毫米），高度按原图比例计算。点击 **Векторизовать** 开始描摹。
3. 拖动滑块对比原图与矢量图，检查字形内部的留白和相邻色块的边界。**Контуры** 显示轮廓，**Узлы** 显示节点。点击色块即可换色。
4. 修改参数后请重新描摹，再点击 **Скачать SVG** 下载文件。在矢量编辑器中调整节点。

## 选择预设

程序自动识别密集黑白条纹，其他图片默认使用六色标志模式 **Знак**。手动切换预设后，程序会保留你的选择，直到重新开启自动识别。平面插画可选 **Иллюстрация**，剪影可选 **Орнамент**，渐变可选 **Градиенты**，条纹可选 **Полосы и штрихи**。小字粘连时，可尝试将最小面积调为 0–3 平方像素，容差调为 0.35 像素，同时留意节点数量。

## 版本演进

[0.4](../versions/Nika_Vector_0.4.html) 支持彩色区域与共享边界。[0.5](../versions/Nika_Vector_0.5.html) 改进曲线拟合，支持重复形状与渐变。[0.5.1](../versions/Nika_Vector_0.5.1.html) 加入条纹局部阈值处理。[0.6](../versions/Nika_Vector_0.6.html) 增加独立的矢量明暗层、曲线统计和可选的 CorelDRAW 检测宏。[0.6.1](../versions/Nika_Vector_0.6.1.html) 增加条纹自动识别。主下载文件在原版 0.6.1 算法的基础上附带三语帮助。

## 生产前检查

细线和小字可能粘连。大图会缩小到总像素不超过 600 万、单边不超过 5,000 像素。SVG 使用 RGB 颜色。用于切割时请关闭明暗层 **Слой светотени**，将重叠量 **Нахлёст** 设为零，并检查背景、交叉点、路径闭合情况和实际尺寸。已在 CorelDRAW 2026 中测试过 0.4 版的四个 SVG 文件。当前版本的透明度导入效果仍待验证。

BAS 按钮可下载 VBA 检测模块。请先检查代码再导入，运行 **CheckNikaSVG06**，选择测试 SVG 文件或测试文件夹。宏会使用临时文档，并将报告保存在原文件旁边。

上图包含 22 条闭合子路径、618 个线段和曲线段。开发者可在项目根目录使用 Node.js 22 或更高版本运行 `node examples/check.cjs` 进行复测。在一张 578 × 960 像素的条纹测试图中，关闭明暗层时，路径段数从 0.5.1 版的 2,892 降至 0.6 版的 2,276。尚未测量人工修改所需的时间。此版本尚未选定开源许可证。

<details>
<summary>GitHub 相关主题</summary>

**位图描摹** · [vectorization](https://github.com/topics/vectorization) · [vectorizer](https://github.com/topics/vectorizer) · [raster-to-vector](https://github.com/topics/raster-to-vector) · [image-tracing](https://github.com/topics/image-tracing) · [png-to-svg](https://github.com/topics/png-to-svg) · [jpg-to-svg](https://github.com/topics/jpg-to-svg) · [webp-to-svg](https://github.com/topics/webp-to-svg)

**图形设计** · [svg](https://github.com/topics/svg) · [vector-graphics](https://github.com/topics/vector-graphics) · [bezier-curves](https://github.com/topics/bezier-curves) · [logo-design](https://github.com/topics/logo-design) · [graphic-design](https://github.com/topics/graphic-design)

**编辑器** · [adobe-illustrator](https://github.com/topics/adobe-illustrator) · [coreldraw](https://github.com/topics/coreldraw) · [inkscape](https://github.com/topics/inkscape) · [affinity-designer](https://github.com/topics/affinity-designer) · [figma](https://github.com/topics/figma)

**技术** · [javascript](https://github.com/topics/javascript) · [html5](https://github.com/topics/html5) · [offline](https://github.com/topics/offline)

</details>

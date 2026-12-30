# 杏窗小筑 · 资源与许可

## 代码和许可文件

- 仅提供在线体验，项目代码不对外分发。
- Three.js 0.180.0 和 RoundedBoxGeometry 由 Three.js 作者提供，保留 [原始许可](licenses/three.txt)。
- `THIRD_PARTY.md` 是随包资源清单。网页使用系统字体，没有分发字体文件。

## 表面贴图

以下六张 WebP 均为本项目程序生成。生成过程使用固定随机种子、数学函数和程序噪声，无外部材质库、照片或生成式图像输入。

| 文件 | 内容 | 来源与许可 |
|---|---|---|
| `maps/boucle.webp` | 圈绒与毛圈织物 | 本项目程序生成 |
| `maps/calcite.webp` | 石材纹理与细脉 | 本项目程序生成 |
| `maps/flax.webp` | 亚麻经纬与纱线 | 本项目程序生成 |
| `maps/grain.webp` | 细颗粒与微表面起伏 | 本项目程序生成 |
| `maps/lime.webp` | 墙面灰泥与细斑 | 本项目程序生成 |
| `maps/oak.webp` | 橡木年轮、木节与木孔 | 本项目程序生成 |

## 图纸、窗景和光照

| 文件 | 来源和用途 |
|---|---|
| `plans/apricot.png` | 本项目原创平面图 |
| `maps/day.webp` | 本项目用 OpenAI 图像生成工具生成的日间远景，随网页提供 |
| `maps/night.webp` | 本项目用 OpenAI 图像生成工具生成的夜间远景，随网页提供 |
| `probes/0.webp` 至 `probes/8.webp` | 本项目按标准家具、墙窗与灯光计算的六向采光数据 |
| `light/layout.json` | 本项目根据房屋模型计算的光照索引 |
| `light/bounce.png` | 本项目计算的日光和反弹光分布 |
| `light/lamps.png` | 本项目计算的灯光和遮蔽分布 |
| `light/vertices.bin.gz` | 本项目计算的家具表面光照数据 |
| `light/probes.json` | 本项目计算的空间采光数据 |

家具、植物、图标和墙上插画由项目代码绘制。窗外两幅远景单独列示，未将其标为公共领域或第三方材质库素材。

## 现场录音

以下音效按 CC0 提供。

| 网页文件 | 作者 | 录音原页 | 许可 | 取用秒段 |
| --- | --- | --- | --- | --- |
| `sound/draw.mp3` | 478oUUGLdhedgLJ | Curtains being drawn · Freesound 718599 | CC0 | 0.051–1.141 |
| `sound/on.mp3` | Philip_Berger | Light Switch on · Freesound 788643 | CC0 | 0.035–0.225 |
| `sound/off.mp3` | ChrisTutorials | Light Switch Turn Off Sound · Freesound 440499 | CC0 | 0.065–0.342 |
| `sound/step-a.mp3` | florianreichelt | Footsteps on hollow wood · Freesound 459970 | CC0 | 5.875–6.200 |
| `sound/step-b.mp3` | florianreichelt | Footsteps on hollow wood · Freesound 459970 | CC0 | 6.237–6.600 |
| `sound/pin.mp3` | Atrius1 | 55_Coger_Foto.wav (Sliding Paper) · Freesound 470189 | CC0 | 0.028–0.344 |
| `sound/block.mp3` | Stefan021 | Wooden Pieces Dropping · Freesound 883789 | CC0 | 0.524–0.940 |

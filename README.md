# MC建筑工具箱

MC建筑工具箱是一款面向 Minecraft 建筑创作者的格式转换与预览工具，支持多种建筑格式互转、3D 预览、像素画生成和立体文字导出。

- GitHub 仓库：<https://github.com/1522463898/buildtool>
- GitHub Pages：<https://1522463898.github.io/buildtool/>
- 项目主页：<https://buildtool.xiaozhouweb.com/>

## 快速开始

### 直接打开

双击 `index.html` 即可进入首页。格式互转、建筑预览、像素画和示例文件都可以直接使用。

3D 立体文字页需要读取字体和材质文件，请通过本地服务器打开。

### 本地服务器

需要 Node.js 16 或更高版本，双击：

```
启动本地服务器.bat
```

脚本会启动 `server.js`，并自动打开 `http://127.0.0.1:8080/index.html`。端口被占用时会自动顺延。

也可以手动启动：

```bat
node server.js
:: 或者
python -m http.server 8080
```

## 功能

- **格式互转**：在 mcstructure、bdx、schem、schematic、litematic、nbt、mcfunction、txt 以及多种 JSON 建筑格式之间转换。
- **建筑预览**：解析建筑文件并在浏览器中渲染，支持单文件与批量预览。
- **像素画**：上传图片，按方块调色板量化为像素画，并导出为建筑格式。
- **3D 立体文字**：输入文字，生成可导入游戏的立体文字建筑。
- **建筑旋转**：按 90° 旋转建筑，并同步调整命令方块朝向。
- **辅助工具**：艺术字、特殊符号、选择器生成、execute 语法转换、rawJSON 编辑、T显动画。

## 支持格式

**可生成：**
`mcstructure`、`bdx`、`schem`、`schematic`、`litematic`、`nbt`、`mcfunction`、`txt`、
`FuHongBuild JSON`、`小绵羊 JSON`、`原版 JSON`、`sibi`、`reb`、`qingxu`、`timebuilder`、`runaway_json`

**可解析：**
`mcstructure`、`bdx`、`schem`、`schematic`、`litematic`、`nbt`、
`sibi`、`reb`、`qingxu`、`timebuilder`、`runaway_json`、`FuHongBuild`、`小绵羊`、`原版 JSON`

## 目录结构

```
MC建筑工具箱/
├─ index.html / *.html          # 页面
├─ server.js                    # 本地服务器
├─ 启动本地服务器.bat            # Windows 启动脚本
├─ README.md
├─ js/
│  ├─ convert-core.js           # 格式转换内核
│  ├─ json-convert.js           # 格式互转
│  ├─ preview.js                # 建筑预览
│  ├─ pixel.js                  # 像素画
│  ├─ 3dtext.js                 # 3D 立体文字
│  └─ ...
├─ assets/                      # 样式、图标、字体、材质
├─ lib/                         # NBT、zlib、Brotli 等基础库
├─ textures/                    # 方块贴图
├─ data/                        # 贴图与调色板数据
└─ samples/
   ├─ input_building.json       # 示例建筑
   ├─ outputs/                  # 各格式导出样例
   └─ 说明.md
```

## 开发说明

格式转换统一通过 `ConvertCore.generate(blocks, target, { name })` 调用：

- `blocks`：`[{ name, x, y, z, command?, data?, auto?, tickDelay?, conditional?, _properties? }]`
- `target`：目标格式，如 `mcstructure`、`schem`、`nbt`
- 返回：`{ data, ext, mime }`

解析方法位于 `js/json-convert.js`，按格式提供 `parseMcStructure`、`parseSchem`、
`parseSchematic`、`parseLitematic`、`parseNbtJava` 等，预览页与互转页共用。

## 使用提示

1. 3D 立体文字页的字体和材质通过 HTTP 加载，请使用本地服务器打开。
2. AI 建筑生成、动画、MIDI、音符盒、图片转材质包、文本转粒子、地图查询等功能需要配置对应服务后使用。
3. 浏览器建议使用较新版本的 Edge、Chrome 或 Firefox。

## 开源协议

本项目采用 [GNU Affero General Public License v3.0](LICENSE) 发布。


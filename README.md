# 江南纪 · 唐代江南交互历史地图

独立 React + TypeScript 桌面网页项目，不关联、不修改已有作品集。当前为功能研究原型，未上线，未连接远程 GitHub 仓库，不含 AI 问答。

## 本地使用

标准环境：Node.js 22.12+（建议 24）、npm。

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

本次机器缺少 npm，但有 Codex 缓存的 pnpm。可直接使用项目提供的脚本（自动寻找标准 npm 或已存在的缓存工具，不下载工具）：

```sh
./run.sh dev
./run.sh test
./run.sh build
./run.sh preview
```

浏览器打开终端输出的本机地址。构建结果为 `dist/`，无需地图密钥，无外部瓦片、字体或 API 请求。不要直接双击 index.html，应通过预览服务访问。

## 已实现

- 618—907 年连续拖动时间轴、年份跳转、阶段快捷按钮、播放暂停、1/2/5 年步长，到 907 自动停止。
- D3 Geo 墨卡托投影 + D3 Zoom，鼠标拖动、滚轮缩放、按钮缩放与复位；列表定位城市。
- 城市、事件、人物、水运、文化、行政区划六个独立图层开关。
- 城市和事件点击详情、按年份筛选；搜索当前已启用图层的有效记录。
- 人物示例按年份显示行迹节点，点击节点跳转年份。
- 古今对照目前为古名与现代地名并列展示及现代近似坐标，不是历史舆图叠加或考证后的地理复原。
- 行政区划为空数据，占位提示而非虚构边界。

## 历史内容与研究边界

**所有记录均为未考证示例。** 没有已核实的历史事实库。有效年份用于测试筛选，不表示该历史名称、地点或事件在该时段已获考证。人物节点与连线不能作为实际行程引用。底图只展示经纬网与点位，没有虚构陆地、海岸线或历史疆界。

当前地图为长江下游研究视窗，并非已经界定的唐代“江南道”行政区。真正的江南研究范围须另行考证。使用 D3 是为了让本版不依赖外部地图网络和授权；后续可在保留数据与时间模型的同时替换为 MapLibre。

## 数据架构与扩展

- `src/model.ts`：图层、记录类型、时间筛选和播放边界逻辑。
- `src/data/records.json`：城市、事件、文化点记录；每条含唯一 id、图层、起止年份、经纬度、说明、可信度和来源。
- `src/data/people.json`：人物及带年份的节点。
- `public/data/routes.geojson`：独立可替换的水运关联示意线。
- `public/data/boundaries.geojson`：空边界集，待录入经过考证且具备使用许可的 GeoJSON。
- `src/main.tsx`：地图与界面联动。目前尚未接入边界渲染，补充真实边界时需实现渲染器与年份筛选，不会仅通过添加多边形就自动显示。

坐标顺序 `[经度, 纬度]`，WGS84。`start`、`end` 为包含两端的有效时间。新增资料应附具体书名、卷次、页码或稳定链接，并补充年代/坐标不确定性及授权信息；审核后才可扩展 `status` 为 verified。不要直接去掉示例提示冒充已核实内容。可向人物 JSON 追加带唯一 ID 的人物记录。界面会为每个人生成入口，并按时间展示其节点。

## 验证状态

已通过 TypeScript 类型检查、Vite 生产构建、4 项自动测试（时间边界、播放范围、数据状态与唯一标识、边界为空）。当前环境拒绝本地预览服务器监听端口，Chrome 自动化启动也受限。以下浏览器交互需要在可运行本地预览的环境验收。

验收：拖动 618/907、播放到末年、暂停、缩放复位、点击城市与事件、六图层逐一切换、822/825/826 人物节点、古今地名切换、搜索无结果。755—763 开启事件图层可见事件占位；820—826 开启文化图层可见文化占位。

## GitHub 与 Cloudflare Workers

已准备 `.github/workflows/check.yml` 与 `wrangler.jsonc`，未配置凭据，未创建远程仓库，未执行上线。配置方式依据 Cloudflare 官方文档：https://developers.cloudflare.com/workers/static-assets/ 。

1. 在 GitHub 新建**独立空仓库** `jiangnan-atlas`（不要选择个人作品集仓库），再从本项目目录执行：

```sh
git add .
git commit -m "Build Jiangnan atlas MVP"
git remote add origin https://github.com/YOUR_ACCOUNT/jiangnan-atlas.git
git push -u origin main
```

`YOUR_ACCOUNT` 必须换为自己的账号。GitHub 登录或推送鉴权请在自己的终端完成，不要把密码或令牌发到聊天中。

2. Cloudflare 控制台 → Workers & Pages → 创建 Worker → 导入刚才的 GitHub 仓库，只授权该仓库。
3. 根目录为仓库根目录；构建命令 `npm install && npm run build`；部署命令 `npx wrangler deploy`。Worker 名称为 `jiangnan-atlas`，如账号内已存在请改为独立新名称，不能覆盖其他项目。
4. 或本机安装 npm 后执行 `npx wrangler login`，确认账号，再 `npm run deploy`。
5. 只有部署成功返回 workers.dev 地址且实际打开验收后，才算上线。首次可能需要用户开通 workers.dev 子域名。

GitHub 检查流程只构建与测试，不自动发布，不需要保存 Cloudflare 密钥。pnpm 锁文件已提供；若使用 pnpm 可运行 `pnpm install --frozen-lockfile`。npm 首次安装生成 package-lock 后应提交并将 CI 改为 npm ci。

---

部署：main 分支推送到 GitHub 后由 Cloudflare Workers Builds 自动执行 `npx wrangler deploy`，站点由 `site/` 目录静态托管（见 `wrangler.jsonc`）。

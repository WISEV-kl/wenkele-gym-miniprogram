# 温可乐健身 · 门店小程序

> 健身房门店场景的微信小程序：馆主建店勾器械 → 生成门店码 → 顾客扫码 → 答 3 题 → 看专属训练方案。

## 两个角色

| 角色 | 页面 | 能力 |
|---|---|---|
| **馆主** | `pages/admin` | 邮箱验证码登录、多门店管理、器械图片卡片勾选、差异保存、分享门店、数据看板（累计/今日/会员数/热门动作） |
| **会员** | `pages/gym` | 输门店码或点分享卡片进店、3 题问卷（伤病/基础/时长）、动作卡带器械图、打卡记录 |

## 核心逻辑

- `utils/gym-engine.js`：13 类器械 + 22 动作精确映射 + 匹配算法（从 Web 版移植）
  - 伤病拦截（腰/膝/肩/腕动作过滤）、新手基础动作筛选、按时长出 3/5/7 个动作
- 器械库去掉了单杠/壶铃/徒手，只保留健身房实有器械
- 登录：邮箱 OTP，带 15 秒超时兜底（避免真机网络卡住时永久转圈）

## 云服务

- WorkBuddy 云服务，独立 appId：`wbapp_uyCfrg193XucokHOkUV7cK`
- 数据表：`gym_locations` / `gym_equipment` / `workout_logs`
- RLS：读全开（顾客要按码查店）、写仅本人（`owner_id = auth.uid()`）
- `utils/cloud.js` 用 publicConfig 初始化，别改 endpoint / publishableKey

## 本地开发

```bash
npm install
# 微信开发者工具打开项目根目录，需配 AppID（project.config.json 当前为 wx4e9fe5257ffb90e2）
# 用工具「构建 npm」生成 miniprogram_npm
```

> 仓库里的 `miniprogram_npm/` 是手动构建产物，仅供 WorkBuddy 预览加载；正式上传时发布流程会重新构建并降级，不受影响。

## 状态

- ✅ 工程、云服务、页面、数据看板全部完成；WorkBuddy 应用卡预览可用
- ⚠️ 体验版发布曾失败（平台侧原因，笼统提示"请稍后重试"），待重试/排查
- ⚠️ 真机登录与读写未验证（本机无微信开发者工具）
- 📌 会员数据不登录、按本地匿名 ID 统计；换设备视为新访客

## 姊妹项目

Web 版（含训练方案引擎 + 健身房网页端）见 [wenkele-fitness](https://github.com/WISEV-kl/wenkele-fitness)。

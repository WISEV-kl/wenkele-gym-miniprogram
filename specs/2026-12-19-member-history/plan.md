# 会员训练历史 · 任务计划

## T1 数据层
- 新建 `utils/history.js`：`loadHistory(visitorId)` 查 workout_logs 按 visitor_id 过滤，返回规范化的记录数组；`calcStats(records)` 算累计次数/连续天数/最近日期
- 完成条件：Node 里 mock cloud 可跑，连续天数算法有边界测试（空/单日/跨日/断档）

## T2 页面
- 新建 `pages/history/history.{js,wxml,wxss,json}`：概览卡 + 记录列表 + 空态/错误态/重试
- app.json 注册页面
- 完成条件：四件套齐全、wxapp-dev 校验 0 阻断

## T3 接入
- `pages/gym/gym.js` 结果页加「我的训练记录」入口（navigateTo 带必要参数）
- 完成条件：从结果页可进入历史页，返回不丢状态

## T4 验证
- Node 单测覆盖 calcStats 边界；全项目 JS/JSON 语法校验；wxapp-dev 项目校验
- 真机/预览人工流：出方案 → 看历史 → 看到刚打卡的记录
- 完成条件：全部通过，无 blocking

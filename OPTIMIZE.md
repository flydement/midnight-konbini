# OPTIMIZE

## 状态
开始优化时，本地 main 落后远端 6 个提交（v36–v40）。远端已修好我发现的问题，我丢弃了本地重复修改，没有叠加改动：
- 研味工坊一打开就抛 `ReferenceError: SHELVES is not defined`（`app.js` 漏 import，同时影响手机端货架滑动）。
- 两道隐藏食谱使用招牌限定食材，永远无法发现。
- `scripts/check.mjs` 的研味工坊用例误报。

## 验证（基于 origin/main，v40）
- `node scripts/check.mjs`：ALL CHECKS PASSED。
- 无头 Chrome（CDP，随机端口，只关自己启动的进程）：桌面 1280×800、手机 390×844，干净存档，走完迎客、一键搭配、结账出小票、研味工坊、御神签、扭蛋机、开始值班。无页面异常、无横向溢出。
- 控制台只有 `navigator.vibrate` 的 Chrome 提示（脚本点击不算真实触摸），不是代码错误。

## 仍未做
- 数值平衡多种子模拟。
- 可访问性审计（焦点环、aria、对比度）与音效调整。
- `js/app.js`（约 6000 行）、`styles/main.css` 未拆分。
- README 中的数量（商品、食谱、顾客等）未逐项核对。

# API Balance Widgets

运行在 [Scriptable](https://scriptable.app/) 上的 iOS 桌面小组件集合，实时显示各类大模型 API 账户余额。

---

## 预览

两个小组件均以深色背景 `#1a1a1c` 展示，风格统一：

- **白色标题** — 平台名称
- **余额数字 + 币种** — 绿色（正常）/ 红色（异常或网络错误）/ 橙色（字段解析失败，仅 MiMo）

---

## DeepSeek — 余额小组件

文件：`Deepseek_Remain.js`

### 安装与使用

#### 1. 安装 Scriptable

在 App Store 搜索并安装 [Scriptable](https://apps.apple.com/app/scriptable/id1405459188)。

#### 2. 导入脚本

1. 打开 Scriptable，点击右上角 **+** 新建脚本。
2. 将 `Deepseek_Remain.js` 的内容完整粘贴进去。
3. 将第 4 行的 `API_KEY` 替换为你自己的 [DeepSeek API Key](https://platform.deepseek.com/api_keys)：

```js
const API_KEY = "sk-your-actual-api-key";
```

#### 3. 添加到桌面

1. 回到 iOS 主屏幕，长按空白处进入编辑模式。
2. 点击左上角 **+** → 搜索 **Scriptable** → 选择**小号**组件。
3. 将组件添加到桌面后，长按组件 → **编辑小组件** → Script 选择你刚保存的脚本。
4. 点击空白处退出，组件即开始运行。

### 自定义

| 修改项 | 位置 | 说明 |
|--------|------|------|
| API Key | 第 4 行 `API_KEY` | 替换为你的 DeepSeek API Key |
| 小组件尺寸 | 第 73 行 | `presentSmall()` 改为 `presentMedium()` 或 `presentLarge()` |

### 效果说明

- **正常**：余额数字显示为亮绿色 `#32d74b`
- **接口异常**：显示"接口异常"并变为红色 `#ff3b30`
- **网络错误**：显示"网络错误"并变为红色

### 依赖

- [Scriptable](https://scriptable.app/) (iOS)
- DeepSeek API Key
- 网络连接（调用 `api.deepseek.com/user/balance`）

---

## License

MIT

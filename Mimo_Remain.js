// ==========================================
// 请在下方替换为您自己的 Xiaomi MiMo API Key (sk-开头)
// ==========================================
const API_KEY = "sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";

async function createWidget() {
  // 创建小组件容器，保留黑底极简风格
  let widget = new ListWidget();
  widget.backgroundColor = new Color("#1a1a1c");
  widget.setPadding(20, 20, 20, 20);

  let balanceText = "0.00";
  let currency = "CNY";
  let balanceColor = new Color("#32d74b"); // 正常时的亮绿色

  try {
    // 发起网络请求获取 MiMo 实时余额
    // 小米 MiMo 兼容 OpenAI 标准接口协议
    let req = new Request("https://api.xiaomimimo.com/v1/dashboard/billing/subscription");
    req.headers = {
      "Accept": "application/json",
      "Authorization": `Bearer ${API_KEY}`
    };
    
    let res = await req.loadJSON();
    
    // 兼容解析不同大模型平台可能返回的字段结构
    if (res) {
      if (res.balance !== undefined) {
        balanceText = parseFloat(res.balance).toFixed(2);
      } else if (res.total_balance !== undefined) {
        balanceText = parseFloat(res.total_balance).toFixed(2);
      } else if (res.hard_limit_usd !== undefined) {
        // 部分兼容 OpenAI 协议的接口会将额度放在 limit 字段中
        balanceText = parseFloat(res.hard_limit_usd).toFixed(2);
      } else {
        balanceText = "解析失败";
        balanceColor = new Color("#ff9f0a"); // 找不到字段时变橙色警告
      }
    } else {
      balanceText = "接口异常";
      balanceColor = new Color("#ff3b30"); // 报错时变红
    }
  } catch (e) {
    console.log("网络请求失败: " + e);
    balanceText = "网络错误";
    balanceColor = new Color("#ff3b30");
  }

  // 1. 渲染标题部分
  let titleElement = widget.addText("MiMo 余额");
  titleElement.textColor = new Color("#ffffff");
  titleElement.font = Font.semiboldSystemFont(17);
  
  widget.addSpacer(12);

  // 2. 渲染余额数字部分
  let amountElement = widget.addText(`${balanceText} ${currency}`);
  amountElement.textColor = balanceColor;
  amountElement.font = Font.boldSystemFont(26);
  
  // 强制左对齐
  titleElement.leftAlignText();
  amountElement.leftAlignText();

  widget.addSpacer();

  return widget;
}

// 运行逻辑
let widget = await createWidget();
if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  // 预览小号正方形组件
  widget.presentSmall();
}
Script.complete();
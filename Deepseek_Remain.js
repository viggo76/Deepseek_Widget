// ==========================================
// 请在下方替换为您自己的 DeepSeek API Key
// ==========================================
const API_KEY = "sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";

async function createWidget() {
  // 创建小组件容器
  let widget = new ListWidget();
  // 设置背景色为图片中的深灰色
  widget.backgroundColor = new Color("#1a1a1c");
  // 调整内边距，使其视觉居中舒适
  widget.setPadding(20, 20, 20, 20);

  let balanceText = "0.00";
  let currency = "CNY";
  let balanceColor = new Color("#32d74b"); // 正常时的亮绿色

  try {
    // 发起网络请求获取实时余额
    let req = new Request("https://api.deepseek.com/user/balance");
    req.headers = {
      "Accept": "application/json",
      "Authorization": `Bearer ${API_KEY}`
    };
    
    // 等待接口返回 JSON 数据
    let res = await req.loadJSON();
    
    if (res && res.balance_infos && res.balance_infos.length > 0) {
      balanceText = res.balance_infos[0].total_balance;
      currency = res.balance_infos[0].currency;
    } else {
      balanceText = "接口异常";
      balanceColor = new Color("#ff3b30"); // 异常时变红
    }
  } catch (e) {
    console.log("网络请求失败: " + e);
    balanceText = "网络错误";
    balanceColor = new Color("#ff3b30");
  }

  // 1. 渲染标题部分
  let titleElement = widget.addText("DeepSeek 余额");
  titleElement.textColor = new Color("#ffffff");
  titleElement.font = Font.semiboldSystemFont(17);
  
  // 添加中间的间距
  widget.addSpacer(12);

  // 2. 渲染余额数字部分
  let amountElement = widget.addText(`${balanceText} ${currency}`);
  amountElement.textColor = balanceColor;
  amountElement.font = Font.boldSystemFont(26);
  
  // 强制左对齐
  titleElement.leftAlignText();
  amountElement.leftAlignText();

  // 添加底部弹性空间，把文字往上顶一顶
  widget.addSpacer();

  return widget;
}

// 运行逻辑
let widget = await createWidget();
if (config.runsInWidget) {
  // 在桌面上运行时
  Script.setWidget(widget);
} else {
  // 在 App 内测试时预览小号组件（图片里的正方形大小）
  widget.presentSmall();
}
Script.complete();
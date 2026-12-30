// ============================================================================
// FoldPop 折派 · 店主唯一上线配置文件 (shop-config.js)
// 上线发卡前，只需在此文件填入你的收银链接、二维码或统计 ID，无需改动其它源码。
// ============================================================================
window.FOLDPOP_SHOP = {
 // 1. 自动发卡商品跳转链接（支持面包多、小红书商品页、闲鱼、微店等；留空则展示复制店铺口令按钮）
 checkoutUrls: {
  all: '',      // 全站买断通票（¥59）商品链接
  single: '',   // 单款通用任选码（¥6.9~¥9.9）商品链接
  series: ''    // 主题系列包（¥16.8~¥19.9）商品链接
 },

 // 2. 海外英文版收银台链接（支持 Lemon Squeezy / Gumroad / Stripe Payment Link）
 globalCheckoutUrl: '',

 // 3. 国内扫码收银二维码图片路径（例如将店铺二维码存为 'assets/shop-qr.png' 并填在此处；留空显示内置矢量示意码）
 qrImage: '',

 // 4. 未填跳转链接时，点击「复制小红书店铺名」复制的引流口令
 shopCodeText: '小红书 / 面包多搜索：FoldPop 折派壁纸',

 // 5. 1440×1080 三屏机模晒图海报右下角引流落款（留空则自动显示当前正式域名）
 posterWatermark: 'FoldPop 折派 · 三屏壁纸',

 // 6. 极简无 Cookie 转化漏斗统计（二选一或留空；填入后自动追踪打开收银台、去买卡、核销成功、导出海报等漏斗事件）
 analytics: {
  cloudflareToken: '', // Cloudflare Web Analytics Beacon Token
  umamiWebsiteId: '',  // Umami Website ID
  umamiScriptUrl: 'https://cloud.umami.is/script.js'
 },

 // 7. 进阶防盗与防一码多传开关（部署至 Cloudflare Pages 并绑定私有 R2 / KV 后可改为 true；纯静态托管保持 false）
 protectedApiEnabled: false,
 serverVerifyEnabled: false
};

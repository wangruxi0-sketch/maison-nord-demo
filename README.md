# Maison Nord 演示独立站

这是为 wang 学习独立站开发准备的演示项目。目标是先学会自己写站，不卖真实产品，不收真实付款。

当前阶段是 **Next.js + TypeScript 前台 + 演示商品数据**。下一阶段再接 Medusa 后台，把演示数据换成后台的商品、库存、购物车和订单。

## v2 改版（2026-12-24）

按 wang 选定的**纯白版 1（高端极简品牌风）**为基础改版，混搭了另外两版的长处：

- 全站纯白底 `#ffffff`、黑字、中性灰辅助文字和细灰线、黑色直角按钮；去掉了奶油米色背景、深绿面板和陶土色点缀（wang 觉得那套配色太像 AI 图）
- 首页：细公告栏（满 €75 欧盟免邮、30 天退货、价格含 VAT）、白底页眉（品牌左、导航中、搜索/购物车右）、左对齐衬线大标题 + 黑色 Shop 按钮 + 右侧产品拼图和浮动商品标签
- 借促销版：商品卡片带星级评分和 **Quick add 快速加购**（`components/QuickAddButton.tsx`，直接进现有购物车，默认加第一个变体）
- 借内容版：首页下半部分加了 Journal 文章区和客户评价区（均为演示内容，已标注）
- 产品图改成白/浅灰影棚感，只保留淡淡的天然材质色；列表、详情、购物车、结账页共用同一套纯白设计变量（`app/globals.css` 顶部 `:root`）
- 退货说明全站统一为 30 天；功能不变：搜索/筛选/排序、购物车保存、演示结账都不受影响

想改配色先看 `app/globals.css` 顶部的设计变量，再配合第 1 课练习。

## 已完成的功能

- 首页：纯白极简首屏、精选商品、分类入口、品牌故事、畅销商品（评分 + 快速加购）、Journal、评价、演示订阅表单
- 商品列表：`/products`，支持搜索、分类筛选和排序，条件都写在 URL 里
- 搜索：`/search?q=vase` 会跳到带搜索词的商品列表
- 商品详情：`/products/[handle]` 动态路由，含价格、库存、评分、颜色变体、数量、相关商品和 Product JSON-LD
- 购物车：`/cart`，可增减数量、删除商品，自动算小计、欧盟运费和总价，刷新后仍保留
- 结账：`/checkout`，游客结账演示，含地址、欧盟国家、配送方式和订单摘要
- SEO 基础：页面标题与描述、`robots.txt`、`sitemap.xml`、未知商品返回真正的 404
- 移动端与无障碍：购物车数量用 `aria-live` 播报，按钮和触控区域至少 44px，表单有标签，键盘焦点可见

演示商品是家居生活小件，价格为欧元且标注含 VAT。产品图暂时用 CSS 和 SVG 绘制，不依赖外部图片。订阅表单和结账都不会发送或保存真实数据。

## 本地运行

需要 Node.js 20 或更高版本。

```bash
npm install
npm run dev
```

打开 http://localhost:8000

生产构建检查：

```bash
npm run build
npm run start
```

## 代码结构

```text
app/
  page.tsx                    首页
  products/page.tsx           商品列表、搜索、筛选、排序
  products/[handle]/page.tsx  商品详情动态路由
  cart/page.tsx               购物车页
  checkout/page.tsx           结账页
  search/page.tsx             搜索入口
  layout.tsx                  全站布局、页眉页脚
  globals.css                 设计变量和全部样式
components/
  Header.tsx                  导航、搜索、购物车数量
  Footer.tsx                  页脚
  ProductCard.tsx             商品卡片
  QuickAddButton.tsx          卡片快速加购
  ProductVisual.tsx           演示产品图
  ProductPurchase.tsx         变体、数量、加入购物车
  CartProvider.tsx            购物车状态和本地保存
  CartView.tsx                购物车列表和汇总
  CheckoutForm.tsx            结账表单和演示下单
lib/
  products.ts                 演示商品数据，后续由 Medusa API 替代
```

## 建议的学习顺序

### 第 1 课：看懂页面是怎样拼出来的

先读 `app/layout.tsx`、`app/page.tsx` 和 `components/Header.tsx`。试着改品牌名、首页标题和主色，保存后看浏览器自动刷新。

练习：`app/globals.css` 顶部的 `:root` 是全站设计变量（v2 纯白版：`--background`、`--text`、`--border` 等）。试着把 `--border` 改深一点或把按钮改成圆角，看全站怎样一起变；再把首页标题改成一句中文或英文。

### 第 2 课：商品数据和列表

读 `lib/products.ts` 和 `app/products/page.tsx`。理解一个商品有哪些字段，搜索和分类怎样过滤数组，排序怎样改变顺序。

练习：自己加一个新商品，包含名称、分类、价格、变体和库存，然后在列表和详情页确认它出现。

### 第 3 课：购物车状态

读 `components/CartProvider.tsx`、`components/ProductPurchase.tsx` 和 `components/CartView.tsx`。重点看加入购物车、数量增减、总价计算和 `localStorage` 保存。

练习：把免邮门槛从 75 欧元改成 60 欧元，并确认购物车和结账页都同步。

### 第 4 课：结账和欧洲规则

读 `components/CheckoutForm.tsx`。理解游客结账、地址字段、配送方式、VAT 含税价和退货说明为什么要提前展示。

练习：增加一个欧洲国家选项，并写一句该国语言的配送说明。

### 第 5 课：接 Medusa 后台

这是下一阶段。先在本地跑 Medusa 和 PostgreSQL，创建商品与区域，再用 Medusa JS SDK 把 `lib/products.ts` 的演示数据换成 API 数据。写 SDK 代码前先查 Medusa 官方文档确认方法签名，不要猜。

之后再接 Stripe 测试模式。真实收款、真实客户数据和正式上线前，要先确认所在国家的经营、税务、消费者保护和产品合规要求。

## 当前限制

- 没有真实货源、真实库存和真实订单
- 没有用户登录、后台管理、优惠券和邮件发送
- 结账不会收款，也不会把地址发送到任何服务器
- 产品图是演示插画，不是真实商品照片
- `robots.ts` 和 `sitemap.ts` 里还是本地地址，正式部署时要换成真实域名

## 技术版本

- Next.js 16.5.3
- React 19.3.1
- TypeScript 7.1.2
- Node.js 20 或更高版本

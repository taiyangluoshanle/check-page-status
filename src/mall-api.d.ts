/**
 * BaseResponse
 */
export interface Response {
  /**
   * 返回码
   */
  code?: number;
  msg?: string;
  data?: PurchasePageInfo;
  [property: string]: any;
}

/**
* PurchasePageInfo
*/
export interface PurchasePageInfo {
  /**
   * 推荐配件
   */
  accessories?: PageAccessories[];
  /**
   * BatteryTitle 电池包标题
   */
  batteryTitle?: string;
  /**
   * 业务ID(v2)
   */
  businessID?: string;
  classificationInfo?: Classification;
  comboInfo: ProductCombo[];
  comboKey?: number;
  /**
   * combo总标题
   */
  comboTitle?: string;
  countdownInfo?: Countdown;
  country?: string;
  creator?: string;
  creatorID?: string;
  /**
   * 自定义选购
   */
  customPurchaseInfo?: CustomPurchase[];
  disclaimer?: Disclaimer;
  discountCollection?: DiscountCollection;
  eventTrackingInfo?: EventTracking;
  /**
   * 减免方式 1 金额 2百分比
   */
  exemptionType?: number;
  /**
   * HandleUrl
   */
  handle: string;
  id?: string;
  instructionsInfo?: Instructions;
  integralInfo?: Integral;
  /**
   * InverterTitle 选择逆变器标题
   */
  inverterTitle?: string;
  /**
   * 推荐配件开关
   */
  isOpenAccessories?: boolean;
  /**
   * 是否开启金额显示
   */
  isOpenAmountDisplay?: boolean;
  /**
   * 是否开启分类(颜色等)
   */
  isOpenClassification?: boolean;
  /**
   * 是否开启combo
   */
  isOpenCombo?: boolean;
  /**
   * 是否开启自定义选购
   */
  isOpenCustomPurchase?: boolean;
  /**
   * 是否开启埋点
   */
  isOpenEventTracking?: boolean;
  /**
   * 是否开启分期付款
   */
  isOpenInstallment?: boolean;
  /**
   * 是否开启Laaf
   */
  isOpenLaaf?: boolean;
  /**
   * 是否开启主推套餐分类
   */
  isOpenMainClassify?: boolean;
  isOpenPageOverview?: boolean;
  /**
   * 包装清单开关
   */
  isOpenProductContain?: boolean;
  isOpenProductInfos: boolean;
  /**
   * 是否开启促销方案
   */
  isOpenPromotional?: boolean;
  /**
   * 是否开启场景推荐
   */
  isOpenSceneRecommend?: boolean;
  /**
   * 是否开启用户教育
   */
  isOpenUserEducation?: boolean;
  /**
   * LAAF
   */
  laafInfo?: Laaf[];
  language?: string;
  linkName?: string;
  mainClassifyInfo?: MainClassify;
  newProductComparisonDetailInfo: PageComparison[];
  /**
   * Notification 通知栏
   */
  notification?: NotiBar[];
  operator?: string;
  operatorID?: string;
  /**
   * 产品对比
   */
  pagecomparisonInfo?: PageComparison[];
  pageCustomService?: PageCustomService;
  /**
   * 页面跳转链接
   */
  pageLink?: string;
  /**
   * OverView
   */
  pageOverview?: PageOverviewInfo[];
  /**
   * PageProductInfo 产品页对应商品列表
   */
  pageProductInfos?: PageProductInfo[];
  parameterIntroduction?: ParameterIntroduction;
  productComparisonInfo?: NewProductComparison;
  /**
   * 主推套餐
   */
  productInfos?: ProductInfo[];
  promotionalInfo?: Promotional;
  reviewsShopifyProductID?: number;
  rewards?: Reward;
  sceneRecommendInfo?: SceneRecommend;
  seoInfo?: Seo;
  serviceSupportInfo?: ServiceSupport;
  shop?: string;
  /**
   * 1草稿 2未发布 3 已发布
   */
  status: number;
  /**
   * 1泛家储模板 2-家储模板 3阳台光伏
   */
  stencilType: number;
  subscribeBanner?: SubscribeBanner;
  taxFreeInfo?: TaxFree;
  /**
   * 标题
   */
  title: string;
  topNavigationInfo: TopNavigation;
  transportInfo?: TransportInfo;
  userEducationInfo?: UserEducation;
  videoCarousel?: VideoCarousel;
  [property: string]: any;
}

/**
* PageAccessories
*/
export interface PageAccessories {
  /**
   * 简称
   */
  abbreviation?: string;
  /**
   * 是否可售
   */
  availableForSale?: boolean;
  /**
   * 描述
   */
  describe?: string;
  itemID?: number;
  mainProductImg?: string;
  productID: string;
  /**
   * 划线价
   */
  shopifyCompareAtPrice?: number;
  shopifyPrice?: number;
  shopifyProductID?: number;
  shopifyVariantID?: number;
  subTitle?: string;
  /**
   * 标题
   */
  title?: string;
  [property: string]: any;
}

/**
* Classification
*/
export interface Classification {
  /**
   * 分类类型 1颜色 2通用
   */
  classificationType?: number;
  /**
   * 颜色信息
   */
  colorInfos?: ColorInfo[];
  /**
   * 通用信息
   */
  generalInfos?: GeneralInfos[];
  /**
   * 分类标题
   */
  title?: string;
  [property: string]: any;
}

/**
* ColorInfo
*/
export interface ColorInfo {
  /**
   * 颜色值
   */
  color: string;
  /**
   * 颜色ID
   */
  id?: string;
  /**
   * 颜色名称
   */
  name: string;
  /**
   * 产品信息
   */
  productInfos?: ProductInfo[];
  [property: string]: any;
}

/**
* ProductInfo
*/
export interface ProductInfo {
  /**
   * 商品编码
   */
  businessID?: string;
  /**
   * 数量
   */
  count?: number;
  /**
   * 描述
   */
  describe?: string;
  /**
   * IsOpen 是否开启免税
   */
  isOpenTax?: boolean;
  /**
   * 是否有参数
   */
  isParameter?: boolean;
  productID?: string;
  /**
   * Shpify产品ID
   */
  shopifyProductID?: number;
  /**
   * Shpify变体ID
   */
  shopifyVariantID?: number;
  /**
   * 变体ID
   */
  variantID?: string;
  [property: string]: any;
}

/**
* GeneralInfos
*/
export interface GeneralInfos {
  /**
   * ID
   */
  id?: string;
  /**
   * 名称
   */
  name: string;
  /**
   * 产品信息
   */
  productInfos?: ProductInfo[];
  [property: string]: any;
}

/**
* ProductCombo
*/
export interface ProductCombo {
  /**
   * 描述
   */
  describe?: string;
  /**
   * 热点图配置移动端
   */
  mobileHotZone?: HotZone[];
  /**
   * 热点图配置pc
   */
  pcHotZone?: HotZone[];
  productIDs?: string[];
  title?: string;
  [property: string]: any;
}

/**
* HotZone
*/
export interface HotZone {
  altTag?: string;
  fittings?: Fitting[];
  hotPicture?: string;
  [property: string]: any;
}

/**
* Fitting
*/
export interface Fitting {
  area?: { [key: string]: any }[];
  length?: number;
  lengthScale?: number;
  /**
   * 产品文案
   */
  productDes?: string;
  productID?: string;
  shopifyProductID?: number;
  /**
   * 变体id
   */
  shopifyVariantID?: number;
  width?: number;
  widthScale?: number;
  [property: string]: any;
}

/**
* Countdown
*/
export interface Countdown {
  countDownEndTime?: number;
  /**
   * 倒计时开始时间
   */
  countdownStartTime?: number;
  /**
   * 倒计时标题
   */
  countdownTitle?: string;
  isOpen?: boolean;
  [property: string]: any;
}

/**
* CustomPurchase
*/
export interface CustomPurchase {
  customProducts?: CustomProduct[];
  /**
   * 1 单选部件    2多选部件
   */
  purchaseType?: number;
  title?: string;
  [property: string]: any;
}

/**
* CustomProduct
*/
export interface CustomProduct {
  /**
   * 商品编码
   */
  businessID?: string;
  /**
   * 默认数量
   */
  defaultCount?: number;
  /**
   * 描述
   */
  describe?: string;
  /**
   * 最大数量
   */
  maxCount?: number;
  productID?: string;
  /**
   * Shpify产品ID
   */
  shopifyProductID?: number;
  /**
   * 变体ID
   */
  variantID?: string;
  [property: string]: any;
}

/**
* Disclaimer
*/
export interface Disclaimer {
  /**
   * 内容
   */
  content?: string;
  /**
   * 是否开启
   */
  enable?: boolean;
  /**
   * 模块Key (3100)
   */
  key?: number;
  /**
   * 标题
   */
  title?: string;
  [property: string]: any;
}

/**
* DiscountCollection
*/
export interface DiscountCollection {
  /**
   * 背景图
   */
  backgroundImage?: string;
  /**
   * 背景文案
   */
  backgroundText?: string;
  /**
   * 内容
   */
  contents?: DiscountCollectionContent[];
  /**
   * 是否开启
   */
  enable?: boolean;
  /**
   * 是否开启二级内容
   */
  enableContent?: boolean;
  /**
   * 模块Key (2100)
   */
  key?: number;
  /**
   * 标题
   */
  title?: string;
  [property: string]: any;
}

/**
* DiscountCollectionContent
*/
export interface DiscountCollectionContent {
  /**
   * 背景图
   */
  backgroundImage?: string;
  /**
   * 按钮颜色
   */
  buttonColor?: string;
  /**
   * 按钮名称
   */
  buttonName?: string;
  /**
   * 内容
   */
  content?: string;
  /**
   * 排序
   */
  sort?: number;
  /**
   * 标题
   */
  title?: string;
  /**
   * 标题颜色
   */
  titleColor?: string;
  /**
   * 跳转url
   */
  url?: string;
  [property: string]: any;
}

/**
* EventTracking
*/
export interface EventTracking {
  /**
   * 启用结束时间
   */
  endTime?: number;
  /**
   * 新框架页面
   */
  newPage?: string;
  /**
   * 旧框架页面
   */
  oldPage?: string;
  /**
   * 启用周期  1长期启用 2限时启用
   */
  openType?: number;
  /**
   * 启用开始时间
   */
  startTime?: number;
  [property: string]: any;
}

/**
* Instructions
*/
export interface Instructions {
  describe?: string;
  detailExpandList?: Detail[];
  /**
   * 积分信息
   */
  integralTitle?: string;
  isOpen?: boolean;
  title?: string;
  [property: string]: any;
}

/**
* Detail
*/
export interface Detail {
  describe?: string;
  /**
   * 详细描述
   */
  detailExpand?: string;
  title?: string;
  [property: string]: any;
}

/**
* Integral
*/
export interface Integral {
  icon?: string;
  title?: string;
  [property: string]: any;
}

/**
* LAAF
*/
export interface Laaf {
  describe?: string;
  key?: number;
  materialInfo?: Material[];
  title?: string;
  /**
   * 1图文类型
   */
  type?: number;
  /**
   * 图片url
   */
  url?: string;
  [property: string]: any;
}

/**
* Material
*/
export interface Material {
  altTag?: string;
  materialPic?: string;
  materialType?: string;
  [property: string]: any;
}

/**
* MainClassify
*/
export interface MainClassify {
  /**
   * 分类文案
   */
  caseStudy?: string;
  /**
   * 分类套餐信息
   */
  classifyComboInfos?: ClassifyCombo[];
  [property: string]: any;
}

/**
* ClassifyCombo
*/
export interface ClassifyCombo {
  id?: string;
  /**
   * 参数信息
   */
  parameter?: string;
  /**
   * 分类图片
   */
  picture?: string;
  /**
   * 分类主推套餐信息
   */
  productInfos?: ProductInfo[];
  /**
   * 分类标题
   */
  title?: string;
  [property: string]: any;
}

/**
* PageComparison
*/
export interface PageComparison {
  otherLink?: string;
  parameters?: PageParameter[];
  productName?: string;
  purchaseLink?: string;
  /**
   * shopifyProductId Shopify产品ID
   */
  shopifyProductID?: number;
  sort?: number;
  /**
   * VariantId 变体ID
   */
  variantId?: number;
  [property: string]: any;
}

/**
* PageParameter
*/
export interface PageParameter {
  name?: string;
  value?: string;
  [property: string]: any;
}

/**
* NotiBar
*/
export interface NotiBar {
  /**
   * BtnName 按钮名称
   */
  btnName?: string;
  /**
   * Desc 描述
   */
  desc?: string;
  /**
   * IsOpen 是否开启通知栏
   */
  isOpen: boolean;
  /**
   * 样式 1 or 2
   */
  notiBarType: number;
  /**
   * 标签名称
   */
  tagName?: string;
  /**
   * Title 标题
   */
  title?: string;
  /**
   * URL 跳转链接
   */
  url?: string;
  [property: string]: any;
}

/**
* PageCustomService
*/
export interface PageCustomService {
  /**
   * 编辑按钮文案
   */
  btnText?: string;
  /**
   * 开关状态：[true.开; false.关]
   */
  enable?: boolean;
  /**
   * 去定制文案
   */
  goToCustomText?: string;
  /**
   * 不可退货文案
   */
  nonReturnableText?: string;
  /**
   * 规则说明
   */
  ruleDesc?: string;
  /**
   * 规则标题
   */
  ruleTitle?: string;
  /**
   * 文案超出限制时提示语
   */
  textLimitExceededMessage?: string;
  /**
   * 定制文案
   */
  title?: string;
  [property: string]: any;
}

/**
* PageOverviewInfo
*/
export interface PageOverviewInfo {
  /**
   * 计算器产品ID
   */
  calculatorProductID?: number[];
  describe?: string;
  files?: FileInfo[];
  /**
   * 是否是卖点模块
   */
  isSellingModule?: boolean;
  key?: number;
  taps?: TapInfo[];
  title?: string;
  /**
   * 板块类型 1图片类型 2图片Tap类型 3计算器类型 4图片Tap类型（定制比例）
   */
  type?: number;
  /**
   * 图片url
   */
  url?: string;
  [property: string]: any;
}

/**
* FileInfo
*/
export interface FileInfo {
  altTag?: string;
  buttonTitle?: string;
  buttonUrl?: string;
  coverUrl?: string;
  /**
   * 1图片 2本地视频 3在线视频
   */
  fileType?: number;
  fileUrl?: string;
  imageHeight?: number;
  imageWidth?: number;
  /**
   * 视频比例
   */
  videoScale?: string;
  [property: string]: any;
}

/**
* TapInfo
*/
export interface TapInfo {
  files?: FileInfo[];
  tapDescribe?: string;
  tapTitle?: string;
  /**
   * 图片url
   */
  url?: string;
  [property: string]: any;
}

/**
* PageProductInfo
*/
export interface PageProductInfo {
  /**
   * Accessory 配件信息
   */
  accessory?: AccessoryInfo[];
  /**
   * 组合配件信息
   */
  bundleAccessoriesInfos?: BundleAccessoryInfo[];
  /**
   * Desc 产品描述
   */
  desc: string[];
  /**
   * GiftTitle 赠品标题
   */
  giftTitle?: string;
  /**
   * ID 唯一主键
   */
  id?: string;
  /**
   * List 产品列表
   */
  list: ProductInfo[];
  /**
   * Title 产品类型选项
   */
  title: string[];
  [property: string]: any;
}

/**
* AccessoryInfo
*/
export interface AccessoryInfo {
  /**
   * Desc 描述
   */
  desc?: string;
  /**
   * ProductId 商品ID
   */
  productId?: string;
  /**
   * Quantity 数量
   */
  quantity?: number;
  /**
   * shopifyProductId Shopify产品ID
   */
  shopifyProductID?: number;
  /**
   * Title 配件名称
   */
  title?: string;
  /**
   * VariantId 变体ID
   */
  variantId?: number;
  [property: string]: any;
}

/**
* BundleAccessoryInfo
*/
export interface BundleAccessoryInfo {
  /**
   * Accessory 配件信息
   */
  accessory?: AccessoryInfo[];
  /**
   * 描述
   */
  describe?: string;
  [property: string]: any;
}

/**
* ParameterIntroduction
*/
export interface ParameterIntroduction {
  isOpen?: boolean;
  /**
   * 定位key
   */
  key?: number;
  productIDs?: string[];
  [property: string]: any;
}

/**
* NewProductComparison
*/
export interface NewProductComparison {
  /**
   * 是否启用
   */
  isOpen?: boolean;
  /**
   * 跳转key
   */
  key?: number;
  productIDs?: string[];
  /**
   * 二级ids
   */
  productParameters?: string[];
  [property: string]: any;
}

/**
* Promotional
*/
export interface Promotional {
  /**
   * 倒计时背景颜色值
   */
  countDownBGColorValue?: string;
  /**
   * 倒计时区块颜色值
   */
  countDownBlockColorValue?: string;
  /**
   * 倒计时颜色值
   */
  countDownColorValue?: string;
  /**
   * 倒计时结束时间
   */
  countDownEndTime?: number;
  /**
   * 倒计时开始时间
   */
  countdownStartTime?: number;
  /**
   * 倒计时文案
   */
  countDownTitle?: string;
  /**
   * 倒计时文案颜色
   */
  countDownTitleColorValue?: string;
  /**
   * 促销说明
   */
  describe?: string;
  /**
   * 渐变背景颜色值
   */
  gradientColorValue?: string[];
  /**
   * 是否开启倒计时
   */
  isOpenCountdown?: boolean;
  /**
   * MO端促销图片
   */
  moPromotionalPic?: string;
  /**
   * PC端促销图片
   */
  promotionalPic?: string;
  /**
   * 促销标题
   */
  title?: string;
  /**
   * 标题背景颜色值
   */
  titleColorValue?: string;
  [property: string]: any;
}

/**
* Reward
*/
export interface Reward {
  isOpen: boolean;
  key: number;
  [property: string]: any;
}

/**
* SceneRecommend
*/
export interface SceneRecommend {
  key?: number;
  /**
   * 板块信息
   */
  sections: Section[];
  [property: string]: any;
}

/**
* Section
*/
export interface Section {
  /**
   * 板块名称
   */
  name?: string;
  recommends?: Recommend[];
  [property: string]: any;
}

/**
* Recommend
*/
export interface Recommend {
  /**
   * 计算器产品ID
   */
  calculatorProductID?: number[];
  imageRecommend?: Scene;
  /**
   * 推荐类型 1图片加图标 2图片加TAB 3计算器类型
   */
  recommendType?: number;
  /**
   * tab 结构
   */
  tabRecommend?: Scene[];
  [property: string]: any;
}

/**
* Scene
*/
export interface Scene {
  /**
   * 底部文案
   */
  bottomDescribe?: string;
  /**
   * 描述
   */
  describe?: string;
  mobileHotZone?: HotZone;
  pcHotZone?: HotZone;
  /**
   * Tab名称
   */
  tabName?: string;
  /**
   * 场景标题
   */
  title?: string;
  [property: string]: any;
}

/**
* Seo
*/
export interface Seo {
  describe?: string;
  /**
   * 暂时保留兼容之前页面
   */
  handle?: string;
  isOpen?: boolean;
  keyword?: string;
  title?: string;
  [property: string]: any;
}

/**
* ServiceSupport
*/
export interface ServiceSupport {
  downloads?: Download[];
  faqs?: Faq[];
  isOpen?: boolean;
  key?: number;
  videos?: Video[];
  [property: string]: any;
}

/**
* Download
*/
export interface Download {
  title?: string;
  url?: string;
  [property: string]: any;
}

/**
* Faq
*/
export interface Faq {
  answer?: string;
  question?: string;
  [property: string]: any;
}

/**
* Video
*/
export interface Video {
  /**
   * 视频封面
   */
  coverUrl?: string;
  /**
   * 1视频 2YouTube
   */
  fileType?: number;
  title?: string;
  url?: string;
  [property: string]: any;
}

/**
* SubscribeBanner，订阅BANNER
*/
export interface SubscribeBanner {
  /**
   * 按钮提示文案
   */
  buttonTip?: string;
  /**
   * 是否显示倒计时
   */
  countdown?: boolean;
  /**
   * 倒计时截止时间（时间戳，毫秒）
   */
  countdownEndTs?: number;
  /**
   * 是否开启
   */
  enable?: boolean;
  /**
   * 输入框提示文案
   */
  inputTip?: string;
  /**
   * Klaviyo ID
   */
  klaviyoListID?: string;
  /**
   * 是否设置隐私条款
   */
  privacyPolicy?: boolean;
  /**
   * 默认勾选隐私条款
   */
  privacyPolicyDefaultEnable?: boolean;
  /**
   * 隐私条款文案及链接
   */
  privacyPolicyLinkText?: string;
  /**
   * 隐私条款文案及链接
   */
  privacyPolicyLinkUrl?: string;
  /**
   * 订阅失败
   */
  subscribeFailed?: string;
  /**
   * 订阅成功
   */
  subscribeSuccess?: string;
  /**
   * 副标题
   */
  subTitle?: string;
  /**
   * 主标题
   */
  title?: string;
  [property: string]: any;
}

/**
* TaxFree
*/
export interface TaxFree {
  /**
   * BtnName 按钮名称
   */
  btnName: string;
  /**
   * Desc 描述
   */
  desc: string;
  /**
   * IsOpen 是否开启免税
   */
  isOpen: boolean;
  /**
   * Rate 免税比例
   */
  rate: string;
  /**
   * Title 标题
   */
  title: string;
  /**
   * URL 跳转链接
   */
  url: string;
  [property: string]: any;
}

/**
* TopNavigation
*/
export interface TopNavigation {
  isOpen?: boolean;
  /**
   * 导航key
   */
  key?: number;
  /**
   * 菜单导航
   */
  menuNavigations?: MenuNavigation[];
  /**
   * 导航标题数量
   */
  navigationTitleNumber?: number;
  /**
   * 产品导航
   */
  productNavigations?: ProductNavigation[];
  [property: string]: any;
}

/**
* MenuNavigation
*/
export interface MenuNavigation {
  describe?: string;
  key?: number;
  productOverviewInfo?: ProductOverview;
  title?: string;
  /**
   * 1概览 2评论 3FAQ 4自定义
   */
  type?: number;
  url?: string;
  [property: string]: any;
}

/**
* ProductOverview
*/
export interface ProductOverview {
  describe?: string;
  overViewList?: OverView[];
  title?: string;
  /**
   * 跳转url
   */
  url?: string;
  [property: string]: any;
}

/**
* OverView
*/
export interface OverView {
  color?: string;
  describe?: string;
  /**
   * 1图片 2视频 3YouTube
   */
  fileType?: number;
  mobileUrl?: string;
  title?: string;
  /**
   * pcUrl
   */
  url?: string;
  /**
   * 宽度比例
   */
  widthRatio?: number;
  [property: string]: any;
}

/**
* ProductNavigation
*/
export interface ProductNavigation {
  name?: string;
  productOverviewInfo?: ProductOverview;
  productScenesInfo?: ProductScenes;
  title?: string;
  [property: string]: any;
}

/**
* ProductScenes
*/
export interface ProductScenes {
  describe?: string;
  scenesList?: Scenes[];
  title?: string;
  [property: string]: any;
}

/**
* Scenes
*/
export interface Scenes {
  describe?: string;
  /**
   * 1图片 2视频 3YouTube
   */
  fileType?: number;
  title?: string;
  url?: string;
  [property: string]: any;
}

/**
* TransportInfo
*/
export interface TransportInfo {
  /**
   * 板块背景颜色
   */
  backgroundColor?: string;
  /**
   * 运输板块背景图 (上传)
   */
  backgroundImage?: string;
  /**
   * 背景图文案 (Shop Now 等)
   */
  backgroundText?: string;
  /**
   * 按钮颜色 (开启时必填)
   */
  buttonColor?: string;
  /**
   * 按钮文案 (开启时必填)
   */
  buttonText?: string;
  /**
   * 板块内容 (富文本，支持样式展示)
   */
  content?: string;
  /**
   * 是否开启 (默认关闭)
   */
  enable?: boolean;
  /**
   * 模块Key (固定 2000)
   */
  key?: number;
  /**
   * 是否展示按钮 (开关)
   */
  showButton?: boolean;
  [property: string]: any;
}

/**
* UserEducation
*/
export interface UserEducation {
  downloads?: Download[];
  key?: number;
  powerPartners?: PowerPartner[];
  /**
   * 用户教育头部标题
   */
  title?: string;
  videos?: Video[];
  [property: string]: any;
}

/**
* PowerPartner
*/
export interface PowerPartner {
  classifyTitle?: string;
  powerPartnerProducts: PowerPartnerProduct[];
  [property: string]: any;
}

/**
* PowerPartnerProduct
*/
export interface PowerPartnerProduct {
  description?: string;
  learnMoreText?: string;
  mallProductTitle?: string;
  /**
   * 产品ID
   */
  productID?: string;
  productPic?: string;
  productTitle?: string;
  purchasePageLink?: string;
  shopifyProductID?: number;
  shopifyVariantID?: number;
  shoppingCartText?: string;
  [property: string]: any;
}

/**
* VideoCarousel
*/
export interface VideoCarousel {
  /**
   * 是否开启
   */
  enable?: boolean;
  /**
   * 展示数量
   */
  num?: number;
  /**
   * 播放列表ID
   */
  playListID?: string;
  /**
   * 副标题
   */
  subTitle?: string;
  /**
   * 标题
   */
  title?: string;
  [property: string]: any;
}




// 有用的字段

export interface PageConfig {
  /** PurchasePageInfo.status */
  status: number;
  /** PurchasePageInfo.shop */
  shop: string;
  /** PurchasePageInfo.productInfos */
  productInfos: ProductInfo[];
  /** PurchasePageInfo.pageProductInfos */
  pageProductInfos: PageProductInfo[];
  /** PurchasePageInfo.pageComparisonInfo */
  pageComparisonInfo: PageComparison[];
  /** PurchasePageInfo.pageCustomService */
}
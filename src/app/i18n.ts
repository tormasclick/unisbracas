import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      home: "Home",
      about: "About Us",
      products: "Products",
      gallery: "Gallery",
      blog: "Blog",
      faqs: "FAQs",
      contact: "Contact Us",
      
      // Hero
      heroTitle: "Premium Agricultural Import & Export",
      heroSubtitle: "Sustainability, Reliability, Excellence in Global Trade",
      heroDescription: "Delivering top-quality produce from East Africa to global markets since 2020",
      
      // Buttons
      viewProducts: "View Products",
      getStarted: "Get Started",
      contactUs: "Contact Us",
      placeOrder: "Place Order",
      learnMore: "Learn More",
      
      // Sections
      imports: "Imports",
      exports: "Exports",
      ourMission: "Our Mission",
      ourVision: "Our Vision",
      whyChooseUs: "Why Choose Us",
    }
  },
  zh: {
    translation: {
      // Navigation
      home: "主页",
      about: "关于我们",
      products: "产品",
      gallery: "画廊",
      blog: "博客",
      faqs: "常见问题",
      contact: "联系我们",
      
      // Hero
      heroTitle: "优质农产品进出口",
      heroSubtitle: "全球贸易的可持续性、可靠性和卓越性",
      heroDescription: "自2020年以来，将东非优质农产品推向全球市场",
      
      // Buttons
      viewProducts: "查看产品",
      getStarted: "开始",
      contactUs: "联系我们",
      placeOrder: "下订单",
      learnMore: "了解更多",
      
      // Sections
      imports: "进口",
      exports: "出口",
      ourMission: "我们的使命",
      ourVision: "我们的愿景",
      whyChooseUs: "为什么选择我们",
    }
  },
  ar: {
    translation: {
      // Navigation
      home: "الرئيسية",
      about: "معلومات عنا",
      products: "المنتجات",
      gallery: "المعرض",
      blog: "المدونة",
      faqs: "الأسئلة الشائعة",
      contact: "اتصل بنا",
      
      // Hero
      heroTitle: "استيراد وتصدير المنتجات الزراعية الممتازة",
      heroSubtitle: "الاستدامة والموثوقية والتميز في التجارة العالمية",
      heroDescription: "تقديم منتجات عالية الجودة من شرق أفريقيا إلى الأسواق العالمية منذ عام 2020",
      
      // Buttons
      viewProducts: "عرض المنتجات",
      getStarted: "ابدأ",
      contactUs: "اتصل بنا",
      placeOrder: "تقديم طلب",
      learnMore: "اعرف المزيد",
      
      // Sections
      imports: "الواردات",
      exports: "الصادرات",
      ourMission: "مهمتنا",
      ourVision: "رؤيتنا",
      whyChooseUs: "لماذا تختارنا",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;

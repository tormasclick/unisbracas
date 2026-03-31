import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      "nav.home": "Home",
      "nav.about": "About Us",
      "nav.products": "Products",
      "nav.gallery": "Gallery",
      "nav.blog": "Blog",
      "nav.faqs": "FAQs",
      "nav.contact": "Contact Us",
      
      // Home Page
      "home.hero.title": "Sustainability, Reliability, Excellence in Global Trade",
      "home.hero.subtitle": "Premium agricultural products connecting East Africa to the world",
      "home.hero.cta1": "View Products",
      "home.hero.cta2": "Contact Us",
      
      // Common
      "common.learnMore": "Learn More",
      "common.contactUs": "Contact Us",
      "common.placeOrder": "Place Order",
      "common.getStarted": "Get Started",
      
      // Footer
      "footer.tagline": "Your trusted partner in premium agricultural trade",
      "footer.phone": "Give Us A Call",
      "footer.email": "Send Us A Message",
      "footer.location": "Office Location",
    }
  },
  zh: {
    translation: {
      // Navigation
      "nav.home": "首页",
      "nav.about": "关于我们",
      "nav.products": "产品",
      "nav.gallery": "画廊",
      "nav.blog": "博客",
      "nav.faqs": "常见问题",
      "nav.contact": "联系我们",
      
      // Home Page
      "home.hero.title": "可持续性、可靠性、全球贸易卓越",
      "home.hero.subtitle": "连接东非与世界的优质农产品",
      "home.hero.cta1": "查看产品",
      "home.hero.cta2": "联系我们",
      
      // Common
      "common.learnMore": "了解更多",
      "common.contactUs": "联系我们",
      "common.placeOrder": "下订单",
      "common.getStarted": "开始",
      
      // Footer
      "footer.tagline": "您值得信赖的优质农业贸易合作伙伴",
      "footer.phone": "致电我们",
      "footer.email": "发送消息",
      "footer.location": "办公地点",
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

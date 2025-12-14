import React from 'react';

function Footer() {
  return (
    <footer className="bg-black/40 border-t border-white/5 pt-16 pb-8 text-gray-400">
      <div className="container mx-auto px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* العمود الأول: عن الشركة */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">
              Yemen<span className="text-primary">Brand</span>
            </h3>
            <p className="leading-relaxed mb-6">
              نحن لا نصمم مواقع فقط، نحن نبني واجهات رقمية تأخذ عملك إلى المستقبل. شريكك التقني الموثوق في اليمن.
            </p>
            {/* أيقونات تواصل بسيطة */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition">F</a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition">X</a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition">In</a>
            </div>
          </div>

          {/* العمود الثاني: روابط سريعة */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">روابط سريعة</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-primary transition">الرئيسية</a></li>
              <li><a href="#services" className="hover:text-primary transition">خدماتنا</a></li>
              <li><a href="#projects" className="hover:text-primary transition">أعمالنا</a></li>
              <li><a href="#" className="hover:text-primary transition">طلب عرض سعر</a></li>
            </ul>
          </div>

          {/* العمود الثالث: تواصل معنا */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">تواصل معنا</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <span className="text-primary">📍</span>
                <span>اليمن، صنعاء</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">📞</span>
                <a href="tel:+967770000000" dir="ltr" className="hover:text-white transition">+967 770 000 000</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">✉️</span>
                <a href="mailto:info@yemenbrand.com" className="hover:text-white transition">info@yemenbrand.com</a>
              </li>
            </ul>
            
            {/* زر واتساب */}
            <a href="https://wa.me/967770000000" target="_blank" className="mt-6 inline-flex items-center gap-2 bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 transition w-fit">
              <span>تواصل عبر واتساب</span>
              <span>💬</span>
            </a>
          </div>

        </div>

        {/* حقوق النشر */}
        <div className="border-t border-white/5 pt-8 text-center text-sm">
          <p>© 2025 Yemen Brand. جميع الحقوق محفوظة.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;

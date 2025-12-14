import React, { useState, useEffect } from 'react';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // حالة جديدة للتحكم في فتح/إغلاق القائمة

  // مراقبة التمرير
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled || isOpen ? 'bg-secondary/90 backdrop-blur-md py-4 shadow-lg border-b border-white/5' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        
        {/* الشعار */}
        <a href="#home" className="text-2xl font-bold text-white tracking-tighter z-50">
          Yemen<span className="text-primary">Brand</span>
        </a>

        {/* روابط سطح المكتب (مخفية في الموبايل) */}
        <ul className="hidden md:flex gap-8 items-center">
          <li><a href="#home" className="text-gray-300 hover:text-white hover:text-primary transition text-sm font-medium">الرئيسية</a></li>
          <li><a href="#services" className="text-gray-300 hover:text-white hover:text-primary transition text-sm font-medium">خدماتنا</a></li>
          <li><a href="#projects" className="text-gray-300 hover:text-white hover:text-primary transition text-sm font-medium">أعمالنا</a></li>
        </ul>

        {/* زر تواصل (سطح المكتب) */}
        <button className="hidden md:block bg-primary/90 px-6 py-2 rounded-full text-white text-sm font-bold hover:bg-primary transition shadow-lg shadow-blue-500/20">
          تواصل معنا
        </button>

        {/* زر القائمة للموبايل (Hamburger Button) */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-white z-50 p-2 focus:outline-none"
        >
          {/* تبديل الأيقونة بين (☰) و (X) */}
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

      </div>

      {/* قائمة الموبايل المنسدلة */}
      {/* تظهر فقط إذا كانت isOpen = true */}
      <div className={`md:hidden absolute top-0 left-0 w-full bg-secondary border-b border-white/10 transition-all duration-300 ease-in-out ${
        isOpen ? 'opacity-100 translate-y-16 pointer-events-auto' : 'opacity-0 -translate-y-full pointer-events-none'
      }`}>
        <ul className="flex flex-col p-6 gap-4 text-center">
          <li><a onClick={() => setIsOpen(false)} href="#home" className="text-white py-2 block hover:text-primary transition">الرئيسية</a></li>
          <li><a onClick={() => setIsOpen(false)} href="#services" className="text-white py-2 block hover:text-primary transition">خدماتنا</a></li>
          <li><a onClick={() => setIsOpen(false)} href="#projects" className="text-white py-2 block hover:text-primary transition">أعمالنا</a></li>
          <li className="pt-4 border-t border-white/5 mt-2">
            <button className="w-full bg-primary py-3 rounded-xl text-white font-bold shadow-lg shadow-blue-500/20">
              تواصل معنا
            </button>
          </li>
        </ul>
      </div>

    </nav>
  );
}

export default Navbar;

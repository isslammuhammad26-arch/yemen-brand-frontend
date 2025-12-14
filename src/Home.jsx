import React, { useEffect, useState } from 'react';

function Home() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  
  // بيانات الموقع
  const [siteSettings, setSiteSettings] = useState({
      site_name: 'Yemen Brand',
      hero_title: 'جاري التحميل...',
      hero_description: '',
      logo: null
  });

  // بيانات نموذج الاتصال
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(''); // لعرض رسالة (تم الإرسال)

  useEffect(() => {
    // جلب المشاريع
    fetch('http://127.0.0.1:8000/api/projects')
      .then(res => res.json())
      .then(data => setProjects(data))
      .catch(err => console.error(err));

    // جلب الإعدادات
    fetch('http://127.0.0.1:8000/api/settings')
      .then(res => res.json())
      .then(data => {
          setSiteSettings(data);
          document.title = data.site_name || 'Yemen Brand';
      })
      .catch(err => console.error(err));
  }, []);

  // دالة إرسال الرسالة
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
        const res = await fetch('http://127.0.0.1:8000/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(contactForm)
        });
        if(res.ok) {
            setStatus('success');
            setContactForm({ name: '', email: '', message: '' }); // تفريغ الحقول
            setTimeout(() => setStatus(''), 5000); // إخفاء رسالة النجاح بعد 5 ثوان
        } else {
            setStatus('error');
        }
    } catch(err) { setStatus('error'); }
  };

  const closeView = () => setSelectedProject(null);
  const getRelatedProjects = () => (!selectedProject ? [] : projects.filter(p => p.id !== selectedProject.id).slice(0, 3));

  return (
    <div className="bg-gray-900 min-h-screen text-white font-sans relative" dir="rtl">
      
      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in overflow-y-auto" onClick={closeView}>
          <button className="fixed top-4 right-4 text-gray-400 hover:text-white text-4xl z-50 bg-black/50 rounded-full w-10 h-10 flex items-center justify-center">&times;</button>
          <div className="bg-gray-800 w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl border border-gray-700 flex flex-col my-8" onClick={(e) => e.stopPropagation()}>
            <div className="bg-black flex items-center justify-center min-h-[300px] max-h-[60vh] overflow-hidden">
                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-contain"/>
            </div>
            <div className="p-6 md:p-8">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-3xl font-bold text-primary">{selectedProject.title}</h3>
                    {selectedProject.link && (<a href={selectedProject.link} target="_blank" rel="noreferrer" className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold transition whitespace-nowrap">زيارة الموقع ↗</a>)}
                </div>
                <p className="text-gray-300 leading-relaxed text-lg mb-8 border-b border-gray-700 pb-8">{selectedProject.description}</p>
                {getRelatedProjects().length > 0 && (
                    <div className="animate-fade-in">
                        <h4 className="text-gray-400 font-bold mb-4 text-sm uppercase tracking-wider">أعمال أخرى قد تعجبك</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {getRelatedProjects().map((item) => (
                                <div key={item.id} className="bg-gray-900 rounded-xl p-2 cursor-pointer hover:bg-gray-700 border border-gray-700 hover:border-primary transition group" onClick={() => {setSelectedProject(item); document.querySelector('.fixed')?.scrollTo(0,0);}}>
                                    <div className="h-24 rounded-lg overflow-hidden mb-2"><img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition" alt={item.title} /></div>
                                    <h5 className="text-sm font-bold text-gray-300 group-hover:text-white truncate">{item.title}</h5>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-gray-800 py-3 px-6 border-b border-gray-700 flex justify-between items-center shadow-lg sticky top-0 z-40">
        <div className="flex items-center gap-2">
            {siteSettings.logo ? (
                <img src={siteSettings.logo} alt="Logo" className="h-10 w-auto object-contain" />
            ) : (
                <h1 className="text-2xl font-bold">{siteSettings.site_name || 'Yemen Brand'}</h1>
            )}
        </div>
        <a href="/admin" className="text-sm bg-gray-700 px-3 py-2 rounded hover:bg-gray-600 transition">⚙️ الإدارة</a>
      </header>

      {/* Hero */}
      <section className="text-center py-20 px-4 bg-gradient-to-b from-gray-800 to-gray-900">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white leading-tight">{siteSettings.hero_title}</h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-8 leading-relaxed">{siteSettings.hero_description}</p>
        <a href="#contact" className="bg-primary hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-blue-500/30 transition transform hover:scale-105 inline-block">ابدأ مشروعك 🚀</a>
      </section>

      {/* Projects */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <div className="h-1 w-10 bg-primary rounded-full"></div>
          <h3 className="text-3xl font-bold">أحدث أعمالنا</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj) => (
            <div key={proj.id} className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl border border-gray-700 hover:border-primary transition group flex flex-col h-full">
              <div className="h-48 overflow-hidden relative cursor-pointer" onClick={() => setSelectedProject(proj)}>
                  <img src={proj.image} alt={proj.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" onError={(e) => {e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';}} />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <span className="text-white font-bold border-2 border-white px-4 py-1 rounded-full bg-black/20 backdrop-blur-sm">🔍 التفاصيل</span>
                  </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h4 className="text-xl font-bold mb-2 text-white">{proj.title}</h4>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">{proj.description}</p>
                <button onClick={() => setSelectedProject(proj)} className="text-primary text-sm font-bold flex items-center gap-1 hover:underline mt-auto self-start">عرض التفاصيل ⬅</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* === قسم التواصل (جديد!) === */}
      <section id="contact" className="py-16 px-4 bg-gray-800 border-t border-gray-700">
        <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-8">هل لديك مشروع؟ لنبدأ العمل! 🤝</h3>
            
            <form onSubmit={handleContactSubmit} className="max-w-lg mx-auto bg-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-700">
                <div className="mb-4 text-right">
                    <label className="text-sm text-gray-400 block mb-2">الاسم</label>
                    <input type="text" required className="w-full bg-gray-800 border border-gray-600 rounded p-3 focus:border-primary outline-none" 
                        value={contactForm.name} onChange={(e)=>setContactForm({...contactForm, name: e.target.value})} />
                </div>
                <div className="mb-4 text-right">
                    <label className="text-sm text-gray-400 block mb-2">البريد الإلكتروني</label>
                    <input type="email" required className="w-full bg-gray-800 border border-gray-600 rounded p-3 focus:border-primary outline-none" 
                        value={contactForm.email} onChange={(e)=>setContactForm({...contactForm, email: e.target.value})} />
                </div>
                <div className="mb-6 text-right">
                    <label className="text-sm text-gray-400 block mb-2">تفاصيل المشروع</label>
                    <textarea required rows="4" className="w-full bg-gray-800 border border-gray-600 rounded p-3 focus:border-primary outline-none" 
                        value={contactForm.message} onChange={(e)=>setContactForm({...contactForm, message: e.target.value})}></textarea>
                </div>
                
                <button type="submit" disabled={status === 'loading'} className={`w-full font-bold py-3 rounded-lg transition ${status === 'loading' ? 'bg-gray-600' : 'bg-primary hover:bg-blue-600'}`}>
                    {status === 'loading' ? 'جاري الإرسال...' : 'إرسال الطلب 📤'}
                </button>

                {/* رسائل النجاح/الفشل */}
                {status === 'success' && <p className="mt-4 text-green-400 font-bold animate-fade-in">✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</p>}
                {status === 'error' && <p className="mt-4 text-red-400 font-bold animate-fade-in">❌ حدث خطأ، حاول مرة أخرى.</p>}
            </form>
        </div>
      </section>

      <footer className="bg-gray-950 text-center py-8 text-gray-500 text-sm border-t border-gray-800">
        <p>© 2025 {siteSettings.site_name}. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  );
}

export default Home;

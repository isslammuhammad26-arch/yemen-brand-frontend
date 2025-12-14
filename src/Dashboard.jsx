import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();
  
  // === 1. الحالات (States) ===
  const [activeTab, setActiveTab] = useState('projects'); // التبويب الحالي
  const [projects, setProjects] = useState([]); 
  const [messages, setMessages] = useState([]);
  
  // حالات الإعدادات
  const [settings, setSettings] = useState({ 
      site_name: '', hero_title: '', hero_description: '', logo: '' 
  });
  const [logoPreview, setLogoPreview] = useState(null); // لمعاينة اللوجو الجديد

  // حالات المشاريع (إضافة/تعديل)
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [isEditingProject, setIsEditingProject] = useState(false);
  const [currentProjectId, setCurrentProjectId] = useState(null);
  const [projectData, setProjectData] = useState({ title: '', description: '', image: '', link: '' });
  const [projectPreview, setProjectPreview] = useState(null);

  // === 2. جلب البيانات عند التحميل ===
  const fetchData = async () => {
    const token = localStorage.getItem('admin_token');
    if (!token) { navigate('/login'); return; }

    const headers = { 'Authorization': `Bearer ${token}` };

    try {
      // جلب المشاريع
      const projRes = await fetch('http://127.0.0.1:8000/api/projects');
      if(projRes.ok) setProjects(await projRes.json());

      // جلب الرسائل
      const msgRes = await fetch('http://127.0.0.1:8000/api/contact', { headers });
      if(msgRes.ok) setMessages(await msgRes.json());

      // جلب الإعدادات الحالية
      const setRes = await fetch('http://127.0.0.1:8000/api/settings');
      if(setRes.ok) {
          const data = await setRes.json();
          // نتأكد أن القيم ليست null لتجنب الأخطاء في الحقول
          setSettings({
            site_name: data.site_name || '',
            hero_title: data.hero_title || '',
            hero_description: data.hero_description || '',
            logo: data.logo || ''
          });
          // إذا كان هناك لوجو محفوظ، نعرضه
          if(data.logo) setLogoPreview(data.logo); 
      }

    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchData(); }, []);


  // === 3. دوال التعامل مع الإعدادات (Settings Logic) - النسخة الكاشفة للأخطاء ===
  const handleSettingsSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('admin_token');
    const formData = new FormData();
    
    // إرسال القيم النصية (مع التأكد أنها ليست فارغة)
    formData.append('site_name', settings.site_name || '');
    formData.append('hero_title', settings.hero_title || '');
    formData.append('hero_description', settings.hero_description || '');
    
    // إرفاق اللوجو فقط إذا تم تغييره (ملف جديد)
    if (settings.logo instanceof File) {
        formData.append('logo', settings.logo);
    }

    try {
        const res = await fetch('http://127.0.0.1:8000/api/settings', {
            method: 'POST',
            headers: { 
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json' // 👈 ضروري جداً لكي يرد السيرفر برسالة خطأ واضحة
            },
            body: formData
        });

        const data = await res.json(); // قراءة رد السيرفر

        if(res.ok) {
            alert('تم حفظ إعدادات الموقع بنجاح! ⚙️✅');
            fetchData(); // تحديث البيانات
        } else {
            // 🚨 هنا الكود الذي سيكشف الخطأ
            console.error("Server Error:", data); 
            // عرض رسالة الخطأ القادمة من الباك إند
            alert('فشل الحفظ! السبب:\n' + (data.message || JSON.stringify(data.errors) || JSON.stringify(data)));
        }
    } catch(err) { 
        console.error(err);
        alert('خطأ في الاتصال بالسيرفر: تأكد أن السيرفر يعمل'); 
    }
  };

  // === 4. دوال التعامل مع المشاريع (Projects Logic) ===
  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('admin_token');
    const formData = new FormData();
    formData.append('title', projectData.title);
    formData.append('description', projectData.description);
    if (projectData.link) formData.append('link', projectData.link);
    if (projectData.image instanceof File) formData.append('image', projectData.image);
    if (isEditingProject) formData.append('_method', 'PUT');

    const url = isEditingProject 
        ? `http://127.0.0.1:8000/api/projects/${currentProjectId}`
        : 'http://127.0.0.1:8000/api/projects';
    
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
        },
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        alert(isEditingProject ? 'تم التعديل!' : 'تم النشر!');
        resetProjectForm();
        fetchData();
      } else { alert('فشل العملية: ' + (data.message || 'خطأ غير معروف')); }
    } catch (error) { alert('خطأ في الاتصال'); }
  };

  const handleEditProject = (proj) => {
    setProjectData({ title: proj.title, description: proj.description, link: proj.link, image: null });
    setProjectPreview(proj.image);
    setCurrentProjectId(proj.id);
    setIsEditingProject(true);
    setShowProjectForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id, type) => {
    if (!window.confirm('هل أنت متأكد من الحذف؟')) return;
    const token = localStorage.getItem('admin_token');
    const endpoint = type === 'msg' ? `contact/${id}` : `projects/${id}`;
    await fetch(`http://127.0.0.1:8000/api/${endpoint}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    fetchData();
  };

  const resetProjectForm = () => {
    setProjectData({ title: '', description: '', image: '', link: '' });
    setProjectPreview(null);
    setShowProjectForm(false);
    setIsEditingProject(false);
  };

  // === 5. الواجهة (JSX) ===
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans" dir="rtl">
      
      {/* الهيدر */}
      <div className="bg-gray-800 p-4 border-b border-gray-700 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-xl font-bold text-primary">لوحة التحكم ⚙️</h1>
        <div className="flex gap-2">
            <a href="/" className="bg-gray-700 px-3 py-1 rounded text-sm hover:bg-gray-600">🏠 الموقع</a>
            <button onClick={() => {localStorage.removeItem('admin_token'); navigate('/login')}} className="bg-red-900/50 px-3 py-1 rounded text-sm text-red-300 hover:bg-red-900">خروج</button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        
        {/* أزرار التبويبات (Tabs) */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            <button 
                onClick={() => setActiveTab('projects')} 
                className={`px-6 py-2 rounded-lg font-bold transition whitespace-nowrap ${activeTab === 'projects' ? 'bg-primary text-white shadow-lg shadow-blue-500/30' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
            >
                📁 المشاريع ({projects.length})
            </button>
            <button 
                onClick={() => setActiveTab('settings')} 
                className={`px-6 py-2 rounded-lg font-bold transition whitespace-nowrap ${activeTab === 'settings' ? 'bg-yellow-600 text-white shadow-lg shadow-yellow-500/30' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
            >
                ⚙️ إعدادات الموقع
            </button>
            <button 
                onClick={() => setActiveTab('messages')} 
                className={`px-6 py-2 rounded-lg font-bold transition whitespace-nowrap ${activeTab === 'messages' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
            >
                ✉️ الرسائل ({messages.length})
            </button>
        </div>

        {/* === محتوى تبويب: المشاريع === */}
        {activeTab === 'projects' && (
            <div>
                <button onClick={() => {if(showProjectForm) resetProjectForm(); else setShowProjectForm(true);}} className={`w-full md:w-auto px-6 py-3 rounded font-bold mb-6 transition ${showProjectForm ? 'bg-gray-700' : 'bg-green-600 hover:bg-green-500'}`}>
                    {showProjectForm ? '❌ إلغاء' : '➕ مشروع جديد'}
                </button>

                {showProjectForm && (
                    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 mb-8 animate-fade-in">
                        <h3 className="text-xl font-bold mb-4">{isEditingProject ? 'تعديل مشروع' : 'إضافة مشروع'}</h3>
                        <form onSubmit={handleProjectSubmit} className="grid gap-4 md:grid-cols-2">
                            <input type="text" placeholder="العنوان" required className="bg-gray-900 p-3 rounded border border-gray-600 focus:border-primary outline-none" value={projectData.title} onChange={(e) => setProjectData({...projectData, title: e.target.value})} />
                            <div className="relative">
                                <label className="text-xs text-gray-400 mb-1 block">صورة المشروع</label>
                                <input type="file" accept="image/*" className="bg-gray-900 p-2 rounded border border-gray-600 w-full text-sm" onChange={(e) => {
                                    const file = e.target.files[0];
                                    if(file){
                                        setProjectData({...projectData, image: file});
                                        setProjectPreview(URL.createObjectURL(file));
                                    }
                                }} />
                            </div>
                            <textarea placeholder="الوصف" required rows="3" className="bg-gray-900 p-3 rounded border border-gray-600 md:col-span-2 focus:border-primary outline-none" value={projectData.description} onChange={(e) => setProjectData({...projectData, description: e.target.value})}></textarea>
                            <input type="text" placeholder="رابط المشروع (اختياري)" className="bg-gray-900 p-3 rounded border border-gray-600 md:col-span-2 focus:border-primary outline-none" value={projectData.link} onChange={(e) => setProjectData({...projectData, link: e.target.value})} />
                            
                            {projectPreview && <div className="md:col-span-2 flex justify-center bg-gray-900 p-2 rounded"><img src={projectPreview} className="h-40 rounded object-cover" alt="Preview" /></div>}
                            
                            <button className={`p-3 rounded font-bold md:col-span-2 ${isEditingProject ? 'bg-yellow-600' : 'bg-green-600'}`}>{isEditingProject ? 'حفظ التعديلات' : 'نشر المشروع'}</button>
                        </form>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {projects.map((proj) => (
                        <div key={proj.id} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                            <img src={proj.image} alt={proj.title} className="w-full h-40 object-cover rounded mb-3 bg-gray-900" />
                            <h3 className="font-bold mb-1">{proj.title}</h3>
                            <div className="flex gap-2 mt-4">
                                <button onClick={() => handleEditProject(proj)} className="flex-1 bg-blue-600/20 text-blue-400 py-2 rounded hover:bg-blue-600 hover:text-white transition">تعديل ✏️</button>
                                <button onClick={() => handleDelete(proj.id, 'proj')} className="flex-1 bg-red-600/20 text-red-400 py-2 rounded hover:bg-red-600 hover:text-white transition">حذف 🗑️</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* === محتوى تبويب: الإعدادات (مع رسائل الخطأ) === */}
        {activeTab === 'settings' && (
            <div className="bg-gray-800 p-6 rounded-xl border border-yellow-600/50 shadow-lg animate-fade-in max-w-2xl mx-auto">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-700">
                    <span className="text-4xl">⚙️</span>
                    <div>
                        <h2 className="text-2xl font-bold text-white">إعدادات الهوية</h2>
                        <p className="text-gray-400 text-sm">تحكم في اللوجو، الاسم، والنصوص الترحيبية</p>
                    </div>
                </div>

                <form onSubmit={handleSettingsSubmit} className="space-y-6">
                    {/* اللوجو */}
                    <div>
                        <label className="block text-sm font-bold text-gray-300 mb-2">لوجو الموقع (الشعار)</label>
                        <div className="flex items-center gap-4">
                            {logoPreview && (
                                <div className="bg-white p-2 rounded w-20 h-20 flex items-center justify-center overflow-hidden border-2 border-primary">
                                    <img src={logoPreview} alt="Logo" className="max-w-full max-h-full" />
                                </div>
                            )}
                            <input 
                                type="file" 
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if(file) {
                                        setSettings({...settings, logo: file});
                                        setLogoPreview(URL.createObjectURL(file));
                                    }
                                }}
                                className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-blue-600"
                            />
                        </div>
                    </div>

                    {/* الحقول النصية */}
                    <div>
                        <label className="block text-sm font-bold text-gray-300 mb-2">اسم الموقع (في شريط المتصفح)</label>
                        <input 
                            type="text" 
                            className="w-full bg-gray-900 border border-gray-600 rounded p-3 text-white focus:border-primary outline-none"
                            value={settings.site_name}
                            onChange={(e) => setSettings({...settings, site_name: e.target.value})}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-300 mb-2">العنوان الرئيسي (Hero Title)</label>
                        <input 
                            type="text" 
                            className="w-full bg-gray-900 border border-gray-600 rounded p-3 text-white focus:border-primary outline-none"
                            value={settings.hero_title}
                            onChange={(e) => setSettings({...settings, hero_title: e.target.value})}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-300 mb-2">الوصف الترحيبي</label>
                        <textarea 
                            rows="4"
                            className="w-full bg-gray-900 border border-gray-600 rounded p-3 text-white focus:border-primary outline-none"
                            value={settings.hero_description}
                            onChange={(e) => setSettings({...settings, hero_description: e.target.value})}
                        ></textarea>
                    </div>

                    <button className="w-full bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-3 rounded-lg shadow-lg shadow-yellow-500/20 transition transform hover:scale-[1.02]">
                        حفظ جميع الإعدادات 💾
                    </button>
                </form>
            </div>
        )}

        {/* === محتوى تبويب: الرسائل === */}
        {activeTab === 'messages' && (
            <div className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 animate-fade-in">
                {messages.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">لا توجد رسائل جديدة 📭</div>
                ) : (
                    messages.map((msg) => (
                        <div key={msg.id} className="p-4 border-b border-gray-700 flex justify-between items-start hover:bg-gray-700/50 transition">
                            <div>
                                <div className="font-bold text-lg text-primary">{msg.name}</div>
                                <div className="text-sm text-gray-400 mb-2">{msg.email}</div>
                                <p className="text-gray-300 bg-gray-900 p-3 rounded">{msg.message}</p>
                            </div>
                            <button onClick={() => handleDelete(msg.id, 'msg')} className="text-red-400 hover:text-red-300 bg-red-900/20 p-2 rounded ml-4">
                                حذف 🗑️
                            </button>
                        </div>
                    ))
                )}
            </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;

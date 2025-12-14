import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState(''); // لعرض رسالة النجاح أو الفشل

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('jary...'); // جاري الإرسال

    try {
      const response = await fetch('http://localhost:8000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' }); // تفريغ الحقول
        alert('تم إرسال رسالتك بنجاح! شكراً لتواصلك معنا ❤️');
      } else {
        setStatus('error');
        alert('حدث خطأ أثناء الإرسال. حاول مرة أخرى.');
      }
    } catch (error) {
      console.error('Error:', error);
      setStatus('error');
      alert('تأكد من تشغيل سيرفر الباك إند!');
    }
  };

  return (
    <div className="py-20 bg-secondary relative overflow-hidden">
      {/* خلفية جمالية */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/20 to-secondary pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-8">
          تواصل <span className="text-primary">معنا</span>
        </h2>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          لديك فكرة مشروع؟ أو استفسار؟ املأ النموذج وسنرد عليك في أقرب وقت.
        </p>

        <div className="max-w-3xl mx-auto bg-white/5 p-8 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* الاسم */}
              <div>
                <label className="block text-gray-300 mb-2 text-sm">الاسم الكامل</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition"
                  placeholder="محمد أحمد"
                />
              </div>

              {/* البريد */}
              <div>
                <label className="block text-gray-300 mb-2 text-sm">البريد الإلكتروني</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            {/* الرسالة */}
            <div>
              <label className="block text-gray-300 mb-2 text-sm">رسالتك</label>
              <textarea 
                name="message" 
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition resize-none"
                placeholder="اكتب تفاصيل مشروعك هنا..."
              ></textarea>
            </div>

            {/* زر الإرسال */}
            <button 
              type="submit" 
              disabled={status === 'jary...'}
              className={`w-full py-4 rounded-xl font-bold text-white transition shadow-lg ${
                status === 'jary...' ? 'bg-gray-600 cursor-not-allowed' : 'bg-primary hover:bg-blue-600 shadow-blue-500/20'
              }`}
            >
              {status === 'jary...' ? 'جاري الإرسال...' : 'إرسال الرسالة 🚀'}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;

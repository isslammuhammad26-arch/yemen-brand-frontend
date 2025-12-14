import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // لاحظ استخدام 127.0.0.1 بدلاً من localhost
      const response = await fetch('http://127.0.0.1:8000/api/login', {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json' 
        },
        body: JSON.stringify({ email, password }),
      });

      // 1. نقرأ الرد كنص أولاً لنعرف ماذا حدث
      const text = await response.text();
      
      // 2. نحاول تحويل النص إلى بيانات
      let data;
      try {
        data = JSON.parse(text);
      } catch (err) {
        // إذا فشل التحويل، فهذا يعني أن السيرفر أرسل صفحة خطأ (HTML) وليس بيانات
        alert('خطأ في السيرفر! 🚨\n' + text.substring(0, 150)); // نعرض جزء من الخطأ
        console.error(text);
        return;
      }

      if (response.ok) {
        localStorage.setItem('admin_token', data.token);
        alert('تم الدخول بنجاح! 🔓');
        navigate('/admin');
      } else {
        // عرض رسالة الخطأ القادمة من الباك إند
        alert('فشل الدخول: ' + (data.message || 'بيانات خاطئة'));
      }

    } catch (error) {
      console.error(error);
      alert('لا يمكن الاتصال بالسيرفر، تأكد أنه يعمل! 🔌');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 text-white" dir="rtl">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl border border-gray-700 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Yemen<span className="text-primary">Brand</span></h1>
          <p className="text-gray-400">بوابة دخول الإدارة 🛡️</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-gray-300 mb-2">البريد الإلكتروني</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-3 focus:border-primary focus:outline-none transition text-left"
              dir="ltr"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">كلمة المرور</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-3 focus:border-primary focus:outline-none transition text-left"
              dir="ltr"
              required
            />
          </div>

          <button type="submit" className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-blue-500/20">
            تسجيل الدخول 🚀
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;

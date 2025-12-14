import React, { useEffect, useState } from 'react';

function Services() {
  const [services, setServices] = useState([]);

  // خريطة بسيطة لتحويل أسماء الأيقونات إلى إيموجي (مؤقتاً)
  const iconMap = {
    'web': '🌐',
    'mobile': '📱',
    'design': '🎨',
    'marketing': '🚀'
  };

  useEffect(() => {
    // جلب البيانات من Laravel
    fetch('http://localhost:8000/api/services')
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(err => console.error('Error fetching services:', err));
  }, []);

  return (
    <div className="w-full py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
          خدماتنا <span className="text-primary">الاحترافية</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div key={service.id} className="bg-secondary p-6 rounded-xl border border-white/10 hover:border-primary hover:-translate-y-2 transition duration-300 shadow-lg">
              <div className="text-5xl mb-4 bg-white/5 w-16 h-16 flex items-center justify-center rounded-full mx-auto">
                {iconMap[service.icon] || '⭐'}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 text-center">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed text-center">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;

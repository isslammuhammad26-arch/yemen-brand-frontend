import React, { useEffect, useState } from 'react';

function Projects() {
  const [projects, setProjects] = useState([]);

  // تنسيق الكروت (ألوان وأيقونات)
  const styleMap = {
    'solar': { color: 'from-yellow-400 to-orange-500', icon: '☀️' },
    'phone': { color: 'from-blue-400 to-purple-500', icon: '📱' },
    'book':  { color: 'from-green-400 to-teal-500', icon: '📚' },
    'app':   { color: 'from-red-400 to-pink-500', icon: '🛠️' }
  };

  useEffect(() => {
    // جلب البيانات من Laravel
    fetch('http://localhost:8000/api/projects')
      .then(res => res.json())
      .then(data => setProjects(data))
      .catch(err => console.error('Error fetching projects:', err));
  }, []);

  return (
    <div className="w-full py-20 bg-secondary relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-16">
          أحدث <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">أعمالنا</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => {
            const style = styleMap[project.image] || { color: 'from-gray-500 to-gray-700', icon: '📁' };
            
            return (
              <div key={project.id} className="group relative bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-300">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${style.color} blur-3xl opacity-20 group-hover:opacity-40 transition duration-500`}></div>

                <div className="p-8 flex flex-col h-full relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${style.color} flex items-center justify-center text-3xl shadow-lg shadow-black/50`}>
                      {style.icon}
                    </div>
                    <span className="text-xs font-mono text-gray-400 bg-black/30 px-3 py-1 rounded-full border border-white/5">2025</span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  <button className="w-full py-3 rounded-lg border border-white/10 text-white font-medium hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center gap-2">
                    تفاصيل المشروع <span>↗</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Projects;

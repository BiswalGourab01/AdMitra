import React from 'react';
import { BookOpen, Search, GraduationCap, Code, Briefcase, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const courses = [
  { title: 'Computer Science (B.Tech)', icon: Code, color: 'var(--primary-color)', shadow: '#C94C4C', duration: '4 Years', intake: '120 Seats', status: 'Admissions Open' },
  { title: 'Business Admin (MBA)', icon: Briefcase, color: 'var(--secondary-color)', shadow: '#3BA59D', duration: '2 Years', intake: '60 Seats', status: 'Closing Soon' },
  { title: 'Data Science & AI', icon: GraduationCap, color: 'var(--accent-color)', shadow: '#D4AE00', duration: '4 Years', intake: '90 Seats', status: 'High Demand' },
];

const faqData = [
  { q: "What is the scholarship criteria?", a: "Students scoring above 90% in high school receive a 50% tuition waiver." },
  { q: "Are placements guaranteed?", a: "Yes, we have a 100% placement assistance program with 500+ corporate partners." },
  { q: "Hostel facility available?", a: "In-campus premium AC and Non-AC accommodations are available." }
];

const KnowledgeBase = () => {
  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', paddingBottom: '40px' }}>
      
      {/* Course Catalog */}
      <motion.div initial={{opacity: 0, x: -20}} animate={{opacity: 1, x: 0}}>
        <div className="card-3d mb-8" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ color: 'var(--text-dark)', marginBottom: '4px' }}>Course Knowledge Base</h2>
            <p style={{ color: '#6B7280', fontWeight: 'bold' }}>Data currently active for AI training.</p>
          </div>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '16px', top: '16px', color: '#6B7280' }} />
            <input type="text" placeholder="Search courses..." className="input-3d" style={{ paddingLeft: '44px', width: '250px' }} />
          </div>
        </div>

        <motion.div variants={containerVars} initial="hidden" animate="show" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {courses.map((course, i) => {
            const Icon = course.icon;
            return (
              <motion.div variants={itemVars} key={i} className="card-3d" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '16px', backgroundColor: course.color, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 6px 0 ${course.shadow}` }}>
                    <Icon size={30} color="white" />
                  </div>
                  <span className={`badge-3d ${course.status === 'High Demand' ? 'badge-hot' : 'badge-cool'}`}>{course.status}</span>
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '900', marginBottom: '12px', color: 'var(--text-dark)' }}>{course.title}</h3>
                <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
                  <div style={{ flex: 1, backgroundColor: '#F8FAFC', padding: '10px', borderRadius: '12px', textAlign: 'center', fontWeight: 'bold', color: '#6B7280', border: '2px solid #E4EBF1' }}>{course.duration}</div>
                  <div style={{ flex: 1, backgroundColor: '#F8FAFC', padding: '10px', borderRadius: '12px', textAlign: 'center', fontWeight: 'bold', color: '#6B7280', border: '2px solid #E4EBF1' }}>{course.intake}</div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </motion.div>

      {/* AI Memory / FAQ */}
      <motion.div initial={{opacity: 0, x: 20}} animate={{opacity: 1, x: 0}} className="card-3d" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <div style={{ width: '40px', height: '40px', background: 'var(--text-dark)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <BookOpen size={20} />
          </div>
          <h2 style={{ color: 'var(--text-dark)' }}>AI Brain (FAQ)</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
          {faqData.map((faq, i) => (
            <motion.div 
              key={i} 
              initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: i * 0.1}}
              style={{ padding: '16px', background: '#F8FAFC', border: '2px solid #E4EBF1', borderRadius: '16px', cursor: 'pointer', transition: 'all 0.2s' }}
              whileHover={{ scale: 1.02, borderColor: 'var(--secondary-color)', boxShadow: '0 4px 0 #E4EBF1' }}
            >
              <h4 style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-dark)', fontWeight: '800', marginBottom: '8px' }}>
                {faq.q} <ChevronRight size={18} color="#6B7280" />
              </h4>
              <p style={{ color: '#6B7280', fontSize: '0.9rem', lineHeight: '1.4' }}>{faq.a}</p>
            </motion.div>
          ))}
        </div>
        
        <button className="btn-3d w-full" style={{ marginTop: '20px', backgroundColor: 'var(--secondary-color)', boxShadow: '0 6px 0 #3BA59D' }}>
          Add Custom Prompt
        </button>
      </motion.div>

    </div>
  );
};

export default KnowledgeBase;

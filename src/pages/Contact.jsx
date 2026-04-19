import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Globe, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteInfo } from '../data/initialNews';
import infoImageA from '../../assets/2b9389c8-b5e9-4df2-bef7-4992f1914bc4.jpg';
import infoImageB from '../../assets/7f1f0626-9534-4f7d-a6bc-da83697f7756.jpg';
import infoImageC from '../../assets/f2a333d1-5198-423c-999c-e74cbe1518ef.jpg';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <div className="animate-in">
      {/* Header */}
      <section className="hero-section" style={{ padding: 'clamp(4rem, 10vh, 6rem) 0', minHeight: 'clamp(350px, 40vh, 450px)' }}>
        <div className="hero-overlay" style={{ 
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.98) 0%, rgba(30, 41, 59, 0.92) 100%)',
            opacity: 0.95
        }} />
        <div className="premium-container hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-title"
            style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}
          >
            تواصل معنا
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="hero-subtitle"
            style={{ color: 'rgba(255,255,255,0.85)', maxWidth: '850px', margin: '0 auto', fontWeight: 600 }}
          >
            نحن هنا للإجابة على جميع استفساراتكم. تواصلوا معنا عبر القنوات الرسمية للجنة.
          </motion.p>
        </div>
      </section>

      <section style={{ padding: 'clamp(4rem, 10vh, 8rem) 0', background: 'var(--bg-main)' }}>
        <div className="premium-container">
          <div className="grid-responsive" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem' }}>
            
            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
            >
              {[
                { icon: <Mail />, title: 'البريد الإلكتروني', value: siteInfo.email, img: infoImageA, bg: 'rgba(251, 186, 0, 0.1)', color: 'var(--primary)' },
                { icon: <Phone />, title: 'الهاتف', value: siteInfo.phone, img: infoImageB, bg: 'rgba(30, 64, 175, 0.1)', color: '#1d4ed8' },
                { icon: <MapPin />, title: 'المقر الرئيسي', value: siteInfo.address, img: infoImageC, bg: 'rgba(30, 27, 75, 0.1)', color: 'var(--secondary)' },
              ].map((item, idx) => (
                <div key={idx} className="premium-card" style={{ padding: '2.5rem', flexDirection: 'row', alignItems: 'center', gap: '2rem', border: '1px solid rgba(0,0,0,0.03)' }}>
                  <div style={{ padding: '1.2rem', background: item.bg, color: item.color, borderRadius: '18px', flexShrink: 0 }}>
                    {React.cloneElement(item.icon, { size: 32 })}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 800, marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{item.title}</h3>
                    <p style={{ fontSize: '1.25rem', color: 'var(--secondary)', fontWeight: 900 }}>{item.value}</p>
                  </div>
                </div>
              ))}

              <div className="premium-card" style={{ padding: '2.5rem' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', fontWeight: 900, color: 'var(--secondary)' }}>تابعنا على منصات التواصل</h3>
                <div style={{ display: 'flex', gap: '1.2rem' }}>
                  {[Globe, Share2, MessageCircle].map((Icon, idx) => (
                    <motion.button 
                      key={idx} 
                      whileHover={{ scale: 1.1, y: -4 }}
                      style={{ 
                        width: '56px', 
                        height: '56px', 
                        borderRadius: '16px', 
                        border: '1px solid #e2e8f0', 
                        background: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        boxShadow: 'var(--shadow-sm)'
                      }}
                    >
                      <Icon size={24} />
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="premium-card"
              style={{ padding: 'clamp(1.5rem, 5vw, 4rem)', background: 'white', border: 'none', boxShadow: 'var(--shadow-premium)' }}
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div 
                    key="success"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    style={{ textAlign: 'center', padding: '2rem' }}
                  >
                    <div style={{ color: '#10b981', marginBottom: '2rem' }}>
                       <div style={{ width: '80px', height: '80px', background: '#ecfdf5', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
                        <Send size={40} />
                       </div>
                    </div>
                    <h2 style={{ fontSize: '2.2rem', marginBottom: '1rem', fontWeight: 900 }}>شكراً لتواصلك!</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>سيقوم فريقنا بالرد عليك في أقرب وقت ممكن. نحن نقدر اهتمامك بالمهرجان.</p>
                    <button onClick={() => setSubmitted(false)} className="btn-primary" style={{ marginTop: '3rem', padding: '1rem 3rem', color: '#1f2937' }}>إرسال رسالة أخرى</button>
                  </motion.div>
                ) : (
                  <form key="form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 900, color: 'var(--secondary)' }}>أرسل لنا رسالة</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontWeight: 500 }}>سوف نقوم بالرد عليك في غضون 24 ساعة عمل.</p>
                    
                    <div className="grid-responsive" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.8rem' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        <label style={{ fontWeight: 800, color: 'var(--secondary)', fontSize: '0.95rem' }}>الاسم الكامل</label>
                        <input 
                          type="text" 
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="مثال: محمد علي" 
                          style={{ padding: '1.2rem', borderRadius: '14px', border: '2px solid #f1f5f9', background: 'var(--bg-main)', outline: 'none', fontWeight: 600, fontSize: '1.05rem' }} 
                        />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        <label style={{ fontWeight: 800, color: 'var(--secondary)', fontSize: '0.95rem' }}>البريد الإلكتروني</label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="email@example.com" 
                          style={{ padding: '1.2rem', borderRadius: '14px', border: '2px solid #f1f5f9', background: 'var(--bg-main)', outline: 'none', fontWeight: 600, fontSize: '1.05rem' }} 
                        />
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      <label style={{ fontWeight: 800, color: 'var(--secondary)', fontSize: '0.95rem' }}>الموضوع</label>
                      <input 
                        type="text" 
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        placeholder="كيف يمكننا مساعدتك؟" 
                        style={{ padding: '1.2rem', borderRadius: '14px', border: '2px solid #f1f5f9', background: 'var(--bg-main)', outline: 'none', fontWeight: 600, fontSize: '1.05rem' }} 
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      <label style={{ fontWeight: 800, color: 'var(--secondary)', fontSize: '0.95rem' }}>الرسالة</label>
                      <textarea 
                        rows={5} 
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        placeholder="اكتب رسالتك هنا..." 
                        style={{ padding: '1.2rem', borderRadius: '14px', border: '2px solid #f1f5f9', background: 'var(--bg-main)', outline: 'none', fontWeight: 600, fontSize: '1.05rem', resize: 'none' }}
                      ></textarea>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-primary"
                      disabled={isSubmitting}
                      style={{ width: '100%', padding: '1.3rem', fontSize: '1.2rem', color: '#1f2937', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}
                    >
                      {isSubmitting ? (
                        <div className="animate-spin" style={{ width: '22px', height: '22px', border: '3px solid #1f2937', borderTopColor: 'transparent', borderRadius: '50%' }}></div>
                      ) : (
                        <> <Send size={22} /> إرسال الرسالة </>
                      )}
                    </motion.button>
                  </form>
                )}
              </AnimatePresence>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Map Mockup */}
      <section className="premium-container" style={{ paddingBottom: '8rem' }}>
        <div className="premium-card" style={{ 
          height: '450px', 
          background: 'linear-gradient(rgba(0,0,0,135), rgba(0,0,0,0.05)), url(https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none'
        }}>
           <div className="glass-premium" style={{ padding: '2rem 3rem', borderRadius: '24px', textAlign: 'center' }}>
             <MapPin size={48} color="var(--primary)" style={{ marginBottom: '1rem' }} />
             <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--secondary)' }}>موقعنا في بنغازي</h3>
             <p style={{ color: 'var(--text-muted)', fontWeight: 600 }}>تفضل بزيارتنا في مقر اللجنة الرسمي</p>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

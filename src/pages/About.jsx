import React from 'react';
import { siteInfo } from '../data/initialNews';
import { Users, Globe, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import aboutImage from '../../assets/52ed7136-1f5f-4b71-8739-d20de0c8eac7.jpg';
import headerImage from '../../assets/662bd573-6116-4d3f-9fb9-f6295782744d.jpg';
import goalImageA from '../../assets/2b9389c8-b5e9-4df2-bef7-4992f1914bc4.jpg';
import goalImageB from '../../assets/5d5eb55d-beb9-4952-b4f2-f33144550b33.jpg';
import goalImageC from '../../assets/7f1f0626-9534-4f7d-a6bc-da83697f7756.jpg';
import goalImageD from '../../assets/c0b29f57-283d-4ca3-8657-8b63fd05182a.jpg';

const About = () => {
  const goalImages = [goalImageA, goalImageB, goalImageC, goalImageD];
  const timeline = [
    'إطلاق جلسة تعريفية لطلاب مدرسة "هارفست" الدولية للفئة العمرية دون 18 عاماً.',
    'اجتماع مفتوح بجامعة الابتكار الدولية بمشاركة واسعة من الشباب الليبي والعربي.',
    'جلسة تعريفية افتراضية مع المدرسة الليبية في موسكو لتعزيز مشاركة الشباب بالخارج.',
  ];

  return (
    <div className="animate-in">
      {/* Header */}
      <section className="hero-section" style={{ padding: 'clamp(4rem, 10vh, 6rem) 0', minHeight: 'clamp(400px, 50vh, 500px)' }}>
        <div className="hero-overlay" style={{ 
          backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.98) 0%, rgba(30, 41, 59, 0.95) 100%), url(${headerImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
        <div className="premium-container hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-title"
            style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}
          >
            من نحن
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="hero-subtitle"
            style={{ maxWidth: '850px', margin: '0 auto', color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}
          >
            نحن الجسر الذي يربط طموح الشباب الليبي بالفرص العالمية.
          </motion.p>
        </div>
      </section>

      {/* Vision */}
      <section style={{ padding: 'clamp(4rem, 12vh, 8rem) 0' }}>
        <div className="premium-container">
          <div className="grid-responsive" style={{ alignItems: 'center', gap: 'clamp(2rem, 5vw, 4rem)' }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '2.5rem' }}>
                <div style={{ padding: '1rem', background: 'var(--primary)', color: '#1f2937', borderRadius: '18px', boxShadow: '0 8px 25px rgba(251, 186, 0, 0.3)' }}>
                  <Globe size={32} strokeWidth={2} />
                </div>
                <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 900, color: 'var(--secondary)' }}>رؤيتنا</h2>
              </div>
              <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: '2', fontWeight: 500 }}>
                {siteInfo.vision}
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="premium-card"
              style={{ 
                padding: 'clamp(1.5rem, 4vw, 3rem)', 
                boxShadow: 'var(--shadow-premium)',
                background: 'white',
                border: '1px solid rgba(251, 186, 0, 0.15)'
              }}
            >
              <Users size={56} color="var(--primary)" style={{ marginBottom: '2rem' }} strokeWidth={1.5} />
              <h3 style={{ fontSize: '1.7rem', marginBottom: '1rem', fontWeight: 900, color: 'var(--secondary)' }}>تمثيل رسمي وموثوق</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.8', fontWeight: 500 }}>
                كشريك رسمي للمهرجان المهرجان العالمي للشباب، نسعى لتقديم تجربة مشاركة فريدة تعكس إمكانيات ليبيا الحقيقية.
              </p>
              <div style={{ marginTop: '2.5rem', borderRadius: '24px', overflow: 'hidden', border: '1px solid #f1f5f9', boxShadow: 'var(--shadow-sm)' }}>
                <img
                  src={aboutImage}
                  alt="فريق اللجنة الوطنية"
                  style={{ width: '100%', display: 'block', objectFit: 'cover', maxHeight: '300px' }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Goals List */}
      <section style={{ padding: 'clamp(4rem, 12vh, 8rem) 0', background: 'var(--bg-main)' }}>
        <div className="premium-container">
          <h2 className="section-title">أهداف اللجنة</h2>
          <div className="grid-responsive" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {siteInfo.goals.map((goal, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="premium-card"
                style={{ padding: '0', background: 'white' }}
                whileHover={{ y: -10 }}
              >
                <div style={{ width: '100%', height: '220px', overflow: 'hidden' }}>
                  <img src={goalImages[idx % goalImages.length]} alt="" className="hover-scale" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ 
                    width: '56px', 
                    height: '56px', 
                    background: 'var(--primary)', 
                    borderRadius: '16px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: '#1f2937',
                    boxShadow: '0 8px 25px rgba(251, 186, 0, 0.35)'
                  }}>
                    <CheckCircle2 size={32} />
                  </div>
                  <p style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--secondary)', lineHeight: '1.7' }}>
                    {goal}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Extended About Content */}
      <section style={{ padding: 'clamp(4rem, 12vh, 8rem) 0' }}>
        <div className="premium-container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="premium-card" 
            style={{ padding: 'clamp(2rem, 5vw, 4rem)', marginBottom: '3rem', background: 'linear-gradient(135deg, white 0%, #f1f5f9 100%)', border: 'none' }}
          >
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', marginBottom: '1.5rem', fontWeight: 900, color: 'var(--secondary)' }}>الرؤية العامة</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: '2', fontWeight: 500 }}>
              اللجنة الوطنية الليبية للمهرجان العالمي للشباب هي الجهة الرسمية المعتمدة والشريك الرسمي للمهرجان العالمي للشباب
              لتمثيل وتنظيم مشاركة الشباب الليبي في أكبر تظاهرة شبابية عالمية. تأسست اللجنة لتكون جسراً يربط المبدعين
              والطموحين من شباب ليبيا بالمنصات الدولية، وتعزيز لغة الحوار والتبادل الثقافي مع شباب العالم.
            </p>
          </motion.div>

          <div className="grid-responsive" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="premium-card" 
              style={{ padding: 'clamp(1.5rem, 4vw, 3rem)' }}
            >
              <h3 style={{ fontSize: '1.6rem', marginBottom: '2.5rem', fontWeight: 900, color: 'var(--secondary)', borderRight: '5px solid var(--primary)', paddingRight: '1rem' }}>محطات ميدانية مهمة</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {timeline.map((item, idx) => (
                  <div key={idx} style={{ 
                    display: 'flex', 
                    gap: '1.2rem', 
                    padding: '1.5rem', 
                    background: 'var(--bg-main)', 
                    borderRadius: '18px',
                    border: '1px solid rgba(0,0,0,0.02)'
                  }}>
                    <div style={{ flexShrink: 0, width: '12px', height: '12px', borderRadius: '50%', background: 'var(--primary)', marginTop: '0.4rem', boxShadow: '0 0 10px rgba(251, 186, 0, 0.5)' }} />
                    <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: '1.7', margin: 0, fontWeight: 600 }}>{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="premium-card" 
              style={{ overflow: 'hidden', minHeight: '400px' }}
            >
              <img src={aboutImage} alt="نشاط اللجنة الوطنية" className="hover-scale" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

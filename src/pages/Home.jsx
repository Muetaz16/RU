import React from 'react';
import NewsCard from '../components/NewsCard';
import { siteInfo } from '../data/initialNews';
import { useNewsStore } from '../store/newsStore';
import { Users, Target, ArrowRight, Shield, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import heroMain from '../../assets/c0b29f57-283d-4ca3-8657-8b63fd05182a.jpg';
import heroSideA from '../../assets/2b9389c8-b5e9-4df2-bef7-4992f1914bc4.jpg';
import heroSideB from '../../assets/7f1f0626-9534-4f7d-a6bc-da83697f7756.jpg';

const Home = () => {
  const { news } = useNewsStore();
  const featuredNews = news.slice(0, 3);
  const highlights = [
    {
      title: 'بنغازي تحتضن إطلاق البرنامج التعريفي وتأسيس اللجنة الوطنية للمهرجان العالمي للشباب',
      text: 'شهدت مدينة بنغازي الحدث التأسيسي للجنة الوطنية بالتزامن مع إطلاق البرنامج التعريفي الرسمي للمهرجان، مع ورشة تقنية حول التسجيل في المنصة الرسمية لضمان مشاركة ليبية فاعلة.',
      image: heroSideA,
    },
    {
      title: 'اللجنة الوطنية تبحث برامج التعاون مع "البيت الروسي" في بنغازي',
      text: 'ناقشت اللجنة تنسيق البرامج والأنشطة الشبابية والثقافية المشتركة المقبلة، بما يعزز جسور التبادل المعرفي والتواصل الثقافي بين الشباب.',
      image: heroSideB,
    },
    {
      title: 'اجتماع تعاون مع نادي الصداقة الدولي في فولغوغراد',
      text: 'الاتفاق على استمرار التنسيق عبر لقاءات دورية وإطلاق مشاريع شبابية مشتركة لتعزيز الصداقة والتعاون المثمر بين ليبيا وروسيا.',
      image: heroMain,
    },
  ];
  const homeGallery = [heroSideA, heroSideB, heroMain];

  return (
    <div className="animate-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay" style={{
            backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.85) 100%), url(${heroMain})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="premium-container hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-badge" style={{ 
              background: 'rgba(251, 186, 0, 0.18)', 
              color: 'var(--primary)', 
              border: '1px solid rgba(251, 186, 0, 0.4)',
              backdropFilter: 'blur(12px)',
              letterSpacing: '0.5px'
            }}>
              الشريك الرسمي للمهرجان العالمي للشباب
            </span>
            <h1 className="hero-title" style={{ color: 'white', textShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
              نصنع <span style={{ color: 'var(--primary)' }}>المستقبل</span> بأيادي شباب ليبيا
            </h1>
            <p className="hero-subtitle">
              {siteInfo.vision}
            </p>
            <div className="flex-responsive" style={{ justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
              <Link to="/news" className="btn-primary" style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                gap: '0.8rem', 
                padding: '1.2rem 2.8rem',
                fontSize: '1.15rem', 
                color: '#1f2937' 
              }}>
                اكتشف آخر الأخبار <ArrowRight size={22} />
              </Link>
              <Link to="/about" style={{ 
                padding: '1.2rem 2.8rem', 
                borderRadius: '50px', 
                border: '1.5px solid rgba(255,255,255,0.4)', 
                color: 'white',
                fontWeight: 800,
                fontSize: '1.15rem',
                backdropFilter: 'blur(12px)',
                background: 'rgba(255,255,255,0.08)',
                textAlign: 'center',
                transition: 'var(--transition)'
              }} className="glass-hover">
                من نحن
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: 'clamp(4rem, 10vh, 8rem) 0', background: 'white' }}>
         <div className="premium-container">
            <div className="grid-responsive" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
               {[
                 { icon: <Users />, title: '10,000+', desc: 'مشارك دولي' },
                 { icon: <Target />, title: '190+', desc: 'دولة مشاركة' },
                 { icon: <Lightbulb />, title: 'تمكين', desc: 'مهارات قيادية' },
                 { icon: <Shield />, title: 'موثوقية', desc: 'تمثيل رسمي' }
               ].map((stat, idx) => (
                 <motion.div 
                   key={idx}
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: idx * 0.1 }}
                   style={{ 
                    textAlign: 'center',
                    padding: '2.5rem 1.5rem',
                    background: 'var(--bg-main)',
                    borderRadius: 'var(--radius)',
                    boxShadow: 'var(--shadow-sm)',
                    border: '1px solid rgba(0,0,0,0.02)'
                   }}
                   whileHover={{ y: -5, boxShadow: 'var(--shadow-md)' }}
                 >
                    <div style={{ color: 'var(--primary)', marginBottom: '1.2rem', display: 'flex', justifyContent: 'center' }}>
                      {React.cloneElement(stat.icon, { size: 36, strokeWidth: 1.5 })}
                    </div>
                    <h3 style={{ fontSize: '2.2rem', marginBottom: '0.5rem', fontWeight: 900, color: 'var(--secondary)' }}>{stat.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', fontWeight: 700 }}>{stat.desc}</p>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* Highlights Section */}
      <section style={{ paddingBottom: 'clamp(4rem, 10vh, 8rem)' }}>
        <div className="premium-container">
          <h2 className="section-title">أبرز محطات اللجنة</h2>
          <div style={{ display: 'grid', gap: '2.5rem' }}>
            {highlights.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="premium-card"
                style={{
                  flexDirection: 'row',
                  padding: 'clamp(1rem, 3vw, 2rem)',
                  gap: '2.5rem',
                  alignItems: 'center'
                }}
              >
                <div style={{ 
                  flex: '0 0 clamp(240px, 35%, 320px)', 
                  height: '240px', 
                  borderRadius: '20px', 
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-md)',
                }}>
                  <img src={item.image} alt={item.title} className="hover-scale" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: '1', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', lineHeight: '1.4', fontWeight: 800, color: 'var(--secondary)' }}>{item.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8', fontWeight: 500 }}>{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured News */}
      <section style={{ padding: 'clamp(5rem, 12vh, 10rem) 0', background: 'var(--secondary-dark)', color: 'white', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 70% 30%, rgba(235, 88, 147, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />
        <div className="premium-container">
          <div className="flex-responsive" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
            <h2 className="section-title" style={{ color: 'white', marginBottom: 0, textAlign: 'right' }}>آخر الفعاليات</h2>
            <Link to="/news" style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.8rem', 
              color: 'var(--primary)', 
              fontWeight: 800,
              fontSize: '1.15rem'
            }}>
               عرض كافة الأخبار <ArrowRight size={22} />
            </Link>
          </div>
          
          <div className="grid-responsive" style={{ position: 'relative', zIndex: 1 }}>
            {featuredNews.map((item, idx) => (
              <motion.div 
                key={item.id} 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <NewsCard item={item} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '8rem 0' }}>
        <div className="premium-container">
           <motion.div 
             whileHover={{ scale: 1.01 }}
             style={{ 
              background: 'linear-gradient(135deg, var(--secondary) 0%, var(--secondary-dark) 100%)', 
              borderRadius: 'var(--radius-lg)', 
              padding: '6rem 2rem',
              textAlign: 'center',
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-premium)'
             }}
           >
              <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'white', marginBottom: '2rem', fontWeight: 900 }}>جاهز للانضمام إلينا؟</h2>
              <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.7)', maxWidth: '700px', margin: '0 auto 4rem auto', lineHeight: '1.8' }}>
                كن جزءاً من رحلة التغيير والتمثيل المشرف لليبيا في المحافل الدولية. نحن نؤمن بطاقتك وقدرتك على الإبداع.
              </p>
              <Link to="/contact" className="btn-primary" style={{ fontSize: '1.2rem', padding: '1.2rem 3.5rem', color: '#1f2937' }}>
                تواصل معنا الآن
              </Link>
              
              <div style={{
                position: 'absolute',
                top: '-20%',
                right: '-10%',
                width: '400px',
                height: '400px',
                background: 'rgba(235, 88, 147, 0.1)',
                borderRadius: '50%',
                pointerEvents: 'none',
                filter: 'blur(60px)'
              }} />
           </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

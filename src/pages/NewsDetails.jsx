import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useNewsStore } from '../store/newsStore';
import { Calendar, Tag, ChevronRight, Share2, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const NewsDetails = () => {
  const { id } = useParams();
  const { news } = useNewsStore();
  const item = news.find(n => n.id === id);

  // Get related articles (exclude current, take up to 3)
  const related = news.filter(n => n.id !== id).slice(0, 3);

  // Find prev/next for navigation
  const currentIndex = news.findIndex(n => n.id === id);
  const prevItem = currentIndex > 0 ? news[currentIndex - 1] : null;
  const nextItem = currentIndex < news.length - 1 ? news[currentIndex + 1] : null;

  if (!item) {
    return (
      <div className="premium-container" style={{ padding: '8rem 0', textAlign: 'center' }}>
        <div style={{ fontSize: '5rem', marginBottom: '2rem' }}>📄</div>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: 900 }}>المقالة غير موجودة</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.2rem' }}>عذراً، لم نتمكن من العثور على هذا المحتوى.</p>
        <Link to="/news" className="btn-primary" style={{ padding: '1rem 3rem', color: '#1f2937' }}>العودة للأخبار</Link>
      </div>
    );
  }

  // Split content into paragraphs for rich display
  const paragraphs = item.content.split('\n\n').filter(p => p.trim());

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="animate-in"
    >
      {/* Hero Header */}
      <section
        style={{
          position: 'relative',
          minHeight: '50vh',
          display: 'flex',
          alignItems: 'flex-end',
          overflow: 'hidden',
          background: 'var(--secondary-dark)',
        }}
      >
        {/* Background Image */}
        {item.image ? (
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${item.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.4)',
          }} />
        ) : (
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, var(--secondary) 0%, var(--secondary-dark) 100%)',
            opacity: 0.9
          }} />
        )}

        {/* Gradient Overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(15, 23, 42, 0.95) 10%, transparent 100%)',
        }} />

        <div className="premium-container" style={{ position: 'relative', zIndex: 1, paddingBottom: '5rem', paddingTop: '3rem' }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '2.5rem', color: 'rgba(255,255,255,0.6)', fontSize: '0.95rem', fontWeight: 600 }}>
            <Link to="/" style={{ color: 'inherit' }}>الرئيسية</Link>
            <ChevronRight size={14} />
            <Link to="/news" style={{ color: 'inherit' }}>الأخبار</Link>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--primary)' }}>{item.category}</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* Category Badge */}
            <span style={{
              background: 'rgba(251, 186, 0, 0.2)',
              color: 'var(--primary)',
              border: '1px solid rgba(251, 186, 0, 0.4)',
              padding: '0.6rem 1.5rem',
              borderRadius: '30px',
              fontSize: '0.9rem',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              marginBottom: '2rem',
            }}>
              <Tag size={16} /> {item.category}
            </span>

            <h1 style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              color: 'white',
              lineHeight: '1.3',
              marginBottom: '2rem',
              maxWidth: '1000px',
              fontWeight: 900
            }}>
              {item.title}
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Calendar size={18} color="var(--primary)" />
                {item.date}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section style={{ padding: '6rem 0', background: 'var(--bg-main)' }}>
        <div className="premium-container">
          <div className="grid-responsive" style={{ gridTemplateColumns: 'minmax(0, 1fr) 360px', alignItems: 'flex-start', gap: '5rem' }}>

            {/* Main Article Content */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="premium-card"
              style={{
                background: 'white',
                padding: '5rem 4rem',
                boxShadow: 'var(--shadow-premium)',
                border: '1px solid rgba(0,0,0,0.02)',
              }}
            >
              {/* Summary if available */}
              {item.summary && (
                <div style={{
                  background: 'linear-gradient(135deg, var(--bg-main) 0%, #fffbeb 100%)',
                  borderRight: '6px solid var(--primary)',
                  padding: '2rem 2.5rem',
                  borderRadius: '16px',
                  marginBottom: '3.5rem',
                  fontSize: '1.25rem',
                  color: 'var(--secondary)',
                  fontWeight: 700,
                  lineHeight: '1.8',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  {item.summary}
                </div>
              )}

              {/* Content Paragraphs */}
              <div style={{ fontSize: '1.2rem', lineHeight: '2.2', color: '#374151', fontWeight: 500 }}>
                {paragraphs.map((paragraph, idx) => {
                  const isHeading = paragraph.trim().endsWith(':') && paragraph.trim().length < 80;

                  if (isHeading) {
                    return (
                      <h3 key={idx} style={{
                        fontSize: '1.6rem',
                        fontWeight: 900,
                        color: 'var(--secondary)',
                        margin: '3.5rem 0 1.5rem 0',
                        paddingRight: '1.2rem',
                        borderRight: '5px solid var(--primary)',
                      }}>
                        {paragraph.trim()}
                      </h3>
                    );
                  }

                  return (
                    <p key={idx} style={{ marginBottom: '2rem' }}>
                      {paragraph.trim()}
                    </p>
                  );
                })}
              </div>

              {/* Share Footer */}
              <div style={{
                marginTop: '4.5rem',
                paddingTop: '3rem',
                borderTop: '2px solid var(--bg-main)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '2rem',
              }}>
                <span style={{ fontWeight: 800, color: 'var(--secondary)', fontSize: '1.1rem' }}>شارك هذا المقال:</span>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  {['تويتر', 'واتساب', 'تيليغرام'].map(platform => (
                    <motion.button
                      key={platform}
                      whileHover={{ scale: 1.05, y: -2 }}
                      style={{
                        padding: '0.8rem 1.8rem',
                        borderRadius: '14px',
                        border: '1px solid #e2e8f0',
                        background: 'white',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: 'var(--secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        boxShadow: 'var(--shadow-sm)'
                      }}
                    >
                      <Share2 size={16} /> {platform}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.article>

            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', position: 'sticky', top: '120px' }}
            >
              {/* Highlights */}
              {item.highlights && item.highlights.length > 0 && (
                <div className="premium-card" style={{ padding: '2.5rem', border: '1px solid rgba(251, 186, 0, 0.1)' }}>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '2rem', fontWeight: 900, color: 'var(--secondary)', borderBottom: '2px solid var(--primary)', paddingBottom: '0.8rem', display: 'inline-block' }}>
                    أبرز النقاط
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {item.highlights.map((highlight, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '1rem',
                          fontSize: '1.05rem',
                          color: '#4b5563',
                          lineHeight: '1.6',
                          fontWeight: 600
                        }}
                      >
                        <CheckCircle2 size={20} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Call to Action */}
              <div style={{
                background: 'linear-gradient(135deg, var(--secondary) 0%, var(--secondary-dark) 100%)',
                borderRadius: '26px',
                padding: '3rem 2rem',
                color: 'white',
                textAlign: 'center',
                boxShadow: 'var(--shadow-premium)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>🌍</div>
                  <h3 style={{ color: 'var(--primary)', marginBottom: '0.8rem', fontSize: '1.5rem', fontWeight: 900 }}>المهرجان العالمي للشباب</h3>
                  <p style={{ fontSize: '1rem', opacity: 0.8, marginBottom: '2.5rem', fontWeight: 600, lineHeight: '1.6' }}>
                    يكاتيرينبورغ - روسيا، سبتمبر 2026. انضم إلى أكبر تجمع شبابي عالمي.
                  </p>
                  <Link to="/contact" className="btn-primary" style={{ display: 'block', padding: '1.2rem', color: '#1f2937', fontWeight: 800 }}>
                    سجل اهتمامك الآن
                  </Link>
                </div>
                <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '150px', height: '150px', background: 'rgba(251, 186, 0, 0.05)', borderRadius: '50%' }} />
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Prev / Next Navigation */}
      <section style={{ background: 'white', padding: '4rem 0', borderTop: '1px solid #f1f5f9' }}>
        <div className="premium-container">
          <div className="grid-responsive" style={{ gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            {prevItem ? (
              <Link to={`/news/${prevItem.id}`} className="premium-card" style={{ 
                padding: '2rem 2.5rem', 
                flexDirection: 'column', 
                alignItems: 'flex-start', 
                gap: '0.8rem',
                border: '1px solid rgba(0,0,0,0.03)'
              }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ArrowRight size={16} /> المقال السابق
                </span>
                <span style={{ fontWeight: 800, fontSize: '1.15rem', color: 'var(--secondary)', lineHeight: '1.4' }}>{prevItem.title}</span>
              </Link>
            ) : <div />}

            {nextItem ? (
              <Link to={`/news/${nextItem.id}`} className="premium-card" style={{ 
                padding: '2rem 2.5rem', 
                flexDirection: 'column', 
                alignItems: 'flex-end', 
                gap: '0.8rem',
                textAlign: 'right',
                border: '1px solid rgba(0,0,0,0.03)'
              }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  المقال التالي <ArrowLeft size={16} />
                </span>
                <span style={{ fontWeight: 800, fontSize: '1.15rem', color: 'var(--secondary)', lineHeight: '1.4' }}>{nextItem.title}</span>
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {related.length > 0 && (
        <section style={{ padding: '8rem 0', background: 'var(--bg-main)' }}>
          <div className="premium-container">
            <h2 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '4rem' }}>أخبار ذات صلة</h2>
            <div className="grid-responsive">
              {related.map((rel, idx) => (
                <motion.div
                  key={rel.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link to={`/news/${rel.id}`} className="premium-card" style={{ display: 'block', padding: '0', overflow: 'hidden' }}>
                    {rel.image && (
                      <div style={{ height: '220px', overflow: 'hidden' }}>
                        <img src={rel.image} alt={rel.title} className="hover-scale" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                    )}
                    <div style={{ padding: '2.5rem' }}>
                      <span style={{
                        background: 'rgba(251, 186, 0, 0.1)',
                        color: 'var(--primary)',
                        padding: '0.4rem 1.2rem',
                        borderRadius: '10px',
                        fontSize: '0.85rem',
                        fontWeight: 800,
                        marginBottom: '1.5rem',
                        display: 'inline-block',
                      }}>
                        {rel.category}
                      </span>
                      <h4 style={{ fontSize: '1.3rem', lineHeight: '1.5', color: 'var(--secondary)', fontWeight: 800 }}>{rel.title}</h4>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </motion.div>
  );
};

export default NewsDetails;

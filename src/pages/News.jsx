import React, { useState } from 'react';
import { useNewsStore } from '../store/newsStore';
import NewsCard from '../components/NewsCard';
import { Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const News = () => {
  const { news, loading } = useNewsStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('الكل');

  const categories = ['الكل', ...new Set(news.map(item => item.category))];

  const filteredNews = news.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'الكل' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="animate-in">
      {/* Header */}
      <section className="hero-section" style={{ padding: 'clamp(4rem, 10vh, 6rem) 0', minHeight: 'clamp(350px, 40vh, 450px)' }}>
        <div className="hero-overlay" style={{ 
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.98) 0%, rgba(30, 41, 59, 0.9) 100%)',
            opacity: 0.95
        }} />
        <div className="premium-container hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-title"
            style={{ color: 'var(--primary)', marginBottom: '1.5rem', textShadow: '0 4px 12px rgba(0,0,0,0.5)' }}
          >
            آخر الأخبار والفعاليات
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="hero-subtitle"
            style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '800px', margin: '0 auto' }}
          >
            تابعوا تغطيتنا لأهم المحطات والنشاطات التي تقوم بها اللجنة الوطنية الليبية.
          </motion.p>
        </div>
      </section>

      {/* Search & Filter */}
      <section style={{ padding: '4rem 0', background: 'white', borderBottom: '1px solid #f1f5f9' }}>
        <div className="premium-container">
          <div className="flex-responsive" style={{ justifyContent: 'space-between', alignItems: 'center', gap: '2rem' }}>
            <div style={{ flex: '1', maxWidth: '600px', position: 'relative' }}>
              <input
                type="text"
                placeholder="ابحث في الأخبار..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '1.2rem 1.5rem 1.2rem 3.5rem',
                  borderRadius: '18px',
                  border: '2.5px solid #f1f5f9',
                  background: 'var(--bg-main)',
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  outline: 'none',
                  transition: 'border-color 0.3s'
                }}
                className="search-input"
              />
              <Search size={22} style={{ position: 'absolute', left: '1.2rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            </div>
            
            <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '0.8rem 1.8rem',
                    borderRadius: '14px',
                    border: 'none',
                    background: selectedCategory === cat ? 'var(--primary)' : '#f1f5f9',
                    color: selectedCategory === cat ? '#1f2937' : 'var(--text-muted)',
                    fontWeight: 800,
                    cursor: 'pointer',
                    transition: 'var(--transition)'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section style={{ padding: '6rem 0', background: 'var(--bg-main)', minHeight: '400px' }}>
        <div className="premium-container">
          {filteredNews.length > 0 ? (
            <div className="grid-responsive">
              <AnimatePresence mode="popLayout">
                {filteredNews.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <NewsCard item={item} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : !loading && (
            <div style={{ textAlign: 'center', padding: '8rem 0' }}>
              <div style={{ fontSize: '5rem', marginBottom: '2rem', color: '#e2e8f0' }}>🔍</div>
              <h3 style={{ color: 'var(--secondary)', fontSize: '1.8rem', fontWeight: 900 }}>لا توجد نتائج تطابق بحثك</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontWeight: 600 }}>يرجى محاولة البحث بكلمات مختلفة أو تغيير التصنيف.</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('الكل'); }} 
                className="btn-primary"
                style={{ padding: '1.2rem 3rem', fontSize: '1.1rem', color: '#1f2937' }}
              >
                عرض كافة الأخبار
              </button>
            </div>
          )}
          
          {loading && (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <div className="animate-spin" style={{ width: '40px', height: '40px', border: '4px solid var(--primary)', borderTopColor: 'transparent', borderRadius: '50%', margin: '0 auto' }}></div>
              <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontWeight: 700 }}>جاري التحميل...</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default News;

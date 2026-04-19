import React from 'react';
import { Calendar, ArrowLeft, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NewsCard = ({ item }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="premium-card"
      style={{
        height: '100%',
        borderRadius: '26px',
        overflow: 'hidden',
        background: 'white',
        border: '1px solid rgba(0,0,0,0.03)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Visual Decoration */}
      <div style={{
        height: '8px',
        background: 'linear-gradient(90deg, var(--primary) 0%, #fbbf24 100%)',
        width: '100%'
      }} />

      <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', flex: 1, position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <span
            style={{
              background: 'rgba(251, 186, 0, 0.1)',
              color: 'var(--primary)',
              padding: '0.4rem 1.2rem',
              borderRadius: '10px',
              fontSize: '0.85rem',
              fontWeight: 800,
            }}
          >
            {item.category}
          </span>
          <Sparkles size={18} color="var(--primary)" />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.2rem', fontWeight: 700 }}>
          <Calendar size={16} color="var(--primary)" />
          {item.date}
        </div>
        
        <h3 style={{ 
          fontSize: '1.4rem', 
          marginBottom: '1.2rem', 
          lineHeight: '1.5',
          color: 'var(--secondary)',
          fontWeight: 800
        }}>
          {item.title}
        </h3>

        <p style={{ 
          fontSize: '1rem', 
          color: 'var(--text-muted)', 
          marginBottom: '2rem',
          lineHeight: '1.7',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          flexGrow: 1,
          fontWeight: 500
        }}>
          {item.summary || item.content}
        </p>

        <Link 
          to={`/news/${item.id}`} 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.8rem', 
            color: 'var(--primary)', 
            fontWeight: 800,
            fontSize: '1.05rem',
            marginTop: 'auto',
            transition: 'gap 0.3s'
          }}
          className="hover-arrow"
        >
          اقرأ المزيد <ArrowLeft size={18} />
        </Link>
      </div>
    </motion.div>
  );
};

export default NewsCard;

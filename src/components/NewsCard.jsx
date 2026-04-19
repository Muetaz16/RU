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
        borderRadius: '28px',
        overflow: 'hidden',
        background: 'white',
        border: '1px solid rgba(0,0,0,0.04)',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 'var(--shadow-sm)',
        transition: 'var(--transition)'
      }}
    >
      {/* Card Image / Header */}
      <div style={{ position: 'relative', height: '220px', overflow: 'hidden', background: 'var(--secondary-dark)' }}>
        {item.image ? (
          <img 
            src={item.image} 
            alt={item.title} 
            className="hover-scale"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
        ) : (
          <div style={{ 
            width: '100%', 
            height: '100%', 
            background: 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 200%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0.9
          }}>
            <Sparkles size={48} color="rgba(255,255,255,0.2)" />
          </div>
        )}
        <div style={{
          position: 'absolute',
          top: '1.2rem',
          right: '1.2rem',
          background: 'rgba(255,255,255,0.95)',
          padding: '0.4rem 1.2rem',
          borderRadius: '12px',
          fontSize: '0.85rem',
          fontWeight: 800,
          color: 'var(--secondary)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          backdropFilter: 'blur(8px)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <Sparkles size={14} color="var(--primary)" /> {item.category}
        </div>
      </div>

      <div style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', fontWeight: 700 }}>
          <Calendar size={18} color="var(--primary)" />
          {item.date}
        </div>
        
        <h3 style={{ 
          fontSize: 'clamp(1.2rem, 3vw, 1.4rem)', 
          marginBottom: '1.2rem', 
          lineHeight: '1.5',
          color: 'var(--secondary)',
          fontWeight: 900
        }}>
          {item.title}
        </h3>

        <p style={{ 
          fontSize: '0.95rem', 
          color: 'var(--text-muted)', 
          marginBottom: '2.5rem',
          lineHeight: '1.8',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          flexGrow: 1,
          fontWeight: 600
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
            fontSize: '1.1rem',
            marginTop: 'auto',
            padding: '0.5rem 0'
          }}
          className="hover-arrow"
        >
          اقرأ التفاصيل <ArrowLeft size={20} />
        </Link>
      </div>
    </motion.div>
  );
};

export default NewsCard;

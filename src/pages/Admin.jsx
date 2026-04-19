import React, { useEffect, useState } from 'react';
import { useNewsStore } from '../store/newsStore';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { Plus, Trash2, Edit, Save, X, LogOut, UserCheck, Calendar, Eye, EyeOff, LogIn, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Admin = () => {
  const { news, addNews, updateNews, deleteNews, loading } = useNewsStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [authData, setAuthData] = useState({ email: '', password: '' });
  const [authError, setAuthError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ 
    title: '', 
    content: '', 
    category: '',
    image: ''
  });

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => setCurrentUser(user));
    return () => unsub();
  }, []);

  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      await signInWithEmailAndPassword(auth, authData.email, authData.password);
      setAuthData({ email: '', password: '' });
    } catch (error) {
      setAuthError('بيانات الدخول غير صحيحة أو الحساب غير مسجل.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (editingId) {
        await updateNews(editingId, formData);
        setEditingId(null);
      } else {
        await addNews(formData);
        setIsAdding(false);
      }
      resetForm();
    } finally {
      setIsSaving(false);
    }
  };

  const resetForm = () => {
    setFormData({ title: '', content: '', category: '', image: '' });
    setEditingId(null);
    setIsAdding(false);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({
        title: item.title,
        content: item.content,
        category: item.category,
        image: item.image || ''
    });
    setIsAdding(true);
  };

  return (
    <div className="animate-in">
      {/* Admin Header */}
      <section className="hero-section" style={{ padding: 'clamp(4rem, 10vh, 6rem) 0', minHeight: 'clamp(350px, 40vh, 450px)' }}>
        <div className="hero-overlay" style={{ 
            background: 'linear-gradient(135deg, var(--secondary) 0%, var(--secondary-dark) 100%)',
            opacity: 0.98
        }} />
        <div className="premium-container hero-content">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <div style={{ width: '80px', height: '80px', background: 'rgba(251, 186, 0, 0.15)', borderRadius: '24px', display: 'flex', alignItems: 'center', justify: 'center', margin: '0 auto 2rem auto', color: 'var(--primary)', border: '1px solid rgba(251, 186, 0, 0.3)' }}>
              <Shield size={40} />
            </div>
            <h1 className="hero-title" style={{ color: 'white', fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>لوحة التحكم</h1>
            <p className="hero-subtitle" style={{ color: 'rgba(255,255,255,0.7)' }}>إدارة المحتوى والأخبار والفعاليات الرسمية للجنة.</p>
          </motion.div>
        </div>
      </section>

      {!currentUser ? (
        <section style={{ padding: '8rem 0', background: 'var(--bg-main)' }}>
          <div className="premium-container" style={{ maxWidth: '500px' }}>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="premium-card" 
              style={{ padding: 'clamp(2rem, 8vw, 4rem)', boxShadow: 'var(--shadow-premium)', border: 'none' }}
            >
              <h2 style={{ fontSize: '1.8rem', textAlign: 'center', marginBottom: '1rem', fontWeight: 900, color: 'var(--secondary)' }}>تسجيل الدخول</h2>
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem', fontWeight: 600 }}>الوصول خاص لأعضاء اللجنة المعتمدين فقط.</p>
              
              <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  <label style={{ fontWeight: 800, color: 'var(--secondary)', fontSize: '0.9rem' }}>البريد الإلكتروني</label>
                  <input 
                    type="email" 
                    value={authData.email}
                    onChange={(e) => setAuthData({...authData, email: e.target.value})}
                    placeholder="admin@example.com"
                    style={{ padding: '1.1rem', borderRadius: '14px', border: '2px solid #f1f5f9', background: 'var(--bg-main)', outline: 'none', fontWeight: 600 }} 
                    required
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  <label style={{ fontWeight: 800, color: 'var(--secondary)', fontSize: '0.9rem' }}>كلمة المرور</label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type={showPassword ? 'text' : 'password'}
                      value={authData.password}
                      onChange={(e) => setAuthData({...authData, password: e.target.value})}
                      placeholder="••••••••"
                      style={{ padding: '1.1rem', paddingLeft: '3.5rem', width: '100%', borderRadius: '14px', border: '2px solid #f1f5f9', background: 'var(--bg-main)', outline: 'none', fontWeight: 600 }} 
                      required
                    />
                    <button 
                       type="button"
                       onClick={() => setShowPassword(!showPassword)}
                       style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>
                {authError && <p style={{ color: '#ef4444', textAlign: 'center', fontWeight: 700 }}>{authError}</p>}
                <button type="submit" className="btn-primary" style={{ padding: '1.2rem', fontSize: '1.1rem', color: '#1f2937', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem' }}>
                  <LogIn size={22} /> دخول النظام
                </button>
              </form>
            </motion.div>
          </div>
        </section>
      ) : (
        <section style={{ padding: '4rem 0', background: 'var(--bg-main)' }}>
          <div className="premium-container">
            {/* Admin Controls */}
            <div className="flex-responsive" style={{ justifyContent: 'space-between', marginBottom: '4rem', background: 'white', padding: '1.5rem', borderRadius: '24px', boxShadow: 'var(--shadow-sm)', alignItems: 'center' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1.2rem', background: 'var(--bg-main)', borderRadius: '14px' }}>
                    <UserCheck size={20} color="var(--primary)" />
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{currentUser.email}</span>
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsAdding(true)} 
                    className="btn-primary" 
                    style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 2rem', color: '#1f2937' }}
                  >
                    <Plus size={24} /> إضافة جديد
                  </motion.button>
               </div>
               <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => signOut(auth)}
                style={{ border: '1px solid #fee2e2', background: '#fef2f2', color: '#ef4444', borderRadius: '14px', padding: '0.8rem 1.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 800 }}
              >
                <LogOut size={18} /> خروج من النظام
              </motion.button>
            </div>

            <AnimatePresence>
              {isAdding && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="premium-card"
                  style={{ 
                    padding: 'clamp(2rem, 5vw, 4rem)', 
                    boxShadow: 'var(--shadow-premium)',
                    marginBottom: '6rem',
                    border: '1px solid rgba(251, 186, 0, 0.15)',
                    background: 'white'
                  }}
                >
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                    <div className="grid-responsive" style={{ gridTemplateColumns: '1.5fr 1fr', gap: '2.5rem' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <label style={{ fontWeight: 800, color: 'var(--secondary)', fontSize: '1rem' }}>عنوان البطاقة</label>
                        <input 
                          type="text" 
                          value={formData.title}
                          onChange={(e) => setFormData({...formData, title: e.target.value})}
                          style={{ padding: '1.2rem 1.5rem', borderRadius: '16px', border: '1px solid #f1f5f9', fontSize: '1.1rem', background: 'var(--bg-main)', fontWeight: 600, outline: 'none' }} 
                          required 
                          placeholder="أدخل عنواناً جذاباً للخبر..."
                        />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <label style={{ fontWeight: 800, color: 'var(--secondary)', fontSize: '1rem' }}>التصنيف</label>
                        <input 
                          type="text" 
                          value={formData.category}
                          onChange={(e) => setFormData({...formData, category: e.target.value})}
                          style={{ padding: '1.2rem 1.5rem', borderRadius: '16px', border: '1px solid #f1f5f9', fontSize: '1.1rem', background: 'var(--bg-main)', fontWeight: 600, outline: 'none' }} 
                          required 
                          placeholder="مثال: ورش عمل، فعاليات..."
                        />
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <label style={{ fontWeight: 800, color: 'var(--secondary)', fontSize: '1rem' }}>محتوى الخبر</label>
                      <textarea 
                        rows="8" 
                        value={formData.content}
                        onChange={(e) => setFormData({...formData, content: e.target.value})}
                        style={{ padding: '1.5rem', borderRadius: '18px', border: '1px solid #f1f5f9', fontSize: '1.1rem', fontFamily: 'inherit', lineHeight: '1.8', background: 'var(--bg-main)', fontWeight: 600, resize: 'none', outline: 'none' }} 
                        required
                        placeholder="اكتب تفاصيل الخبر هنا بالتفصيل..."
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '1.5rem', borderTop: '2px solid #f1f5f9', paddingTop: '3rem', flexWrap: 'wrap' }}>
                      <button 
                        disabled={isSaving} 
                        type="submit" 
                        className="btn-primary" 
                        style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.2rem 4rem', fontSize: '1.1rem', color: '#1f2937', opacity: isSaving ? 0.6 : 1 }}
                      >
                        {isSaving ? (
                          <div className="animate-spin" style={{ width: '22px', height: '22px', border: '3px solid #1f2937', borderTopColor: 'transparent', borderRadius: '50%' }}></div>
                        ) : (
                          <> <Save size={24} /> {editingId ? 'تحديث البيانات' : 'حفظ ونشر'} </>
                        )}
                      </button>
                      <button 
                        type="button" 
                        onClick={resetForm}
                        style={{ padding: '1rem 3rem', borderRadius: '50px', border: '2px solid #f1f5f9', background: 'white', cursor: 'pointer', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '1.05rem', color: 'var(--text-muted)' }}
                      >
                        <X size={22} /> إلغاء العملية
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--secondary)' }}>
                  {loading ? 'جاري التحميل...' : `البطاقات النشطة (${news.length})`}
                </h3>
                {loading && <div className="animate-spin" style={{ width: '24px', height: '24px', border: '3px solid var(--primary)', borderTopColor: 'transparent', borderRadius: '50%' }}></div>}
              </div>

              <div style={{ display: 'grid', gap: '1.5rem' }}>
                {news.map(item => (
                  <motion.div 
                    key={item.id}
                    layout
                    className="premium-card"
                    style={{ 
                      flexDirection: 'row',
                      padding: '2rem 3rem', 
                      gap: '2rem', 
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      background: 'white',
                      border: '1px solid rgba(0,0,0,0.03)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem', flex: 1, minWidth: '300px' }}>
                      <div style={{ 
                        width: '90px', 
                        height: '90px', 
                        borderRadius: '20px', 
                        overflow: 'hidden', 
                        background: 'linear-gradient(135deg, var(--primary) 0%, #fbbf24 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 20px rgba(251, 186, 0, 0.25)',
                        flexShrink: 0
                      }}>
                        <span style={{ color: '#1f2937', fontWeight: 900, fontSize: '1.2rem' }}>WYF</span>
                      </div>
                      <div>
                        <h4 style={{ fontSize: '1.4rem', marginBottom: '0.6rem', fontWeight: 800, color: 'var(--secondary)' }}>{item.title}</h4>
                        <div style={{ display: 'flex', gap: '2rem', fontSize: '0.95rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Calendar size={16} /> {item.date}
                          </div>
                          <div style={{ color: 'var(--primary)', padding: '0.2rem 1rem', background: 'rgba(251, 186, 0, 0.1)', borderRadius: '30px' }}>
                            {item.category}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleEdit(item)}
                        style={{ padding: '1rem', borderRadius: '16px', border: '1px solid #eff6ff', background: '#eff6ff', cursor: 'pointer', color: '#1e40af' }}
                        title="تعديل الخبر"
                      >
                        <Edit size={24} />
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => { if(window.confirm('هل أنت متأكد من حذف هذه البطاقة؟')) deleteNews(item.id) }}
                        style={{ padding: '1rem', borderRadius: '16px', border: '1px solid #fee2e2', background: '#fef2f2', cursor: 'pointer', color: '#b91c1c' }}
                        title="حذف الخبر"
                      >
                        <Trash2 size={24} />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
                {news.length === 0 && !loading && (
                  <div className="premium-card" style={{ padding: '6rem', textAlign: 'center', background: 'white', opacity: 0.6 }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>📭</div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>لا توجد أخبار منشورة حالياً</h3>
                    <p>ابدأ بإضافة أول خبر للمنصة باستخدام الزر في الأعلى.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Admin;

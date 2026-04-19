import { useEffect, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

export const useNewsStore = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadNews = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, 'news'), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        const items = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }));
        if (isMounted) {
          setNews(items);
        }
      } catch (error) {
        if (isMounted) {
          setNews([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadNews();
    return () => {
      isMounted = false;
    };
  }, []);

  const addNews = async (item) => {
    const newItem = {
      ...item,
      date: new Date().toISOString().split('T')[0],
      createdAt: serverTimestamp(),
      highlights: item.highlights || [],
      summary: item.summary || item.content?.slice(0, 170),
    };
    const docRef = await addDoc(collection(db, 'news'), newItem);
    setNews((prev) => [{ ...newItem, id: docRef.id }, ...prev]);
  };

  const updateNews = async (id, updatedItem) => {
    const ref = doc(db, 'news', id);
    await updateDoc(ref, {
      ...updatedItem,
      summary: updatedItem.summary || updatedItem.content?.slice(0, 170),
    });
    setNews((prev) => prev.map((item) => (item.id === id ? { ...item, ...updatedItem } : item)));
  };

  const deleteNews = async (id) => {
    await deleteDoc(doc(db, 'news', id));
    setNews((prev) => prev.filter((item) => item.id !== id));
  };

  return { news, loading, addNews, updateNews, deleteNews };
};

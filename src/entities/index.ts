import { auth } from '@/lib/firebase';
import { collection, getDocs, addDoc, getFirestore } from 'firebase/firestore';
import { getApp } from 'firebase/app';

const db = getFirestore(getApp());

export const PrebuiltTrip = {
  async list() {
    const querySnapshot = await getDocs(collection(db, 'prebuiltTrips'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
};

export const Trip = {
  async list() {
    const querySnapshot = await getDocs(collection(db, 'trips'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },
  async create(data: Record<string, unknown>) {
    return addDoc(collection(db, 'trips'), data);
  }
};

export const User = auth;

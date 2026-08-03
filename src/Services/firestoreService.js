import { db } from '../firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

// 2. createArtisanProfile
export const createArtisanProfile = async (uid, data) => {
  const profileRef = doc(db, 'artisan_profiles', uid);
  await setDoc(profileRef, {
    uid,
    trade: data.trade,
    category: data.category,
    location: data.location,
    available: true,
    verified: false,
    id_document_url: data.idDocumentUrl || '',
    work_photos: data.workPhotos || [],
    completed_jobs: 0,
    rating: null,
    tagline: data.tagline || ''
  });
};

// 3. postJob
export const postJob = async (clientUid, jobData) => {
  const jobsRef = collection(db, 'jobs');
  const docRef = await addDoc(jobsRef, {
    client_uid: clientUid,
    trade: jobData.trade,
    location: jobData.location,
    urgency: jobData.urgency,
    budget: jobData.budget ? Number(jobData.budget) : null,
    description: jobData.description,
    status: 'open',
    created_at: serverTimestamp()
  });
  return docRef.id;
};

// 4. createMatch
export const createMatch = async (jobId, artisanUid) => {
  const matchesRef = collection(db, 'matches');
  const docRef = await addDoc(matchesRef, {
    job_id: jobId,
    artisan_uid: artisanUid,
    status: 'pending',
    created_at: serverTimestamp()
  });
  return docRef.id;
};

// 5. initiateTransaction
export const initiateTransaction = async (matchId, amount, paystackRef) => {
  const transactionsRef = collection(db, 'transactions');
  await addDoc(transactionsRef, {
    match_id: matchId,
    amount: Number(amount),
    status: 'held',
    paystack_reference: paystackRef,
    commission_retained: Number(amount) * 0.10,
    released_at: null,
    created_at: serverTimestamp()
  });
};
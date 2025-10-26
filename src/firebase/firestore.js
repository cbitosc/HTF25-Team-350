import { getFirestore, collection, addDoc, getDocs, query, orderBy, doc, updateDoc, deleteDoc, where } from 'firebase/firestore'
import app from './firebase'

const db = getFirestore(app)

function userCollectionRef(uid){
  return collection(db, 'users', uid, 'academicData')
}

export async function addEntry(uid, entry){
  const col = userCollectionRef(uid)
  const res = await addDoc(col, entry)
  return res.id
}

export async function getAllEntries(uid){
  const col = userCollectionRef(uid)
  const q = query(col, orderBy('createdAt','desc'))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export async function updateEntry(uid, id, patch){
  const d = doc(db, 'users', uid, 'academicData', id)
  await updateDoc(d, patch)
}

export async function deleteEntry(uid, id){
  const d = doc(db, 'users', uid, 'academicData', id)
  await deleteDoc(d)
}

export async function getUpcomingDeadlines(uid, limit = 10){
  const col = userCollectionRef(uid)
  const q = query(col, where('type','==','deadline'), orderBy('date','asc'))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

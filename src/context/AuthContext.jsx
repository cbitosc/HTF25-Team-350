import React, { createContext, useContext, useEffect, useState } from 'react'
import app from '../firebase/firebase'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth'

const auth = getAuth(app)
const googleProvider = new GoogleAuthProvider()

const AuthContext = createContext()

export function useAuth(){
  return useContext(AuthContext)
}

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  function signInWithGoogle(){
    return signInWithPopup(auth, googleProvider)
  }

  function logout(){
    return signOut(auth)
  }

  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    return unsub
  },[])

  const value = { user, signInWithGoogle, logout }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}

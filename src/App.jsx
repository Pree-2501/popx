import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { auth, db } from './firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

// --- SHARED COMPONENTS ---
const FloatingInput = ({ label, required, value, onChange, type = "text" }) => (
  <div className="relative mb-5">
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder=" "
      className="peer w-full border border-gray-300 rounded-md px-3 py-3 text-sm focus:outline-none focus:border-popxPurple bg-transparent"
    />
    <label className="absolute left-3 -top-2 bg-[#F7F8F9] px-1 text-xs text-popxPurple transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-2 peer-focus:text-popxPurple peer-focus:text-xs">
      {label}{required && <span className="text-red-500">*</span>}
    </label>
  </div>
);

// --- 1. LANDING PAGE ---
const Landing = () => {
  const navigate = useNavigate();
  return (
    <div className="max-w-md mx-auto min-h-screen p-6 flex flex-col justify-end pb-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to PopX</h1>
      <p className="text-gray-500 mb-8 text-lg">Lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit,</p>
      <button onClick={() => navigate('/signup')} className="w-full bg-popxPurple text-white py-4 rounded-md font-semibold mb-3">Create Account</button>
      <button onClick={() => navigate('/login')} className="w-full bg-[#CBCBFF] text-gray-900 py-4 rounded-md font-semibold">Already Registered? Login</button>
    </div>
  );
};

// --- 2. LOGIN PAGE ---
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/profile');
    } catch (err) { alert(err.message); }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen p-6">
      <h2 className="text-3xl font-bold mb-2">Signin to your <br/> PopX account</h2>
      <p className="text-gray-500 mb-8">Lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit,</p>
      <form onSubmit={handleLogin}>
        <FloatingInput label="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
        <FloatingInput label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" className="w-full bg-[#CBCBFF] text-white py-4 rounded-md font-semibold mt-4">Login</button>
      </form>
    </div>
  );
};

// --- 3. SIGNUP PAGE ---
const Signup = () => {
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '', company: '', isAgency: 'yes' });
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await setDoc(doc(db, "users", res.user.uid), form);
      navigate('/profile');
    } catch (err) { alert(err.message); }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen p-6">
      <h2 className="text-3xl font-bold mb-8">Create your <br/> PopX account</h2>
      <form onSubmit={handleSignup}>
        <FloatingInput label="Full Name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        <FloatingInput label="Phone number" required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        <FloatingInput label="Email address" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <FloatingInput label="Password" type="password" required value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
        <FloatingInput label="Company name" value={form.company} onChange={e => setForm({...form, company: e.target.value})} />
        
        <div className="mt-4 mb-10">
          <p className="text-sm font-medium mb-3">Are you an Agency?<span className="text-red-500">*</span></p>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" value="yes" checked={form.isAgency === 'yes'} onChange={e => setForm({...form, isAgency: e.target.value})} className="accent-popxPurple w-5 h-5" /> Yes
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" value="no" checked={form.isAgency === 'no'} onChange={e => setForm({...form, isAgency: e.target.value})} className="accent-popxPurple w-5 h-5" /> No
            </label>
          </div>
        </div>
        <button type="submit" className="w-full bg-popxPurple text-white py-4 rounded-md font-semibold mt-auto">Create Account</button>
      </form>
    </div>
  );
};

// --- 4. PROFILE / ACCOUNT SETTINGS ---
const Profile = () => {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (u) {
        const docRef = doc(db, "users", u.uid);
        const docSnap = await getDoc(docRef);
        setUser(docSnap.data());
      }
    });
    return () => unsub();
  }, []);

  if (!user) return <div className="p-10">Loading profile...</div>;

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white">
      <div className="p-5 border-b border-gray-200 text-xl font-semibold">Account Settings</div>
      <div className="bg-[#F7F8F9] p-6 h-full min-h-[90vh]">
        <div className="flex gap-4 items-center mb-6">
          <div className="relative">
            <img src="https://i.pravatar.cc/150?u=marry" className="w-20 h-20 rounded-full object-cover" alt="profile" />
            <div className="absolute bottom-0 right-0 bg-popxPurple p-1 rounded-full border-2 border-white">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" /></svg>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-lg">{user.name}</h3>
            <p className="text-sm text-gray-600">{user.email}</p>
          </div>
        </div>
        <p className="text-gray-800 text-sm leading-relaxed mb-6">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
        <div className="border-t border-dashed border-gray-300 w-full mb-6"></div>
        <div className="border-t border-dashed border-gray-300 w-full"></div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}
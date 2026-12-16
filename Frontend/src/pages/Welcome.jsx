import { Link } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, PackageCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Welcome(){
  const {user}=useAuth();
  return <div className="container py-14 md:py-20">
    <section className="welcome-panel overflow-hidden rounded-[30px] p-7 md:p-14 text-white relative">
      <div className="relative z-10 max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold"><Sparkles size={16}/> Your EKart journey starts here</div>
        <div className="mt-8 flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15"><CheckCircle2 size={28}/></span><span className="text-sm font-bold uppercase tracking-[.2em] text-indigo-100">Account created successfully</span></div>
        <h1 className="mt-5 text-4xl md:text-6xl font-black leading-tight">Welcome{user?.name ? `, ${user.name.split(' ')[0]}` : ''}!</h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-indigo-100">You’re all set. Discover products you’ll love, build your cart, and keep track of every order from one place.</p>
        <div className="mt-9 flex flex-wrap gap-3"><Link to="/products" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-indigo-700 shadow-lg hover:-translate-y-0.5 transition"><ShoppingBag size={19}/> Continue shopping</Link><Link to="/orders" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 font-bold text-white hover:bg-white/10 transition"><PackageCheck size={19}/> My orders</Link></div>
      </div><div className="welcome-orb"/><div className="welcome-orb welcome-orb-two"/>
    </section>
    <div className="mt-7 grid gap-4 md:grid-cols-3">{[['01','Explore','Browse categories and discover everyday favourites.'],['02','Add to cart','Save the products you want in one convenient place.'],['03','Stay updated','View your orders and follow their status anytime.']].map(([n,t,d])=><div className="card p-6" key={n}><span className="text-sm font-black text-indigo-600">{n}</span><h2 className="mt-3 text-lg font-extrabold">{t}</h2><p className="muted mt-2 text-sm leading-6">{d}</p></div>)}</div>
  </div>
}

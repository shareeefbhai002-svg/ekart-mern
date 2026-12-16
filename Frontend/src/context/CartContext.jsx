import {createContext,useContext,useEffect,useState} from 'react';import api from '../services/api';import {useAuth} from './AuthContext';
const C=createContext(null);export const useCart=()=>useContext(C);
export function CartProvider({children}){const {user}=useAuth();const [cart,setCart]=useState({items:[]});
const refresh=async()=>{if(!user){setCart({items:[]});return}try{setCart((await api.get('/cart')).data.cart)}catch{}};
useEffect(()=>{refresh()},[user]);
const add=async(productId,quantity=1)=>{const r=await api.post('/cart',{productId,quantity});setCart(r.data.cart)};
const update=async(id,quantity)=>{const r=await api.patch(`/cart/${id}`,{quantity});setCart(r.data.cart)};
const remove=async(id)=>{const r=await api.delete(`/cart/${id}`);setCart(r.data.cart)};
const count=cart.items.reduce((n,i)=>n+i.quantity,0);
return <C.Provider value={{cart,count,add,update,remove,refresh}}>{children}</C.Provider>}

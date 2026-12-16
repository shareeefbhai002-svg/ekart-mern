import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function protect(req,res,next) {
 try {
  const token=req.cookies.ekart_token || (req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.slice(7) : null);
  if(!token) return res.status(401).json({message:'Please sign in'});
  const decoded=jwt.verify(token,process.env.JWT_SECRET);
  const user=await User.findById(decoded.id);
  if(!user || !user.isActive) return res.status(401).json({message:'Account unavailable'});
  req.user=user; next();
 } catch { return res.status(401).json({message:'Invalid or expired session'}); }
}
export const adminOnly=(req,res,next)=>req.user?.role==='admin'?next():res.status(403).json({message:'Admin access required'});

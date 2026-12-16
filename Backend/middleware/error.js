export function notFound(req,res){res.status(404).json({message:'API route not found'});}
export function errorHandler(err,req,res,next){
 const status=err.statusCode|| (err.name==='ValidationError'?400:500);
 if(err.code===11000) return res.status(409).json({message:'Email or value already exists'});
 res.status(status).json({message:process.env.NODE_ENV==='production'?'Request failed':err.message});
}

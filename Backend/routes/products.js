import {Router} from 'express';import {list,detail} from '../controllers/productController.js';const r=Router();r.get('/',list);r.get('/:id',detail);export default r;

import express from 'express';
import { getAllProducts, getProductById, getCategories } from '../controllers/product.js';

const router = express.Router();

router.get('/', getAllProducts);
router.get('/categories', getCategories);
router.get('/:id', getProductById);

export default router;

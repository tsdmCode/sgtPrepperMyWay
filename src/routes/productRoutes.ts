import { Router } from 'express';
import { getAllRecords, getRecord, getRecords } from '../controllers/productController';

const routes = Router();
routes.get('/:category', getRecords);
routes.get('/', getAllRecords);
routes.get('/:category/:slug', getRecord);

export const productRoutes = routes;

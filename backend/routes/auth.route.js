import express from 'express';
import {signup, login , logout, getMe} from '../controllers/auth.controller.js';
import {protectRoute} from '../middleware/protectRoute.js';



const router = express.Router();


// backend/routes/auth.route.js
router.get("/me", protectRoute, getMe);
router.post("/signup", signup);
router.post('/login', login);
router.post("/logout", logout);
/* ;
router.post('/logout',); */

export default router;

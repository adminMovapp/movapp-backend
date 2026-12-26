// routes/banner.js
import express from "express";
import { BannerController } from "../controllers/banner.controller.js";
import validateBannerSchema from "../middlewares/validateBanner.js";
import { requireBannerApiKey } from "../middlewares/apiKeyAuth.js";

const router = express.Router();

// Público: lo consultan la app y el sitio web
router.get("/", BannerController.getBanner);

// Administrativo: lo usa el panel movapp-banner-admin (Netlify)
router.put("/", requireBannerApiKey, validateBannerSchema.updateBanner, BannerController.updateBanner);

export default router;

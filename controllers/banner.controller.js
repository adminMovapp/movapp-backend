// controllers/banner.controller.js

import { BannerService } from "../services/bannerService.js";

export const BannerController = {
   getBanner: async (req, res) => {
      try {
         const banner = await BannerService.getBanner();
         res.json({ success: true, banner });
      } catch (err) {
         console.error("\x1b[31m", "[BannerController.getBanner] Error:", err);
         res.status(500).json({ success: false, message: "Error al consultar el banner" });
      }
   },

   updateBanner: async (req, res) => {
      try {
         const { activo, url_redireccion } = req.body;
         console.error("\x1b[35m", "[BannerController.updateBanner] =>", { activo, url_redireccion });
         const banner = await BannerService.updateBanner({ activo, url_redireccion });
         res.json({ success: true, banner });
      } catch (err) {
         console.error("\x1b[31m", "[BannerController.updateBanner] Error:", err);
         res.status(500).json({ success: false, message: "Error al actualizar el banner" });
      }
   },
};

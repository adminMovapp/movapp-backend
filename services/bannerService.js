// ============================================
// services/bannerService.js
// Configuración del banner mostrado en app y sitio web
// ============================================
import { BannerDAO } from "../dao/bannerDAO.js";

const DEFAULT_BANNER = { activo: false, url_redireccion: null, updated_at: null };

export const BannerService = {
   /**
    * Devuelve el estado actual del banner (apagado si no existe el registro)
    */
   async getBanner() {
      return (await BannerDAO.getBanner()) ?? DEFAULT_BANNER;
   },

   /**
    * Enciende/apaga el banner y guarda la URL de redirección
    */
   async updateBanner({ activo, url_redireccion }) {
      const url = typeof url_redireccion === "string" && url_redireccion.trim() !== "" ? url_redireccion.trim() : null;
      return await BannerDAO.updateBanner({ activo, url_redireccion: url });
   },
};

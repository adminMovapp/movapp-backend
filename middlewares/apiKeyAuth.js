import crypto from "crypto";

/**
 * Protege endpoints administrativos con una API key fija en variable de entorno.
 * Header esperado:  x-api-key: <BANNER_ADMIN_API_KEY>
 * Si la variable no está definida, rechaza siempre (falla cerrado).
 */
export const requireBannerApiKey = (req, res, next) => {
   const expected = process.env.BANNER_ADMIN_API_KEY;
   const provided = req.headers["x-api-key"];

   if (!expected) {
      console.error("\x1b[31m", "[apiKeyAuth] BANNER_ADMIN_API_KEY no definida: acceso denegado");
      return res.status(401).json({ success: false, message: "No autorizado" });
   }

   if (typeof provided !== "string" || provided.length === 0) {
      return res.status(401).json({ success: false, message: "No autorizado" });
   }

   // Comparar hashes de igual longitud para evitar fugas por tiempo
   const a = crypto.createHash("sha256").update(provided).digest();
   const b = crypto.createHash("sha256").update(expected).digest();
   if (!crypto.timingSafeEqual(a, b)) {
      return res.status(401).json({ success: false, message: "No autorizado" });
   }

   next();
};

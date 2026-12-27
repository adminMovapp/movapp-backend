import { query } from "../db/index.js";

export const BannerDAO = {
   getBanner: async () => {
      const result = await query(
         `SELECT activo, url_redireccion, updated_at
            FROM banner_config
           WHERE id = 1`,
      );
      return result.rows[0] ?? null;
   },

   updateBanner: async ({ activo, url_redireccion }) => {
      const result = await query(
         `INSERT INTO banner_config (id, activo, url_redireccion)
               VALUES (1, $1, $2)
          ON CONFLICT (id) DO UPDATE
                  SET activo = EXCLUDED.activo,
                      url_redireccion = EXCLUDED.url_redireccion
            RETURNING activo, url_redireccion, updated_at`,
         [activo, url_redireccion],
      );
      return result.rows[0];
   },
};

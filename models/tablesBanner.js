import { query } from "../db/index.js";

/**
 * Crea SOLO la tabla de configuración del banner (app + sitio web):
 *   - banner_config  (fila única id = 1)
 *
 * Idempotente: no toca ninguna otra tabla y se puede ejecutar varias veces.
 *
 * Uso:  node models/tablesBanner.js   (o npm run init-banner-tables)
 */
export async function initBannerTables() {
   console.log("\x1b[32m", "Creando tabla banner_config...");

   // La funcion global update_updated_at_column() ya existe (creada por initTables).
   // Se recrea con CREATE OR REPLACE por si el script se corre en una BD donde no exista.
   await query(`
    CREATE OR REPLACE FUNCTION update_updated_at_column()
    RETURNS TRIGGER AS $$
    BEGIN
      NEW.updated_at = CURRENT_TIMESTAMP;
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;
  `);

   // Una sola fila (id = 1): interruptor global del banner y URL de redireccion
   await query(`
    CREATE TABLE IF NOT EXISTS banner_config (
        id SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
        activo BOOLEAN NOT NULL DEFAULT FALSE,
        url_redireccion TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

   await query(`
    DROP TRIGGER IF EXISTS update_banner_config_updated_at ON banner_config;
    CREATE TRIGGER update_banner_config_updated_at
      BEFORE UPDATE ON banner_config
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();
  `);

   await query(`INSERT INTO banner_config (id, activo) VALUES (1, FALSE) ON CONFLICT (id) DO NOTHING;`);

   console.log("\x1b[32m", "Tabla banner_config lista.");
}

// Ejecutar directamente: node models/tablesBanner.js
const isMain = process.argv[1] && process.argv[1].endsWith("tablesBanner.js");
if (isMain) {
   // No se espera pool.end(): db/index.js abre un cliente en testConnection() sin liberarlo,
   // y pool.end() quedaria esperando indefinidamente.
   initBannerTables()
      .then(() => process.exit(0))
      .catch((err) => {
         console.error("\x1b[31m", "Error creando tabla banner_config:", err.message, err.cause?.message ?? "");
         process.exit(1);
      });
}

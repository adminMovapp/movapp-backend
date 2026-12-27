// src/middlewares/validateBanner.js
import { body, validationResult } from "express-validator";

const handleValidationErrors = (req, res, next) => {
   const errors = validationResult(req);
   if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
   }
   next();
};

const validateBannerSchema = {
   updateBanner: [
      body("activo")
         .exists({ values: "null" })
         .withMessage("El campo activo es requerido")
         .bail()
         .isBoolean({ strict: true })
         .withMessage("El campo activo debe ser true o false"),
      body("url_redireccion")
         .if((value, { req }) => req.body.activo === true || (typeof value === "string" && value.trim() !== ""))
         .exists({ values: "falsy" })
         .withMessage("La URL de redirección es requerida cuando el banner está encendido")
         .bail()
         .isString()
         .withMessage("La URL de redirección debe ser texto")
         .bail()
         .trim()
         .isLength({ max: 2048 })
         .withMessage("La URL de redirección no puede exceder 2048 caracteres")
         .bail()
         .isURL({ protocols: ["http", "https"], require_protocol: true, require_valid_protocol: true })
         .withMessage("La URL de redirección debe ser una URL válida http(s)"),
      handleValidationErrors,
   ],
};

export default validateBannerSchema;

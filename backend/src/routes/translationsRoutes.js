// routes/translations.js
import express from "express";
import {
    getTranslations,
    getTranslationByLang,
    uploadTranslations
} from "../controllers/translationsController.js";

const router = express.Router();

router.get("/", getTranslations);
router.get("/:lang", getTranslationByLang);
router.post("/upload", uploadTranslations);

export default router;

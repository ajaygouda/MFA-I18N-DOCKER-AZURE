import Translation from '../models/Translation.js';

export const getTranslations = async (req, res) => {
    try {
        const translations = await Translation.find({});
        res.json(translations);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const getTranslationByLang = async (req, res) => {
    try {
        const translation = await Translation.findOne({ key: req.params.lang });
        console.log("translation",translation);
        if (!translation) return res.status(404).json({ error: "Language not found" });
        res.json(translation);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const uploadTranslations = async (req, res) => {
    try {
        const data = req.body;
        for (const doc of data) {
            await Translation.findOneAndUpdate(
                { key: doc.key },
                { translations: doc.translations },
                { upsert: true, new: true });
        } res.json({ message: "All translations updated successfully" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};
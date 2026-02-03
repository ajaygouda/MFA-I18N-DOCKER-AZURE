import mongoose from "mongoose";

const translationSchema = new mongoose.Schema({
    key: {
        type: String,
        required: true,
    },
    translations: {
        type: Map,
        of: String,
    },
});

export default mongoose.model("Translation", translationSchema);
import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        body: {
            type: String,
            required: true,
        },
        author: {
            type: String,
            required: true,
        },
        tags: [
            {
                type: String,
                trim: true,
            }
        ],
        comments: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Comment'
            }
        ],
        likes: {
            type: Number,
            default: 0
        },
        published: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true } // adds createdAt and updatedAt
);

export default mongoose.model('Post', postSchema);

import mongoose, { Schema, models } from "mongoose";

const postSchema = new Schema(
  {
    title: String,
    content: String,
    author: String
  },
  { timestamps: true }
);

const Post = models.Post || mongoose.model("Post", postSchema);
export default Post;

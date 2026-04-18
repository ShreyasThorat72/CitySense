import mongoose from "mongoose";

const issueSchema = new mongoose.Schema({
  user: String, // store name like "shreyas"
  title: String,
  description: String,
  category: String,
  location: String,
  image: String,
  workDoneImage: String,
  adminMessage: String,
  resolvedAt: Date,
  status: {
    type: String,
    default: "pending"
  }
}, { timestamps: true });

export default mongoose.model("Issue", issueSchema);
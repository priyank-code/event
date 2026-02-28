import mongoose from "mongoose";
const sponsorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  website: {
    type: String,
  },
});

export default mongoose.model("Sponsor", sponsorSchema);

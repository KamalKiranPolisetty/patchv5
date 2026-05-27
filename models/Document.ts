import mongoose, { Schema, Document as MongoDoc, Model, Types } from "mongoose";

export interface IDocument extends MongoDoc {
  fileName: string;
  userId: Types.ObjectId;
  extractedText: string;
  extractionStatus: "Success" | "Failed";
  associatedTile?: string;
  associatedIncident?: Types.ObjectId;
  uploadTimestamp: Date;
}

const DocumentSchema = new Schema<IDocument>({
  fileName: { type: String, required: true },
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  extractedText: { type: String, default: "" },
  extractionStatus: { type: String, enum: ["Success", "Failed"], required: true },
  associatedTile: { type: String },
  associatedIncident: { type: Schema.Types.ObjectId, ref: "Incident" },
  uploadTimestamp: { type: Date, default: Date.now },
});

export const DocumentModel: Model<IDocument> =
  mongoose.models.Document ?? mongoose.model<IDocument>("Document", DocumentSchema);

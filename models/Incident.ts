import mongoose, { Schema, Document, Model, Types } from "mongoose";

export type IncidentStatus = "Open" | "In Progress" | "Escalated" | "Resolved";
export type ResolutionOwnership = "Patch" | "L2" | "TrustedExperts";

export interface IIncident extends Document {
  incidentId: string;
  userId: Types.ObjectId;
  status: IncidentStatus;
  category: string;
  subCategory: string;
  priority: number;
  urgency: number;
  impact: number;
  conversationHistory: { role: string; content: string; timestamp: Date }[];
  timeline: { event: string; actor: string; timestamp: Date }[];
  associatedDocuments: Types.ObjectId[];
  resolutionOwnership?: ResolutionOwnership;
  resolvedAt?: Date;
  escalatedAt?: Date;
  escalationReason?: string;
  feedbackRating?: number;
  feedbackComments?: string;
  createdAt: Date;
}

const IncidentSchema = new Schema<IIncident>(
  {
    incidentId: { type: String, required: true, unique: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["Open", "In Progress", "Escalated", "Resolved"],
      default: "Open",
    },
    category: { type: String, default: "" },
    subCategory: { type: String, default: "" },
    priority: { type: Number, default: 0 },
    urgency: { type: Number, default: 0 },
    impact: { type: Number, default: 0 },
    conversationHistory: [
      {
        role: String,
        content: String,
        timestamp: { type: Date, default: Date.now },
      },
    ],
    timeline: [
      {
        event: String,
        actor: String,
        timestamp: { type: Date, default: Date.now },
      },
    ],
    associatedDocuments: [{ type: Schema.Types.ObjectId, ref: "Document" }],
    resolutionOwnership: {
      type: String,
      enum: ["Patch", "L2", "TrustedExperts"],
    },
    resolvedAt: Date,
    escalatedAt: Date,
    escalationReason: String,
    feedbackRating: Number,
    feedbackComments: String,
  },
  { timestamps: { createdAt: "createdAt", updatedAt: false } }
);

export const Incident: Model<IIncident> =
  mongoose.models.Incident ?? mongoose.model<IIncident>("Incident", IncidentSchema);

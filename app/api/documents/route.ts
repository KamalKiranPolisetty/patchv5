import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { DocumentModel } from "@/models/Document";
import { getSession } from "@/lib/session";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session.userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await req.formData();
  const file = form.get("file") as File | null;
  const associatedTile = form.get("associatedTile") as string | undefined;

  if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 });

  const allowedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
  if (!allowedTypes.includes(file.type)) {
    return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
  }

  await connectDB();

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  let extractedText = "";
  let extractionStatus: "Success" | "Failed" = "Success";

  try {
    if (file.type === "application/pdf") {
      const pdfParseModule = await import("pdf-parse");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const pdfParse = (pdfParseModule as any).default ?? pdfParseModule;
      const result = await (pdfParse as (buffer: Buffer) => Promise<{ text: string }>)(buffer);
      extractedText = result.text;
    } else {
      const mammoth = await import("mammoth");
      const result = await mammoth.extractRawText({ buffer });
      extractedText = result.value;
    }
  } catch {
    extractionStatus = "Failed";
  }

  const doc = await DocumentModel.create({
    fileName: file.name,
    userId: session.userId,
    extractedText,
    extractionStatus,
    associatedTile: associatedTile || undefined,
    uploadTimestamp: new Date(),
  });

  return NextResponse.json({
    ok: true,
    docId: doc._id.toString(),
    extractionStatus,
    fileName: file.name,
  });
}

import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/models/User";
import { getSession } from "@/lib/session";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }

    await connectDB();
    let user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      // Auto-create user on first login
      const hashed = await bcrypt.hash(password, 10);
      const name = email.split("@")[0];
      user = await User.create({ email: email.toLowerCase(), password: hashed, name });
    } else {
      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
      }
    }

    const session = await getSession();
    session.userId = user._id.toString();
    session.email = user.email;
    session.name = user.name;
    await session.save();

    return NextResponse.json({ ok: true, name: user.name });
  } catch {
    return NextResponse.json({ error: "Authentication service unavailable" }, { status: 500 });
  }
}

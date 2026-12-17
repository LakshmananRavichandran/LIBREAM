import { NextResponse } from "next/server";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getDb } from "@/lib/firebase";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const db = getDb();
    if (db) {
      await addDoc(collection(db, "newsletter"), {
        email: email.trim(),
        subscribedAt: serverTimestamp(),
      });
    } else {
      console.log("[Newsletter Subscription - Firebase not configured]", {
        email: email.trim(),
      });
    }

    return NextResponse.json({
      success: true,
      message: "Subscribed to Libream Build Notes.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

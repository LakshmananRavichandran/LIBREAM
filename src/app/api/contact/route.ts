import { NextResponse } from "next/server";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getDb } from "@/lib/firebase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      company,
      serviceIds,
      serviceTitles,
      timeline,
      budget,
      details,
    } = body;

    if (!name?.trim() || !email?.trim() || !details?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and project details are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const referenceId = `LBR-${Math.floor(100000 + Math.random() * 900000)}`;
    const db = getDb();

    if (db) {
      await addDoc(collection(db, "contacts"), {
        referenceId,
        name: name.trim(),
        email: email.trim(),
        company: company?.trim() || "N/A",
        serviceIds: Array.isArray(serviceIds) ? serviceIds : [],
        serviceTitles: Array.isArray(serviceTitles) ? serviceTitles : [],
        timeline,
        budget,
        details: details.trim(),
        createdAt: serverTimestamp(),
      });
    } else {
      console.log("[Contact Brief Received - Firebase not configured]", {
        referenceId,
        name: name.trim(),
        email: email.trim(),
      });
    }

    return NextResponse.json({
      success: true,
      referenceId,
      message: "Project brief received. We will respond within 24 hours.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

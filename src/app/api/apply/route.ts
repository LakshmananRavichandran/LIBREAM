import { NextResponse } from "next/server";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getDb } from "@/lib/firebase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      fullName,
      workEmail,
      role,
      experience,
      availability,
      portfolioUrl,
      linkedinUrl,
      recentBuild,
      skills,
    } = body;

    if (!fullName?.trim() || !workEmail?.trim() || !recentBuild?.trim()) {
      return NextResponse.json(
        { error: "Full name, email, and recent shipped work are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const referenceId = `APP-${Math.floor(100000 + Math.random() * 900000)}`;
    const db = getDb();

    if (db) {
      await addDoc(collection(db, "applications"), {
        referenceId,
        fullName: fullName.trim(),
        workEmail: workEmail.trim(),
        role,
        experience,
        availability,
        portfolioUrl: portfolioUrl?.trim() || "N/A",
        linkedinUrl: linkedinUrl?.trim() || "N/A",
        recentBuild: recentBuild.trim(),
        skills: skills || [],
        createdAt: serverTimestamp(),
      });
    } else {
      console.log("[Talent Application Received - Firebase not configured]", {
        referenceId,
        fullName: fullName.trim(),
        workEmail: workEmail.trim(),
      });
    }

    return NextResponse.json({
      success: true,
      referenceId,
      message: "Application received. Our engineering leads will review it shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

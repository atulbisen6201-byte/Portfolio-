import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const host = request.headers.get("host") || "localhost:3000";
    const origin =
      request.headers.get("origin") ||
      request.headers.get("referer") ||
      `http://${host}`;

    // Forward to FormSubmit to deliver directly to atulbisen6201@gmail.com
    const response = await fetch(
      "https://formsubmit.co/ajax/atulbisen6201@gmail.com",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: origin,
          Referer: origin.endsWith("/") ? origin : `${origin}/`,
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          _subject: `Portfolio Contact: ${subject || "New Message"} from ${name}`,
          subject: subject || "Portfolio Contact",
          message: message.trim(),
          _template: "table",
          _captcha: "false",
        }),
      }
    );

    const data = await response.json().catch(() => null);

    // FormSubmit returns data.success as "true" (string) when delivered
    if (response.ok && (data?.success === "true" || data?.success === true)) {
      return NextResponse.json({
        success: true,
        message: "Your message has been delivered to atulbisen6201@gmail.com!",
      });
    }

    // Check if one-time activation is needed
    const isActivationNeeded =
      data?.message?.toLowerCase().includes("activation") ||
      data?.message?.toLowerCase().includes("activate");

    return NextResponse.json(
      {
        success: false,
        needsActivation: isActivationNeeded,
        message:
          data?.message ||
          "Could not send message. Please ensure the recipient has activated FormSubmit.",
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    const errorMessage =
      err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json(
      { success: false, message: errorMessage },
      { status: 500 }
    );
  }
}

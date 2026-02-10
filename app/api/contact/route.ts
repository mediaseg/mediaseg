import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Honeypot check for spam protection
    if (body.website) {
      return NextResponse.json({ error: "Spam detected" }, { status: 400 })
    }

    // Validate required fields
    const { fullName, email, company, project } = body

    if (!fullName || !email || !company || !project) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // In a real application, you would:
    // 1. Send an email notification
    // 2. Store the inquiry in a database
    // 3. Integrate with a CRM system

    console.log("Contact form submission:", {
      fullName,
      email,
      company,
      phone: body.phone || "Not provided",
      project,
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json({
      success: true,
      message: "Thank you for your inquiry. We will get back to you within 24 hours.",
    })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

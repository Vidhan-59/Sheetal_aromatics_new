import { type NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, data } = body

    let emailContent = ""
    let subject = ""

    switch (type) {
      case "contact":
        subject = `Contact Form Submission from ${data.name}`
        emailContent = `
New contact form submission:

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || "Not provided"}
Company: ${data.company || "Not provided"}
Message: ${data.message}

Submitted at: ${new Date().toLocaleString()}
        `
        break

      case "quote":
        subject = `Quote Request from ${data.name}`
        emailContent = `
New quote request:

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || "Not provided"}
Company: ${data.company || "Not provided"}
Products: ${data.products}
Quantity: ${data.quantity}
Urgency: ${data.urgency}
Requirements: ${data.requirements}

Submitted at: ${new Date().toLocaleString()}
        `
        break

      case "inquiry":
        subject = `General Inquiry from ${data.name || "Website Visitor"}`
        emailContent = `
New inquiry:

${data.message || JSON.stringify(data, null, 2)}

Submitted at: ${new Date().toLocaleString()}
        `
        break

      default:
        subject = "New Website Submission"
        emailContent = JSON.stringify(data, null, 2)
    }

    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "sheetalaromatics@gmail.com",
      subject: subject,
      text: emailContent,
    })

    return NextResponse.json({ success: true, message: "Email sent successfully" })
  } catch (error) {
    console.error("Email sending failed:", error)
    return NextResponse.json({ success: false, message: "Failed to send email" }, { status: 500 })
  }
}
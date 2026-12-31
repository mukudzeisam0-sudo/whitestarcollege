import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });


import nodemailer from "nodemailer";

export default async function handler(req, res) {

  // Only accept POST requests
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Only POST requests are allowed."
    });
  }

  try {
    // Read application details
    const { name, email, program, message } = req.body || {};

    // Validate required information
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof program !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !program.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all required fields."
      });
    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    // Check email credentials
    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_PASS;
    console.log("Gmail configuration check:", {
  userLoaded: Boolean(gmailUser),
  passwordLoaded: Boolean(gmailPass)
});

    if (!gmailUser || !gmailPass) {
      throw new Error("Gmail environment variables are missing.");
    }

    // Generate application reference
    const confirmationCode = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    // Configure Gmail transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailPass
      }
    });

    // Send application notification to college
    await transporter.sendMail({
      from: gmailUser,
      to: gmailUser,
      replyTo: email.trim(),
      subject: `New Application - ${name.trim()}`,
      text: `
WHITE STAR COLLEGE - NEW APPLICATION

Applicant Name: ${name.trim()}
Applicant Email: ${email.trim()}
Programme: ${program.trim()}
Message: ${message || "No additional message"}

Application Reference: ${confirmationCode}
      `
    });

    // Send confirmation to applicant
    await transporter.sendMail({
      from: gmailUser,
      to: email.trim(),
      subject: "White Star College - Application Received",
      text: `
Dear ${name.trim()},

Thank you for applying to White Star College Nyanga.

We have successfully received your application.

Your application reference number is:
${confirmationCode}

Our Admissions Office will review your application
and contact you regarding the next steps.

Please note that this confirmation does not constitute
an offer of admission.

Best regards,
White Star College
Admissions Office
      `
    });

    // Successful response
    return res.status(200).json({
      success: true,
      message: "Your application has been submitted successfully!",
      reference: confirmationCode
    });

} catch (error) {
  console.error("APPLICATION ERROR:", error);

  return res.status(500).json({
    success: false,
    message: error.message || "Unknown server error"
  });
}
  }


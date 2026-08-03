"use server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail = async (formData: FormData) => {
  const name = formData.get("name")?.toString() ?? "";
  const email = formData.get("email")?.toString() ?? "";
  const message = formData.get("message")?.toString() ?? "";

  if (!name || !email || !message) {
    return { success: false, error: "All fields are required." };
  }

  try {
    const { data, error } = await resend.emails.send({
      // from: "FFAA TV HN<giancarlodp74@gmail.com>",
      // from: "FFAA TV HN<onboarding@resend.dev>",
      from: "FFAA TV HN<contact@ffaatvhonduras.com>",
      to: ["giancarlodp74@gmail.com"], // in this mail is gonna come every message mail
      replyTo: email,
      subject: `Message from ${name}`,
      text: `Name: ${name}
Email: ${email}
Message: ${message}`,
    });
    if (error) {
      return {
        success: false,
        message: "Email was not sent successfully.",
      };
    }
    return {
      success: true,
      message: "Email sent successfully.",
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong.",
    };
  }
};

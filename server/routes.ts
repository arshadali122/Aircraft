import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { getUncachableResendClient } from "./resend";

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  message: z.string().min(10),
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const data = contactFormSchema.parse(req.body);
      
      // Get Resend client
      const { client, fromEmail } = await getUncachableResendClient();
      
      // Use Resend's sandbox email for testing (works without domain verification)
      // For production, verify your domain at https://resend.com/domains
      const senderEmail = 'onboarding@resend.dev';
      console.log("Sending email from:", senderEmail, "to: arshadali.adams@gmail.com");
      
      // Send email to the owner
      const result = await client.emails.send({
        from: senderEmail,
        to: 'arshadali.adams@gmail.com',
        subject: `New Contact Form Submission from ${data.name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          ${data.company ? `<p><strong>Company:</strong> ${data.company}</p>` : ''}
          <p><strong>Message:</strong></p>
          <p>${data.message.replace(/\n/g, '<br>')}</p>
          <hr>
          <p><small>Sent from AeroPrime Solutions contact form</small></p>
        `,
      });
      
      console.log("Resend API response:", JSON.stringify(result));
      
      if (result.error) {
        console.error("Resend error:", result.error);
        return res.status(400).json({ 
          success: false, 
          message: result.error.message || "Email service error" 
        });
      }
      
      res.json({ success: true, message: "Email sent successfully", id: result.data?.id });
    } catch (error: any) {
      console.error("Error sending email:", error);
      res.status(500).json({ 
        success: false, 
        message: error.message || "Failed to send email. Please try again." 
      });
    }
  });

  return httpServer;
}

// DISABLED: Kept for future use - emails now handled on external tool websites
// To re-enable: uncomment the code below and configure RESEND_API_KEY

/*
import { Resend } from "resend";
import { getToolById } from "@/lib/tools";
import { ToolAccessEmail } from "@/emails/tool-access";

let resendInstance: Resend | null = null;

function getResend(): Resend {
  if (!resendInstance) {
    if (!process.env.RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY environment variable is not set");
    }
    resendInstance = new Resend(process.env.RESEND_API_KEY);
  }
  return resendInstance;
}

interface SendEmailParams {
  email: string;
  name: string;
  amount: number;
  toolId: string;
}

export async function sendToolAccessEmail(params: SendEmailParams) {
  const { email, name, amount, toolId } = params;

  const tool = getToolById(toolId);
  if (!tool) {
    console.error("[email] Tool not found:", toolId);
    return { success: false, error: "Tool not found" };
  }

  try {
    const resend = getResend();
    const { data, error } = await resend.emails.send({
      from: "Digitalee <onboarding@resend.dev>", // Use your domain after verification
      to: email,
      subject: `Your access to ${tool.name}`,
      react: ToolAccessEmail({
        customerName: name || "there",
        toolName: tool.name,
        amount: amount,
        repositoryUrl: tool.repositoryUrl,
        description: tool.shortDescription,
      }),
    });

    if (error) {
      console.error("[email] Failed to send:", error);
      return { success: false, error: error.message };
    }

    console.log("[email] Sent successfully:", data?.id);
    return { success: true, id: data?.id };
  } catch (error) {
    console.error("[email] Error sending email:", error);
    return { success: false, error: "Failed to send email" };
  }
}
*/

// Placeholder exports to prevent import errors
interface SendEmailParams {
  email: string;
  name: string;
  amount: number;
  toolId: string;
}

export async function sendToolAccessEmail(_params: SendEmailParams) {
  console.log("[email] Email sending is disabled. Purchases handled on external tool websites.");
  return { success: false, error: "Email sending is disabled" };
}

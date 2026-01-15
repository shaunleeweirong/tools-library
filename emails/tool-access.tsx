import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface ToolAccessEmailProps {
  customerName: string;
  toolName: string;
  amount: number;
  repositoryUrl: string;
  description: string;
}

export function ToolAccessEmail({
  customerName,
  toolName,
  amount,
  repositoryUrl,
  description,
}: ToolAccessEmailProps) {
  const formattedAmount = (amount / 100).toFixed(2);

  return (
    <Html>
      <Head />
      <Preview>Your access to {toolName} is ready!</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Thank you for your purchase!</Heading>

          <Text style={text}>Hi {customerName},</Text>

          <Text style={text}>
            Your payment of <strong>${formattedAmount}</strong> for{" "}
            <strong>{toolName}</strong> has been confirmed.
          </Text>

          <Section style={boxSection}>
            <Text style={boxTitle}>{toolName}</Text>
            <Text style={boxText}>{description}</Text>
          </Section>

          <Heading as="h2" style={h2}>Get Started</Heading>

          <Text style={text}>
            Access your tool using the link below:
          </Text>

          <Button style={button} href={repositoryUrl}>
            Access Repository
          </Button>

          <Hr style={hr} />

          <Heading as="h2" style={h2}>Create Your Account</Heading>

          <Text style={text}>
            Create an account to manage your purchases and get future updates:
          </Text>

          <Button style={buttonOutline} href="https://digitalee.io/signup">
            Create Account
          </Button>

          <Hr style={hr} />

          <Text style={footer}>
            Questions? Reply to this email or contact us at{" "}
            <Link href="mailto:support@digitalee.io">support@digitalee.io</Link>
          </Text>

          <Text style={footer}>
            100% of profits support cancer research.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

// Styles
const main = {
  backgroundColor: "#f6f9fc",
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "40px 20px",
  maxWidth: "560px",
};

const h1 = {
  color: "#1a1a1a",
  fontSize: "24px",
  fontWeight: "600" as const,
  margin: "0 0 20px",
};

const h2 = {
  color: "#1a1a1a",
  fontSize: "18px",
  fontWeight: "600" as const,
  margin: "30px 0 10px",
};

const text = {
  color: "#4a4a4a",
  fontSize: "16px",
  lineHeight: "24px",
  margin: "0 0 16px",
};

const boxSection = {
  backgroundColor: "#f4f4f5",
  borderRadius: "8px",
  padding: "20px",
  margin: "20px 0",
};

const boxTitle = {
  color: "#1a1a1a",
  fontSize: "16px",
  fontWeight: "600" as const,
  margin: "0 0 8px",
};

const boxText = {
  color: "#6b7280",
  fontSize: "14px",
  margin: "0",
};

const button = {
  backgroundColor: "#7c3aed",
  borderRadius: "6px",
  color: "#ffffff",
  display: "inline-block" as const,
  fontSize: "16px",
  fontWeight: "600" as const,
  padding: "12px 24px",
  textDecoration: "none",
};

const buttonOutline = {
  backgroundColor: "transparent",
  border: "2px solid #7c3aed",
  borderRadius: "6px",
  color: "#7c3aed",
  display: "inline-block" as const,
  fontSize: "16px",
  fontWeight: "600" as const,
  padding: "10px 24px",
  textDecoration: "none",
};

const hr = {
  borderColor: "#e5e7eb",
  margin: "30px 0",
};

const footer = {
  color: "#9ca3af",
  fontSize: "14px",
  margin: "0 0 8px",
};

export default ToolAccessEmail;

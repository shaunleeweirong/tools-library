import { getSupabase } from "@/lib/supabase";

interface SaveTransactionParams {
  stripeSessionId: string;
  email: string;
  name: string;
  amount: number;
  toolId: string;
}

export async function saveTransaction(params: SaveTransactionParams) {
  const { stripeSessionId, email, name, amount, toolId } = params;

  try {
    const supabase = getSupabase();

    const { data, error } = await supabase
      .from("transactions")
      .insert({
        stripe_session_id: stripeSessionId,
        email,
        name,
        amount,
        tool_id: toolId,
      })
      .select()
      .single();

    if (error) {
      // Handle duplicate (idempotency)
      if (error.code === "23505") {
        console.log("[db] Transaction already exists:", stripeSessionId);
        return { success: true, duplicate: true };
      }
      console.error("[db] Failed to save transaction:", error);
      return { success: false, error: error.message };
    }

    console.log("[db] Transaction saved:", data.id);
    return { success: true, id: data.id };
  } catch (error) {
    console.error("[db] Error saving transaction:", error);
    return { success: false, error: "Failed to save transaction" };
  }
}

  import type {
  ApiResult,
  ChatMessage,
  SendMessageInput,
} from "@/app/types/message";

function sleep(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function sanitize(text: string): string {
  const blocked = ["badword", "idiot", "stupid"];
  let result = text;

  for (const word of blocked) {
    const regex = new RegExp(word, "gi");
    result = result.replace(regex, "****");
  }

  return result;
}

export async function sendMessage(
  input: SendMessageInput
): Promise<ApiResult<ChatMessage>> {
  await sleep(300);

  if (input.text.length > 200) {
    return {
      ok: false,
      error: {
        code: "MSG_TOO_LONG",
        message: "Message exceeds 200 characters.",
      },
    };
  }

  return {
    ok: true,
    data: {
      id: generateId(),
      role: input.role,
      text: sanitize(input.text.trim()),
      createdAt: Date.now(),
    },
  };
}

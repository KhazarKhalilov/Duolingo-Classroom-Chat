import { z } from "zod";

const BLOCKED_WORDS = ["badword", "idiot", "stupid"];

function containsBlockedWord(text: string): boolean {
  return BLOCKED_WORDS.some((w) =>
    text.toLowerCase().includes(w)
  );
}

export const sendMessageSchema = z.object({
  role: z.enum(["student", "teacher"]),
  text: z
    .string()
    .trim()
    .min(1, "Message cannot be empty.")
    .max(200, "Message too long (max 200 characters).")
    .refine((val) => !containsBlockedWord(val), {
      message: "Your message contains inappropriate content.",
    }),
});

export type SendMessageFormValues = z.infer<typeof sendMessageSchema>;

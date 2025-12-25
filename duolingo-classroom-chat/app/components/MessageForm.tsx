"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  sendMessageSchema,
  type SendMessageFormValues,
} from "@/app/schemas/message.schema";
import type { Role } from "@/app/types/message";

type Props = {
  isBusy: boolean;
  onSend: (values: { role: Role; text: string }) => Promise<void>;
};

export default function MessageForm({ isBusy, onSend }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<SendMessageFormValues>({
    resolver: zodResolver(sendMessageSchema),
    defaultValues: { role: "student", text: "" },
  });

  const role = watch("role");

  async function submit(values: SendMessageFormValues) {
    await onSend(values);
    reset({ role: values.role, text: "" });
  }

  return (
    <form className="form" onSubmit={handleSubmit(submit)}>
      <div className="row">
        <label className="label">
          Role
          <select {...register("role")} className="select" disabled={isBusy}>
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>
        </label>

        <label className="label grow">
          Message
          <input
            {...register("text")}
            className="input"
            placeholder={
              role === "teacher"
                ? "Write an instruction…"
                : "Write a message…"
            }
            disabled={isBusy}
          />
        </label>

        <button className="btn" type="submit" disabled={isBusy}>
          {isBusy ? "Sending…" : "Send"}
        </button>
      </div>

      {errors.text && (
        <p className="error">{errors.text.message}</p>
      )}
    </form>
  );
}

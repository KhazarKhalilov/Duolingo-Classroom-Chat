export type Role = "student" | "teacher";

export type ChatMessage = {
  id: string;
  role: Role;
  text: string;
  createdAt: number;
};

export type SendMessageInput = {
  role: Role;
  text: string;
};

export type ApiOk<T> = {
  ok: true;
  data: T;
};

export type ApiErr = {
  ok: false;
  error: {
    code: string;
    message: string;
  };
};

export type ApiResult<T> = ApiOk<T> | ApiErr;

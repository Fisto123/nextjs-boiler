import { customToast } from "./customToast";

export function axiosErrorToast(message: string): void {
  if (
    message === "jwt expired" ||
    message === "jwt malformed" ||
    message === "a token is required for authentication"
  )
    return;

  customToast.error(message);
}

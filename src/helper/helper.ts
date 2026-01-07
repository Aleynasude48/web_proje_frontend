// import { toast } from "sonner";

// export function isDigit(str: string) {
//   // Yalnızca rakamlardan oluşan stringleri kontrol eder
//   const rakamRegex = /^[0-9]*$/;
//   return rakamRegex.test(str);
// }

// export function showErrors(error: any) {
//   error.response.data.message.forEach((m: string) => {
//     toast.error(m);
//   });
// }
import { toast } from "sonner";

export function isDigit(str: string) {
  // Yalnızca rakamlardan oluşan stringleri kontrol eder
  const rakamRegex = /^[0-9]*$/;
  return rakamRegex.test(str);
}

export function showErrors(error: any) {
  const messages = error.response?.data?.message;

  if (Array.isArray(messages)) {
    messages.forEach((m: string) => toast.error(m));
  } else if (typeof messages === "string") {
    toast.error(messages);
  } else {
    toast.error("Bilinmeyen bir hata oluştu");
  }
}

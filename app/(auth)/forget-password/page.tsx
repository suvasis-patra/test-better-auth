import ForgetPasswordForm from "@/components/forget-password-form";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const ForgetPasswordPage = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) {
    redirect("/dashboard");
  }
  return <ForgetPasswordForm />;
};

export default ForgetPasswordPage;

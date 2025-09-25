import ResetPasswordForm from "@/components/reset-password-form";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const ResetPasswordPage = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    redirect("/login");
  }
  return <ResetPasswordForm />;
};

export default ResetPasswordPage;

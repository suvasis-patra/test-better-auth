import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import RegisterForm from "@/components/register-form";

const RegisterPage = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) {
    redirect("/dashboard");
  }
  return <RegisterForm />;
};

export default RegisterPage;

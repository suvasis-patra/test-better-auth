"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Mail, Lock, TriangleAlert } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import Message from "./message-component";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type RegisterFormData = z.infer<typeof registerSchema>;

const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });
  const [authError, setAuthError] = useState<null | string>(null);
  const [infoMessage, setInfoMessage] = useState<null | string>(null);
  const router = useRouter();

  const onSubmit = async (data: RegisterFormData) => {
    console.log("Register data:", data);
    // TODO: call your register API
    const { email, name, password } = data;
    try {
      setAuthError(null);
      setInfoMessage(null);
      await authClient.signUp.email(
        {
          name,
          email,
          password,
        },
        {
          onError: (context) => {
            console.log("ERROR :", context.error.message);
            setAuthError(
              context.error.message || "Something went wrong. Try again!"
            );
          },
          onSuccess: (context) => {
            //redirect to the dashboard or sign in page
            setInfoMessage("Verify your email");
          },
        }
      );
    } catch (error) {
      setAuthError("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center text-white px-4">
      <div className="w-full max-w-[500px] space-y-6 bg-gray-900 p-8 rounded-2xl shadow-lg border border-indigo-500">
        <h2 className="text-2xl font-bold text-center">Create an Account</h2>

        {/* Name + Email + Password Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name Field */}
          <div>
            <label className="flex items-center gap-2 text-lg font-semibold mb-3">
              <User size={16} />
              Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              {...register("name")}
              disabled={isSubmitting}
              className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-2">{errors.name.message}</p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label className="flex items-center gap-2 text-lg font-bold mb-3">
              <Mail size={16} />
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              {...register("email")}
              disabled={isSubmitting}
              className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-2">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label className="flex items-center gap-2 text-lg font-bold mb-3">
              <Lock size={16} />
              Password
            </label>
            <input
              type="password"
              placeholder="********"
              {...register("password")}
              disabled={isSubmitting}
              className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-2">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-4 py-2 rounded-lg font-semibold text-lg bg-indigo-600 hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {isSubmitting ? "Registering..." : "Register"}
          </button>
          {authError ? (
            <div className="inline-flex gap-2 items-center justify-center w-full rounded-lg border border-red-500 bg-red-500/20 backdrop-blur-sm px-3 py-2">
              <TriangleAlert className="text-red-500" />
              <p className="text-red-500 text-base">{authError}</p>
            </div>
          ) : null}
          {infoMessage ? <Message message={infoMessage} /> : null}
        </form>

        {/* OR Divider */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-gray-700" />
          <span className="text-lg font-bold text-gray-400">OR</span>
          <div className="flex-1 h-px bg-gray-700" />
        </div>

        {/* GitHub Register */}
        <button
          onClick={() => console.log("Register with GitHub")}
          className="w-full py-2 flex items-center justify-center gap-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
        >
          <Image src={"/icon_github.png"} alt="github" height={30} width={30} />
          Continue with GitHub
        </button>
        <p className="text-center">
          Already have an account{" "}
          <Link href={"/login"} className="underline text-indigo-500">
            login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;

"use client";

import Link from "next/link";
import Image from "next/image";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { Mail, Lock } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";

const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    console.log("Login data:", data);
    // TODO: call your login API
  };

  return (
    <div className="min-h-screen flex items-center justify-center text-white px-4">
      <div className="w-full max-w-[500px] space-y-6 bg-gray-900 p-8 rounded-2xl shadow-lg border border-indigo-600">
        <h2 className="text-2xl font-bold text-center">Login</h2>

        {/* Email + Password Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email Field */}
          <div>
            <label className="flex items-center gap-2 text-lg font-semibold mb-3">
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
            <label className="flex items-center gap-2 text-lg font-semibold mb-3">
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
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* OR Divider */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-gray-700" />
          <span className="text-sm text-gray-400">OR</span>
          <div className="flex-1 h-px bg-gray-700" />
        </div>

        {/* GitHub Login */}
        <button
          onClick={() => console.log("Login with GitHub")}
          className="w-full py-2 flex items-center justify-center gap-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
        >
          <Image src={"/icon_github.png"} alt="github" height={30} width={30} />
          Continue with GitHub
        </button>
        <p className="text-center">
          New here{" "}
          <Link href={"/register"} className="underline text-indigo-500">
            register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;

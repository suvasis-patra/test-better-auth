"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { authClient } from "@/lib/auth-client";
import Message from "./message-component";

// Schemas
const requestOtpSchema = z.object({
  email: z.string().email("Enter a valid email"),
});

const verifyOtpSchema = z.object({
  otp: z.string().min(4, "OTP must be at least 4 characters"),
});

const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// Main Flow
export default function ResetPasswordFlow() {
  const [step, setStep] = useState<"request" | "verify" | "reset">("request");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div className="w-full max-w-[500px] border border-indigo-500 bg-gray-900/60 backdrop-blur-md p-8 rounded-2xl shadow-xl text-white">
      {step === "request" && (
        <RequestOtpForm
          onSuccess={(email, msg) => {
            setEmail(email);
            setMessage(msg);
            setStep("verify");
          }}
        />
      )}

      {step === "verify" && (
        <VerifyOtpForm
          email={email}
          onSuccess={(otp, msg) => {
            setOtp(otp);
            setMessage(msg);
            setStep("reset");
          }}
        />
      )}

      {step === "reset" && (
        <ResetPasswordForm
          email={email}
          otp={otp}
          onSuccess={(msg) => setMessage(msg)}
        />
      )}
      <div className="mt-5">{message && <Message message={message} />}</div>
    </div>
  );
}

// Request OTP
function RequestOtpForm({
  onSuccess,
}: {
  onSuccess: (email: string, message: string) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof requestOtpSchema>>({
    resolver: zodResolver(requestOtpSchema),
  });

  const onSubmit = async (values: z.infer<typeof requestOtpSchema>) => {
    const { data, error } = await authClient.forgetPassword.emailOtp({
      email: values.email,
    });
    if (error) return alert(error.message);
    onSuccess(values.email, "OTP sent to your email.");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h2 className="text-xl font-bold">Reset Password</h2>
      <div>
        <input
          type="email"
          placeholder="you@example.com"
          {...register("email")}
          disabled={isSubmitting}
          className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-2">{errors.email.message}</p>
        )}
      </div>
      <button
        type="submit"
        className="w-full mt-2 py-2 rounded-lg font-semibold text-lg bg-indigo-600 hover:bg-indigo-700 transition disabled:opacity-50"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending OTP..." : "Send OTP"}
      </button>
    </form>
  );
}

// Verify OTP
function VerifyOtpForm({
  email,
  onSuccess,
}: {
  email: string;
  onSuccess: (otp: string, message: string) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof verifyOtpSchema>>({
    resolver: zodResolver(verifyOtpSchema),
  });

  const onSubmit = async (values: z.infer<typeof verifyOtpSchema>) => {
    const { data, error } = await authClient.emailOtp.checkVerificationOtp({
      email,
      type: "forget-password",
      otp: values.otp,
    });
    if (error) return alert(error.message);
    onSuccess(values.otp, "OTP verified successfully.");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h2 className="text-xl font-bold">Verify OTP</h2>
      <div>
        <input
          type="text"
          placeholder="Enter OTP..."
          {...register("otp")}
          disabled={isSubmitting}
          className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        {errors.otp && (
          <p className="text-red-500 text-sm mt-2">{errors.otp.message}</p>
        )}
      </div>
      <button
        type="submit"
        className="w-full mt-2 py-2 rounded-lg font-semibold text-lg bg-indigo-600 hover:bg-indigo-700 transition disabled:opacity-50"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Verifying..." : "Verify OTP"}
      </button>
    </form>
  );
}

// Reset Password
function ResetPasswordForm({
  email,
  otp,
  onSuccess,
}: {
  email: string;
  otp: string;
  onSuccess: (message: string) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof resetPasswordSchema>>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (values: z.infer<typeof resetPasswordSchema>) => {
    const { data, error } = await authClient.emailOtp.resetPassword({
      email,
      otp,
      password: values.password,
    });
    if (error) return alert(error.message);
    onSuccess("Password reset successfully!");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-3">
      <h2 className="text-xl font-bold">Set New Password</h2>

      <div>
        <input
          type="password"
          placeholder="New Password"
          {...register("password")}
          disabled={isSubmitting}
          className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        {errors.password && (
          <p className="text-red-500 text-sm mt-2">{errors.password.message}</p>
        )}
      </div>

      <div>
        <input
          type="password"
          placeholder="Confirm Password"
          {...register("confirmPassword")}
          disabled={isSubmitting}
          className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-sm mt-2">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full mt-2 py-2 rounded-lg font-semibold text-lg bg-indigo-600 hover:bg-indigo-700 transition disabled:opacity-50"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Resetting..." : "Reset Password"}
      </button>
    </form>
  );
}

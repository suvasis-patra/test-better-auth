"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Lock, CheckCircle, TriangleAlert } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const ZChangePassword = z
  .object({
    currentPassword: z.string().min(6, "Current password is required"),
    newPassword: z
      .string()
      .min(6, "New password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type TChangePassword = z.infer<typeof ZChangePassword>;

const ResetPasswordForm = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TChangePassword>({
    resolver: zodResolver(ZChangePassword),
  });

  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onSubmit = async (data: TChangePassword) => {
    try {
      setErrorMessage(null);
      setSuccessMessage(null);

      await authClient.changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
        revokeOtherSessions: true,
      });

      setSuccessMessage("Password changed successfully!");
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err) {
      setErrorMessage("Failed to change password. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-[500px] bg-gray-900/60 backdrop-blur-md p-8 rounded-2xl shadow-xl text-white">
      <h2 className="text-2xl font-bold mb-6 text-center">Change Password</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Old Password field */}
        <div>
          <label className="flex items-center gap-2 text-lg font-semibold mb-2">
            <Lock size={16} />
            Current Password
          </label>
          <input
            type="password"
            placeholder="Enter current password"
            {...register("currentPassword")}
            aria-invalid={!!errors.currentPassword}
            disabled={isSubmitting}
            autoFocus
            className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {errors.currentPassword && (
            <p className="text-red-400 text-sm mt-1">
              {errors.currentPassword.message}
            </p>
          )}
        </div>

        {/* New Password field */}
        <div>
          <label className="flex items-center gap-2 text-lg font-semibold mb-2">
            <Lock size={16} />
            New Password
          </label>
          <input
            type="password"
            placeholder="Enter new password"
            {...register("newPassword")}
            aria-invalid={!!errors.newPassword}
            disabled={isSubmitting}
            className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {errors.newPassword && (
            <p className="text-red-400 text-sm mt-1">
              {errors.newPassword.message}
            </p>
          )}
        </div>

        {/* Confirm Password field */}
        <div>
          <label className="flex items-center gap-2 text-lg font-semibold mb-2">
            <Lock size={16} />
            Confirm Password
          </label>
          <input
            type="password"
            placeholder="Re-enter new password"
            {...register("confirmPassword")}
            aria-invalid={!!errors.confirmPassword}
            disabled={isSubmitting}
            className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {errors.confirmPassword && (
            <p className="text-red-400 text-sm mt-1">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-4 py-2 rounded-lg font-semibold text-lg bg-indigo-600 hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {isSubmitting ? "Updating..." : "Update Password"}
        </button>

        {/* Success & Error messages */}
        {successMessage && (
          <div className="inline-flex gap-2 items-center justify-center w-full rounded-lg border border-green-500 bg-green-500/20 backdrop-blur-sm px-3 py-2 mt-4">
            <CheckCircle className="text-green-500" />
            <p className="text-green-400 text-base">{successMessage}</p>
          </div>
        )}
        {errorMessage && (
          <div className="inline-flex gap-2 items-center justify-center w-full rounded-lg border border-red-500 bg-red-500/20 backdrop-blur-sm px-3 py-2 mt-4">
            <TriangleAlert className="text-red-500" />
            <p className="text-red-400 text-base">{errorMessage}</p>
          </div>
        )}
      </form>
    </div>
  );
};

export default ResetPasswordForm;

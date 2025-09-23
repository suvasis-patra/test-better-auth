import Image from "next/image";

const AuthLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="flex items-center h-screen justify-center">
      <div className="flex-1">
        <div className="mb-8">
          <h3 className="w-full text-center text-5xl font-bold">
            Welcome to our application
          </h3>
          <p className="mt-2 text-gray-400 text-lg text-center">
            This is a test application to explore authentication layouts and
            features.
          </p>
        </div>
        <div className="flex justify-center items-center">
          <Image
            src={"/auth_page_image_better-auth.svg"}
            alt="auth-image"
            width={600}
            height={800}
          />
        </div>
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
};

export default AuthLayout;

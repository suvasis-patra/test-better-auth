import Image from "next/image";

const AuthLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="flex items-center h-screen justify-center">
      <div className="flex-1">
        <Image
          src={"/auth_page_image_better-auth.svg"}
          alt="auth-image"
          width={600}
          height={800}
        />
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
};

export default AuthLayout;

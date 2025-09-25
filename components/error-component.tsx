import { TriangleAlert } from "lucide-react";

type ErrorProps = {
  error: string;
};

const Error = ({ error }: ErrorProps) => {
  return (
    <div className="inline-flex gap-2 items-center justify-center w-full rounded-lg border border-red-500 bg-red-500/20 backdrop-blur-sm px-3 py-2">
      <TriangleAlert className="text-red-500" />
      <p className="text-red-500 text-base">{error}</p>
    </div>
  );
};

export default Error;

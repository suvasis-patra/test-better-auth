import { CheckCircle } from "lucide-react";

type MessageProps = {
  message: string;
};

const Message = ({ message }: MessageProps) => {
  return (
    <div className="inline-flex gap-2 items-center justify-center w-full rounded-lg border border-green-500 bg-green-500/20 backdrop-blur-sm px-3 py-2">
      <CheckCircle className="text-green-500" />
      <p className="text-green-500 text-base">{message}</p>
    </div>
  );
};

export default Message;

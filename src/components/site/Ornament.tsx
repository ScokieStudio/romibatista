import { Scissors } from "lucide-react";

export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`ornament my-4 ${className}`}>
      <Scissors className="h-4 w-4 -rotate-90" strokeWidth={1.5} />
    </div>
  );
}

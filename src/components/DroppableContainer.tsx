import { useDroppable } from "@dnd-kit/react";
import type React from "react";

interface DroppabbleContainerProps {
  id: string;
  children: React.ReactNode;
}

const DroppableContainer = ({ id, children }: DroppabbleContainerProps) => {
  const { ref } = useDroppable({ id });

  return <div ref={ref} className="flex min-w-0 w-full">
    {children}
  </div>;
};

export default DroppableContainer;

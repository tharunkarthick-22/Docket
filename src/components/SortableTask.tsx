import { useSortable } from "@dnd-kit/react/sortable"
import type React from "react";

interface SortableTaskProps{
    id:number;
    index:number;
    group: string;
    children: React.ReactNode
}


const SortableTask = ({id, index, children, group}: SortableTaskProps) => {

    const sortable = useSortable({id, index, group})

  return (
    <div ref={sortable.ref} className={` ${sortable.isDragging ? "opacity-40" : ""
    } `}>
        {children}
    </div>
  )
}

export default SortableTask
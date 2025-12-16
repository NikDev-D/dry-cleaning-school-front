import { useState } from "react";

export function useSidebar() {
  const [isOpen, setIsOpen] = useState(true);
  return { isOpen, setIsOpen };
}

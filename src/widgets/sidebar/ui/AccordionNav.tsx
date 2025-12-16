import { useState } from "react";
import { NavLink } from "react-router-dom";

interface AccordionItem {
  label: string;
  to: string;
}

interface AccordionNavProps {
  title: string;
  items: AccordionItem[];
}

export function AccordionNav({ title, items }: AccordionNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className={
          "w-full text-left font-normal flex items-center gap-2 cursor-pointer transition-colors " +
          (isOpen ? "text-sky-400" : "hover:text-sky-300")
        }>
        <span>{title}</span>
        <span
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}>
          ▼
        </span>
      </button>

      <ul
        className={`
          ml-4 mt-2 space-y-1 text-sm overflow-hidden transition-all duration-300
          ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
        `}>
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                "block transition-colors duration-200 hover:text-sky-300 " +
                (isActive ? "text-sky-400" : "")
              }>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { NavLink } from "react-router-dom";
import { AccordionNav } from "./AccordionNav.tsx";
import { useSidebar } from "../model/useSidebar.ts";

export function Sidebar() {
  const { isOpen, setIsOpen } = useSidebar();

  return (
    <aside
      className={`
    flex flex-col
    h-screen bg-slate-800 text-white p-4
    transition-all duration-400 flex-shrink-0
    overflow-x-hidden overflow-y-auto

    ${isOpen ? "w-1/2 max-w-[50%] md:w-64 md:max-w-64" : "w-16 max-w-16"}
  `}>
      {/* Бургер */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="
    w-full flex items-center justify-end mb-6
    text-xl hover:text-sky-300 transition-colors
    cursor-pointer
  ">
        ☰
      </button>

      {/* Контент меню */}
      <nav
        className={`
          space-y-4 text-left transition-opacity duration-150
          ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            "block transition-colors duration-200 hover:text-sky-300 " +
            (isActive ? "text-sky-400" : "")
          }>
          Приветствие
        </NavLink>

        <NavLink
          to="/IntroductionPage"
          className={({ isActive }) =>
            "block transition-colors duration-200 hover:text-sky-300 " +
            (isActive ? "text-sky-400" : "")
          }>
          Введение
        </NavLink>

        <NavLink
          to="/equipment"
          className={({ isActive }) =>
            "block transition-colors duration-200 hover:text-sky-300 " +
            (isActive ? "text-sky-400" : "")
          }>
          Оборудование
        </NavLink>

        <NavLink
          to="/chemistry"
          className={({ isActive }) =>
            "block transition-colors duration-200 hover:text-sky-300 " +
            (isActive ? "text-sky-400" : "")
          }>
          Химия
        </NavLink>

        <NavLink
          to="/sofas"
          className={({ isActive }) =>
            "block transition-colors duration-200 hover:text-sky-300 " +
            (isActive ? "text-sky-400" : "")
          }>
          Диваны
        </NavLink>

        <NavLink
          to="/mattresses"
          className={({ isActive }) =>
            "block transition-colors duration-200 hover:text-sky-300 " +
            (isActive ? "text-sky-400" : "")
          }>
          Матрасы
        </NavLink>

        <NavLink
          to="/armchairs"
          className={({ isActive }) =>
            "block transition-colors duration-200 hover:text-sky-300 " +
            (isActive ? "text-sky-400" : "")
          }>
          Кресла
        </NavLink>

        <NavLink
          to="/chairs"
          className={({ isActive }) =>
            "block transition-colors duration-200 hover:text-sky-300 " +
            (isActive ? "text-sky-400" : "")
          }>
          Стулья
        </NavLink>

        <NavLink
          to="/carpets"
          className={({ isActive }) =>
            "block transition-colors duration-200 hover:text-sky-300 " +
            (isActive ? "text-sky-400" : "")
          }>
          Ковры
        </NavLink>

        <AccordionNav
          title="Обивочные ткани"
          items={[
            { label: "Рогожка", to: "/rogozhka" },
            { label: "Шенилл", to: "/chenille" },
            { label: "Флок", to: "/flock" },
            { label: "Искусственная замша", to: "/faux-suede" },
            { label: "Микровелюр", to: "/micro-velour" },
            { label: "Велюр", to: "/velour" },
            { label: "Жаккард", to: "/jacquard" },
            { label: "Вельвет", to: "/velvet" },
          ]}
        />

        <AccordionNav
          title="Составы тканей"
          items={[
            { label: "Натуральные ткани", to: "/natural-fabrics" },
            { label: "Синтетические ткани", to: "/synthetic-fabrics" },
            { label: "Вискоза", to: "/viscose" },
          ]}
        />

        <AccordionNav
          title="Виды пятен"
          items={[
            { label: "Урина (моча)", to: "/urine" },
            { label: "Кровь", to: "/blood" },
            { label: "Ручка, фломастер, чернила", to: "/ink" },
            { label: "Слайм", to: "/slime" },
            { label: "Краска, пластилин", to: "/paint" },
            { label: "Жвачка", to: "/gum" },
            { label: "Жировые пятна", to: "/fat-stains" },
            { label: "Пятна на водной основе", to: "/water-based-stains" },
            { label: "Застарелые пятна", to: "/old-stains" },
          ]}
        />
      </nav>
    </aside>
  );
}

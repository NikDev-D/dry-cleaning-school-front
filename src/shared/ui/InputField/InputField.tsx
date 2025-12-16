import type { UseFormRegisterReturn } from "react-hook-form";

type Props = {
  type: string;
  placeholder: string;
  error?: string;
  register: UseFormRegisterReturn;
};

export function InputField({ type, placeholder, error, register }: Props) {
  return (
    <div className="flex flex-col gap-1">
      <input
        type={type}
        placeholder={placeholder}
        className="border p-2 rounded"
        {...register}
      />

      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
}

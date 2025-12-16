import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useLogin } from "../../model/useLogin/useLogin.ts";
import { InputField } from "../../../../shared/ui/InputField";
import { ErrorText } from "../../../../shared/ui/ErrorText";

type FormValues = {
  email: string;
  phone: string;
};

export function LoginForm() {
  const { login, error } = useLogin();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    const success = await login(data);
    if (success) navigate("/");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <InputField
        type="email"
        placeholder="Email"
        register={register("email", { required: true })}
        error={errors.email && "Введите email"}
      />

      <InputField
        type="tel"
        placeholder="Phone"
        register={register("phone", {
          required: true,
          validate: (value) => {
            const digits = value.replace(/\D/g, "");
            return digits.length >= 10 || "Введите корректный номер";
          },
        })}
        error={errors.phone && "Введите корректный номер"}
      />

      <button type="submit" className="bg-blue-600 text-white py-2 rounded">
        Войти
      </button>

      <ErrorText visible={!!error}>{error}</ErrorText>
    </form>
  );
}

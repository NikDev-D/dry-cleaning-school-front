import { PageTitle } from "../../../shared/ui/PageTitle";
import { LoginForm } from "../../../features/auth/ui/LoginForm";
import { ChemistryNetworkBackground } from "../../../shared/ui/BubblesBackground/BubblesBackground.tsx";

export function LoginPage() {
  return (
    <div className="relative flex justify-center items-center min-h-screen  overflow-hidden px-4">
      <ChemistryNetworkBackground />
      <div className="relative max-w-sm w-full p-6 bg-white rounded-2xl shadow-xl z-10 ">
        <PageTitle>Авторизация</PageTitle>
        <LoginForm />
      </div>
    </div>
  );
}

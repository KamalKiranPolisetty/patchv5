import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center bg-slate-100"
      data-testid="login-page"
    >
      <div className="mb-8 text-center">
        <span className="text-4xl font-black text-blue-600">Patch</span>
        <p className="text-slate-500 text-sm mt-1">IT Support, simplified.</p>
      </div>
      <LoginForm />
    </main>
  );
}

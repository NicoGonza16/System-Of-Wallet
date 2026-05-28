export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black text-white">
      <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-8">
        <h1 className="mb-6 text-2xl font-bold">System of Wallet</h1>

        <form className="space-y-4">
          <input
            type="email"
            placeholder="Correo"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3"
          />

          <input
            type="password"
            placeholder="Contraseña"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 p-3"
          />

          <button
            className="w-full rounded-lg bg-green-600 p-3 font-medium hover:bg-green-500"
          >
            Iniciar sesión
          </button>
        </form>
      </div>
    </div>
  )
}
export default function Home() {
  return (
    <main className="min-h-dvh">
      <header className="mx-auto max-w-6xl px-4 py-6 flex items-center justify-center">
        <div className="text-xl font-semibold">Entrenio</div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-16 grid lg:grid-cols-2 gap-10 items-center">
        
        <div>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Solicitá la eliminación de tu cuenta
          </h1>
          <p>Podés eliminar tu cuenta directo desde la app, en la sección de ajustes - Borrar cuenta.</p>

          <p className="mt-4 text-lg text-slate-600">
            Si querés que nosotros la eliminemos, enviá un correo a 
            <a href="mailto:entrenioapp@gmail.com?subject=Eliminar cuenta Entrenio">
                entrenioapp@gmail.com
            </a>
            desde la misma dirección que usaste para registrarte.
          </p>

          <p>Tu solicitud será procesada en un plazo máximo de 7 días hábiles.</p>

          <h2 className="mt-8 text-2xl font-semibold">¿Qué datos se borran?</h2>
          <p className="mt-2">Cuando eliminás tu cuenta, borramos:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Tu cuenta: correo, contraseña y el vínculo con Google o Apple si entraste así.</li>
            <li>Tu perfil: nombre, peso, altura, fecha de nacimiento, objetivos, experiencia y lesiones que cargaste.</li>
            <li>Tu actividad: rutinas, historial de ejercicios, asistencias, progreso de peso, resúmenes diarios, comidas, recetas favoritas y listas de compras.</li>
            <li>Las recomendaciones que la app generó para vos y tus sesiones abiertas en otros dispositivos.</li>
          </ul>

          <h2 className="mt-8 text-2xl font-semibold">¿Qué datos se conservan?</h2>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Los comentarios que nos mandaste y los mensajes que le escribiste a tu gimnasio se guardan sin tu nombre ni tu correo, así que ya no se pueden asociar a vos.</li>
            <li>Si tu gimnasio te dio de alta como socio, el gimnasio conserva su propio registro.</li>
          </ul>

        </div>
      </section>

      <footer id="contacto" className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-600">
        <div className="flex gap-4">
          <a className="hover:underline" href="/privacy.html">Privacidad y legales</a>
          <a className="hover:underline" href="/terms.html">Términos y condiciones</a>
          <a className="hover:underline" href="mailto:entrenioapp@gmail.com">entrenioapp@gmail.com</a>
        </div>
        <p className="mt-2">© {new Date().getFullYear()} Entrenio</p>
      </footer>
    </main>
  );
}
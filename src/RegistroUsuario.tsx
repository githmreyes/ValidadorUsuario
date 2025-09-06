import React, { useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// -----------------------------
// Utilidades de validación
// -----------------------------
const isAdult = (isoDate: string, minYears = 18) => {
  const d = new Date(isoDate);
  if (isNaN(d.getTime())) return false;
  const today = new Date();
  let age = today.getFullYear() - d.getFullYear();
  const m = today.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age--;
  return age >= minYears;
};

const passwordScore = (pwd: string) => {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  return score;
};

const strengthLabel = (score: number) => {
  switch (score) {
    case 4: return "Fuerte";
    case 3: return "Buena";
    case 2: return "Media";
    default: return "Débil";
  }
};

// -----------------------------
// Esquema Zod
// -----------------------------
const RegistrationSchema = z
  .object({
    nombre: z.string().min(1, { message: "El nombre es obligatorio" }).trim().min(3, { message: "El nombre debe tener al menos 3 caracteres" }),
    email: z.string().min(1, { message: "El correo es obligatorio" }).trim().email({ message: "Formato de correo inválido" }),
    password: z.string().min(1, { message: "La contraseña es obligatoria" }).min(8, { message: "La contraseña debe tener al menos 8 caracteres" }),
    confirmarPassword: z.string().min(1, { message: "Debe confirmar la contraseña" }).min(8, { message: "La confirmación debe tener al menos 8 caracteres" }),
    fechaNacimiento: z.string().min(1, { message: "La fecha de nacimiento es obligatoria" }).refine((v) => isAdult(v, 18), { message: "Debe ser mayor o igual a 18 años" }),
    cantidad: z.number().int({ message: "La cantidad debe ser entera" }).min(1, { message: "La cantidad mínima es 1" }).max(100, { message: "La cantidad máxima es 100" }),
    telefono: z.string().trim().optional().refine((v) => !v || /^\+?[0-9\s\-()]{8,20}$/.test(v), { message: "Teléfono inválido" }),
    aceptaTerminos: z.boolean().refine((v) => v === true, { message: "Debe aceptar los términos y condiciones" }),
  })
  .refine((data) => data.password === data.confirmarPassword, { path: ["confirmarPassword"], message: "Las contraseñas no coinciden" })
  .refine((data) => passwordScore(data.password) >= 2, { path: ["password"], message: "Contraseña débil: agregue mayúsculas, números y símbolos" });

export type RegistrationValues = z.infer<typeof RegistrationSchema>;

// -----------------------------
// Componente principal
// -----------------------------
export default function RegistroUsuario() {
  const [pwdStrength, setPwdStrength] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    watch,
  } = useForm<RegistrationValues>({
    resolver: zodResolver(RegistrationSchema),
    mode: "onChange",
    defaultValues: {
      nombre: "",
      email: "",
      password: "",
      confirmarPassword: "",
      fechaNacimiento: "",
      cantidad: 1,
      telefono: "",
      aceptaTerminos: false,
    },
  });

  const password = watch("password");
  useEffect(() => {
    setPwdStrength(passwordScore(password || ""));
  }, [password]);

  const onSubmit: SubmitHandler<RegistrationValues> = (data) => {
    alert(`Registro enviado con éxito\nNombre: ${data.nombre}\nEmail: ${data.email}\nCantidad: ${data.cantidad}`);
  };

  const errorList = Object.values(errors).flatMap((e: unknown) => {
    if (e && typeof e === "object" && "message" in e && typeof (e as any).message === "string") {
      return [(e as any).message as string];
    }
    return [];
  });

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-800 flex items-start justify-center py-12 px-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-xl p-8">
        <h1 className="text-2xl font-bold mb-1">Registro de nuevo usuario</h1>
        <p className="text-sm text-slate-600 mb-6">Validador de formularios dinámico con React + TypeScript (validación en tiempo real con Zod).</p>

        {errorList.length > 0 && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <strong className="block mb-1">Revise los siguientes errores:</strong>
            <ul className="list-disc pl-5 space-y-1">
              {errorList.map((msg, i) => <li key={i}>{msg}</li>)}
            </ul>
          </div>
        )}

        <form className="grid grid-cols-1 gap-5" noValidate onSubmit={handleSubmit(onSubmit)}>
          {/* Nombre */}
          <div>
            <label htmlFor="nombre" className="block text-sm font-medium mb-1">Nombre completo <span className="text-red-600">*</span></label>
            <input
              id="nombre"
              type="text"
              className={`w-full rounded-xl border p-3 focus:outline-none focus:ring-2 ${errors.nombre ? "border-red-300 ring-red-200" : "border-slate-300 focus:ring-sky-200"}`}
              placeholder="p. ej., Ana López"
              {...register("nombre")}
            />
            {errors.nombre && <p className="mt-1 text-xs text-red-600">{errors.nombre.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">Correo electrónico <span className="text-red-600">*</span></label>
            <input
              id="email"
              type="email"
              className={`w-full rounded-xl border p-3 focus:outline-none focus:ring-2 ${errors.email ? "border-red-300 ring-red-200" : "border-slate-300 focus:ring-sky-200"}`}
              placeholder="nombre@dominio.com"
              {...register("email")}
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1">Contraseña <span className="text-red-600">*</span></label>
            <input
              id="password"
              type="password"
              className={`w-full rounded-xl border p-3 focus:outline-none focus:ring-2 ${errors.password ? "border-red-300 ring-red-200" : "border-slate-300 focus:ring-sky-200"}`}
              placeholder="Mín. 8 caracteres"
              {...register("password")}
            />
            <div className="mt-2">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-600">Fortaleza: {strengthLabel(pwdStrength)}</span>
                <span className="text-slate-500">{pwdStrength}/4</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    pwdStrength <= 1 ? "bg-red-500 w-1/4"
                    : pwdStrength === 2 ? "bg-yellow-400 w-2/4"
                    : pwdStrength === 3 ? "bg-green-500 w-3/4"
                    : "bg-emerald-600 w-full"
                  }`}
                />
              </div>
            </div>
            {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
          </div>

          {/* Confirmación */}
          <div>
            <label htmlFor="confirmarPassword" className="block text-sm font-medium mb-1">Confirmar contraseña <span className="text-red-600">*</span></label>
            <input
              id="confirmarPassword"
              type="password"
              className={`w-full rounded-xl border p-3 focus:outline-none focus:ring-2 ${errors.confirmarPassword ? "border-red-300 ring-red-200" : "border-slate-300 focus:ring-sky-200"}`}
              placeholder="Repita su contraseña"
              {...register("confirmarPassword")}
            />
            {errors.confirmarPassword && <p className="mt-1 text-xs text-red-600">{errors.confirmarPassword.message}</p>}
          </div>

          {/* Fecha de nacimiento */}
          <div>
            <label htmlFor="fechaNacimiento" className="block text-sm font-medium mb-1">Fecha de nacimiento <span className="text-red-600">*</span></label>
            <input
              id="fechaNacimiento"
              type="date"
              className={`w-full rounded-xl border p-3 focus:outline-none focus:ring-2 ${errors.fechaNacimiento ? "border-red-300 ring-red-200" : "border-slate-300 focus:ring-sky-200"}`}
              {...register("fechaNacimiento")}
            />
            {errors.fechaNacimiento && <p className="mt-1 text-xs text-red-600">{errors.fechaNacimiento.message}</p>}
          </div>

          {/* Cantidad */}
          <div>
            <label htmlFor="cantidad" className="block text-sm font-medium mb-1">Cantidad (1–100) <span className="text-red-600">*</span></label>
            <input
              id="cantidad"
              type="number"
              min={1}
              max={100}
              step={1}
              className={`w-full rounded-xl border p-3 focus:outline-none focus:ring-2 ${errors.cantidad ? "border-red-300 ring-red-200" : "border-slate-300 focus:ring-sky-200"}`}
              {...register("cantidad", {
                valueAsNumber: true,
                setValueAs: (v) => (v === "" || v === null ? NaN : Number(v)),
              })}
            />
            {errors.cantidad && <p className="mt-1 text-xs text-red-600">{errors.cantidad.message}</p>}
          </div>

          {/* Teléfono (opcional) */}
          <div>
            <label htmlFor="telefono" className="block text-sm font-medium mb-1">Teléfono (opcional)</label>
            <input
              id="telefono"
              type="tel"
              className={`w-full rounded-xl border p-3 focus:outline-none focus:ring-2 ${errors.telefono ? "border-red-300 ring-red-200" : "border-slate-300 focus:ring-sky-200"}`}
              placeholder="+504 9999-9999"
              {...register("telefono")}
            />
            {errors.telefono && <p className="mt-1 text-xs text-red-600">{errors.telefono.message}</p>}
          </div>

          {/* Términos */}
          <div className="flex items-start gap-3">
            <input id="aceptaTerminos" type="checkbox" className="mt-1" {...register("aceptaTerminos")} />
            <label htmlFor="aceptaTerminos" className="text-sm">
              Acepto los <a className="text-sky-700 underline" href="#" onClick={(e)=>e.preventDefault()}>términos y condiciones</a> <span className="text-red-600">*</span>
            </label>
          </div>
          {errors.aceptaTerminos && <p className="-mt-3 text-xs text-red-600">{errors.aceptaTerminos.message}</p>}

          <button
            type="submit"
            disabled={isSubmitting || !isValid}
            className={`mt-2 inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-opacity ${
              isSubmitting || !isValid ? "bg-slate-400 opacity-70" : "bg-sky-600 hover:opacity-90"
            }`}
          >
            {isSubmitting ? "Enviando…" : "Crear cuenta"}
          </button>
        </form>

        <p className="mt-6 text-xs text-slate-500">
          Accesibilidad: se incluyen etiquetas <code>label</code> asociadas y mensajes de error próximos al campo.
        </p>
      </div>
    </div>
  );
}

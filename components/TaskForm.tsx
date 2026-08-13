"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "El nombre de la tarea debe tener al menos 2 caracteres.",
  }),
  description: z.string().min(10, {
    message: "La descripción debe tener al menos 10 caracteres.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export function TaskForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    // Simulamos un retraso para mostrar la interacción de carga
    await new Promise((resolve) => setTimeout(resolve, 600));
    console.log("Tarea agregada:", data);
    alert(`Tarea agregada:\nNombre: ${data.name}\nDescripción: ${data.description}`);
    reset();
  };

  return (
    <div className="w-full max-w-md p-8 rounded-2xl bg-zinc-950/40 backdrop-blur-xl border border-zinc-800/50 shadow-2xl shadow-black/50 transition-all duration-300 hover:shadow-indigo-500/10 hover:border-zinc-700/50 font-sansita">
      <div className="mb-8 text-center space-y-2">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 mb-4 ring-1 ring-inset ring-indigo-500/20">
          <Plus className="w-6 h-6" />
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-zinc-100 to-zinc-500">
          Nueva Tarea
        </h2>
        <p className="text-zinc-400 text-sm font-medium">
          Diseña tu próximo objetivo con estilo
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2.5">
          <Label htmlFor="name" className="text-sm font-semibold text-zinc-300 uppercase tracking-wider text-xs">
            Nombre de la tarea
          </Label>
          <Input
            id="name"
            placeholder="Ej. Desarrollar la landing page"
            {...register("name")}
            className={`h-11 bg-zinc-900/50 border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus-visible:ring-indigo-500 focus-visible:border-indigo-500 transition-all duration-200 ${
              errors.name ? "border-rose-500 focus-visible:ring-rose-500" : ""
            }`}
          />
          {errors.name && (
            <p className="text-rose-400 text-xs font-medium animate-in slide-in-from-top-1">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-2.5">
          <Label htmlFor="description" className="text-sm font-semibold text-zinc-300 uppercase tracking-wider text-xs">
            Descripción detallada
          </Label>
          <Textarea
            id="description"
            placeholder="Describe los puntos clave que componen esta tarea..."
            {...register("description")}
            className={`resize-none min-h-[120px] bg-zinc-900/50 border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus-visible:ring-indigo-500 focus-visible:border-indigo-500 transition-all duration-200 ${
              errors.description ? "border-rose-500 focus-visible:ring-rose-500" : ""
            }`}
          />
          {errors.description && (
            <p className="text-rose-400 text-xs font-medium animate-in slide-in-from-top-1">
              {errors.description.message}
            </p>
          )}
        </div>

        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full h-11 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg shadow-[0_0_20px_-5px_rgba(79,70,229,0.5)] transition-all duration-300 hover:shadow-[0_0_25px_-5px_rgba(79,70,229,0.7)] hover:-translate-y-0.5 active:translate-y-0"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Guardando...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Añadir Tarea
            </span>
          )}
        </Button>
      </form>
    </div>
  );
}

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";

export function ContactoForm() {
    const [status, setStatus] = React.useState<"idle" | "sending" | "success" | "error">("idle");
    const [feedbackMessage, setFeedbackMessage] = React.useState("");

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setStatus("sending");
        setFeedbackMessage("");

        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('/api/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                setStatus("success");
                setFeedbackMessage("¡Mensaje enviado con éxito! Gracias por contactar.");
                (event.target as HTMLFormElement).reset();
            } else {
                const errorData = await response.json();
                setStatus("error");
                setFeedbackMessage(errorData.message || "Hubo un error al enviar el mensaje. Inténtalo de nuevo.");
            }
        } catch (error) {
            setStatus("error");
            setFeedbackMessage("Hubo un problema de red. Por favor, revisa tu conexión.");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-md sm:max-w-lg">
            <Input
                type="email"
                name="email"
                placeholder="Tu correo electrónico"
                required
                className="bg-white/10 backdrop-blur-sm border border-black/20 dark:border-white/20 
                            rounded-xl px-4 py-3 hover:bg-white/20 transition text-sm sm:text-base"
            />
            <Textarea
                name="message"
                placeholder="Tu mensaje"
                required
                rows={4}
                className="bg-white/10 backdrop-blur-sm border border-black/20 dark:border-white/20 
                            rounded-xl px-4 py-3 hover:bg-white/20 transition resize-none text-sm sm:text-base"
            />
            <div className="flex flex-col items-start gap-y-3">
                <Button 
                    type="submit" 
                    disabled={status === 'sending'} 
                    variant={"outline"} 
                    className="w-full sm:w-auto gap-x-2 justify-center items-center 
                            bg-white/10 backdrop-blur-sm border border-black/20 dark:border-white/20 
                            rounded-xl px-6 py-3 hover:scale-105 hover:bg-white/20 transition-all text-sm sm:text-base"
                >
                    {status === 'sending' ? "Enviando..." : <>Enviar mensaje <Send className="size-4" /></>}
                </Button>
                {feedbackMessage && (
                    <p className={`text-xs sm:text-sm ${status === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                        {feedbackMessage}
                    </p>
                )}
            </div>
        </form>
    );
}
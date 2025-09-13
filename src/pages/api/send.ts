import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { z } from 'zod';

export const prerender = false;

const resend = new Resend(import.meta.env.RESEND_API_KEY);

const sendEmailSchema = z.object({
    email: z.string().email({ message: "Por favor, introduce un correo electrónico válido." }),
    message: z.string().min(1, { message: "El mensaje no puede estar vacío." }),
});

export const POST: APIRoute = async ({ request }) => {
    try {
        const body = await request.json();
        const parsed = sendEmailSchema.safeParse(body);

        if (!parsed.success) {
            const { errors } = parsed.error;
            return new Response(JSON.stringify({ message: errors.map(e => e.message).join(' ') }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const { email, message } = parsed.data;

        const { data, error } = await resend.emails.send({
            from: 'Portfolio Contact <onboarding@resend.dev>',
            to: [import.meta.env.PERSONAL_EMAIL],
            subject: `Nuevo mensaje de ${email} desde tu portfolio`,
            html: `<p>Has recibido un nuevo mensaje de: <strong>${email}</strong></p><p>Mensaje:</p><p>${message}</p>`,
        });

        if (error) {
            console.error({ error });
            return new Response(JSON.stringify({ message: "Error al enviar el correo: " + error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
        }

        return new Response(JSON.stringify({ message: "Mensaje enviado con éxito" }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : "Ocurrió un error desconocido en el servidor.";
        return new Response(JSON.stringify({ message: "Error interno del servidor: " + errorMessage }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }
};
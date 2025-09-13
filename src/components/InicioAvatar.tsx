import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import profilePic from "@/assets/animoji.webp";

export default function InicioAvatar() {
    return (
        <Avatar className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 text-2xl sm:text-3xl md:text-4xl">
            <AvatarImage src={profilePic.src} alt="Antonio Monreal Diaz" />
            <AvatarFallback>AMD</AvatarFallback>
        </Avatar>
    );
}
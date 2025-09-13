import * as React from "react";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

const EDUCATION = [
    {
        degree: "Summer Camp de Desarrollo Web impulsado por Acciona",
        institution: "IronHack",
        city: "Madrid",
        country: "España",
        time: "2022",
        description:
            "Versión intensiva de 7 días del bootcamp de desarrollo web de Ironhack, con un enfoque práctico en la creación de un videojuego completo desde cero.",
        tecnologies: [
            { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" }
        ]
    },
    {
        degree: "Grado Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)",
        institution: "IES Villablanca",
        city: "Madrid",
        country: "España",
        time: "2022 - 2025",
        description:
            "Formación profesional de 2 años centrada en la creación, implementación y mantenimiento de aplicaciones informáticas para múltiples plataformas: escritorio, web y dispositivos móviles.",
        tecnologies: [
            { name: "Java", url: "https://www.java.com/" },
            { name: "Kotlin", url: "https://kotlinlang.org/" },
            { name: "C#", url: "https://docs.microsoft.com/en-us/dotnet/csharp/" },
            { name: "Python", url: "https://www.python.org/" },
            { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
            { name: "SQL", url: "https://www.mysql.com/" },
            { name: "MongoDB", url: "https://www.mongodb.com/" },
            { name: "Docker", url: "https://www.docker.com/" },
            { name: "SpringBoot", url: "https://spring.io/projects/spring-boot/" },
            { name: "React", url: "https://react.dev/" }
        ]
    },
    {
        degree: "Grado Medio en Sistemas Microinformáticos y Redes (SMR)",
        institution: "IES Villablanca",
        city: "Madrid",
        country: "España",
        time: "2019 - 2022",
        description:
            "Formación profesional de 2 años que te prepara para el montaje, mantenimiento y reparación de equipos informáticos, así como para la administración básica de sistemas operativos y redes.",
        tecnologies: [
            { name: "Windows", url: "https://www.microsoft.com/es-es/windows" },
            { name: "Windows Server", url: "https://www.microsoft.com/es-es/windows-server" },
            { name: "Linux", url: "https://www.linux.org/" },
            { name: "Bash", url: "https://www.gnu.org/software/bash/" },
            { name: "PHP", url: "https://www.php.net/" },
            { name: "MySQL", url: "https://www.mysql.com/" },
            { name: "VirtualBox", url: "https://www.virtualbox.org/" },
            { name: "Cisco", url: "https://www.cisco.com/" }
        ],
    },
];

export function FormacionCarousel() {
    return (
        <Carousel className="w-full max-w-[95vw] sm:max-w-lg md:max-w-xl">
            <CarouselContent>
                {EDUCATION.map((item, index) => (
                    <CarouselItem key={index}>
                        <article className="flex flex-col justify-between bg-white/10 border border-gray-200/20 rounded-lg p-4 md:p-6 shadow-lg backdrop-blur-sm h-full min-h-[400px] sm:min-h-[440px] md:min-h-[500px]">
                            <div className="flex flex-col gap-y-3">
                                <p className="text-xs sm:text-sm font-medium text-gray-400 dark:text-gray-500">{item.time}</p>
                                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white leading-tight">{item.degree}</h3>
                                <h4 className="text-sm sm:text-base font-normal text-gray-600 dark:text-gray-300">{item.institution}, {item.city}, {item.country}</h4>
                                <p className="text-sm sm:text-base font-normal text-gray-500 dark:text-gray-400 leading-relaxed">{item.description}</p>
                            </div>
                            {item.tecnologies && item.tecnologies.length > 0 && (
                                <div className="flex flex-wrap justify-center items-center gap-2 mt-4">
                                    {item.tecnologies.map((tecnology) => (
                                        <a 
                                            key={tecnology.name} 
                                            href={tecnology.url}
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="px-4 py-2 md:px-2 md:py-1 bg-gray-700 rounded-full text-xs sm:text-sm font-medium text-white hover:bg-gray-600 transition-colors text-center inline-block"
                                        >
                                            {tecnology.name}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </article>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
        </Carousel>
    );
}
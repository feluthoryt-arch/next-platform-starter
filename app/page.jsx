export default function Page() {
    return (
        <div className="flex flex-col">
            {/* HERO */}
            <section className="py-20 sm:py-28">
                <h1 className="mb-6">
                    Diseñamos páginas web que convierten.
                </h1>
                <p className="mb-8 text-lg sm:text-xl text-neutral-400 max-w-2xl">
                    Landing pages y sitios web creados por orden, con estructura, velocidad y enfoque en resultados.
                </p>
                <a href="#contact" className="btn btn-lg">
                    Solicitar una página
                </a>
            </section>

            {/* PARA QUIÉN ES */}
            <section className="py-16 sm:py-20 border-t border-neutral-800">
                <h2 className="mb-8">
                    Hecho para negocios que necesitan resultados, no ruido.
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="p-6 bg-neutral-900 rounded">
                        <p className="font-medium">Servicios profesionales</p>
                    </div>
                    <div className="p-6 bg-neutral-900 rounded">
                        <p className="font-medium">Negocios locales</p>
                    </div>
                    <div className="p-6 bg-neutral-900 rounded">
                        <p className="font-medium">Startups</p>
                    </div>
                    <div className="p-6 bg-neutral-900 rounded">
                        <p className="font-medium">Productos digitales</p>
                    </div>
                    <div className="p-6 bg-neutral-900 rounded">
                        <p className="font-medium">Equipos pequeños</p>
                    </div>
                </div>
            </section>

            {/* QUÉ HACEMOS */}
            <section className="py-16 sm:py-20 border-t border-neutral-800">
                <h2 className="mb-12">Qué hacemos</h2>
                <div className="grid sm:grid-cols-2 gap-8">
                    <div>
                        <h3 className="mb-3">Landing Pages</h3>
                        <p className="text-neutral-400">
                            Diseño, estructura y copy enfocados en conversión.
                        </p>
                    </div>
                    <div>
                        <h3 className="mb-3">Sitios Web</h3>
                        <p className="text-neutral-400">
                            Páginas corporativas claras y profesionales.
                        </p>
                    </div>
                    <div>
                        <h3 className="mb-3">Páginas de producto</h3>
                        <p className="text-neutral-400">
                            Presentaciones efectivas para tu oferta.
                        </p>
                    </div>
                    <div>
                        <h3 className="mb-3">Páginas para campañas</h3>
                        <p className="text-neutral-400">
                            Optimizadas para publicidad y conversión directa.
                        </p>
                    </div>
                </div>
            </section>

            {/* CÓMO FUNCIONA */}
            <section className="py-16 sm:py-20 border-t border-neutral-800">
                <h2 className="mb-12">Cómo funciona</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="flex flex-col gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-lg">
                            1
                        </div>
                        <p className="font-medium">Nos dices qué necesitas</p>
                    </div>
                    <div className="flex flex-col gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-lg">
                            2
                        </div>
                        <p className="font-medium">Definimos estructura y objetivo</p>
                    </div>
                    <div className="flex flex-col gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-lg">
                            3
                        </div>
                        <p className="font-medium">Diseñamos y desarrollamos</p>
                    </div>
                    <div className="flex flex-col gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-lg">
                            4
                        </div>
                        <p className="font-medium">Entregamos listo para publicar</p>
                    </div>
                </div>
                <div className="space-y-2 text-neutral-400">
                    <p>Sin reuniones infinitas.</p>
                    <p>Sin procesos confusos.</p>
                </div>
            </section>

            {/* POR QUÉ AXIS STUDIO */}
            <section className="py-16 sm:py-20 border-t border-neutral-800">
                <h2 className="mb-8">Por qué Axis Studio</h2>
                <div className="grid sm:grid-cols-2 gap-6">
                    <div className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2.5 shrink-0"></div>
                        <div>
                            <p className="font-medium mb-1">Sistema probado</p>
                            <p className="text-sm text-neutral-400">Método claro que funciona</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2.5 shrink-0"></div>
                        <div>
                            <p className="font-medium mb-1">Entregas rápidas</p>
                            <p className="text-sm text-neutral-400">Sin demoras innecesarias</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2.5 shrink-0"></div>
                        <div>
                            <p className="font-medium mb-1">Diseño limpio</p>
                            <p className="text-sm text-neutral-400">Profesional y efectivo</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2.5 shrink-0"></div>
                        <div>
                            <p className="font-medium mb-1">Comunicación directa</p>
                            <p className="text-sm text-neutral-400">Sin vueltas ni ruido</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2.5 shrink-0"></div>
                        <div>
                            <p className="font-medium mb-1">Sin agencias infladas</p>
                            <p className="text-sm text-neutral-400">Estudio enfocado en resultados</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA FINAL */}
            <section className="py-16 sm:py-20 border-t border-neutral-800" id="contact">
                <div className="max-w-2xl">
                    <h2 className="mb-6">
                        ¿Necesitas una página web clara y efectiva?
                    </h2>
                    <p className="mb-8 text-lg text-neutral-400">
                        Cuéntanos qué necesitas y te respondemos con una propuesta directa.
                    </p>
                    <a href="mailto:hello@axisstudio.com" className="btn btn-lg">
                        Solicitar una página
                    </a>
                </div>
            </section>
        </div>
    );
}

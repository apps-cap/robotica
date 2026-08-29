"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
    Bot,
    LayoutDashboard,
    Users,
    ClipboardCheck,
    Target,
    BrainCircuit,
    BarChart3,
    Trophy,
    ShieldCheck,
    UserCog,
    Menu,
    X,
} from "lucide-react";
import LogoutButton from "@/components/LogoutButton";

const ICONS = {
    "/dashboard": LayoutDashboard,
    "/alumnos": Users,
    "/asistencia": ClipboardCheck,
    "/retos": Target,
    "/habilidades": BrainCircuit,
    "/estadisticas": BarChart3,
    "/seleccion": Trophy,
    "/equipos": ShieldCheck,
    "/usuarios": UserCog,
};

export default function Nav({ user }) {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    if (!user) return null;

    const links = [
        { href: "/dashboard", label: "Panel" },
        { href: "/alumnos", label: "Alumnos" },
        { href: "/asistencia", label: "Asistencia" },
        { href: "/retos", label: "Retos" },
        { href: "/habilidades", label: "Habilidades" },
        { href: "/estadisticas", label: "Estadísticas" },
        { href: "/seleccion", label: "Selección" },
        { href: "/equipos", label: "Equipos" },
    ];

    if (user.isAdmin) {
        links.push({ href: "/usuarios", label: "Usuarios" });
    }

    return (
        <>
            <div className="mobile-topbar">
                <span className="brand">
                    <Bot size={20} /> Taller de Robótica
                </span>
                <button className="icon-btn" onClick={() => setOpen(true)} aria-label="Abrir menú">
                    <Menu size={20} />
                </button>
            </div>

            {open && <div className="sidebar-overlay" onClick={() => setOpen(false)} />}

            <aside className={`sidebar ${open ? "open" : ""}`}>
                <div className="sidebar-brand">
                    <span className="brand-mark">
                        <Bot size={20} />
                    </span>
                    <div>
                        <div className="brand-title">Taller de Robótica</div>
                        <div className="brand-sub">CICLO 2026-2027</div>
                    </div>
                    <button className="icon-btn sidebar-close" onClick={() => setOpen(false)} aria-label="Cerrar menú">
                        <X size={18} />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {links.map((l) => {
                        const Icon = ICONS[l.href] ?? LayoutDashboard;
                        const active = pathname === l.href || pathname?.startsWith(`${l.href}/`);
                        return (
                            <Link
                                key={l.href}
                                href={l.href}
                                className={`sidebar-link ${active ? "active" : ""}`}
                                onClick={() => setOpen(false)}
                            >
                                <Icon />
                                {l.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="sidebar-footer">
                    <div className="user-chip">
                        <span className="user-avatar">{(user.name || "?").charAt(0).toUpperCase()}</span>
                        <div>
                            <div className="user-name">{user.name}</div>
                            <div className="user-role">{user.isAdmin ? "Admin" : user.grado}</div>
                        </div>
                    </div>
                    <LogoutButton />
                </div>
            </aside>
        </>
    );
}

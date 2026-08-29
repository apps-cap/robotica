"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function TrendChart({ data, domain = [0, 20] }) {
    if (data.length < 2) {
        return <p className="empty-state">Se necesitan al menos 2 evaluaciones para ver una tendencia.</p>;
    }

    return (
        <ResponsiveContainer width="100%" height={260}>
            <LineChart data={data} margin={{ left: 10, right: 20, top: 10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="fecha" stroke="#7c8aa5" tick={{ fontSize: 12 }} />
                <YAxis domain={domain} stroke="#7c8aa5" />
                <Tooltip
                    contentStyle={{ background: "#0d1424", border: "1px solid rgba(34,211,238,0.25)", borderRadius: "0.6rem" }}
                    labelStyle={{ color: "#e8eefb" }}
                />
                <Line type="monotone" dataKey="puntaje" name="Puntaje" stroke="#a855f7" strokeWidth={2.5} dot={{ r: 4, fill: "#22d3ee", strokeWidth: 0 }} />
            </LineChart>
        </ResponsiveContainer>
    );
}

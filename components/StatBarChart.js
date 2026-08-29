"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function StatBarChart({ data, domain = [0, 4], barColor = "#22d3ee", valueSuffix = "", emptyMessage = "Aún no hay datos suficientes para graficar." }) {
    if (!data.length) {
        return <p className="empty-state">{emptyMessage}</p>;
    }

    return (
        <ResponsiveContainer width="100%" height={Math.max(200, data.length * 50)}>
            <BarChart data={data} layout="vertical" margin={{ left: 20, right: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis type="number" domain={domain} stroke="#7c8aa5" />
                <YAxis type="category" dataKey="nombre" width={220} stroke="#7c8aa5" tick={{ fontSize: 12 }} />
                <Tooltip
                    contentStyle={{ background: "#0d1424", border: "1px solid rgba(34,211,238,0.25)", borderRadius: "0.6rem" }}
                    labelStyle={{ color: "#e8eefb" }}
                    formatter={(value) => [`${value}${valueSuffix}`, "Promedio"]}
                />
                <Bar dataKey="promedio" fill={barColor} radius={[0, 6, 6, 0]} />
            </BarChart>
        </ResponsiveContainer>
    );
}

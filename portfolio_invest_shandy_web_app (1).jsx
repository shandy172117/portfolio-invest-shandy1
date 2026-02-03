import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function PortfolioApp() {
  const formatIDR = (num) => new Intl.NumberFormat("id-ID").format(num);
  const [rows, setRows] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("portfolioRows");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  const [form, setForm] = useState({ date: "", btc: 0, xaut: 0, usdt: 0, note: "" });

  const addRow = () => {
    const newRows = [...rows, form];
    setRows(newRows);
    localStorage.setItem("portfolioRows", JSON.stringify(newRows));
    setForm({ date: "", btc: 0, xaut: 0, usdt: 0, note: "" });
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("portfolioRows", JSON.stringify(rows));
    }
  }, [rows]);

  const totals = rows.reduce(
    (acc, r) => {
      acc.btc += Number(r.btc);
      acc.xaut += Number(r.xaut);
      acc.usdt += Number(r.usdt);
      return acc;
    },
    { btc: 0, xaut: 0, usdt: 0 }
  );

  const pieData = [
    { name: "Bitcoin", value: totals.btc, color: "#f97316" }, // Orange
    { name: "XAUT", value: totals.xaut, color: "#facc15" },   // Yellow
    { name: "USDT", value: totals.usdt, color: "#22c55e" }    // Green
  ];

  const barData = [
    { name: "Bitcoin", value: totals.btc, color: "#f97316" },
    { name: "XAUT", value: totals.xaut, color: "#facc15" },
    { name: "USDT", value: totals.usdt, color: "#22c55e" }
  ];

  return (
    <div className="p-6 grid grid-cols-1 gap-6">
      <h1 className="text-2xl font-bold">Portfolio Invest Shandy</h1>

      <Card>
        <CardContent className="grid grid-cols-5 gap-3 p-4">
          <Input placeholder="Tanggal" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
          <Input placeholder="Bitcoin" type="number" value={form.btc} onChange={e => setForm({ ...form, btc: e.target.value })} />
          <Input placeholder="XAUT" type="number" value={form.xaut} onChange={e => setForm({ ...form, xaut: e.target.value })} />
          <Input placeholder="USDT" type="number" value={form.usdt} onChange={e => setForm({ ...form, usdt: e.target.value })} />
          <Input placeholder="Keterangan" value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} />
          <Button onClick={addRow} className="col-span-5">Tambah Data</Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th>Tanggal</th>
                <th>BTC</th>
                <th>XAUT</th>
                <th>USDT</th>
                <th>Ket.</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b">
                  <td>{r.date}</td>
                  <td>{formatIDR(r.btc)}</td>
                  <td>{formatIDR(r.xaut)}</td>
                  <td>{formatIDR(r.usdt)}</td>
                  <td>{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="h-64">
            <h2 className="font-semibold mb-2">Persentase Portofolio</h2>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} dataKey="value" label>
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatIDR(value)} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="h-64">
            <h2 className="font-semibold mb-2">Total Aset</h2>
            <p className="text-sm text-muted-foreground mb-2">Total: {formatIDR(totals.btc + totals.xaut + totals.usdt)}</p>
            <ResponsiveContainer>
              <BarChart data={barData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => formatIDR(value)} />
                <Bar dataKey="value">
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

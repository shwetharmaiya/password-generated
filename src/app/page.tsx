"use client";

import { useState } from "react";

type Strength = "Weak" | "Medium" | "Strong";

export default function Home() {
  const [length, setLength] = useState(12);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(false);

  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState<Strength>("Weak");

  const generatePassword = () => {
    let chars = "";
    if (upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (numbers) chars += "0123456789";
    if (symbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    if (!chars) return;

    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars[Math.floor(Math.random() * chars.length)];
    }

    setPassword(result);
    setStrength(calculateStrength(result));
  };

  const calculateStrength = (pwd: string): Strength => {
    let score = 0;
    if (pwd.length >= 12) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[a-z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 2) return "Weak";
    if (score <= 4) return "Medium";
    return "Strong";
  };

  const strengthColor = {
    Weak: "bg-red-600",
    Medium: "bg-yellow-600",
    Strong: "bg-green-600",
  }[strength];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-4">
      
      {/* TITLE */}
      <h1 className="text-3xl font-bold text-center">
        Password Generator
      </h1>

      {/* GENERATOR BOX */}
      <div className="w-full max-w-md bg-slate-800 rounded-xl p-6 space-y-4 shadow-lg">
        
        {/* Length */}
        <div>
          <label className="block mb-1">Length: {length}</label>
          <input
            type="range"
            min={6}
            max={32}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Options */}
        <div className="space-y-2">
          <Checkbox label="Include Uppercase" checked={upper} onChange={setUpper} />
          <Checkbox label="Include Lowercase" checked={lower} onChange={setLower} />
          <Checkbox label="Include Numbers" checked={numbers} onChange={setNumbers} />
          <Checkbox label="Include Symbols" checked={symbols} onChange={setSymbols} />
        </div>

        {/* Button */}
        <button
          onClick={generatePassword}
          className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-semibold"
        >
          Generate Password
        </button>

        {/* Output */}
        {password && (
          <>
            <div className="bg-slate-900 p-3 rounded break-all text-center">
              {password}
            </div>

            <div className={`text-center py-1 rounded ${strengthColor}`}>
              Strength: {strength}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

/* Reusable checkbox component */
function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onChange(!checked)}
        className="accent-blue-600"
      />
      {label}
    </label>
  );
}

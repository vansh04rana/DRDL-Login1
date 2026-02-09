import React, { useMemo, useState } from "react";

const DIRECTORATES = [
  { key: "DIT", label: "DIT", sub: ["Admin", "Cyber Cell", "IT Support", "Network"] },
  { key: "DOMS", label: "DOMS", sub: ["Stores", "Logistics", "Transport", "Procurement"] },
  { key: "DOMR", label: "DOMR", sub: ["Research-1", "Research-2", "Labs", "Testing"] },
];

const onlyLetters = (v) => v.replace(/[^a-zA-Z\s]/g, "");
const onlyLettersNoSpace = (v) => v.replace(/[^a-zA-Z]/g, "");
const onlyDigits = (v) => v.replace(/\D/g, "");

function calcAgeFromDob(dobStr) {
  if (!dobStr) return "";
  const dob = new Date(dobStr);
  if (Number.isNaN(dob.getTime())) return "";
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
  return age >= 0 ? String(age) : "";
}

function Field({ label, required, children }) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-slate-200">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 placeholder:text-slate-400 outline-none ring-0 focus:border-white/20 focus:bg-white/10";

const selectCls =
  "w-full rounded-xl border border-white/10 bg-[#0f172a] px-4 py-3 text-slate-100 outline-none focus:border-white/20";

export default function App() {
  const [mode, setMode] = useState("signup"); // signup | login

  const [signup, setSignup] = useState({
    name: "",
    username: "",
    dob: "",
    mobile: "",
    password: "",
    directorate: "",
    subdirectorate: "",
  });

  const [login, setLogin] = useState({
    username: "",
    password: "",
  });

  const subs = useMemo(() => {
    const found = DIRECTORATES.find((d) => d.key === signup.directorate);
    return found?.sub ?? [];
  }, [signup.directorate]);

  const age = useMemo(() => calcAgeFromDob(signup.dob), [signup.dob]);

  const [errors, setErrors] = useState({});

  function validateSignup() {
    const e = {};
    if (!signup.name.trim()) e.name = "Required";
    if (!signup.username.trim()) e.username = "Required";
    if (!signup.dob) e.dob = "Required";
    if (!signup.mobile || signup.mobile.length !== 10) e.mobile = "Enter 10 digit mobile";
    if (!signup.password || signup.password.length < 6) e.password = "Min 6 characters";
    if (!signup.directorate) e.directorate = "Required";
    if (!signup.subdirectorate) e.subdirectorate = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function validateLogin() {
    const e = {};
    if (!login.username.trim()) e.loginUsername = "Required";
    if (!login.password) e.loginPassword = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submitSignup(e) {
  e.preventDefault();
  if (!validateSignup()) return;

  const payload = { ...signup, age: Number(age) };

  const res = await fetch("http://localhost:8080/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const msg = await res.text();
  if (!res.ok) {
    alert("Signup failed: " + msg);
    return;
  }
  alert(msg);
}


  async function submitLogin(e) {
  e.preventDefault();
  if (!validateLogin()) return;

  const res = await fetch("http://localhost:8080/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(login),
  });

  const msg = await res.text();
  if (!res.ok) {
    alert("Login failed: " + msg);
    return;
  }
  alert(msg);
}


  return (
    <div className="min-h-screen bg-[#0B1220] text-white">
      {/* Top Bar (no logo block) */}
      <header className="border-b border-white/10 bg-[#0B1220]/80 backdrop-blur">
        <div className="flex items-center justify-between max-w-6xl px-6 py-4 mx-auto">
          <div className="leading-tight">
            <div className="text-sm text-slate-300">DRDL</div>
            <div className="text-base font-semibold tracking-wide">Secure Access Portal</div>
          </div>
          <div className="text-sm text-slate-300">Internal Use Only</div>
        </div>
      </header>

      <main className="max-w-6xl px-6 py-10 mx-auto">
        {/* Title */}
        <div className="flex items-end justify-between gap-4 mb-6">
          <div className="w-full text-center">
  <h1 className="text-3xl font-semibold tracking-tight">
    {mode === "signup" ? "DRDL Signup" : "DRDL Login"}
  </h1>
</div>


          {/* Tabs */}
          <div className="flex p-1 rounded-2xl bg-white/5 ring-1 ring-white/10">
            <button
              onClick={() => setMode("signup")}
              className={`rounded-2xl px-5 py-2 text-sm font-medium transition ${
                mode === "signup" ? "bg-white text-slate-900" : "text-slate-200 hover:bg-white/5"
              }`}
            >
              Sign Up
            </button>
            <button
              onClick={() => setMode("login")}
              className={`rounded-2xl px-5 py-2 text-sm font-medium transition ${
                mode === "login" ? "bg-white text-slate-900" : "text-slate-200 hover:bg-white/5"
              }`}
            >
              Login
            </button>
          </div>
        </div>

        {/* Card */}
        <div className="p-6 rounded-3xl bg-white/5 ring-1 ring-white/10">
          {mode === "signup" ? (
            <form onSubmit={submitSignup} className="space-y-6">
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Name" required>
                  <input
                    className={inputCls}
                    placeholder="Full name"
                    value={signup.name}
                    onChange={(e) =>
                      setSignup((s) => ({ ...s, name: onlyLetters(e.target.value) }))
                    }
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-300">{errors.name}</p>}
                </Field>

                <Field label="Username" required>
                  <input
                    className={inputCls}
                    placeholder="Username"
                    value={signup.username}
                    onChange={(e) =>
                      setSignup((s) => ({
                        ...s,
                        username: onlyLettersNoSpace(e.target.value),
                      }))
                    }
                  />
                  {errors.username && (
                    <p className="mt-1 text-xs text-red-300">{errors.username}</p>
                  )}
                </Field>

                <Field label="Date of Birth" required>
                  <input
                    className={inputCls}
                    type="date"
                    value={signup.dob}
                    onChange={(e) => setSignup((s) => ({ ...s, dob: e.target.value }))}
                  />
                  {errors.dob && <p className="mt-1 text-xs text-red-300">{errors.dob}</p>}
                </Field>

                <Field label="Age (auto)" required={false}>
                  <input className={inputCls} value={age} readOnly placeholder="Auto" />
                </Field>

                <Field label="Mobile Number" required>
                  <input
                    className={inputCls}
                    inputMode="numeric"
                    placeholder="10-digit mobile"
                    value={signup.mobile}
                    onChange={(e) =>
                      setSignup((s) => ({
                        ...s,
                        mobile: onlyDigits(e.target.value).slice(0, 10),
                      }))
                    }
                  />
                  {errors.mobile && <p className="mt-1 text-xs text-red-300">{errors.mobile}</p>}
                </Field>

                <Field label="Password" required>
                  <input
                    className={inputCls}
                    type="password"
                    placeholder="Minimum 6 characters"
                    value={signup.password}
                    onChange={(e) => setSignup((s) => ({ ...s, password: e.target.value }))}
                  />
                  {errors.password && (
                    <p className="mt-1 text-xs text-red-300">{errors.password}</p>
                  )}
                </Field>

                <Field label="Directorate" required>
                  <select
                    className={selectCls}
                    value={signup.directorate}
                    onChange={(e) =>
                      setSignup((s) => ({
                        ...s,
                        directorate: e.target.value,
                        subdirectorate: "",
                      }))
                    }
                  >
                    <option value="">Select directorate</option>
                    {DIRECTORATES.map((d) => (
                      <option key={d.key} value={d.key}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                  {errors.directorate && (
                    <p className="mt-1 text-xs text-red-300">{errors.directorate}</p>
                  )}
                </Field>

                <Field label="Subdirectorate" required>
                  <select
                    className={selectCls}
                    value={signup.subdirectorate}
                    onChange={(e) =>
                      setSignup((s) => ({ ...s, subdirectorate: e.target.value }))
                    }
                    disabled={!signup.directorate}
                  >
                    <option value="">
                      {signup.directorate ? "Select subdirectorate" : "Select directorate first"}
                    </option>
                    {subs.map((x) => (
                      <option key={x} value={x}>
                        {x}
                      </option>
                    ))}
                  </select>
                  {errors.subdirectorate && (
                    <p className="mt-1 text-xs text-red-300">{errors.subdirectorate}</p>
                  )}
                </Field>
              </div>

              <div className="flex items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Fields marked <span className="text-red-300">*</span> are mandatory.
                </p>
                <button
                  type="submit"
                  className="px-8 py-3 text-sm font-semibold bg-white rounded-2xl text-slate-900 hover:bg-slate-100"
                >
                  Register
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={submitLogin} className="space-y-6">
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Username" required>
                  <input
                    className={inputCls}
                    placeholder="Username"
                    value={login.username}
                    onChange={(e) =>
                      setLogin((s) => ({
                        ...s,
                        username: onlyLettersNoSpace(e.target.value),
                      }))
                    }
                  />
                  {errors.loginUsername && (
                    <p className="mt-1 text-xs text-red-300">{errors.loginUsername}</p>
                  )}
                </Field>

                <Field label="Password" required>
                  <input
                    className={inputCls}
                    type="password"
                    placeholder="Password"
                    value={login.password}
                    onChange={(e) => setLogin((s) => ({ ...s, password: e.target.value }))}
                  />
                  {errors.loginPassword && (
                    <p className="mt-1 text-xs text-red-300">{errors.loginPassword}</p>
                  )}
                </Field>
              </div>

              <div className="flex items-center justify-end">
                <button
                  type="submit"
                  className="px-8 py-3 text-sm font-semibold bg-white rounded-2xl text-slate-900 hover:bg-slate-100"
                >
                  Login
                </button>
              </div>
            </form>
          )}
        </div>

        <footer className="mt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} DRDL • Internal Portal
        </footer>
      </main>
    </div>
  );
}

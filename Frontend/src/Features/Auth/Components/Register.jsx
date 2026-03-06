import { useState, useRef } from "react";
import { gsap } from "gsap";
import Field from "./Field";

const Register = () => {
    const [loading, setLoading] = useState(false);
    const btnRef = useRef();
    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        gsap.fromTo(btnRef.current,
            { scale: 1 },
            {
                scale: 0.95, duration: 0.1, yoyo: true, repeat: 1,
                onComplete: () => setTimeout(() => setLoading(false), 1800)
            }
        );
    };
    return (
        <form onSubmit={handleSubmit} className="space-y-3.5">
            <Field type="text" placeholder="Full Name" icon="👤" delay={0} />
            <Field type="email" placeholder="Email Address" icon="✉️" delay={0.05} />
            <Field type="username" placeholder="Username" icon="✉️" delay={0.05} />
            <Field type="password" placeholder="Password" icon="🔒" delay={0.10} />
            <Field type="password" placeholder="Confirm Password" icon="🛡️" delay={0.15} />


            <label className="flex items-start gap-2.5 cursor-pointer mt-1">
                <input type="checkbox" className="mt-0.5 w-4 h-4" style={{ accentColor: "var(--color-primary)" }} />
                <span className="text-[12px] leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
                    I agree to the{" "}
                    <span className="cursor-pointer transition-colors" style={{ color: "var(--color-primary-light)" }}>Terms</span>
                    {" & "}
                    <span className="cursor-pointer transition-colors" style={{ color: "var(--color-primary-light)" }}>Privacy Policy</span>
                </span>
            </label>

            {/* CTA button */}
            <button
                ref={btnRef}
                type="submit"
                disabled={loading}
                className="relative w-full mt-1 py-4 rounded-2xl font-bold text-white text-sm
                overflow-hidden transition-transform duration-150
                hover:scale-[1.015] active:scale-[0.985]
                disabled:opacity-60 disabled:cursor-not-allowed"
                style={{
                    background: "var(--gradient-btn)",
                    backgroundSize: "200% 100%",
                    boxShadow: "0 8px 40px var(--color-primary-dim), 0 2px 8px rgba(0,0,0,0.4)",
                    animation: loading ? "none" : "btnGradient 4s ease infinite",
                }}
            >
                {/* shimmer overlay */}
                <div className="absolute inset-0 pointer-events-none"
                    style={{
                        background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.13) 50%, transparent 100%)",
                        backgroundSize: "200% 100%",
                        animation: "shimmer 2.5s infinite",
                    }} />
                {loading ? (
                    <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4" />
                            <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Processing...
                    </span>
                ) : (
                    <span className="flex items-center justify-center gap-2">
                        Create Account
                        <span style={{ fontSize: "1rem" }}>→</span>
                    </span>
                )}
            </button>
        </form>
    );
};

export default Register;

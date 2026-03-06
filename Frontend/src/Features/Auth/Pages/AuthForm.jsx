import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import Login from "../Components/Login";
import Register from "../Components/Register";

/* ─── Floating music note ────────────────────────────────────── */
const Note = ({ style, char }) => (
    <span
        className="absolute select-none pointer-events-none animate-float"
        style={{ fontSize: "1.4rem", opacity: 0.18, color: "#c4b5fd", ...style }}
    >
        {char}
    </span>
);



/* ─── Main component ─────────────────────────────────────────── */
export default function AuthForm() {
    const [mode, setMode] = useState("login");

    const leftRef = useRef();
    const rightRef = useRef();
    const headRef = useRef();
    const subRef = useRef();
    const blob1Ref = useRef();
    const blob2Ref = useRef();
    const blob3Ref = useRef();
    const tabLineRef = useRef();

    /* — initial entrance — */
    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        tl.fromTo(leftRef.current,
            { opacity: 0, x: -60 },
            { opacity: 1, x: 0, duration: 1 }
        )
            .fromTo(rightRef.current,
                { opacity: 0, x: 60 },
                { opacity: 1, x: 0, duration: 1 },
                "<0.1"
            )
            .fromTo([headRef.current, subRef.current],
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.6, stagger: 0.15 },
                "-=0.5"
            );

        /* blob drift */
        gsap.to(blob1Ref.current, { x: 30, y: -40, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(blob2Ref.current, { x: -25, y: 35, duration: 9, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.5 });
        gsap.to(blob3Ref.current, { x: 20, y: 30, duration: 6, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 3 });
    }, []);

    /* — tab switch — */
    const switchMode = (next) => {
        if (next === mode) return;
        gsap.fromTo(headRef.current,
            { opacity: 0, y: -10 },
            { opacity: 1, y: 0, duration: 0.45, ease: "expo.out" }
        );
        setMode(next);
    };

    /* — mouse parallax on left panel — */
    const handleMouseMove = (e) => {
        const { left, top, width, height } = leftRef.current.getBoundingClientRect();
        const rx = ((e.clientX - left) / width - 0.5) * 18;
        const ry = ((e.clientY - top) / height - 0.5) * 18;
        gsap.to(leftRef.current.querySelector(".parallax-inner"), {
            rotationY: rx, rotationX: -ry,
            transformPerspective: 900,
            duration: 0.7, ease: "power2.out"
        });
    };
    const handleMouseLeave = () => {
        gsap.to(leftRef.current.querySelector(".parallax-inner"), {
            rotationY: 0, rotationX: 0,
            duration: 1, ease: "elastic.out(1, 0.5)"
        });
    };

    const notes = [
        { char: "♪", style: { top: "12%", left: "14%" } },
        { char: "♫", style: { top: "28%", right: "10%" } },
        { char: "♩", style: { bottom: "18%", left: "20%" } },
        { char: "♬", style: { bottom: "30%", right: "8%" } },
        { char: "♪", style: { top: "55%", left: "8%" } },
        { char: "𝄞", style: { top: "70%", right: "18%" } },
    ];

    return (
        <div className="flex min-h-screen w-full overflow-hidden"
            style={{ background: "var(--color-bg)", fontFamily: "'Inter', sans-serif" }}>

            {/* ── LEFT VISUAL PANEL ───────────────────── */}
            <div
                ref={leftRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="hidden lg:flex relative w-[48%] flex-col items-center justify-center overflow-hidden"
                style={{
                    background: "linear-gradient(135deg, var(--color-bg-panel) 0%, var(--color-bg) 100%)",
                }}
            >
                {/* aurora blobs */}
                <div ref={blob1Ref} className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-[10%] left-[15%] w-[380px] h-[380px] rounded-full"
                        style={{ background: "radial-gradient(circle, var(--color-primary-dim) 0%, transparent 65%)", filter: "blur(55px)" }} />
                </div>
                <div ref={blob2Ref} className="absolute inset-0 pointer-events-none">
                    <div className="absolute bottom-[15%] right-[10%] w-[340px] h-[340px] rounded-full"
                        style={{ background: "radial-gradient(circle, var(--color-secondary-dim) 0%, transparent 65%)", filter: "blur(60px)" }} />
                </div>
                <div ref={blob3Ref} className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-[50%] left-[35%] w-[260px] h-[260px] rounded-full"
                        style={{ background: "radial-gradient(circle, var(--color-accent-dim) 0%, transparent 65%)", filter: "blur(45px)" }} />
                </div>

                {/* floating notes */}
                {notes.map((n, i) => <Note key={i} {...n} />)}

                {/* vertical separator line */}
                <div className="absolute right-0 top-0 h-full w-px"
                    style={{ background: "linear-gradient(to bottom, transparent, var(--color-primary-dim), transparent)" }} />

                {/* parallax content */}
                <div className="parallax-inner relative z-10 flex flex-col items-center text-center px-12 select-none">
                    {/* big logo ring */}
                    <div className="relative mb-8">
                        <div className="w-28 h-28 rounded-full flex items-center justify-center text-5xl relative z-10"
                            style={{
                                background: "linear-gradient(135deg, var(--color-primary-dim), var(--color-secondary-dim))",
                                border: "1.5px solid var(--color-primary)",
                                boxShadow: "0 0 60px var(--color-primary-dim), inset 0 0 30px var(--color-primary-dim)",
                            }}>
                            🎵
                        </div>
                        {/* orbit ring */}
                        <div className="absolute inset-0 rounded-full" style={{
                            border: "1px dashed var(--color-primary)",
                            animation: "orbitSpin 12s linear infinite",
                            transform: "scale(1.4)",
                        }} />
                        {/* orbit dot */}
                        <div className="absolute w-3 h-3 rounded-full" style={{
                            background: "radial-gradient(circle, var(--color-primary-light), var(--color-primary))",
                            boxShadow: "0 0 12px var(--color-primary)",
                            top: "50%", left: "50%",
                            transformOrigin: "0 0",
                            animation: "orbitDot 12s linear infinite",
                        }} />
                    </div>

                    <h1 className="text-4xl font-black text-white mb-3 tracking-tight leading-none">
                        Moodify
                    </h1>
                    <p className="text-sm leading-relaxed max-w-[260px]" style={{ color: "var(--color-primary-glow)", opacity: 0.7 }}>
                        Music that moves with your emotions. Discover, vibe, and connect.
                    </p>

                    {/* stat pills */}
                    <div className="flex gap-4 mt-10">
                        {[["12M+", "Tracks"], ["4.9★", "Rating"], ["180+", "Countries"]].map(([n, l]) => (
                            <div key={l} className="flex flex-col items-center px-4 py-3 rounded-2xl"
                                style={{
                                    background: "rgba(255,255,255,0.04)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                }}>
                                <span className="text-white font-bold text-sm">{n}</span>
                                <span className="text-gray-500 text-[10px] mt-0.5">{l}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── RIGHT FORM PANEL ────────────────────── */}
            <div
                ref={rightRef}
                className="flex flex-1 items-center justify-center px-6 py-10 relative"
                style={{ background: "rgba(255,255,255,0.015)" }}
            >
                {/* subtle right-side glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
                    style={{ background: "radial-gradient(circle, var(--color-primary-dim) 0%, transparent 60%)" }} />

                <div className="w-full max-w-[400px] relative z-10">

                    {/* mobile brand */}
                    <div className="flex lg:hidden items-center gap-2 mb-8">
                        <span className="text-2xl">🎵</span>
                        <span className="text-white font-bold text-xl tracking-tight">Moodify</span>
                    </div>

                    {/* heading */}
                    <div ref={headRef} className="mb-8">
                        <h2 className="text-[2rem] font-black text-white leading-tight">
                            {mode === "login" ? (
                                <><span className="text-transparent bg-clip-text"
                                    style={{ backgroundImage: "var(--gradient-text)" }}>Welcome</span> back</>
                            ) : (
                                <><span className="text-transparent bg-clip-text"
                                    style={{ backgroundImage: "var(--gradient-text)" }}>Start</span> your journey</>
                            )}
                        </h2>
                        <p ref={subRef} className="text-gray-500 text-sm mt-1.5">
                            {mode === "login"
                                ? "Sign in and let the music match your mood."
                                : "Join millions discovering music through emotion."}
                        </p>
                    </div>

                    {/* Fields */}
                    {mode === "login" ? <Login /> : <Register />}
                    {/* divider */}
                    <div className="flex items-center my-5">
                        <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.07)" }} />
                        <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.07)" }} />
                    </div>

                    {/* bottom hint */}
                    <p className="text-center text-base text-gray-600 mt-7">
                        {mode === "login" ? "New here? " : "Already a member? "}
                        <span onClick={() => switchMode(mode === "login" ? "register" : "login")}
                            className="cursor-pointer font-semibold transition-colors duration-200 text-base"
                            style={{ color: "var(--color-primary)" }}
                            onMouseEnter={(e) => e.target.style.color = "var(--color-primary-light)"}
                            onMouseLeave={(e) => e.target.style.color = "var(--color-primary)"}>
                            {mode === "login" ? "Create an account" : "Sign in"}
                        </span>
                    </p>
                </div>
            </div>

            {/* ── Global keyframes ────────────────────── */}

        </div>
    );
}
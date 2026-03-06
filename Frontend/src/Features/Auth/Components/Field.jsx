import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const Field = ({ type, placeholder, icon, delay = 0 }) => {
    const [focused, setFocused] = useState(false);
    const [val, setVal] = useState("");
    const wrapRef = useRef();

    useEffect(() => {
        gsap.fromTo(
            wrapRef.current,
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.5, ease: "expo.out", delay }
        );
    }, []);

    return (
        <div ref={wrapRef} className="relative group">
            {/* animated gradient border */}
            <div
                className="absolute -inset-[1.5px] rounded-2xl transition-opacity duration-300"
                style={{
                    background: "var(--gradient-border)",
                    backgroundSize: "300% 300%",
                    animation: focused ? "borderSpin 3s linear infinite" : "none",
                    opacity: focused ? 1 : 0,
                    borderRadius: "0.9rem",
                }}
            />
            <div className="relative flex items-center rounded-2xl overflow-hidden"
                style={{
                    background: focused ? "var(--color-bg-focused)" : "var(--color-bg-input)",
                    border: focused ? "none" : "1.5px solid var(--color-border)",
                    transition: "background 0.3s",
                }}
            >
                <span className="pl-4 pr-1 text-base shrink-0"
                    style={{ color: focused || val ? "var(--color-primary-light)" : "var(--color-text-faint)", transition: "color 0.3s" }}>
                    {icon}
                </span>
                {/* floating label */}
                <div className="relative flex-1 h-[52px]">
                    <label
                        className="absolute left-2 pointer-events-none font-medium transition-all duration-300"
                        style={{
                            top: focused || val ? "6px" : "50%",
                            transform: focused || val ? "translateY(0)" : "translateY(-50%)",
                            fontSize: focused || val ? "10px" : "13px",
                            letterSpacing: focused || val ? "0.12em" : "0",
                            textTransform: focused || val ? "uppercase" : "none",
                            color: focused ? "var(--color-primary-light)" : "var(--color-text-muted)",
                        }}
                    >
                        {placeholder}
                    </label>
                    <input
                        type={type}
                        value={val}
                        onChange={(e) => setVal(e.target.value)}
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        className="absolute inset-0 w-full bg-transparent text-white text-sm outline-none px-2"
                        style={{ paddingTop: focused || val ? "20px" : "0" }}
                    />
                </div>
            </div>
        </div>
    );
};

export default Field;

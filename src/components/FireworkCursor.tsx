/* eslint-disable */
// Firework Cursor — Originkit (adapted for Vite/React + threejs-components@0.0.30)

"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { useCanHover, useReducedMotion } from "../hooks/useMediaQuery";

export type FireworkCursorProps = {
    label?: boolean;
    labelText?: string;
    labelColor?: string;
    labelFont?: React.CSSProperties;
    density?: number;
    color?: string;
    colors?: string[];
    size?: number;
    lifetime?: number;
    bloomStrength?: number;
    hideNativeCursor?: boolean;
    style?: React.CSSProperties;
    className?: string;
};

const DEFAULT_LABEL_FONT: React.CSSProperties = {
    fontSize: "48px",
    fontWeight: 600,
};

const DEFAULTS = {
    label: false,
    labelText: "HOVER AROUND",
    labelColor: "#FFFFFF",
    density: 45,
    color: "#22D3EE",
    size: 1.2,
    lifetime: 2,
    bloomStrength: 45,
    hideNativeCursor: false,
};

const particlesFor = (density: number) =>
    Math.max(10, Math.min(100, density)) * 1000;

const DEFAULT_COLORS = ["#3B82F6", "#8B5CF6", "#22D3EE"];

const NOISE_COORD_SCALE = 0.5;
const NOISE_INTENSITY = 0.001;
const NOISE_TIME_COEF = 0.1;
const BLOOM_RADIUS = 0;
const BLOOM_THRESHOLD = 0;
const KEEP_AWAKE = true;

function toDecay(lifetime: number) {
    const t = Math.max(0, Math.min(1, lifetime / 15));
    return 0.01 - t * (0.01 - 5e-4);
}

function FireworkCursorInner(props: FireworkCursorProps) {
    const {
        density = DEFAULTS.density,
        color = DEFAULTS.color,
        size = DEFAULTS.size,
        lifetime = DEFAULTS.lifetime,
        bloomStrength = DEFAULTS.bloomStrength,
        label = DEFAULTS.label,
        labelText = DEFAULTS.labelText,
        labelColor = DEFAULTS.labelColor,
        hideNativeCursor: shouldHideNative = DEFAULTS.hideNativeCursor,
        colors: colorsProp,
        labelFont: labelFontProp,
        style,
        className,
    } = props;

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const frameRef = useRef<HTMLDivElement>(null);
    const appRef = useRef<any>(null);
    const pointerRef = useRef({ nx: 0, ny: 0, over: false });
    const snapRef = useRef(true);

    const colors =
        Array.isArray(colorsProp) && colorsProp.length
            ? colorsProp
            : DEFAULT_COLORS;
    const colorsKey = colors.join(",");
    const labelFont = { ...DEFAULT_LABEL_FONT, ...labelFontProp };

    useEffect(() => {
        const host = frameRef.current;
        if (!host) return;
        let seen = false;

        const setShown = (on: boolean) => {
            const el = canvasRef.current;
            if (el) el.style.opacity = on ? "1" : "0";
        };

        const previousCursor = document.documentElement.style.cursor;
        let cursorHidden = false;
        const hideNativeCursor = (hide: boolean) => {
            if (!shouldHideNative) return;
            if (hide === cursorHidden) return;
            cursorHidden = hide;
            document.documentElement.style.cursor = hide
                ? "none"
                : previousCursor;
        };

        const onMove = (e: PointerEvent) => {
            if (e.pointerType === "touch") return;
            const rect = host.getBoundingClientRect();
            const over =
                e.clientX >= rect.left &&
                e.clientX <= rect.right &&
                e.clientY >= rect.top &&
                e.clientY <= rect.bottom;
            const p = pointerRef.current;
            if (over) {
                p.nx =
                    rect.width > 0
                        ? ((e.clientX - rect.left) / rect.width) * 2 - 1
                        : 0;
                p.ny =
                    rect.height > 0
                        ? 1 - ((e.clientY - rect.top) / rect.height) * 2
                        : 0;
                if (!p.over) snapRef.current = true;
                seen = true;
            }
            p.over = over;
            setShown(over && seen);
            hideNativeCursor(over);
        };

        const onLeave = () => {
            pointerRef.current.over = false;
            setShown(false);
            hideNativeCursor(false);
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
        return () => {
            hideNativeCursor(false);
            window.removeEventListener("pointermove", onMove);
            document.documentElement.removeEventListener(
                "pointerleave",
                onLeave
            );
        };
    }, [shouldHideNative]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        let app: any = null;
        let cancelled = false;

        (async () => {
            let Particles1Cursor: any;
            try {
                // threejs-components@0.0.30 exposes particles1 directly from build/cursors/particles1.min.js
                const mod: any = await import(
                    "threejs-components/build/cursors/particles1.min.js"
                );
                Particles1Cursor =
                    mod?.default?.cursors?.particles1 ??
                    mod?.cursors?.particles1 ??
                    (typeof mod?.default === "function" ? mod.default : null);
            } catch (e) {
                console.warn("Firework Cursor failed to load:", e);
                return;
            }
            if (cancelled || typeof Particles1Cursor !== "function") return;

            try {
                app = Particles1Cursor(canvas, {
                    gpgpuSize: Math.ceil(Math.sqrt(particlesFor(density))),
                    color,
                    colors,
                    size,
                    decay: toDecay(lifetime),
                    noiseCoordScale: NOISE_COORD_SCALE,
                    noiseIntensity: NOISE_INTENSITY,
                    noiseTimeCoef: NOISE_TIME_COEF,
                });
                // Pure black clear color works cleanly with mix-blend-mode: screen
                app?.setBackgroundColor?.(null);
            } catch (e) {
                console.warn("Firework Cursor failed to start:", e);
                return;
            }
            if (cancelled) {
                try {
                    app?.dispose?.();
                } catch {
                    // ignore
                }
                return;
            }
            appRef.current = app;

            const particles = app?.particles;
            const baseUpdate = particles?.update;
            if (particles && typeof baseUpdate === "function") {
                particles.update = function patched(this: any, arg: any) {
                    const pointer = arg?.pointer;
                    if (pointer) {
                        pointer.hover = KEEP_AWAKE;
                        const local = pointerRef.current;
                        if (local.over && pointer.nPosition) {
                            pointer.nPosition.x = local.nx;
                            pointer.nPosition.y = local.ny;
                        }
                        if (snapRef.current) {
                            snapRef.current = false;
                            const worldSize = app?.three?.size;
                            const target =
                                particles.uniforms?.uPointerPosition?.value;
                            if (worldSize && target) {
                                target.set(
                                    pointer.nPosition.x *
                                        worldSize.wWidth *
                                        0.5,
                                    pointer.nPosition.y *
                                        worldSize.wHeight *
                                        0.5
                                );
                            }
                        }
                    }
                    return baseUpdate.call(this, arg);
                };
            }

            if (app?.bloomPass) {
                app.bloomPass.strength = bloomStrength / 100;
                app.bloomPass.radius = BLOOM_RADIUS;
                app.bloomPass.threshold = BLOOM_THRESHOLD;
            }
        })();

        return () => {
            cancelled = true;
            appRef.current = null;
            try {
                app?.dispose?.();
            } catch (e) {
                console.warn("Firework Cursor failed to dispose:", e);
            }
        };
    }, [density]);

    useEffect(() => {
        const app = appRef.current;
        if (!app) return;
        const uniforms = app.particles?.uniforms;
        if (uniforms) {
            uniforms.uColor?.value?.set(color);
            if (uniforms.uPointSize) uniforms.uPointSize.value = size;
            if (uniforms.uDecay) uniforms.uDecay.value = toDecay(lifetime);
        }
        app.particles?.setColors?.(colors);
        if (app.bloomPass) {
            app.bloomPass.strength = bloomStrength / 100;
            app.bloomPass.radius = BLOOM_RADIUS;
            app.bloomPass.threshold = BLOOM_THRESHOLD;
        }
    }, [color, colorsKey, size, lifetime, bloomStrength]);

    const labelNode = label ? (
        <div
            style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                whiteSpace: "pre",
                pointerEvents: "none",
                userSelect: "none",
                ...labelFont,
                color: labelColor,
            }}
        >
            {labelText}
        </div>
    ) : null;

    return (
        <div
            ref={frameRef}
            className={className}
            aria-hidden="true"
            style={{
                position: "fixed",
                inset: 0,
                width: "100%",
                height: "100%",
                overflow: "hidden",
                pointerEvents: "none",
                zIndex: 90,
                mixBlendMode: "screen",
                ...style,
            }}
        >
            {labelNode}
            <canvas
                ref={canvasRef}
                style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    display: "block",
                    opacity: 0,
                    transition: "opacity 180ms linear",
                    pointerEvents: "none",
                }}
            />
        </div>
    );
}

export default function FireworkCursor(props: FireworkCursorProps) {
    const canHover = useCanHover();
    const prefersReduced = useReducedMotion();

    if (!canHover || prefersReduced) return null;

    return <FireworkCursorInner {...props} />;
}

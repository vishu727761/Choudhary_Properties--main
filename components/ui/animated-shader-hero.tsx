"use client";

import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGlobalState } from '@/components/providers/GlobalProvider';

// Types for component props
interface HeroProps {
  trustBadge?: {
    text: string;
    icons?: React.ReactNode[];
  };
  headline?: {
    line1: string;
    line2: string;
  };
  subtitle?: string;
  buttons?: {
    primary?: {
      text: string;
      onClick?: () => void;
    };
    secondary?: {
      text: string;
      onClick?: () => void;
    };
  };
  className?: string;
}

// Reusable Shader Background Hook
const useShaderBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const rendererRef = useRef<WebGLRenderer | null>(null);
  const pointersRef = useRef<PointerHandler | null>(null);

  // WebGL Renderer class
  class WebGLRenderer {
    private canvas: HTMLCanvasElement;
    private gl: WebGL2RenderingContext;
    private program: WebGLProgram | null = null;
    private vs: WebGLShader | null = null;
    private fs: WebGLShader | null = null;
    private buffer: WebGLBuffer | null = null;
    private scale: number;
    private shaderSource: string;
    private mouseMove = [0, 0];
    private mouseCoords = [0, 0];
    private pointerCoords = [0, 0];
    private nbrOfPointers = 0;

    private vertexSrc = `#version 300 es
precision highp float;
in vec4 position;
void main(){gl_Position=position;}`;

    private vertices = [-1, 1, -1, -1, 1, 1, 1, -1];

    constructor(canvas: HTMLCanvasElement, scale: number) {
      this.canvas = canvas;
      this.scale = scale;
      this.gl = canvas.getContext('webgl2')!;
      this.gl.viewport(0, 0, canvas.width * scale, canvas.height * scale);
      this.shaderSource = defaultShaderSource;
    }

    updateShader(source: string) {
      this.reset();
      this.shaderSource = source;
      this.setup();
      this.init();
    }

    updateMove(deltas: number[]) {
      this.mouseMove = deltas;
    }

    updateMouse(coords: number[]) {
      this.mouseCoords = coords;
    }

    updatePointerCoords(coords: number[]) {
      this.pointerCoords = coords;
    }

    updatePointerCount(nbr: number) {
      this.nbrOfPointers = nbr;
    }

    updateScale(scale: number) {
      this.scale = scale;
      this.gl.viewport(0, 0, this.canvas.width * scale, this.canvas.height * scale);
    }

    compile(shader: WebGLShader, source: string) {
      const gl = this.gl;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const error = gl.getShaderInfoLog(shader);
        console.error('Shader compilation error:', error);
      }
    }

    test(source: string) {
      let result = null;
      const gl = this.gl;
      const shader = gl.createShader(gl.FRAGMENT_SHADER)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        result = gl.getShaderInfoLog(shader);
      }
      gl.deleteShader(shader);
      return result;
    }

    reset() {
      const gl = this.gl;
      if (this.program && !gl.getProgramParameter(this.program, gl.DELETE_STATUS)) {
        if (this.vs) {
          gl.detachShader(this.program, this.vs);
          gl.deleteShader(this.vs);
        }
        if (this.fs) {
          gl.detachShader(this.program, this.fs);
          gl.deleteShader(this.fs);
        }
        gl.deleteProgram(this.program);
      }
    }

    setup() {
      const gl = this.gl;
      this.vs = gl.createShader(gl.VERTEX_SHADER)!;
      this.fs = gl.createShader(gl.FRAGMENT_SHADER)!;
      this.compile(this.vs, this.vertexSrc);
      this.compile(this.fs, this.shaderSource);
      this.program = gl.createProgram()!;
      gl.attachShader(this.program, this.vs);
      gl.attachShader(this.program, this.fs);
      gl.linkProgram(this.program);

      if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
        console.error(gl.getProgramInfoLog(this.program));
      }
    }

    init() {
      const gl = this.gl;
      const program = this.program!;
      
      this.buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);

      const position = gl.getAttribLocation(program, 'position');
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

      (program as any).resolution = gl.getUniformLocation(program, 'resolution');
      (program as any).time = gl.getUniformLocation(program, 'time');
      (program as any).move = gl.getUniformLocation(program, 'move');
      (program as any).touch = gl.getUniformLocation(program, 'touch');
      (program as any).pointerCount = gl.getUniformLocation(program, 'pointerCount');
      (program as any).pointers = gl.getUniformLocation(program, 'pointers');
    }

    render(now = 0) {
      const gl = this.gl;
      const program = this.program;
      
      if (!program || gl.getProgramParameter(program, gl.DELETE_STATUS)) return;

      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
      
      gl.uniform2f((program as any).resolution, this.canvas.width, this.canvas.height);
      gl.uniform1f((program as any).time, now * 1e-3);
      gl.uniform2f((program as any).move, this.mouseMove[0], this.mouseMove[1]);
      gl.uniform2f((program as any).touch, this.mouseCoords[0], this.mouseCoords[1]);
      gl.uniform1i((program as any).pointerCount, this.nbrOfPointers);
      gl.uniform2fv((program as any).pointers, this.pointerCoords);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  }

  // Pointer Handler class
  class PointerHandler {
    private scale: number;
    private active = false;
    private pointers = new Map<number, number[]>();
    private lastCoords = [0, 0];
    private moves = [0, 0];

    constructor(element: HTMLCanvasElement, scale: number) {
      this.scale = scale;
      
      const map = (element: HTMLCanvasElement, scale: number, x: number, y: number) => 
        [x * scale, element.height - y * scale];

      element.addEventListener('pointerdown', (e) => {
        this.active = true;
        this.pointers.set(e.pointerId, map(element, this.getScale(), e.clientX, e.clientY));
      });

      element.addEventListener('pointerup', (e) => {
        if (this.pointers.size === 1) {
          const firstValue = this.pointers.values().next().value;
          if (firstValue) this.lastCoords = firstValue;
        }
        this.pointers.delete(e.pointerId);
        this.active = this.pointers.size > 0;
      });

      element.addEventListener('pointerleave', (e) => {
        if (this.pointers.size === 1) {
          const firstValue = this.pointers.values().next().value;
          if (firstValue) this.lastCoords = firstValue;
        }
        this.pointers.delete(e.pointerId);
        this.active = this.pointers.size > 0;
      });

      element.addEventListener('pointermove', (e) => {
        if (!this.active) return;
        this.lastCoords = [e.clientX, e.clientY];
        this.pointers.set(e.pointerId, map(element, this.getScale(), e.clientX, e.clientY));
        this.moves = [this.moves[0] + e.movementX, this.moves[1] + e.movementY];
      });
    }

    getScale() {
      return this.scale;
    }

    updateScale(scale: number) {
      this.scale = scale;
    }

    get count() {
      return this.pointers.size;
    }

    get move() {
      return this.moves;
    }

    get coords() {
      return this.pointers.size > 0 
        ? Array.from(this.pointers.values()).flat() 
        : [0, 0];
    }

    get first() {
      if (this.pointers.size > 0) {
        const firstValue = this.pointers.values().next().value;
        if (firstValue) return firstValue;
      }
      return this.lastCoords;
    }
  }

  const resize = () => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const dpr = Math.max(1, 0.5 * window.devicePixelRatio);
    
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    
    if (rendererRef.current) {
      rendererRef.current.updateScale(dpr);
    }
  };

  const loop = (now: number) => {
    if (!rendererRef.current || !pointersRef.current) return;
    
    rendererRef.current.updateMouse(pointersRef.current.first);
    rendererRef.current.updatePointerCount(pointersRef.current.count);
    rendererRef.current.updatePointerCoords(pointersRef.current.coords);
    rendererRef.current.updateMove(pointersRef.current.move);
    rendererRef.current.render(now);
    animationFrameRef.current = requestAnimationFrame(loop);
  };

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const dpr = Math.max(1, 0.5 * window.devicePixelRatio);
    
    rendererRef.current = new WebGLRenderer(canvas, dpr);
    pointersRef.current = new PointerHandler(canvas, dpr);
    
    rendererRef.current.setup();
    rendererRef.current.init();
    
    resize();
    
    if (rendererRef.current.test(defaultShaderSource) === null) {
      rendererRef.current.updateShader(defaultShaderSource);
    }
    
    loop(0);
    
    window.addEventListener('resize', resize);
    
    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (rendererRef.current) {
        rendererRef.current.reset();
      }
    };
  }, []);

  return canvasRef;
};

// Hybrid Animated Shader Hero with Kinetic Typography and Search Bar
const AnimatedShaderHero: React.FC<HeroProps> = (props) => {
  const canvasRef = useShaderBackground();
  const { scrollY } = useScroll();
  const { searchTerm, setSearchTerm, content } = useGlobalState();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const [phase, setPhase] = useState<'stack' | 'merged'>('stack');

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase('merged');
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  const customEase = [0.25, 1, 0.5, 1];

  const wordVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.4,
        duration: 1.2,
        ease: customEase
      }
    }),
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.8, ease: customEase }
    }
  };

  const mergedVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 1.5, ease: customEase }
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-obsidian">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover touch-none opacity-40 mix-blend-screen"
        style={{ background: '#0A0A0A' }}
      />
      
      {/* Content Overlay */}
      <motion.div 
        style={{ y, opacity }}
        className="relative z-20 flex flex-col items-center text-center px-6 max-w-5xl mx-auto mt-24"
      >
        {/* Trust Badge */}
        {props.trustBadge && (
            <div className={`mb-8 animate-fade-in-down flex justify-center ${phase === 'merged' ? 'opacity-100' : 'opacity-0'}`} style={{ transition: 'opacity 1s ease' }}>
              <div className="inline-flex items-center gap-2 px-6 py-2 bg-gold-primary/10 backdrop-blur-md border border-gold-primary/30 rounded-full text-sm">
                {props.trustBadge.icons && (
                  <div className="flex">
                    {props.trustBadge.icons.map((icon, index) => (
                      <span key={index} className="text-gold-primary">
                        {icon}
                      </span>
                    ))}
                  </div>
                )}
                <span className="text-gold-soft font-semibold tracking-wide uppercase text-xs">{props.trustBadge.text}</span>
              </div>
            </div>
          )}

        {/* Animated Hero Text Area */}
        <div className="h-[240px] md:h-[280px] flex flex-col items-center justify-center mb-10 w-full relative">
          <AnimatePresence mode="wait">
            {phase === 'stack' ? (
              <motion.div 
                key="stack"
                className="flex flex-col items-center gap-2"
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {[props.headline?.line1 || "Find", props.headline?.line2 || "Your", "Home"].map((word, i) => (
                  <motion.h1 
                    key={i}
                    custom={i}
                    variants={wordVariants}
                    className="text-6xl md:text-8xl font-sans font-medium text-white tracking-tight leading-none"
                    style={{ willChange: "transform, opacity" }}
                  >
                    {word}
                  </motion.h1>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="merged"
                variants={mergedVariants}
                initial="hidden"
                animate="visible"
                className="absolute w-full"
              >
                <h1 className="text-5xl md:text-7xl font-sans font-medium text-gradient tracking-tight leading-tight px-4" style={{ willChange: "transform, opacity" }}>
                  {props.headline ? `${props.headline.line1} ${props.headline.line2}` : "Find Your Dream Home"}
                </h1>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: phase === 'merged' ? 1 : 0, y: phase === 'merged' ? 0 : 15 }}
          transition={{ duration: 1.2, ease: customEase }}
          className="text-lg md:text-xl text-text-secondary/80 mb-14 max-w-2xl leading-relaxed tracking-wide font-light"
          style={{ willChange: "transform, opacity" }}
        >
          {props.subtitle || content['hero_desc'] || "Discover editorial-grade properties crafted for the visionary. Step into the future of luxury real estate."}
        </motion.p>

        {/* Global Search Bar */}
        <motion.div
           initial={{ opacity: 0, y: 15 }}
           animate={{ opacity: phase === 'merged' ? 1 : 0, y: phase === 'merged' ? 0 : 15 }}
           transition={{ duration: 1.2, delay: 0.2, ease: customEase }}
           className="w-full max-w-2xl mb-12 relative group"
           style={{ willChange: "transform, opacity" }}
        >
          <div className="relative flex items-center bg-surface-1/40 backdrop-blur-md border border-border-glass rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.12)] group-focus-within:border-gold-primary/50 group-focus-within:bg-surface-1/60 transition-all duration-400 ease-out">
            <div className="pl-6 text-text-secondary group-focus-within:text-gold-primary transition-colors duration-400 delay-75">
              <Search size={20} strokeWidth={1.5} />
            </div>
            <input 
              type="text" 
              placeholder="Search by city, title or architecture..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent px-5 py-5 text-lg text-white font-light focus:outline-none placeholder:text-text-secondary/40"
            />
            <div className="pr-2">
              <Button 
                onClick={() => document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })} 
                className="rounded-xl px-8 h-12 hover:scale-[1.02] transition-transform duration-300 ease-out font-medium bg-gold-primary text-obsidian"
              >
                {props.buttons?.primary?.text || content['hero_btn_scan'] || "Explore"}
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'merged' ? 1 : 0 }}
        transition={{ duration: 1.5, delay: 0.5, ease: customEase }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center opacity-70 hover:opacity-100 cursor-pointer transition-opacity duration-300"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-text-secondary mb-4">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="text-gold-primary/70" size={20} strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  );
};

const defaultShaderSource = `#version 300 es
precision highp float;
out vec4 O;
uniform vec2 resolution;
uniform float time;
#define FC gl_FragCoord.xy
#define T time
#define R resolution
#define MN min(R.x,R.y)
float rnd(vec2 p) {
  p=fract(p*vec2(12.9898,78.233));
  p+=dot(p,p+34.56);
  return fract(p.x*p.y);
}
float noise(in vec2 p) {
  vec2 i=floor(p), f=fract(p), u=f*f*(3.-2.*f);
  float a=rnd(i), b=rnd(i+vec2(1,0)), c=rnd(i+vec2(0,1)), d=rnd(i+1.);
  return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
}
float fbm(vec2 p) {
  float t=.0, a=1.; mat2 m=mat2(1.,-.5,.2,1.2);
  for (int i=0; i<5; i++) {
    t+=a*noise(p);
    p*=2.*m;
    a*=.5;
  }
  return t;
}
float clouds(vec2 p) {
	float d=1., t=.0;
	for (float i=.0; i<3.; i++) {
		float a=d*fbm(i*10.+p.x*.2+.2*(1.+i)*p.y+d+i*i+p);
		t=mix(t,d,a);
		d=a;
		p*=2./(i+1.);
	}
	return t;
}
void main(void) {
	vec2 uv=(FC-.5*R)/MN,st=uv*vec2(2,1);
	vec3 col=vec3(0.04, 0.04, 0.04);
	float bg=clouds(vec2(st.x+T*.2,-st.y));
	uv*=1.-.3*(sin(T*.1)*.5+.5);
	for (float i=1.; i<12.; i++) {
		uv+=.1*cos(i*vec2(.1+.01*i, .8)+i*i+T*.3+.1*uv.x);
		vec2 p=uv;
		float d=length(p);
		col+=.00125/d*(cos(sin(i)*vec3(0.78, 0.65, 0.3))+1.);
		float b=noise(i+p+bg*1.731);
		col+=.002*b/length(max(p,vec2(b*p.x*.02,p.y)));
		col=mix(col,vec3(bg*.8,bg*.65,bg*.3),d);
	}
	O=vec4(col,1);
}`;

export default AnimatedShaderHero;

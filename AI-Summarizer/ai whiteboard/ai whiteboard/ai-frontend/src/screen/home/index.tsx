import React, { useEffect, useRef, useState } from "react";
import { ColorSwatch, Group, Card } from "@mantine/core";
import { Button } from "../../components/ui/button";
import axios from "axios";
import Draggable, { DraggableData, DraggableEvent } from "react-draggable";
import { SWATCHES } from "../../constants";

// Extend Window for MathJax typing
declare global {
  interface Window {
    MathJax?: any;
  }
}

// A child component for each draggable LaTeX item.
const LatexItem: React.FC<{
  latex: string;
  position: { x: number; y: number };
  onStop: (e: DraggableEvent, data: DraggableData) => void;
}> = ({ latex, position, onStop }) => {
  const nodeRef = useRef<HTMLDivElement>(null);
  return (
    <Draggable nodeRef={nodeRef} defaultPosition={position} onStop={onStop}>
      <div
        ref={nodeRef}
        className="absolute p-4 rounded-2xl shadow-xl bg-white/20 backdrop-blur-md text-white border border-white/30 hover:scale-105 transition-transform"
      >
        <div className="latex-content text-xl">{latex}</div>
      </div>
    </Draggable>
  );
};

interface GeneratedResult {
  expression: string;
  answer: string | number;
}

interface Response {
  expr: string;
  result: string | number;
  assign: boolean;
}

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState("rgb(255, 255, 255)");
  const [reset, setReset] = useState(false);
  const [dictOfVars, setDictOfVars] = useState({});
  const [result, setResult] = useState<GeneratedResult>();
  const [latexPosition, setLatexPosition] = useState({ x: 10, y: 200 });
  const [latexExpression, setLatexExpression] = useState<Array<string>>([]);
  const lastPositionRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (latexExpression.length > 0 && window.MathJax) {
      setTimeout(() => {
        window.MathJax.Hub.Queue(["Typeset", window.MathJax.Hub]);
      }, 0);
    }
  }, [latexExpression]);

  useEffect(() => {
    if (result) {
      renderLatexToCanvas(result.expression, result.answer);
    }
  }, [result]);

  useEffect(() => {
    if (reset) {
      resetCanvas();
      setLatexExpression([]);
      setResult(undefined);
      setDictOfVars({});
      setReset(false);
    }
  }, [reset]);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight - canvas.offsetTop;
        ctx.lineCap = "round";
        ctx.lineJoin = "round"; // Add this for smoother corners
        ctx.lineWidth = 3;
      }
    }

    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/mathjax/2.7.9/MathJax.js?config=TeX-MML-AM_CHTML";
    script.async = true;
    document.head.appendChild(script);

    script.onload = () => {
      window.MathJax.Hub.Config({
        tex2jax: {
          inlineMath: [
            ["$", "$"],
            ["\\(", "\\)"],
          ],
        },
      });
    };

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const renderLatexToCanvas = (expression: string, answer: string | number) => {
    // Replace normal spaces with LaTeX non-breaking spaces (~)
    const safeExpr = expression.replace(/ /g, "~");

    const latex = `\\(\{${safeExpr} = ${String(answer)}}\\)`;
    setLatexExpression([...latexExpression, latex]);

    // Clear the main canvas
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  };

  const resetCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.background = "black";
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const { offsetX, offsetY } = e.nativeEvent;
        
        // Store the starting position
        lastPositionRef.current = { x: offsetX, y: offsetY };
        
        ctx.beginPath();
        ctx.moveTo(offsetX, offsetY);
        setIsDrawing(true);
      }
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const { offsetX, offsetY } = e.nativeEvent;
        const lastPos = lastPositionRef.current;
        
        ctx.strokeStyle = color;
        
        // Draw a line from the last position to the current position
        ctx.beginPath();
        ctx.moveTo(lastPos.x, lastPos.y);
        ctx.lineTo(offsetX, offsetY);
        ctx.stroke();
        
        // Update the last position
        lastPositionRef.current = { x: offsetX, y: offsetY };
      }
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const runRoute = async () => {
    const canvas = canvasRef.current;

    if (canvas) {
      const response = await axios({
        method: "post",
        url: `${(import.meta as any).env.VITE_API_URL}/calculate`,
        data: {
          image: canvas.toDataURL("image/png"),
          dict_of_vars: dictOfVars,
        },
      });

      const resp = response.data;
      console.log("Response", resp);

      resp.data.forEach((data: Response) => {
        if (data.assign === true) {
          setDictOfVars({
            ...dictOfVars,
            [data.expr]: data.result,
          });
        }
      });

      const ctx = canvas.getContext("2d");
      const imageData = ctx!.getImageData(0, 0, canvas.width, canvas.height);
      let minX = canvas.width,
        minY = canvas.height,
        maxX = 0,
        maxY = 0;

      for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
          const i = (y * canvas.width + x) * 4;
          if (imageData.data[i + 3] > 0) {
            minX = Math.min(minX, x);
            minY = Math.min(minY, y);
            maxX = Math.max(maxX, x);
            maxY = Math.max(maxY, y);
          }
        }
      }

      const centerX = (minX + maxX) / 2;
      const centerY = (minY + maxY) / 2;

      setLatexPosition({ x: centerX, y: centerY });
      resp.data.forEach((data: Response) => {
        setTimeout(() => {
          setResult({
            expression: data.expr,
            answer: data.result,
          });
        }, 1000);
      });
    }
  };

  return (
    <>
      {/* Floating toolbar */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg border border-white/20">
        <Button
          onClick={() => setReset(true)}
          className="bg-red-600 hover:bg-red-700 text-white rounded-lg shadow"
        >
          Reset
        </Button>

        <Card shadow="sm" padding="xs" radius="md" withBorder className="bg-white/10">
          <Group spacing="xs">
            {SWATCHES.map((swatch) => (
              <ColorSwatch
                key={swatch}
                color={swatch}
                onClick={() => setColor(swatch)}
                style={{ cursor: "pointer" }}
              />
            ))}
          </Group>
        </Card>

        <Button
          onClick={runRoute}
          className="bg-green-600 hover:bg-green-700 text-white rounded-lg shadow"
        >
          Run
        </Button>
      </div>

      {/* Drawing Canvas */}
      <canvas
        ref={canvasRef}
        id="canvas"
        className="absolute top-0 left-0 w-full h-full bg-black"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseOut={stopDrawing}
      />

      {/* Render LaTeX results */}
      {latexExpression &&
        latexExpression.map((latex, index) => (
          <LatexItem
            key={index}
            latex={latex}
            position={latexPosition}
            onStop={(e, data) => setLatexPosition({ x: data.x, y: data.y })}
          />
        ))}
    </>
  );
}
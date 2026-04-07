"use client";

import { useRef, useEffect, useCallback } from "react";

const WORD_PAIRS = [
  ["obliterc", "the"],
  ["furnished", "oak"],
  ["crossing", "be"],
  ["provided", "an"],
  ["chapters", "of"],
  ["received", "to"],
  ["building", "was"],
  ["thousand", "by"],
  ["followed", "his"],
  ["national", "at"],
  ["question", "on"],
  ["standard", "in"],
  ["designed", "or"],
  ["complete", "he"],
  ["supposed", "as"],
  ["produced", "it"],
  ["remember", "we"],
  ["together", "no"],
  ["believed", "so"],
  ["discover", "my"],
];

interface RecaptchaV1Props {
  value: string;
  onChange: (value: string) => void;
}

export function RecaptchaV1({ value, onChange }: RecaptchaV1Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordsRef = useRef(WORD_PAIRS[0]!);

  const drawCaptcha = useCallback(function drawCaptcha(wordPair: string[]) {
    const canvas = canvasRef.current;
    if (canvas === null) return;

    const ctx = canvas.getContext("2d");
    if (ctx === null) return;

    const w = 300;
    const h = 57;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);

    // Noise lines
    ctx.strokeStyle = "#d8d8d8";
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * w, Math.random() * h);
      ctx.lineTo(Math.random() * w, Math.random() * h);
      ctx.stroke();
    }

    // Noise dots
    for (let i = 0; i < 50; i++) {
      ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.12})`;
      ctx.fillRect(
        Math.random() * w,
        Math.random() * h,
        Math.random() * 2 + 1,
        Math.random() * 2 + 1
      );
    }

    // First word — heavily distorted scanned book text
    const word1 = wordPair[0]!;
    ctx.save();
    ctx.translate(18, 38);
    ctx.rotate(-0.03 + Math.random() * 0.02);

    let xOff = 0;
    for (let i = 0; i < word1.length; i++) {
      const char = word1[i]!;
      ctx.save();

      // Vary font size per character
      const size = 26 + Math.floor(Math.random() * 6);
      const bold = Math.random() > 0.3 ? "bold " : "";
      ctx.font = `${bold}${size}px 'Times New Roman', Georgia, serif`;

      ctx.translate(xOff, (Math.random() - 0.5) * 5);
      ctx.rotate((Math.random() - 0.5) * 0.12);

      const alpha = 0.6 + Math.random() * 0.4;
      ctx.fillStyle = `rgba(20, 20, 20, ${alpha})`;
      ctx.fillText(char, 0, 0);
      ctx.restore();

      ctx.font = `bold 28px 'Times New Roman', Georgia, serif`;
      xOff += ctx.measureText(char).width * 0.95 + (Math.random() - 0.5) * 3;
    }
    ctx.restore();

    // Warped strike-through line
    ctx.strokeStyle = `rgba(0,0,0,${0.15 + Math.random() * 0.15})`;
    ctx.lineWidth = 1.5 + Math.random();
    ctx.beginPath();
    const ly = 22 + Math.random() * 12;
    ctx.moveTo(8, ly + Math.random() * 6);
    ctx.bezierCurveTo(
      60 + Math.random() * 20, ly - 5 + Math.random() * 10,
      120 + Math.random() * 20, ly + Math.random() * 10,
      170 + Math.random() * 20, ly - 3 + Math.random() * 8
    );
    ctx.stroke();

    // Second word — cleaner, offset to the right
    const word2 = wordPair[1]!;
    ctx.save();
    const w2size = 20 + Math.floor(Math.random() * 4);
    ctx.font = `italic ${w2size}px 'Times New Roman', Georgia, serif`;
    ctx.fillStyle = `rgba(30, 30, 30, ${0.7 + Math.random() * 0.3})`;
    const word2X = 185 + Math.random() * 25;
    const word2Y = 32 + (Math.random() - 0.5) * 12;
    ctx.translate(word2X, word2Y);
    ctx.rotate(0.01 + Math.random() * 0.06);
    ctx.fillText(word2, 0, 0);
    ctx.restore();

    // Horizontal scan artifacts
    for (let y = 0; y < h; y += 2) {
      if (Math.random() < 0.12) {
        ctx.fillStyle = `rgba(255,255,255,${0.2 + Math.random() * 0.3})`;
        ctx.fillRect(0, y, w, 1);
      }
    }
  }, []);

  function handleRefresh() {
    const pair = WORD_PAIRS[Math.floor(Math.random() * WORD_PAIRS.length)]!;
    wordsRef.current = pair;
    onChange("");
    drawCaptcha(pair);
  }

  useEffect(function init() {
    const pair = WORD_PAIRS[Math.floor(Math.random() * WORD_PAIRS.length)]!;
    wordsRef.current = pair;
    const timer = setTimeout(() => drawCaptcha(pair), 50);
    return () => clearTimeout(timer);
  }, [drawCaptcha]);

  return (
    <table className="rc1" cellPadding={0} cellSpacing={0}>
      <tbody>
        {/* Top border row */}
        <tr>
          <td colSpan={6} className="rc1-r1c1" />
        </tr>

        {/* Image row */}
        <tr>
          <td className="rc1-r2c1" />
          <td colSpan={4} className="rc1-img-cell">
            <canvas
              ref={canvasRef}
              width={300}
              height={57}
              style={{ display: "block" }}
            />
          </td>
          <td className="rc1-r2c2" />
        </tr>

        {/* Divider + start of bottom section */}
        <tr>
          <td rowSpan={6} className="rc1-r3c1" />
          <td colSpan={4} className="rc1-r3c2" />
          <td rowSpan={6} className="rc1-r3c3" />
        </tr>

        {/* Input area + buttons row 1 (refresh) */}
        <tr>
          <td rowSpan={3} className="rc1-r4c1" height={49}>
            <div className="rc1-input-area">
              <label className="rc1-label">Type the two words:</label>
              <br />
              <input
                type="text"
                className="rc1-input"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
              />
            </div>
          </td>
          <td rowSpan={4} className="rc1-r4c2" />
          <td>
            <a
              className="rc1-icon-btn"
              title="Get a new challenge"
              onClick={(e) => { e.preventDefault(); handleRefresh(); }}
              href="#"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                width={25}
                height={17}
                src="/images/recaptcha-refresh.gif"
                alt="Get a new challenge"
              />
            </a>
          </td>
          <td rowSpan={4} className="rc1-r4c4" />
        </tr>

        {/* Buttons row 2 (audio) */}
        <tr>
          <td>
            <a className="rc1-icon-btn" title="Get an audio challenge" href="#">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                width={25}
                height={16}
                src="/images/recaptcha-audio.gif"
                alt="Get an audio challenge"
              />
            </a>
          </td>
        </tr>

        {/* Buttons row 3 (help) */}
        <tr>
          <td>
            <a className="rc1-icon-btn" title="Help" href="https://www.bitcoinrewards.app" target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                width={25}
                height={16}
                src="/images/recaptcha-help.gif"
                alt="Help"
              />
            </a>
          </td>
        </tr>

        {/* Bottom padding rows */}
        <tr>
          <td className="rc1-r7c1" />
          <td className="rc1-r8c1" />
        </tr>
      </tbody>
    </table>
  );
}

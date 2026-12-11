import { css } from 'lit';

export const styles = css`
  :host {
    --accent: #f2c14e;
    --ink: #f2efe8;
    --ink-2: #c2bdb3;
    --on-tint: #1b1a17;
    --glass: rgba(255, 255, 255, 0.07);
    --glass-line: rgba(255, 255, 255, 0.11);
    --glass-strong: rgba(255, 255, 255, 0.1);
    --hair: rgba(255, 255, 255, 0.1);
    --well: rgba(0, 0, 0, 0.3);
    --track: rgba(255, 255, 255, 0.22);
    --blur: blur(22px);
    --tint-media: #e8896b;
    --tint-switch: #9db8f0;
    --tint-wash: #6fc3b2;
    --tint-cover: #c9b2e8;
    --ok: #6fc3b2;
    --warn: #e8896b;
    --r-lg: 28px;
    --r-md: 22px;
    display: block;
    min-height: 100vh;
    color: var(--ink);
    font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  :host([no-blur]) {
    --blur: none;
    --glass: rgba(40, 36, 33, 0.92);
  }
  * {
    box-sizing: border-box;
  }
  button {
    font: inherit;
    color: inherit;
    cursor: pointer;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 2px;
  }
  button:disabled {
    cursor: default;
    opacity: 0.5;
  }
  h1,
  h2,
  h3,
  p {
    margin: 0;
  }

  .bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    background: radial-gradient(60% 45% at 12% 8%, #6b4a2f 0%, transparent 70%),
      radial-gradient(50% 40% at 92% 28%, #2f4a52 0%, transparent 70%),
      radial-gradient(70% 50% at 50% 100%, #4d3a28 0%, transparent 70%), #191715;
    background-size: cover;
    background-position: center;
  }
  .bg.photo::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(18, 16, 14, 0.55);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
  }

  .page {
    position: relative;
    z-index: 1;
    max-width: 1280px;
    margin: 0 auto;
    padding: max(16px, env(safe-area-inset-top)) 16px calc(112px + env(safe-area-inset-bottom));
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  @media (min-width: 700px) {
    .page {
      padding-left: 28px;
      padding-right: 28px;
      gap: 20px;
    }
  }

  /* ---------- testata ---------- */
  header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .brand h1 {
    font-size: 28px;
    font-weight: 650;
    letter-spacing: -0.01em;
  }
  .brand p {
    font-size: 14px;
    color: var(--ink-2);
  }
  .clock h1 {
    font-size: 56px;
    font-weight: 650;
    line-height: 1;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
  }
  .clock p {
    margin-top: 6px;
    font-size: 16px;
    color: var(--ink-2);
  }
  .brand p.menu {
    margin-top: 6px;
    font-size: 14px;
    color: var(--ink);
  }
  .pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .pill {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 40px;
    padding: 0 14px;
    border-radius: 999px;
    background: var(--glass-strong);
    border: 1px solid var(--glass-line);
    font-size: 14px;
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex: none;
  }
  .icon-btn {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid var(--glass-line);
    background: var(--glass-strong);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  }

  /* ---------- struttura ---------- */
  .layout {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    align-items: flex-start;
  }
  .main {
    flex: 999 1 560px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .side {
    flex: 1 1 300px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .glass {
    background: var(--glass);
    border: 1px solid var(--glass-line);
    backdrop-filter: var(--blur);
    -webkit-backdrop-filter: var(--blur);
    border-radius: var(--r-lg);
  }
  .panel {
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  @media (min-width: 700px) {
    .panel {
      padding: 20px;
    }
  }
  .panel-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }
  .panel-head h3 {
    font-size: 14px;
    font-weight: 600;
  }
  .muted {
    color: var(--ink-2);
    font-size: 13px;
  }
  .section-head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
  }
  .section-head h2 {
    font-size: 24px;
    font-weight: 650;
    letter-spacing: -0.01em;
  }
  .empty {
    padding: 28px 20px;
    text-align: center;
    color: var(--ink-2);
    font-size: 14px;
    line-height: 1.5;
  }

  /* ---------- pillole e segmenti ---------- */
  .chips {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    scrollbar-width: none;
    margin: 0 -16px;
    padding: 0 16px;
  }
  .chips::-webkit-scrollbar {
    display: none;
  }
  @media (min-width: 700px) {
    .chips {
      flex-wrap: wrap;
      overflow: visible;
      margin: 0;
      padding: 0;
    }
  }
  .chip {
    flex: none;
    min-height: 44px;
    padding: 0 18px;
    border-radius: 999px;
    border: 1px solid var(--glass-line);
    background: var(--glass-strong);
    font-size: 15px;
    font-weight: 500;
    backdrop-filter: var(--blur);
    -webkit-backdrop-filter: var(--blur);
  }
  .chip[aria-pressed='true'] {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--on-tint);
  }
  .seg {
    display: flex;
    gap: 4px;
    padding: 4px;
    border-radius: 16px;
    background: var(--well);
  }
  .seg button {
    flex: 1;
    min-width: 0;
    min-height: 44px;
    padding: 0 6px;
    white-space: nowrap;
    border: 0;
    border-radius: 12px;
    background: transparent;
    font-size: 14px;
    font-weight: 500;
  }
  .seg button[aria-pressed='true'] {
    background: var(--ink);
    color: var(--on-tint);
  }

  /* ---------- interruttore ---------- */
  .switch {
    flex: none;
    width: 56px;
    height: 44px;
    padding: 0;
    border: 0;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }
  .switch span {
    display: flex;
    align-items: center;
    width: 52px;
    height: 30px;
    padding: 3px;
    border-radius: 999px;
    background: var(--track);
    transition: background 0.2s;
  }
  .switch span::after {
    content: '';
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #fff;
    transition: transform 0.2s;
  }
  .switch[aria-pressed='true'] span {
    background: var(--accent);
  }
  .switch[aria-pressed='true'] span::after {
    transform: translateX(22px);
    background: var(--on-tint);
  }
  .tinted .switch[aria-pressed='true'] span {
    background: var(--on-tint);
  }
  .tinted .switch[aria-pressed='true'] span::after {
    background: #fff;
  }

  /* ---------- card dispositivo ---------- */
  .grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  @media (min-width: 700px) {
    .grid {
      grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
      gap: 16px;
    }
  }
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 18px;
    min-height: 150px;
    padding: 16px;
    border-radius: var(--r-lg);
    transition: background 0.25s, color 0.25s;
    min-width: 0;
  }
  .card.tinted {
    background: var(--tint);
    border-color: transparent;
    color: var(--on-tint);
  }
  .card.wide {
    grid-column: span 2;
  }
  .card .top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
  }
  .card .ico {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--glass-strong);
    flex: none;
  }
  .card.tinted .ico {
    background: rgba(255, 255, 255, 0.35);
  }
  .card .name {
    font-size: 16px;
    font-weight: 600;
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
  .card .status {
    font-size: 13px;
    opacity: 0.85;
    margin-top: 3px;
    overflow-wrap: anywhere;
  }
  .card .meta {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    padding-top: 12px;
    border-top: 1px solid var(--hair);
    font-size: 13px;
  }
  .card.tinted .meta {
    border-color: rgba(0, 0, 0, 0.15);
  }
  .card .meta b {
    font-weight: 600;
  }
  .card.off-line {
    opacity: 0.55;
  }
  .mini-btns {
    display: flex;
    gap: 6px;
  }
  .mini-btns button {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid currentColor;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    opacity: 0.85;
  }
  .run {
    min-height: 44px;
    padding: 0 16px;
    border-radius: 999px;
    border: 1px solid var(--glass-line);
    background: var(--glass-strong);
    font-size: 14px;
    font-weight: 500;
  }

  input[type='range'] {
    width: 100%;
    height: 32px;
    margin: 4px 0 -6px;
    accent-color: var(--on-tint);
    background: transparent;
  }

  .cam-img {
    position: relative;
    aspect-ratio: 16 / 10;
    border-radius: var(--r-md);
    overflow: hidden;
    background: repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0 14px, rgba(255, 255, 255, 0.05) 14px 28px);
  }
  .cam-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .cam-img .tag {
    position: absolute;
    left: 10px;
    top: 10px;
    padding: 5px 10px;
    border-radius: 999px;
    background: rgba(20, 19, 18, 0.75);
    font-size: 13px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .cam-img .when {
    position: absolute;
    left: 12px;
    bottom: 10px;
    font-size: 13px;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
  }

  /* ---------- clima ---------- */
  .climate {
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .climate .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .big {
    font-size: 60px;
    font-weight: 650;
    line-height: 1;
    letter-spacing: -0.02em;
  }
  .stepper {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .stepper button {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: 1px solid var(--glass-line);
    background: var(--glass-strong);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .modes {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .modes button {
    min-height: 44px;
    padding: 0 16px;
    border-radius: 999px;
    border: 1px solid var(--glass-line);
    background: transparent;
    font-size: 14px;
  }
  .modes button[aria-pressed='true'] {
    background: var(--ink);
    color: var(--on-tint);
    border-color: var(--ink);
  }
  .timer {
    align-self: flex-start;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 0 6px 0 14px;
    border-radius: 999px;
    border: 1px solid var(--glass-line);
    font-size: 14px;
  }
  .timer.active {
    border-color: var(--accent);
  }
  .timer select {
    color-scheme: dark;
    min-height: 40px;
    padding: 0 8px;
    border: 0;
    border-radius: 999px;
    background: var(--glass-strong);
    color: inherit;
    font: inherit;
    font-weight: 600;
  }

  /* ---------- liste ---------- */
  .list {
    display: flex;
    flex-direction: column;
  }
  .list .item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    min-height: 48px;
    padding: 8px 0;
    border-top: 1px solid var(--hair);
    font-size: 14px;
  }
  .list .item:first-child {
    border-top: 0;
  }
  .list .item .r {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--ink-2);
    text-align: right;
    flex: none;
  }

  /* ---------- energia ---------- */
  .solar {
    padding: 20px;
    border-radius: var(--r-lg);
    background: var(--accent);
    color: var(--on-tint);
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .stats {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    font-size: 13px;
  }
  .stats b {
    display: block;
    font-size: 18px;
    font-weight: 600;
  }
  .kpis {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
  }
  @media (max-width: 699px) {
    .kpi {
      padding: 14px 12px;
      font-size: 12px;
      border-radius: 20px;
    }
    .kpi b {
      font-size: 20px !important;
    }
  }
  .kpi {
    padding: 18px;
    border-radius: 24px;
    color: var(--on-tint);
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 13px;
  }
  .kpi b {
    font-size: 28px;
    font-weight: 650;
    letter-spacing: -0.01em;
  }
  .bars {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    height: 160px;
  }
  .bars .day {
    flex: 1;
    min-width: 0;
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .bars .pair {
    flex: 1;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: 3px;
  }
  .bars .pair span {
    width: 40%;
    max-width: 16px;
    border-radius: 4px 4px 2px 2px;
    min-height: 2px;
  }
  .bars .lbl {
    text-align: center;
    font-size: 12px;
    color: var(--ink-2);
  }
  .legend {
    display: flex;
    gap: 14px;
    font-size: 13px;
    color: var(--ink-2);
  }
  .legend span {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .legend i {
    width: 10px;
    height: 10px;
    border-radius: 3px;
  }
  .meter {
    height: 8px;
    border-radius: 999px;
    background: var(--hair);
    overflow: hidden;
  }
  .meter span {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: var(--accent);
  }

  /* ---------- meteo ---------- */
  .wx-now {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .wx-now b {
    font-size: 44px;
    font-weight: 650;
    line-height: 1;
  }
  .wx-days {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }
  .wx-days div {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 10px 4px;
    border-radius: 14px;
    background: var(--well);
    font-size: 13px;
  }

  /* ---------- allarme ---------- */
  .pin {
    width: 100%;
    min-height: 44px;
    padding: 0 14px;
    border-radius: 14px;
    border: 1px solid var(--glass-line);
    background: var(--well);
    color: var(--ink);
    font: inherit;
    font-size: 16px;
    letter-spacing: 0.3em;
  }

  /* ---------- automazioni ---------- */
  .auto {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 16px 18px;
  }
  .auto .txt {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .auto .txt b {
    font-size: 16px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .auto .acts {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: none;
  }

  .scenes {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .scenes button {
    min-height: 48px;
    padding: 0 20px;
    border-radius: 16px;
    border: 1px solid var(--glass-line);
    background: var(--glass-strong);
    font-size: 15px;
    font-weight: 500;
  }

  /* ---------- schermi ---------- */
  .screens {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
    gap: 12px;
  }
  .screen {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 14px;
    border-radius: 20px;
    background: var(--well);
    border: 1px solid transparent;
  }
  .screen.warn {
    border-color: rgba(232, 137, 107, 0.6);
  }
  .screen .ico {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--glass-strong);
    flex: none;
  }
  .screen .name {
    font-size: 16px;
    font-weight: 600;
  }
  .screen .battery {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
  }
  .screen .battery .meter {
    flex: 1;
  }
  .screen .battery span {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
  }
  .screen-acts {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .run {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  /* ---------- avvisi ---------- */
  .alerts {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .alert {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 16px;
    background: var(--well);
    font-size: 14px;
  }
  .alert.warn {
    background: rgba(232, 137, 107, 0.22);
    border: 1px solid rgba(232, 137, 107, 0.5);
  }
  .alert b {
    font-weight: 600;
    white-space: nowrap;
  }

  /* ---------- lista ---------- */
  .todo-add {
    display: flex;
    gap: 8px;
  }
  .todo-add input {
    flex: 1;
    min-width: 0;
    min-height: 44px;
    padding: 0 14px;
    border-radius: 14px;
    border: 1px solid var(--glass-line);
    background: var(--well);
    color: var(--ink);
    font: inherit;
    font-size: 15px;
  }
  .todo-add button {
    width: 44px;
    height: 44px;
    border-radius: 14px;
    border: 0;
    background: var(--accent);
    color: var(--on-tint);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  }
  .todo-item {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 48px;
    padding: 6px 0;
    border: 0;
    border-top: 1px solid var(--hair);
    background: transparent;
    text-align: left;
    font-size: 15px;
  }
  .todo-item:first-child {
    border-top: 0;
  }
  .todo-item .box {
    flex: none;
    width: 24px;
    height: 24px;
    border-radius: 8px;
    border: 2px solid var(--ink-2);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .todo-item.done {
    color: var(--ink-2);
    text-decoration: line-through;
  }
  .todo-item.done .box {
    background: var(--ink-2);
    border-color: var(--ink-2);
    color: var(--on-tint);
  }
  .link-btn {
    align-self: flex-start;
    min-height: 44px;
    padding: 0 4px;
    border: 0;
    background: transparent;
    color: var(--ink-2);
    font-size: 13px;
    text-decoration: underline;
  }
  .scenes button.confirming {
    background: var(--warn);
    border-color: var(--warn);
    color: var(--on-tint);
  }

  /* ---------- barra in basso ---------- */
  nav {
    position: fixed;
    z-index: 5;
    left: var(--panel-center, 50%);
    bottom: max(12px, env(safe-area-inset-bottom));
    transform: translateX(-50%);
    width: min(560px, calc(var(--panel-width, 100vw) - 24px));
    display: flex;
    gap: 2px;
    padding: 6px;
    border-radius: 26px;
    background: rgba(28, 26, 24, 0.78);
    border: 1px solid rgba(255, 255, 255, 0.16);
    backdrop-filter: blur(26px);
    -webkit-backdrop-filter: blur(26px);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.55);
  }
  nav button {
    flex: 1;
    min-width: 0;
    min-height: 56px;
    padding: 0 4px;
    border: 0;
    border-radius: 20px;
    background: transparent;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 500;
  }
  nav button[aria-current='page'] {
    background: var(--accent);
    color: var(--on-tint);
  }
  @media (min-width: 420px) {
    nav button {
      font-size: 12px;
    }
  }

  /* ---------- toast ---------- */
  .toast {
    position: fixed;
    z-index: 6;
    left: var(--panel-center, 50%);
    bottom: calc(96px + env(safe-area-inset-bottom));
    transform: translateX(-50%);
    width: max-content;
    max-width: calc(var(--panel-width, 100vw) - 32px);
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 18px;
    border-radius: 18px;
    background: #f2efe8;
    color: var(--on-tint);
    font-size: 14px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
    animation: rise 0.2s ease-out;
  }
  .toast.err {
    background: #f3c5b6;
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translate(-50%, 8px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      transition: none !important;
      animation: none !important;
    }
  }
`;

import './styles.css';

const root = document.querySelector<HTMLDivElement>('#app');
if (!root) throw new Error('Missing #app root element.');
root.innerHTML = `<main class="scaffold"><p class="eyebrow">SKIM Project Page</p><h1>Design scaffold ready</h1><p class="copy">Page content is intentionally omitted. Add the final sections and interactions in <code>src/main.ts</code> after the visual design and assets are approved.</p></main>`;

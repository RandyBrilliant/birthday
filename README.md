# Happy Birthday Page

A single-page, animated, pink-themed birthday surprise you can deploy directly to Vercel for your girlfriend.

## Features

- **3D heart scene**: Rotating, glowing pink heart built with Three.js, surrounded by sparkly particles.
- **Confetti bursts**: Colorful falling confetti when she starts the surprise or blows out the candles.
- **Background music**: Looping birthday song with a play / pause button (designed to respect browser autoplay rules).
- **Touching message**: A heartfelt letter and reasons you love her, all easily editable in plain HTML.
- **Personalization**:
  - Editable name in the main title (`contenteditable`).
  - Editable signature at the end of the letter.

## Files

- `index.html` – main page structure, content, and sections.
- `style.css` – styling, colors, layout, and subtle animations.
- `script.js` – 3D heart, particles, confetti, and music controls.
- `birthday-song.mp3` – **you should add this file yourself** (see below).

## How to customize

1. **Change the name in the title**
   - Open `index.html`.
   - Find: `Happy Birthday, <span class="hero-name" ...>my love</span>`.
   - Replace `my love` with her name or your nickname for her.

2. **Edit the letter**
   - In `index.html`, look for the section titled “A birthday letter from my heart”.
   - Edit the `<p>` text to match your own feelings, stories, or inside jokes.

3. **Signature**
   - Near the bottom of that section, change `Your person` to your name or nickname.

4. **Song**
   - Put an MP3 file in this folder named `birthday-song.mp3` (for example: a royalty‑free birthday track or a song that reminds you of her).
   - The `<audio>` element in `index.html` already points to `./birthday-song.mp3`.

## Running locally

You can just open `index.html` in your browser:

1. Double‑click `index.html` (or drag it into a browser window).
2. For best results (and to mimic Vercel), serve it with a simple static server (optional):

```bash
npx serve .
```

Then open the shown `http://localhost:3000` URL.

## Deploying to Vercel

1. Create a new project in Vercel.
2. When asked for the project root, point it at this folder (the one containing `index.html`).
3. Vercel will detect this as a static site:
   - **Output directory**: the root folder (no build step needed).
4. Deploy – once done, you’ll get a shareable URL you can send to her.

That’s it — customize the words to sound exactly like you, deploy, and send her the link on her birthday. 💗


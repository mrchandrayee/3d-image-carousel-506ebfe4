# 3D Image Carousel

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/3d-image-carousel-506ebfe4/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A standalone runnable recreation of the uploaded 20.03-second screen recording.

## Video details recreated

- Heading: **3D Image Carousel**
- Dark navy/black background with a thin orange frame
- Multiple portrait image cards arranged around a 3D circular ring
- Continuous Y-axis rotation
- Cards retain rounded corners, borders and deep shadows
- Reflected card effect beneath the carousel
- Rotation pauses when the pointer hovers over the carousel
- A lower code panel with the visible `.carousel` and `.card` CSS rules

The video visibly shows these CSS values and declarations:
- `.carousel`: `position: relative`, `width: 260px`, `height: 360px`, `transform-style: preserve-3d`, `animation: rotate 20s linear infinite`
- `.carousel:hover`: `animation-play-state: paused`
- `.card`: absolute positioning, 260×360 dimensions, 20px radius, hidden overflow, layered shadows, preserve-3d, border, transition and `-webkit-box-reflect`

The full original HTML/CSS/JS is not visible in the video. The visible CSS declarations above have been transcribed. The ring placement, eight-card layout, reflection, controls, and sample image artwork are reconstructed to make a complete working demo.

## Run

1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. Watch the carousel rotate automatically.
4. Hover over it to pause.
5. Use the arrow buttons or drag the carousel to rotate manually.
6. Click **Copy CSS** to copy the carousel CSS snippet.

No npm, build tools, external libraries, or network connection are required. All sample images are local SVG files.

## Files

- `index.html` — carousel markup and source panel
- `style.css` — 3D ring, cards, shadows, reflection and responsive styles
- `script.js` — pause/play, manual rotation, drag and copy CSS
- `assets/scene-*.svg` — eight locally bundled scenic illustration images
- `README.md` — setup and source extraction notes

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)

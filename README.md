# 404: Soul Not Found — Interactive Valentine Website

A playful, romantic interactive website that mimics a 404 error page but reveals a Valentine's proposal through multiple stages.

## 🚀 How to Use

1. **Add Your Meme Image**
   - Replace `meme-placeholder.jpg` with your chosen meme image
   - Name it `meme-placeholder.jpg` or update the filename in `script.js` (line 167)
   - Recommended size: 300x300px or larger (square format works best)

2. **Customize Personal Hints**
   - Open `index.html`
   - Find the "STAGE 4: Personal Hints" section (around line 92)
   - Edit the three hint texts to personalize them:
     ```html
     <p>Laughs exactly the same way every time.</p>
     <p>Feels like home, even in silence.</p>
     <p>Knows my heart before I say a word.</p>
     ```

3. **Open the Website**
   - Simply double-click `index.html` to open in your browser
   - Or use a local server for best results

## 📱 Features

- ✨ Mobile-first responsive design
- 🎭 Smooth stage-by-stage reveal
- 💫 Elegant animations and transitions
- 🎉 Confetti celebration at the end
- ❤️ Clean, modern UI inspired by tech error pages

## 🎨 Customization Options

### Colors
Edit `styles.css` to change the accent color:
- Main accent: `#e85d75` (soft pink/red)
- Background: `#f8f8f8` (soft off-white)

### Text Content
All text can be customized in `index.html`:
- Initial 404 message
- Missing poster description
- Personal hints
- Final reveal message

### Animations
Adjust timing in `script.js`:
- Log animation delays (line 55)
- Stage transition speed (line 39)
- Confetti duration (line 161)

## 📂 File Structure

```
JT/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # Interactivity and confetti
├── meme-placeholder.jpg # Your meme image (add this!)
└── README.md           # This file
```

## 💡 Tips

- Test on mobile first - the experience is optimized for phones
- Use a funny/cute meme that relates to your relationship
- The "Yes" and "Absolutely" buttons both lead to the same happy ending
- Works best in modern browsers (Chrome, Firefox, Safari, Edge)

## 🎯 The Journey

1. **404 Error** - Initial landing
2. **Missing Poster** - With your meme
3. **System Log** - Scanning memories
4. **Match Profile** - Personal hints
5. **Final Reveal** - The proposal
6. **Success** - Celebration with confetti!

Enjoy your Valentine's proposal! 💖

# OtsheRos – Web Design Course Landing Page (Template)

A modern, responsive landing page template built with **HTML5, CSS3, and Vanilla JavaScript**.  
Perfect for courses, agencies, portfolios, and digital product landing pages.

## Features
- Modern hero section with CTA and login/signup card
- Animated background image (Ken Burns effect)
- Responsive design (desktop, tablet, mobile)
- Working navigation + smooth scrolling
- Search bar interaction (demo)
- Login / Sign Up forms with validation
- Show/hide password
- Contact form with validation
- Settings panel (template customization):
  - Accent color
  - Light/Dark mode
  - Background animation on/off
  - Background image switch
  - Auto-save in `localStorage`
- Clean, organized code (no frameworks)

## Files
```text
/
├── index.html
├── style.css
├── script.js
├── background-pro.jpg
├── background.jpg
├── background-2.jpg
└── README.md
```

## How to Run
1. Download and unzip the folder.
2. Open `index.html` in your browser.  
   (Recommended: use VS Code + Live Server extension.)

## How to Customize
### 1) Brand name
In `index.html`, replace `OtsheRos` with your brand name (logo, title, footer).

### 2) Text content
Edit hero text, section titles, and contact details directly in `index.html`.

### 3) Colors
- Quick way: use the Settings panel (gear button).
- Permanent way: change `--orange` in `style.css` (`:root`).

### 4) Background image
- Replace image files in the folder, or
- Change the image `src` in `index.html`:
```html
<img src="background-pro.jpg" alt="" class="bg-image" />
```

### 5) Contact form (real sending)
This template uses demo validation by default. To receive real messages:
- **Formspree:** set form `action` to your Formspree endpoint and `method="POST"`.
- Or connect your own backend/API.

### 6) Login/Sign Up (real auth)
The login/signup is a front-end demo. For real accounts, connect Firebase Auth or your backend.

## Deploy (Vercel / Netlify)
- Upload the folder to GitHub and import it into Vercel/Netlify.
- No build command needed (static site).

## Notes
- Demo forms do not store real user accounts.
- Replace placeholder email/social links with your own.

## License
For personal/commercial use in your own projects.  
Do not resell this template as-is without modification (update this based on your chosen license).

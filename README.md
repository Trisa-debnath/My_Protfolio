# Trisa Debnath: Portfolio Website

My personal portfolio website, showing my work as a **UI/UX designer**, **brand identity designer** and **full-stack Laravel developer**.

## About Me

I'm Trisa Rani Debnath, a Computer Science and Engineering graduate from Bangladesh with a passion for web development, UI/UX design and creative visual design. I enjoy turning ideas into functional, visually engaging digital experiences, and I build responsive, user-friendly web applications as well as interfaces, graphics and brand identities.

I'm open to jobs and freelance projects.

## Pages

| Page | What it shows |
|---|---|
| Home | Introduction with a split Designer and Developer hero |
| Design | UI/UX design projects with Figma prototypes |
| Development | Laravel web development projects |
| Project details | Screenshots and the full build story of each project |
| Brand Identity | Logo, poster, website and mockup designs |
| About | My story, skills, education and training |
| Contact | Contact form and social links |

## Built With

| Technology | Used for |
|---|---|
| HTML5 | Page structure |
| Tailwind CSS | Custom styling and layout |
| Bootstrap 5 | Grid system and components |
| JavaScript | Interactivity and form validation |
| React 18 | Reusable components and page rendering |
| Google Fonts | Bricolage Grotesque and DM Sans |

## Features

- Fully responsive design for mobile, tablet and desktop
- Separate pages for design, development and brand identity
- Project pages that load each development project's GitHub README, with a clear fallback when unavailable
- Local Behance project visuals, including NutriMove's logo, campaign artwork, social creative and UI screens
- Image lightbox for screenshots
- Scroll animations and smooth hover effects
- Validated contact form that opens a prefilled email draft (the visitor sends it from their own email app)
- Accessible navigation and keyboard focus styles

## Project Structure

```
site/
├── index.html
├── design.html
├── development.html
├── brand.html
├── project.html
├── about.html
├── contact.html
├── css/
│   ├── style.css
│   ├── tailwind.input.css
│   └── tailwind.css
├── js/
│   ├── app.js
│   └── data.js
├── package.json
├── tailwind.config.js
└── assets/
    ├── profile.jpg
    ├── projects/
    │   ├── rhyvia/
    │   └── krishok/
    └── brand/
        └── nutrimove/
```

## Run Locally

1. Clone the repository:

```bash
git clone https://github.com/Trisa-debnath/<repository-name>.git
cd <repository-name>
```

2. Install the CSS build dependency and generate the production stylesheet:

```bash
npm install
npm run build:css
```

3. Open the folder in VS Code.
4. Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.

An internet connection is needed because React, Bootstrap and the fonts load from CDNs. Rebuild the Tailwind stylesheet with `npm run build:css` when changing utility classes.

## Contact

- **Email:** [trisaranidebnath@gmail.com](mailto:trisaranidebnath@gmail.com)
- **LinkedIn:** [trisa-debnath](https://www.linkedin.com/in/trisa-debnath-147249361)
- **GitHub:** [Trisa-debnath](https://github.com/Trisa-debnath)
- **Behance:** [Trisa-debnath](https://www.behance.net/Trisa-debnath)
- **Location:** Dhaka, Bangladesh

## Author

**Trisa Rani Debnath**: UI/UX Designer, Brand Identity Designer and Full-Stack Laravel Developer.

© 2026 Trisa Rani Debnath. All rights reserved.
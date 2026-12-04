# Emaan Umair — AI Digital Twin Portfolio

A modern, responsive personal portfolio for Emaan Umair, a Class 10 student at Sadequain Academy and aspiring web developer.

## Features

- Responsive landing page and mobile navigation
- Persistent light/dark theme with system-theme detection
- Profession typing animation and lightweight particle effects
- Profile, education, skills, interests, hobbies and career goal sections
- Dynamic project gallery
- Local JavaScript-powered AI Digital Twin chat
- Suggested chat questions and typing indicator
- Contact form validation with name, email, subject and message fields
- Smooth scrolling, reveal animations and back-to-top navigation
- Profile data loaded from `Data/proflie.json`

## Technologies

- HTML5
- CSS3
- JavaScript
- JSON

No frameworks, API keys or paid services are used.

## Folder Structure

```text
My Portfolio/
├── index.html
├── style.css
├── script.js
├── AGENTS.md
├── README.md
└── Data/
    └── proflie.json
```

## Run Locally

For the profile JSON to load reliably, serve the folder with a local web server.

Using Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Digital Twin

The digital twin uses local rules and profile data in JavaScript. It does not connect to an external AI API and does not claim to provide real conversational AI.

## Contact

The public contact details are:

- Email: emaanumair266@gmail.com
- GitHub: https://github.com/emaanumair266

The Email Me button opens the visitor's mail application. The on-page form validates input but does not send or store messages without a configured backend or email service.

## Future Improvements

- Add real project screenshots and links
- Connect a secure backend for contact messages
- Expand the digital twin with a privacy-conscious AI service
- Add more profile projects and achievements

<div align="center">

# DevFolio

### A modern developer portfolio built with Next.js

A fast, responsive, and minimal portfolio showcasing my projects, skills, and journey as a Full Stack Developer.

**Live Website:** https://monxdev.vercel.app

</div>

---

## 🚀 About

DevFolio is my personal portfolio where I document my work, share projects, and showcase everything I'm building as a developer.

The goal wasn't just to create another portfolio—it was to build something that reflects who I am as a programmer while keeping performance, clean UI, and developer experience in mind.

---

## ✨ Features

- 🎨 Modern responsive design
- ⚡ Built with Next.js
- 📱 Mobile-first experience
- 🌙 Dark UI
- 💼 Project showcase
- 🛠 Skills & technology stack
- 📄 Resume download
- 📬 Contact section
- 🔍 SEO optimized
- 🚀 Fast loading performance

---

## 🛠 Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

### Deployment

- Vercel

### Tools

- Git
- GitHub
- VS Code
- Figma

---

## 📂 Project Structure

```text
.
├── app/
├── components/
├── data/
├── hooks/
├── lib/
├── public/
├── styles/
└── ...
```

---

## 🖥 Running Locally

Clone the repository

```bash
git clone https://github.com/igmoni/devfolio.git
```

Go inside the project

```bash
cd devfolio
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

## 📧 Contact Form Email

The contact API uses Gmail SMTP. Create a Gmail App Password (with 2-Step
Verification enabled), then add these values to `.env.local` in the project
root:

```env
EMAIL_USER=your-address@gmail.com
EMAIL_PASS=your-16-character-app-password
```

`EMAIL_USER` is both the authenticated Gmail account and the destination inbox.
Contact messages use that address as the sender and set the visitor's address
as the reply-to address. Do not use your regular Gmail password or commit
`.env.local`; restart the development server after changing environment
variables. For deployment, configure the same variables in your hosting
provider's environment settings.

---

## Apple Music activity

The Apple Music card uses Apple's Music API's "recently played" endpoint. Create
an Apple Developer account and configure a MusicKit developer token, then set
these values in `.env.local`:

```env
APPLE_MUSIC_DEVELOPER_TOKEN=your-developer-token
APPLE_MUSIC_USER_TOKEN=your-music-user-token
APPLE_MUSIC_STORE_FRONT=us
```

Both tokens are server-only and must not be exposed to browser code. A
developer token identifies the app. The music user token is created when a
MusicKit JS user authorizes access and has limited validity. A browser
authorization flow is required before a music user token can be provided
because Apple does not provide a server-only refresh-token flow.
If either token is missing, the card displays its unavailable state until both
values are configured.

Apple's Music API does not expose another device's live playback state to this
website. The card therefore shows the user's latest recently played track and
links to it on Apple Music.

---

## 📸 Sections

- Hero
- About
- Skills
- Experience
- Projects
- Contact

---

## 🎯 Why I Built This

I wanted a portfolio that is:

- Simple but memorable
- Fast and accessible
- Easy to maintain
- A place to showcase projects
- A representation of my growth as a developer

---

## 📈 Future Improvements

- [ ] Multi-language support
- [ ] Project filtering
- [ ] CMS integration
- [ ] Animations improvements
- [ ] Visitor analytics
- [ ] Project case studies

---

## 🤝 Connect With Me

Portfolio  
👉 https://monxdev.vercel.app

GitHub  
👉 https://github.com/igmoni

LinkedIn  
👉 https://linkedin.com/in/igmoni

Email  
👉 adil88..mohd@gmail.com

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub.

It motivates me to build more open-source projects.

---

<div align="center">

Made with ❤️ using Next.js

</div>

<p align="center">
  <img src="images/hero-bg.jpg" alt="Takamul hero background" width="100%">
</p>

<h1 align="center">🤝 Takamul Community</h1>

<p align="center">
  <em>"Together, We Build, Collaborate, and Grow."</em><br>
  A one-page site for Takamul, a community of friends and colleagues from HR, UI/UX design, architecture, machine learning and web development.
</p>

<p align="center">
  <a href="https://ahmedelbedfy.github.io/Takamul/"><strong>🌐 Visit the live site →</strong></a>
</p>

---

## 📌 About

**Takamul** (تكامل, "integration") brings together professionals from different fields to work on shared projects, help each other grow and meet up regularly. This repository holds the community's landing page.

## 🧩 Page sections

| Section | What it shows |
|---|---|
| Hero | Community name, tagline and a "Learn more" button |
| Who we are | What Takamul is and who founded it |
| Meet our team | Cards for 7 members with photo, role, short bio and LinkedIn, GitHub and WhatsApp icons |
| Collaboration projects | Projects the members worked on together |
| Where to find us | Discord server button (WhatsApp group shown as closed) |
| Join us | Call to become a member |
| Our next gathering | Placeholder for the next meetup |

## 👥 Team

| Member | Role | Photo | LinkedIn | GitHub | WhatsApp |
|---|---|---|---|---|---|
| Ahmed Khaled | Founder & Web Developer | ✅ | [AhmedElbedfy](https://www.linkedin.com/in/ahmedelbedfy/) | [AhmedElbedfy](https://github.com/AhmedElbedfy) | ⛔ Off |
| Ahmed Amr | Recruiter | ✅ | [hrahmedamr](https://www.linkedin.com/in/hrahmedamr/) | ⏳ | ⛔ Off |
| Ahmed Amer | Senior Recruiter | ✅ | [hrahmedamer](https://www.linkedin.com/in/hrahmedamer/) | ⏳ | ⛔ Off |
| Mahmoud Salah Taman | Business Partner | ⏳ initials | [mahmoud-salah-taman](https://www.linkedin.com/in/mahmoud-salah-taman-793976115/) | ⏳ | ⛔ Off |
| Ibrahim Esam | UI/UX Designer | ⏳ initials | [ebrahim-esam-eldin](https://www.linkedin.com/in/ebrahim-esam-eldin/) | ⏳ | ⛔ Off |
| Abdelrhman Shawky | Architect | ⏳ initials | [abdelrhman-shawky](https://www.linkedin.com/in/abdelrhman-shawky-457712125/) | ⏳ | ⛔ Off |
| Hisham Elamir | Senior Machine Learning Engineer | ⏳ initials | [hisham-elamir](https://www.linkedin.com/in/hisham-elamir/) | ⏳ | ⛔ Off |

⏳ means the icon shows on the site but is greyed out until the real link or photo is added. WhatsApp numbers are not published; the WhatsApp icon stays visible but disabled.

## 🛠️ Built with

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

- Google Fonts (Poppins)
- Font Awesome icons
- Plain CSS, no framework, no build step

## 📁 Project structure

```text
Takamul/
├── index.html    # The whole page
├── styles.css    # Layout and styling
├── script.js     # Fades sections in as you scroll
└── images/       # Hero background and team photos
```

## 🚀 Run it locally

No build needed. Clone the repo and open `index.html` in a browser:

```bash
git clone https://github.com/AhmedElbedfy/Takamul.git
cd Takamul
start index.html      # Windows
# open index.html     # macOS
# xdg-open index.html # Linux
```

## 📝 Still to do

- Photos for Mahmoud Salah Taman, Ibrahim Esam, Abdelrhman Shawky and Hisham Elamir (they show initials for now). Add them to `images/` and swap the initials block for an `<img class="avatar">`.
- GitHub links for every member except Ahmed Khaled.
- Real Discord and "Become a Member" links.

### Adding a member's link

Replace the greyed-out icon with a link, for example:

```html
<a href="https://www.linkedin.com/in/their-profile/" target="_blank" rel="noopener noreferrer"
   class="social-icon social-icon--linkedin" aria-label="Name on LinkedIn" title="LinkedIn"><i class="fab fa-linkedin"></i></a>
```

## 👤 Author

**Ahmed Khaled Elbedfy**, founder of Takamul

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/AhmedElbedfy)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ahmedelbedfy/)

## Visitor stats

Visits are counted with **GoatCounter**, in the same dashboard as Ahmed's other sites (<https://ahmedelbedfy.goatcounter.com>), under the path `/Takamul/`. One script tag sits at the end of `index.html`.

- **Privacy:** no cookies and no unique IDs are stored in the visitor's browser.
- **Bots:** GoatCounter ignores bots that say they are bots. A bot disguised as a normal browser can still be counted.
- **Outbound calls:** `https://gc.zgo.at/count.js` (script) and `https://ahmedelbedfy.goatcounter.com/count` (count). If a Content-Security-Policy is added, allow `script-src https://gc.zgo.at` and `connect-src`/`img-src https://ahmedelbedfy.goatcounter.com`.
- **Remove:** delete the GoatCounter script tag from `index.html`.

Visits are also counted by **Athar**, Ahmed's own cookie-less analytics app (<https://athar.ahmed-khaled-hussain.workers.dev>, sign in to see it), under the same path. The account script tag sits right after the GoatCounter tag.

- **Privacy:** no cookies, no unique IDs and no fingerprinting. The script only reads one local setting, `athar-ignore`, which stops counting in your own browser.
- **Outbound calls:** `https://athar.ahmed-khaled-hussain.workers.dev/a.js` (script) and `https://athar.ahmed-khaled-hussain.workers.dev/count` (count). If a Content-Security-Policy is added, allow `script-src` and `connect-src https://athar.ahmed-khaled-hussain.workers.dev`.
- **Remove:** delete the Athar script tag from `index.html`.

<p align="center">
  <picture><source media="(max-width: 640px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./kevin-intro-dark-phone-still.svg"><source media="(max-width: 640px) and (prefers-reduced-motion: reduce)" srcset="./kevin-intro-light-phone-still.svg"><source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="./kevin-intro-dark-phone.svg"><source media="(max-width: 640px)" srcset="./kevin-intro-light-phone.svg"><source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./kevin-intro-dark-still.svg"><source media="(prefers-reduced-motion: reduce)" srcset="./kevin-intro-light-still.svg"><source media="(prefers-color-scheme: dark)" srcset="./kevin-intro-dark.svg"><img width="100%" alt="Hey, I’m Kevin — Phyo Pyae Kyaw. Electrical Engineering and Smart Grid Technology at Chiang Mai University." src="./kevin-intro-light.svg"></picture>
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/kevinscottmiddleton/"><picture><source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="./kevin-linkedin-dark-phone.svg"><source media="(max-width: 640px)" srcset="./kevin-linkedin-light-phone.svg"><source media="(prefers-color-scheme: dark)" srcset="./kevin-linkedin-dark.svg"><img alt="LinkedIn" src="./kevin-linkedin-light.svg"></picture></a> &nbsp;
  <a href="https://instagram.com/mingvin_"><picture><source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="./kevin-instagram-dark-phone.svg"><source media="(max-width: 640px)" srcset="./kevin-instagram-light-phone.svg"><source media="(prefers-color-scheme: dark)" srcset="./kevin-instagram-dark.svg"><img alt="Instagram" src="./kevin-instagram-light.svg"></picture></a> &nbsp;
  <a href="https://x.com/mingvin_"><picture><source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="./kevin-x-dark-phone.svg"><source media="(max-width: 640px)" srcset="./kevin-x-light-phone.svg"><source media="(prefers-color-scheme: dark)" srcset="./kevin-x-dark.svg"><img alt="X" src="./kevin-x-light.svg"></picture></a> &nbsp;
  <a href="https://open.spotify.com/user/31z46lacmqlzlgamjscjegnt5f5i"><picture><source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="./kevin-spotify-dark-phone.svg"><source media="(max-width: 640px)" srcset="./kevin-spotify-light-phone.svg"><source media="(prefers-color-scheme: dark)" srcset="./kevin-spotify-dark.svg"><img alt="Spotify" src="./kevin-spotify-light.svg"></picture></a>
</p>

I’m curious about what happens between a **power meter** and a **control room**. How do you tell a steady reading from a sensor that’s stopped reporting?

<details>
<summary><strong>Open my field notebook</strong></summary>

<picture><source media="(prefers-reduced-motion: reduce)" srcset="./kevin-type-still.svg"><img width="96" align="right" alt="Kevin typing on a laptop" src="./kevin-type.svg"></picture>

I’m Phyo Pyae Kyaw, or Kevin. I’m from Myanmar and study electrical engineering and smart grid technology at **Chiang Mai University** in Thailand.

I like building small systems I can test end to end. My current interests are embedded sensing, network reliability and SCADA security.

</details>

### From meter to monitor

<p align="center">
  <picture><source media="(max-width: 640px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./kevin-signal-dark-phone-still.svg"><source media="(max-width: 640px) and (prefers-reduced-motion: reduce)" srcset="./kevin-signal-light-phone-still.svg"><source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="./kevin-signal-dark-phone.svg"><source media="(max-width: 640px)" srcset="./kevin-signal-light-phone.svg"><source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./kevin-signal-dark-still.svg"><source media="(prefers-reduced-motion: reduce)" srcset="./kevin-signal-light-still.svg"><source media="(prefers-color-scheme: dark)" srcset="./kevin-signal-dark.svg"><img width="100%" alt="A meter reads 230 V. The sensor and gateway both show 03:14. The dashboard shows 03:07." src="./kevin-signal-light.svg"></picture>
</p>

<details>
<summary><strong>Solve the missing reading puzzle</strong></summary>

<picture><source media="(prefers-reduced-motion: reduce)" srcset="./kevin-peek-still.svg"><img width="68" align="right" alt="Kevin peeks around the corner" src="./kevin-peek.svg"></picture>

The sensor and gateway both recorded a sample at **03:14**. The dashboard still shows **03:07**. Where would you investigate first?

<details>
<summary>At the meter</summary>

The meter still reads 230 V. The sensor picked up a fresh sample at 03:14. Try following that sample one step further.

</details>

<details>
<summary>Between the sensor and gateway</summary>

The gateway received the 03:14 sample. The reading made it this far. Which screen is still showing the old one?

</details>

<details>
<summary>Between the gateway and dashboard</summary>

**That’s the gap.** The gateway received the new reading, but the dashboard still shows the old one. I’d check whether the gateway forwarded the sample and whether the dashboard accepted it.

<p align="center">
  <picture><source media="(prefers-reduced-motion: reduce)" srcset="./kevin-charge-still.svg"><img width="113" alt="Kevin celebrates with a blue energy cube" src="./kevin-charge.svg"></picture>
</p>

</details>

</details>

### Selected work

<p align="center">
  <a href="https://github.com/kevinismiddleton/KevNexus"><picture><source media="(max-width: 640px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./kevin-nexus-dark-phone-still.svg"><source media="(max-width: 640px) and (prefers-reduced-motion: reduce)" srcset="./kevin-nexus-light-phone-still.svg"><source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="./kevin-nexus-dark-phone.svg"><source media="(max-width: 640px)" srcset="./kevin-nexus-light-phone.svg"><source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./kevin-nexus-dark-still.svg"><source media="(prefers-reduced-motion: reduce)" srcset="./kevin-nexus-light-still.svg"><source media="(prefers-color-scheme: dark)" srcset="./kevin-nexus-dark.svg"><img width="100%" alt="KevNexus — a React and TypeScript portfolio with code review powered by Gemini. Open the repository." src="./kevin-nexus-light.svg"></picture></a>
</p>

<p align="center">
  <a href="https://github.com/kevinismiddleton/custom-teams-tab"><picture><source media="(max-width: 640px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./kevin-teams-dark-phone-still.svg"><source media="(max-width: 640px) and (prefers-reduced-motion: reduce)" srcset="./kevin-teams-light-phone-still.svg"><source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="./kevin-teams-dark-phone.svg"><source media="(max-width: 640px)" srcset="./kevin-teams-light-phone.svg"><source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./kevin-teams-dark-still.svg"><source media="(prefers-reduced-motion: reduce)" srcset="./kevin-teams-light-still.svg"><source media="(prefers-color-scheme: dark)" srcset="./kevin-teams-dark.svg"><img width="100%" alt="Teams personal tab — a web app built with HTML, CSS and JavaScript for Microsoft Teams. Open the repository." src="./kevin-teams-light.svg"></picture></a>
</p>

### Toolkit

<p align="center">
  <picture><source media="(max-width: 640px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./kevin-kit-dark-phone-still.svg"><source media="(max-width: 640px) and (prefers-reduced-motion: reduce)" srcset="./kevin-kit-light-phone-still.svg"><source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="./kevin-kit-dark-phone.svg"><source media="(max-width: 640px)" srcset="./kevin-kit-light-phone.svg"><source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./kevin-kit-dark-still.svg"><source media="(prefers-reduced-motion: reduce)" srcset="./kevin-kit-light-still.svg"><source media="(prefers-color-scheme: dark)" srcset="./kevin-kit-dark.svg"><img width="100%" alt="Python, C++, MATLAB, Arduino, Raspberry Pi, Linux, TypeScript, React, Node.js, FastAPI, Docker and Git." src="./kevin-kit-light.svg"></picture>
</p>

### GitHub activity

<p align="center">
  <a href="https://github.com/kevinismiddleton?tab=overview"><picture><source media="(max-width: 640px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./kevin-year-dark-phone-still.svg"><source media="(max-width: 640px) and (prefers-reduced-motion: reduce)" srcset="./kevin-year-light-phone-still.svg"><source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="./kevin-year-dark-phone.svg"><source media="(max-width: 640px)" srcset="./kevin-year-light-phone.svg"><source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./kevin-year-dark-still.svg"><source media="(prefers-reduced-motion: reduce)" srcset="./kevin-year-light-still.svg"><source media="(prefers-color-scheme: dark)" srcset="./kevin-year-dark.svg"><img width="100%" alt="My public contribution calendar, total contributions and streaks over the past year. Kevin hops between readings." src="./kevin-year-light.svg"></picture></a>
</p>

<details>
<summary><strong>What’s playing?</strong></summary>

<p align="center">
  <a href="https://open.spotify.com/user/31z46lacmqlzlgamjscjegnt5f5i"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./kevin-listen-still.svg"><img width="99" alt="Kevin listening to music" src="./kevin-listen.svg"></picture><img width="300" alt="My Spotify listening status" src="https://spotify-github-profile.kittinanx.com/api/view?uid=31z46lacmqlzlgamjscjegnt5f5i&amp;cover_image=true&amp;theme=natemoo-re&amp;show_offline=true&amp;background_color=0d1117&amp;interchange=false&amp;bar_color=79baff&amp;bar_color_cover=false"></a>
</p>

</details>

<details>
<summary><strong>Say hi to Kevin</strong></summary>

<p align="center">
  <picture><source media="(prefers-reduced-motion: reduce)" srcset="./kevin-wave-still.svg"><img width="120" alt="Kevin waves hello" src="./kevin-wave.svg"></picture>
</p>

<p align="center">
  Thanks for stopping by. If you’re working on sensors, power systems or network security, <a href="https://www.linkedin.com/in/kevinscottmiddleton/">let’s talk on LinkedIn</a>.
</p>

</details>

<p align="center">
  <picture><source media="(max-width: 640px) and (prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./kevin-goodnight-dark-phone-still.svg"><source media="(max-width: 640px) and (prefers-reduced-motion: reduce)" srcset="./kevin-goodnight-light-phone-still.svg"><source media="(max-width: 640px) and (prefers-color-scheme: dark)" srcset="./kevin-goodnight-dark-phone.svg"><source media="(max-width: 640px)" srcset="./kevin-goodnight-light-phone.svg"><source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./kevin-goodnight-dark-still.svg"><source media="(prefers-reduced-motion: reduce)" srcset="./kevin-goodnight-light-still.svg"><source media="(prefers-color-scheme: dark)" srcset="./kevin-goodnight-dark.svg"><img width="100%" alt="I debug circuits by day, packets by night." src="./kevin-goodnight-light.svg"></picture>
</p>

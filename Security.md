![Banner MagicChatbox TOS](https://github.com/user-attachments/assets/7234f0fa-ace3-46c7-af60-860a892e1982)

> [!CAUTION]  
> **MagicChatbox Terms of Service (TOS)**  
> *Effective as of Day 20 | Month 12 | Year 2026*

# MagicChatbox Terms of Service (TOS)

These Terms are the rules for using MagicChatbox, and they say what the app reads, sends and keeps. Here "MagicChatbox" is the app, "we" are the MagicChatbox developers and "you" are the person using it. The Terms cover the native versions of MagicChatbox that we publish, starting with the Windows preview 1.1.0-preview.1. What you may do with the software itself (copying, changing, sharing) is in the separate [Software License Agreement](https://github.com/BoiHanny/vrcosc-magicchatbox/blob/Pre-Master/License.md). You accept both together, as version 2026.12.20.

**In short:**

- MagicChatbox is closed source. We publish the compiled app only.
- Once you have accepted these Terms, two checks are part of them and are not optional features: the account check and the update check (both in section 1). The update check works whatever you allow; the account check follows the Internet Access switch.
- When you first set MagicChatbox up, most permissions are already ticked, including Internet Access. You can untick any of them, then or later, under Privacy and safety in Options.
- There is no MagicChatbox account, and no crash reports or usage statistics are uploaded. A crash file stays on your PC unless you copy it yourself.

---

## 1. Data Collection and Monitoring

**1.1 What the account check is for.** MagicChatbox uses your VRChat account ID for one purpose: to check that account against the MagicChatbox moderation list, so that we can enforce these Terms. The ID is not used for marketing, for profiling or for anything else. Apart from what every web request carries, such as your IP address and the app version (see 1.4), MagicChatbox sends us nothing else about you.

**1.2 The ID stays in memory.** MagicChatbox keeps the account ID only in the app's memory while it runs. It does not write the ID to your data folder or to its log, and the ID is gone when you close MagicChatbox. The plain-text log in the data folder may record that the server could not be reached, or that the server reported the account as banned, but never the ID.

**1.3 Exclusion.** If a violation of these Terms is detected through this monitoring or comes to our attention (for example through a report under section 8, or by observing it within VRChat), we may exclude users, as sections 10 and 13 say.

**1.4 What is read and what is sent.** MagicChatbox looks through the start of VRChat's newest log (at most its first 64 KiB) for the line where VRChat names the account you signed in with. It sends only that account's ID to a MagicChatbox service, over an encrypted connection, as the one field of the request, together with the MagicChatbox version in the request's User-Agent header, which tells us how many people use each version. It does not send your VRChat display name, any other part of the log or any of your settings. Nothing beyond those 64 KiB is read, and the log text is not kept.

Like any web server, our service receives your IP address with the request, because that is how an internet connection works. We do not look at IP addresses, do not use them for anything and cannot search the records for a person by IP address. The server discards the address as soon as it has handled the request.

**1.5 When it runs.** The account check starts only after you have accepted the current version of these Terms. If you do not accept them, MagicChatbox closes and nothing is read or sent. It runs only while VRChat is running and the **Internet Access** permission is on: MagicChatbox looks for a VRChat process on your PC about every 30 seconds. It checks soon after VRChat starts, usually within a few minutes, because VRChat's log has to name your account first, and then every 15 minutes while VRChat keeps running. If you restart VRChat or switch accounts, MagicChatbox may notice only at its next scheduled check.

**1.6 Part of these Terms, and it follows the Internet switch.** The account check is part of these Terms and is not one of the optional features. It does not need the **VRChat Log Reader** permission. It does follow the **Internet Access** permission: while that permission is off, MagicChatbox does not look for VRChat, does not read the log for it and sends nothing, and the check picks up again when you turn the permission back on. The other way to stop it is to stop using MagicChatbox.

**1.7 If the account is banned.** If the server answers that the account is banned, MagicChatbox shows a notice with the reason the server gave, if there is one, and then closes. It sends nothing more. Starting MagicChatbox again while VRChat is running repeats the check.

**1.8 If the service is not available.** MagicChatbox asks our service once, as soon as the account check has your account ID after you start MagicChatbox. If the service is not available (the connection is refused or cannot be made, the address cannot be found, the server answers that the page does not exist or with a server error, or the request times out), you can keep using MagicChatbox. Nothing is stored to send later, and MagicChatbox does not ask again until you start it the next time. If the service answers that it is not in use, MagicChatbox stops asking until it is next started. While the service is available, MagicChatbox checks every 15 minutes as described above. If one of those later requests gets no usable answer, it asks again after 1 minute, then after waits that double (2, 4 and 8 minutes) up to 15 minutes. If VRChat's log does not name an account yet, nothing is sent and MagicChatbox looks again after 1 minute, then after waits that double up to 15 minutes.

**1.9 Where it runs.** The account check runs in the Windows version of MagicChatbox. The version that runs on a headset by itself does not run it.

**1.10 The update check.** MagicChatbox asks api.github.com for the list of releases of this project (github.com/BoiHanny/vrcosc-magicchatbox), to compare the newest published version with the one you run. It does this when you press Check for updates and, while the start-up update check is on in Options (it is by default), when MagicChatbox starts and again about every six hours while it runs. Like the account check, the update check is part of these Terms and is not one of the optional permissions: it works whether or not you have allowed the **Internet Access** permission. It sends no account or personal data and not the version you run. GitHub sees these requests as it sees any other, for example your IP address and the app's name as the user agent. MagicChatbox shows the newest version it found, its date and how it compares with the version you run.

MagicChatbox never installs an update without your click. When you click Update now, the update is downloaded from this project's own releases on GitHub (github.com and its download hosts objects.githubusercontent.com and release-assets.githubusercontent.com), checked against its published SHA-256 checksum and installed, and MagicChatbox restarts. If the automatic setting for stable updates is on, a stable update may be downloaded and checked in the background; it is still installed only when you choose Restart. Like the check, the download is part of these Terms and works whether or not you have allowed the **Internet Access** permission. We may stop supporting a version. A version we no longer support gets no more updates, and MagicChatbox tells you when the version you run is no longer supported.

**1.11 Permissions and your choices.** Every other feature that reaches something outside MagicChatbox waits for the permission it needs. When you first set MagicChatbox up, the setup list shows what it can reach, and most of it is already ticked: Media Session, Internet Access, AFK Sensor, Avatar Link (reading and writing to your VRChat avatar), VRChat Log Reader, Voicemod and Shockers. These start unticked: Window Activity, hardware monitoring, VR tracker battery, network statistics, the Soundpad bridge, VR performance and OBS Studio. You can untick anything before you accept, and you can change any choice at any time under Privacy and safety in Options. A feature that needs a permission does not run until it is allowed. The update check is not among them (see 1.10), and the account check needs only Internet Access (see 1.6).

If you allow the optional **VRChat Log Reader** permission, MagicChatbox reads VRChat's log files on your PC for world, player and session information. It does not send what it reads to us. The account check above is separate and does not use this permission.

**1.12 What stays on your PC.** MagicChatbox keeps your settings, statuses, chat history, permission choices, backups and a plain-text log in its data folder on your PC. On Windows, individual sign-in tokens and keys are encrypted for your Windows account; everything else in the folder is not encrypted. We do not upload this folder. MagicChatbox has no account of its own and does not upload crash reports or usage statistics. When the app crashes it saves a crash file in its log folder on your PC. The file holds the error message, where in the app it happened and a copy of the recent log, with your Windows user name, e-mail and IP addresses, tokens, the query part of web addresses and similar details taken out. It stays on your PC unless you copy or send it yourself. Resetting a section on an Options page keeps your sign-ins and keys.

**1.13 What others see.** What MagicChatbox writes to your VRChat chatbox is shown by VRChat to the other people in your instance, and what you let it put on your Discord profile is shown by Discord. If you allow Window Activity and choose to show the window or page title of a program (for example the title of a web page in your browser), that title goes into your chatbox and the other players in your instance can read it. Titles stay off for every program until you turn them on, and the titles of private or incognito browser windows are hidden by default. What you send to a service you connect (section 9) is handled under that service's own terms.

---

## 2. Respectful Behavior

- **2.1** You must behave respectfully and courteously. Harassment, insults or threats toward others are strictly prohibited.
- **2.2** Hate speech or discrimination (for example racism, anti-Semitism, homophobia) will result in immediate exclusion.

---

## 3. Prohibited Activities

- **3.1** MagicChatbox must not be used for any illegal, fraudulent or malicious purpose. This includes:
  - Attempts to hack, attack or compromise the system.
  - Using the software to harass, threaten or harm others.
  - Distributing malware, spyware, viruses or other harmful software.

---

## 4. Compliance with Laws

- **4.1** You must use MagicChatbox in accordance with all applicable local, national and international laws, including data protection and privacy regulations.
- **4.2** Any violation of applicable laws may result in your immediate ban from MagicChatbox and may prompt legal action.

---

## 5. Content Responsibility

- **5.1** You are solely responsible for any content you create, transmit or display while using MagicChatbox.
- **5.2** We may remove any content that violates these Terms or is unlawful, without prior notice.

---

## 6. Impersonation

- **6.1** You must not impersonate MagicChatbox administrators, developers or team members. Any false representation will result in immediate consequences.

---

## 7. Account Security

- **7.1** Safeguard your account credentials; sharing them is prohibited.
- **7.2** We are not liable for losses resulting from unauthorized access to your accounts.
- **7.3** MagicChatbox has no user accounts of its own. This section is about your accounts with VRChat and with the services you connect to MagicChatbox (see section 9).

---

## 8. Reporting Violations

- **8.1** If you observe any violations of these Terms, report them confidentially to the MagicChatbox support team.
- **8.2** Knowingly submitting false or malicious reports is itself a violation and may lead to sanctions.

---

## 9. Third-Party Services

- **9.1** MagicChatbox can work with third-party services, for example the Pulsoid heart rate streaming service, Spotify, Twitch, TikTok, Discord, OpenAI and other AI, speech and translation providers you choose (see 9.11), PiShock, OpenShock, weather providers, LRCLIB for lyrics, a text-to-speech service and the web addresses you set in your own reaction webhooks, and with programs on your PC such as OBS Studio, Voicemod and Soundpad. We are not responsible for third-party policies.
- **9.2** By using features provided by third parties (such as the Pulsoid module), you agree to comply with their respective terms (for example, Pulsoid's [Terms of Service](https://pulsoid.net/legal) and documentation).
- **9.3** These features do not run until you have allowed the permission they need. When you use one, the service receives what it needs to work, for example your sign-in details, the text or audio you send to the AI, speech or translation service you choose (see 9.11), the title and artist of the song you are playing (see 9.10), the text you choose to have spoken by the text-to-speech service, or the commands you send to PiShock or OpenShock. Its own terms and privacy policy apply to that data.
- **9.4** The text-to-speech service (gesserit.co) is run by a third party, not by us. The text you have spoken goes to that service.
- **9.5** The Heart rate page shows an offer for Pulsoid: 15% off a Pulsoid BRO subscription for new subscriptions. The offer and any purchase are between you and Pulsoid, under Pulsoid's terms.
- **9.6** Shockers send commands to PiShock or OpenShock devices that you connect yourself. The setup ticks Shockers like the other permissions, but real output to a device needs your confirmation on the Shockers page. The safety limits you set are yours to keep right. In particular, "refuse while my heart rate is high" can only work when a heart rate reading is available: with no reading, shocks are not refused.
- **9.7** Toys is an adult integration for devices that you connect yourself, through Intiface Central. It stays hidden until you turn on Show adult integrations in Options and confirm that you are 18 or older, and it runs only while the age check and your Toys permission allow it. You use it at your own risk, and you are responsible for how you use it. MagicChatbox does not connect to Intiface Central until you press Connect, or until you have turned on Auto-connect, which is off unless you switch it on. It sends commands only to the Intiface Central address you set, on this PC or on your own network, never to the public internet. Other players in VRChat can touch your avatar and so can drive your devices, so set up a way to stop from inside VR before you start. You can stop the toys at any time. MagicChatbox also stops them when you turn Toys off, disconnect, lock or sleep your PC, close MagicChatbox, reach your session limit, enter an instance where Toys is not allowed, or a safety check trips, and it does not start them again by itself. Toys reads VRChat's own log to check which kind of instance you are in and pauses in public instances unless you turn that check off in the Options (a confirmation explains why). No world or instance names are stored. Nothing about your devices is sent to us. MagicChatbox is not affiliated with VRChat, VRCFury, OSC Goes Brrr, Buttplug or Intiface.
- **9.8** A theme or layout file can carry value chips. A value chip is a small placeholder that MagicChatbox replaces with a live value from one of your integrations, such as a heart rate or a song title, and what it shows can appear in your chatbox, which VRChat shows to the other people in your instance (see 1.13). When you import a theme or layout file that contains value chips, MagicChatbox lists the values first and stores nothing until you answer. Allow keeps the file as it is, Remove those chips keeps the rest without them, and Cancel drops the file. The built-in themes carry no value chips. You are responsible for what a theme or layout that you import shows.
- **9.9** Shock devices can hurt. Shockers is not behind an 18+ gate: you, and every person whose device you connect or whose shocker you use, are responsible for how shocks are used. Use shock devices only with the consent of everyone involved, and keep a way to stop within reach. MagicChatbox is not responsible for harm from the use of shock devices, or for what the software does when you or the people you connect configure or trigger it.
- **9.10** Lyrics looks up the song you are playing at LRCLIB (lrclib.net), a lyrics database run by a third party, not by us. It needs the **Media Session** and **Internet Access** permissions and does nothing without them. When it looks up a song, MagicChatbox sends LRCLIB the track title and artist, and the album and length when they are known. LRCLIB also receives your IP address, as any web server does, and the app's name and version in the user agent. No cover picture and nothing else about you is sent. Lyric files you keep on your PC are read without sending anything. LRCLIB's own terms and privacy policy apply to what it receives.
- **9.11** Voice and AI features send data only to the service you pick, and only with your own account or key for that service, which you sign in to or enter yourself. MagicChatbox has no account for them and nothing goes to us. The online services it supports are OpenAI, Anthropic, Google (Gemini), xAI (Grok), DeepL, Deepgram, ElevenLabs, Microsoft Azure Speech and AssemblyAI; Ollama and LM Studio run on your own PC, and nothing leaves it. Each step sends different data: speech recognition sends your microphone audio, or an audio file you chose, to the speech-to-text service you picked; AI answers and translation send the text you want worked on, with the languages and style you chose, to the AI or translation service you picked; spoken output sends the text to be spoken to the voice service you picked. Every request also carries your key and, as with any web request, your IP address. These are your own accounts with those services: their prices, limits, terms and privacy policies apply to what they receive. Offline recognition and models you download run on your PC. A model file is downloaded from its publisher (Hugging Face, GitHub, Alpha Cephei or the Python Package Index) only when you ask for that model, and only the request for the file leaves your PC.
- **9.12** The TikTok voices are made by a relay: a service that we choose and that someone else runs, not us. When you pick a TikTok voice, the text to be spoken and the name of the voice go to our service for this, and only while the Internet Access permission is on. The audio comes back. A long line is cut into pieces of at most 200 characters, up to 8 pieces, and nothing else about you is sent.

---

## 10. Termination of Service

- **10.1** We may suspend or end your access at any time without prior notice.
- **10.2** If your access ends, you must stop using MagicChatbox and, if told to, remove any copies of the software.

---

## 11. User Feedback

- **11.1** By submitting feedback to MagicChatbox, you grant us a non-exclusive, perpetual, irrevocable, royalty-free license to use and modify your suggestions.

---

## 12. Disclaimer of Warranty; Limitation of Liability

- **12.1** MagicChatbox is provided "AS IS" and "AS AVAILABLE", without any warranties.
- **12.2** To the fullest extent permitted by law, we are not liable for any indirect, incidental or consequential damages arising from your use of the software.

---

## 13. Administrative Discretion

- **13.1** MagicChatbox administrators have full discretion to enforce these Terms. They may ban or suspend users at any time without obligation to provide reasons.

---

## 14. Changes to Terms

- **14.1** We may update these Terms at any time. Significant changes will be announced. By continuing to use MagicChatbox after any change, you agree to the revised Terms.
- **14.2** When the version of these Terms changes, MagicChatbox makes the new Terms available to read when it next starts and asks you to accept them before it continues. If you do not accept them, MagicChatbox closes.

---

## 15. Governing Law

- **15.1** These Terms are governed by the laws of the jurisdiction in which the MagicChatbox developers are located. Any disputes are subject to the exclusive jurisdiction of those courts.

---

## 16. Advertising

Advertising through the system is permitted under the following conditions:

- Brand Integrity: Advertisements must not harm the reputation or image of MagicChatbox.
- Legality: Advertisements must not promote or support illegal activities in any applicable jurisdiction.
- Transparency: Advertisements must not be misleading or deceptive, especially if intended to exploit or defraud users.
- Clear Labeling: All advertisements must be clearly identifiable as such and appropriately labeled.
- Data Protection Compliance: All advertisements must comply with applicable data protection laws and must not involve unauthorized data collection or sharing.

---

``By using MagicChatbox, you confirm your agreement to these Terms of Service and commit to adhering to them.``

> [!IMPORTANT]  
> **For more information on bans, please refer to ["Punishment"](https://github.com/BoiHanny/vrcosc-magicchatbox/wiki/Punishment).**

> *Note: For licensing and distribution policies, please see the [MagicChatbox Software License Agreement (SLA)](https://github.com/BoiHanny/vrcosc-magicchatbox/blob/Pre-Master/License.md).*

<div align="center">

# MagicChatbox

**Your VRChat chatbox, but alive.**

[![Discord](https://img.shields.io/discord/1078818850218450994?style=for-the-badge&color=512BD4&label=Discord&logo=discord&logoColor=white)](https://discord.gg/magicchatbox)
[![Downloads](https://img.shields.io/github/downloads/BoiHanny/vrcosc-magicchatbox/total?style=for-the-badge&color=512BD4&label=Downloads)](https://github.com/BoiHanny/vrcosc-magicchatbox/releases)

[Download](#download) · [What it does](#what-it-does) · [Privacy](#privacy) · [Updating](#updating) · [Support](#support) · [License](#license)

</div>

MagicChatbox writes to your VRChat chatbox over OSC: your status, the song you hear, your heart rate, the time and more, built into one message you design yourself. It can also react to what happens, for example by driving your avatar's parameters. Version 1.1.0-preview.1 is a new app for Windows 11, rebuilt from the ground up. It is a preview, so expect rough edges and tell us what you find.

![The Composer page with a timeline of items and the Live panel preview](docs/images/composer.png)

<sub>The Composer page. The screenshots on this page use made-up sample data.</sub>

## Download

Get MagicChatbox from the [Releases page](https://github.com/BoiHanny/vrcosc-magicchatbox/releases). The newest version is the pre-release MagicChatbox 1.1.0-preview.1. Releases named 0.9.x are the earlier app.

1. Download `MagicChatbox-1.1.0-preview.1-win-x64.exe` from the release.
2. Put it in a normal folder you can write to, for example a new folder in Documents. The app replaces its own file there when you accept an update.
3. Double-click it. There is nothing to install and no administrator prompt.
4. In VRChat, turn on OSC: open the action menu (R), then Options, OSC, Enabled.

The release named "MagicChatbox 1.1.0-preview.1 (update from 0.9.x)" has a zip with the same `MagicChatbox.exe`, a `README-FIRST.txt` and the third-party notices. You can use either one.

**Requirements**

- Windows 11 24H2 or newer, 64-bit (x64). Windows 10 is not supported yet: it may work, but it is untested.
- No .NET install: the runtime is inside the exe (about 100 MB).
- VRChat with OSC turned on.
- Some features need their own account or program, for example Pulsoid for heart rate, Spotify, an OpenAI API key, OBS with obs-websocket, Soundpad, Voicemod or SteamVR. Each one is optional.

**Signature and SmartScreen**

Official releases are signed by "MagicChatbox". To check, right-click the exe, choose Properties, then Digital Signatures. A new version can still show "Windows protected your PC" (SmartScreen) for a while, because Windows builds trust in each new file over time. If the signature says MagicChatbox and the checksum matches, click More info, then Run anyway. If Windows 11 Smart App Control blocks it and there is no Run anyway, tell us on Discord.

**Check the file (optional)**

GitHub shows a `sha256:` checksum next to each file on the release page, and the exe has a `.sha256` file beside it. In PowerShell, in the folder with the file:

```powershell
Get-FileHash .\MagicChatbox-1.1.0-preview.1-win-x64.exe -Algorithm SHA256
```

The hash must equal the published one (upper or lower case does not matter). The `MagicChatbox.exe` in the zip has the same hash. If it does not match, do not run the file.

## What it does

### Six pages

Integrations, Composer, Status, Reactions, Chatting and Options. The Live panel sits beside every page and shows what goes to your chatbox.

### Build your message (Composer)

- **Timeline.** Build the message from items (status, song, lyrics, heart rate, time, weather and more) on a timeline with lanes, a loop length and a speed. A preview shows what fits in VRChat's 144-character, 9-row limit and why something is trimmed.
- **Starter layouts.** Just my status, Music and heart rate, Time and weather, A bit of everything, Heart rate only, Stats bar and Streamer. A new profile starts with Just my status.
- **Effects.** Typewriter, Reveal, Slide, Scroll, Marquee, Scroll text, Roll, Bounce, Chase, Blink, Pulse, Shimmer, Sparkle and Spinner, with a Try button that previews the effect on your own text.
- **Themes.** Give the whole message or one item a theme (borders, decorations, effects). There are eight built-in themes: Neon Card, Terminal, Cozy Garden, Now Playing, Retro Blocks, Starfield, Marquee Bar and Quiet. Save your own and export or import them as files.
- **Value chips.** Put live values (heart rate, song title, counters and more) anywhere in your own text. An imported theme or layout with value chips lists its values first and stores nothing until you allow it.

### Status, chatting and away

![The Status page with sample status lines and the Live panel](docs/images/status.png)

- **Status.** Write status lines, group them in sets, drag to reorder and show one now. Choose Rotate, Random or Only this set. Status lines can hold live values. A new profile starts in the "Start here" set with rotation on.
- **Chatting.** Type straight into the VRChat chatbox, with live typing, autocomplete and a message history.
- **AI helpers.** Spell check, improve, translate, shorten and a conversation starter on the Chatting page, with your own OpenAI API key. Off until you add a key.
- **Speech to text.** Dictate a message. The audio goes to OpenAI for transcription with your key, only while you record.
- **Text to speech.** Speak your messages aloud with TikTok voices, through a third-party relay. Off by default.
- **Away.** Notices when you stop using keyboard and mouse and shows an away line with a timer. Pick an away style, or set yourself away by hand from the Live panel or the tray.
- **Scoreboard.** Shows your counters (for example boops or jumps) in the chatbox.

### Reactions

- **Triggers and steps.** When something happens (you go away or come back, someone boops or shocks you, your heart rate enters a zone or sets a record, a counter hits a milestone, you leave an instance, a hotkey, a timer and more), run steps: chatbox lines, avatar parameters, status sets, settings, counters, VRChat inputs, OBS, shockers, Soundpad or Voicemod sounds, media control, notifications, webhooks, waits and conditions.
- **Ideas.** 43 ready-made starters: 38 reactions and 5 live links. Each one is off until you turn it on, except Count my jumps, which is on from the start (delete it if you do not want it).
- **Live links.** Link two values all the time, for example your heart rate to a blush parameter on your avatar.
- **Counters and Activity.** Count things, see what ran in the Activity feed, and use Try to see why something did not run.
- **Value picker.** Find any value by folder or in a list. The Changes tab shows what just moved on your avatar.
- **Webhooks.** A step can call a web address you write. It needs Internet Access unless the address is on this PC.

### Integrations

The Integrations page has 22 tiles. Each has an on/off switch and a link to its settings, and you can hide and reorder tiles. Twitch, TikTok, Discord, VRChat radar, VR performance, VR gear battery, Network speed, Soundpad and osu! start hidden on a new profile; you can show them at any time.

**Music**

- **Media link.** Shows what is playing in any app that uses the Windows media controls, with a seekbar style. No account needed.
- **Spotify.** Sign in for the track, the artist and controls (previous, pause, next, like, shuffle, repeat). When Spotify and Media link show the same song, it is shown once.
- **Lyrics.** Synced lyrics, line by line, from LRCLIB or your own `.lrc` files.
- **osu!** Song, player and live score from the tosu companion on this PC.

**You and your PC**

- **Time.** Your local time, with 24-hour, time zone and daylight-saving options.
- **Weather.** Current weather from Open-Meteo for a place you choose. It uses your IP address for the location only if you pick that option.
- **Heart rate (Pulsoid).** Live heart rate over Pulsoid's real-time connection, with zones, statistics, the tracker battery on the tile, and optional avatar parameters. MagicChatbox users can get [15% off Pulsoid's BRO plan](https://github.com/BoiHanny/vrcosc-magicchatbox/wiki/Unlock-a-15%25-Discount-on-Pulsoid's-BRO-Plan).
- **Heart rate for VRChat worlds.** Sends your heart rate to worlds that read it, through a loopMIDI port. The settings page can install loopMIDI, add the port and set the VRChat launch option, each only when you press its button.
- **Component stats.** CPU, GPU, RAM and VRAM readings. No kernel driver is installed.
- **Network speed.** Download and upload rates from the network counters. No packet contents are read.
- **Window activity.** Shows which app you are using. No screenshots are taken.

**VR**

- **Avatar link.** Reads and drives your VRChat avatar parameters over OSC and OSCQuery. Reactions, live links and counters use it.
- **VR performance and VR gear battery.** SteamVR frame timing, and the battery of your headset, controllers and trackers.
- **VR or desktop.** Uses VRChat's own VR mode while VRChat runs, otherwise SteamVR (or the Oculus software, experimental). Each item can show only in VR, only on desktop, or both.
- **Standalone Quest or another PC.** Connect to VRChat on a standalone Quest or another PC on your home network. No port forwarding.
- **SteamVR start and quit.** Optional: start MagicChatbox to the tray when SteamVR starts, and close it with SteamVR.

**Streaming and social**

- **VRChat radar.** World, instance, and who joins and leaves, read from VRChat's own log on this PC.
- **Twitch.** Live status, viewers and followers. Reactions can post announcements and shoutouts.
- **TikTok LIVE.** Follower count and live events. The LIVE connection is experimental, you have to confirm that it may break, and it uses a third-party signing service.
- **Discord.** Your voice call state in the chatbox, and your VRChat activity on your Discord status (Rich Presence).
- **OBS Studio.** Reads scene and stream state through obs-websocket. Reactions can switch scenes, start or stop recording and streaming, and mute sources.

**Sounds**

- **Voicemod.** Your Voicemod soundboard and voices, from MagicChatbox and from reactions. The microphone control is off by default.
- **Soundpad.** Shows and plays Soundpad sounds through Soundpad's local connection.

**Devices**

- **Shockers (PiShock, OpenShock).** Reactions can beep, vibrate or shock within limits you set. The safe word hotkey (Alt+Delete) stops every device action at once.
- **Adults-only integrations.** Toys (through Intiface Central) is for adults only. It stays hidden until you pass the 18+ age check in Options, Privacy and safety (run VRChat on the desktop, not in VR, for the check), then turn them on in the Adult integrations tab of Options, Privacy and safety. The age check uses VRChat's own 18+ instances and reads VRChat's log on this PC. Nothing is sent, and the app never sees your ID or birth date.

### Around the app

- **Live panel.** A preview of your chatbox with its character count, the status set, auto-cycle, the away style with Away now, and the VRChat connection.
- **Top bar.** Chatbox and Microphone switches, a notification bell, Help, and Search (Ctrl+F) for any page or setting.
- **Tray and quick message.** Click the tray icon, or press Alt+X, to send a quick line to your chatbox. The tray menu opens pages, controls media, turns output on or off, cycles your status and sets you away.
- **Hotkeys.** Alt+V turns your VRChat microphone on or off, Alt+X opens the quick message, and Alt+Delete is the safe word. Each reaction can have its own shortcut.
- **Appearance.** 16 looks (Midnight is the default), colour and contrast fine-tuning, up to 24 saved looks, share a look with a code, window transparency, interface size, effects (Rich, Subtle or Off), and reduced visuals that can turn on by themselves in VR.
- **Languages.** English, German, Spanish, French, Polish, Portuguese (Brazil), Russian, Japanese, Korean, Chinese (Simplified) and Chinese (Traditional). A language change applies after a restart.
- **Backup and recovery.** An automatic backup before each new version starts (10 are kept), Back up now, restore a backup, clean up old backups, and reset your statuses to the starters.
- **Profiles.** Add `-profile=N` to a shortcut to keep a separate set of settings in its own folder.

## Privacy

- **Nothing runs until you answer the setup guide.** At the first start you choose the language and what the app may use. There are 14 access cards. Seven start ticked: Media Session, Internet Access, AFK Sensor, Avatar Link, VRChat Log Reader, Voicemod Control and Shockers. Seven start unticked: Window Activity, Hardware Monitor, Network Statistics, VR Tracker Battery, VR Performance, Soundpad Bridge and OBS Studio. Untick anything you do not want before you accept. You can change every choice later in Options, Privacy and safety.
- **Terms and License.** To use the app you accept the Terms of Service and the Software License (both version 2026.11.30). "Exit MagicChatbox" quits instead. When a new version of the Terms comes out, the app asks again.
- **Asked when used.** osu!, heart rate for VRChat worlds, the avatar list and the age check ask their own permission when you use them.
- **Online integrations** need Internet Access. Each one lists in the app which hosts it contacts and what it sends. Most talk only to their own service; a few go through a third party: Weather's IP-based place uses ipapi.co, TikTok LIVE uses a signing service, and text-to-speech uses a relay for TikTok's voices. Shockers connect to their own service and are controlled by the Shockers card.
- **Keys and tokens** are stored encrypted with Windows DPAPI.
- **Crash files** stay on your PC, with personal details taken out. Nothing is uploaded. At the next start a card offers Copy report and Open log folder, so you can choose to share it.

Two things are part of the Terms, not permissions:

- **The update check** asks the releases of this repository on GitHub whether a newer version exists. It sends no account data and not your version.
- **The account check.** While VRChat runs, the app reads your VRChat account ID from the start of VRChat's newest log and checks it against the MagicChatbox moderation service, soon after VRChat starts and then every 15 minutes. Only the ID is sent. A banned account sees a notice and the app closes. Offline, the app keeps working.

The [Terms of Service](Security.md) say in full what the app reads, sends and keeps.

**Where your data lives**

- Settings, backups and logs are in `%APPDATA%\MagicChatbox` (paste that line into the Explorer address bar). With `-profile=N` the folder is `MagicChatbox-profile-N`.
- Logs and crash files are in its `Logs` folder.
- Next to the exe the app writes only its update files: `MagicChatbox.exe.new` while an update installs, `MagicChatbox.exe.old` (the previous version) afterwards, `MagicChatbox.exe.swap` for a moment during the swap, and `MagicChatbox.exe.bad` if an update did not start and the app went back to the old file.
- To remove the app, delete the exe and, if you want your settings gone too, that folder.

## Updating

MagicChatbox looks for a newer version at start, about every six hours while it is open, and when you press Check for updates in Options, Updates. A preview build looks for new previews. When a newer version exists, the app tells you. One click on Update now downloads it, checks its checksum and that it is signed by MagicChatbox, swaps the file and restarts. If the new version does not start, the app goes back to the old one by itself. Nothing installs without that click.

To install a signed version you downloaded yourself, use "Choose signed EXE or ZIP" on the Updates page. If the app says your version is no longer supported, update it: that version no longer gets fixes.

**Coming from 0.9.x**

- The easiest way: download the new exe into a new folder and start it. At its first start it makes a backup and copies your 0.9.x settings once. The old folder is never changed, and the old app stays where it is.
- From 0.9.223 on you can also update from inside the old app: turn on test (pre-release) versions in its Options and press its update button, or choose "Install from a ZIP file" and pick the zip from the "(update from 0.9.x)" release. On 0.9.222 and older, use the new-folder way above, and do not use the old app's update button with test versions turned on: it may offer this release and then fail to install it. The old updater replaces everything in the old app's folder with the new app. Your settings are kept, because they live in a different folder.
- The 0.9.x downloads stay on the [Releases page](https://github.com/BoiHanny/vrcosc-magicchatbox/releases) if you want to go back.

## Support

- **Discord:** [discord.gg/magicchatbox](https://discord.gg/magicchatbox) is the fastest way to get help.
- **Issues:** report a bug on [GitHub Issues](https://github.com/BoiHanny/vrcosc-magicchatbox/issues/new/choose).
- **Wiki:** the [wiki](https://github.com/BoiHanny/vrcosc-magicchatbox/wiki) was written for 0.9.x, so some pages still describe the earlier app.

See [Support.md](Support.md) for what to include in a report.

## Security

To report a security problem, see the [security policy](.github/SECURITY.md). The file [Security.md](Security.md) holds the Terms of Service; it keeps that name because the apps link to it.

## License

MagicChatbox 1.1 and later is closed-source software, published here as a built program only. It is covered by the [Software License](License.md) and the [Terms of Service](Security.md), both version 2026.11.30, which you also read and accept in the app. Third-party components keep their own licenses; their notices are in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) in this repository and in the zip.

The earlier 0.9.x source code is archived in [archive/0.9.x](archive/0.9.x/README.md). It is no longer maintained and keeps the source-available license it was published with (22 March 2025), in [archive/0.9.x/License.md](archive/0.9.x/License.md). The License and Terms links in the 0.9.x app open the current texts above, which do not cover 0.9.x; the 0.9.x texts are the ones in that folder. This repository no longer publishes source code: it is the home of MagicChatbox releases and support.

## Credits

Made with 💜 by **BoiHanny** and the MagicChatbox community.

- [Staff](information/Staff.md): the team behind MagicChatbox
- [Funding](information/Funding.md): our advocates
- Support the project on [Buy Me a Coffee](https://www.buymeacoffee.com/boihanny), or use the Sponsor button at the top of this page.

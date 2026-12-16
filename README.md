<h1 align="center">
  <img src="docs/images/magicchatbox-logo.png" width="86" alt=""><br>MagicChatbox for Windows
</h1>
<p align="center">
  <strong>Show what’s playing. Rotate your statuses. Make a boop count.</strong><br>
  Build what your VRChat chatbox shows with music, live stats, and your own layouts.
</p>
<p align="center">
  <a href="https://github.com/BoiHanny/vrcosc-magicchatbox/releases/download/native-v1.1.0-preview.4/MagicChatbox-1.1.0-preview.4-win-x64.exe"><img src="docs/images/download-windows.png" width="187" height="34" alt="Download the Windows EXE"></a>
  &nbsp;
  <a href="https://github.com/BoiHanny/vrcosc-magicchatbox/releases/download/v1.1.0-preview.4/MagicChatbox-1.1.0-preview.4-win-x64.zip"><img src="docs/images/update-from-09.png" width="141" height="34" alt="Download the 0.9.x upgrade ZIP"></a>
</p>
<p align="center"><sub><strong>Windows 11 24H2 or newer · x64 · Preview 4</strong></sub></p>

- **New install or keeping both apps?** Run the **Windows EXE** in its own writable folder.
- **Replacing 0.9.223 or later with the default profile?** Use the **Upgrade ZIP** in the old app. [Upgrade instructions](#upgrade-from-09x)
- **Already on Preview 1, 2 or 3?** Open **Options → Updates**.

<p align="center">
  <a href="#quick-start">Quick start</a> · <a href="#feature-tour">Feature tour</a> · <a href="https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/native-v1.1.0-preview.4">Release notes</a> · <a href="#support">Get help</a>
</p>

## What’s new in Preview 4

- **Voice** is rebuilt. Pick from 11 speech recognition engines, 5 of them offline on your PC, and more voices that can read your messages aloud. **Clean voice** removes background noise, **read-back** plays a message in your headphones before it is sent, and a dictation mic sits in the main text fields.
- **Captions** get their own page and a caption window for OBS with 9 themes. Live captions roll into the VRChat chatbox as you speak.
- **Chatting** can translate or restyle a message as you send it, and every message gets a status and **Delete**. **Pause Chatbox** is one click in the Live panel.
- **Reactions** can start when you say a phrase or when a sound ends. **Live links** get **Undo** after delete and a working **Fix it**.
- The Composer and page switching use noticeably less CPU, and several Preview 3 bugs are fixed. [Full release notes](https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/native-v1.1.0-preview.4)

## Quick start

1. Download the EXE, [verify it](#signature-and-smartscreen), and put it in its own writable folder. The .NET runtime is included.
2. Open it. On **Your privacy**, review permissions and accept the Terms of Service and Software License to continue.
3. In VRChat, open **Action Menu → Options → OSC** and turn on **Enabled**. In MagicChatbox, use the **VRChat connection** guide to check what arrives.
4. Turn on **Chatbox** at the top of MagicChatbox. Open **Status**, pick or write a line, and click **Show now**. Check **Live** for your output, then open **Composer** to change what goes into it.

**Using a headset?** Pick **This PC** when VRChat runs on your PC, including Quest Link, Air Link, and Virtual Desktop. Pick standalone when you launch VRChat on the headset itself. The guide lives in **Options → App → VRChat connection**.

## Feature tour

Screenshots use sample data. Select an image to open its full-size view.

### Play a track and watch the sidebar

The **Live** panel gives Media Link and Spotify their own players. See the track artwork and lyrics, keep playing or skip ahead, and seek when the player supports it. You can save the current track when Spotify grants library access. New profiles start with a wider sidebar, and you can drag it to fit your window.

<p align="center">
  <a href="docs/images/preview-2/sidebar-media.png"><img src="docs/images/preview-2/sidebar-media.png" width="248" alt="Live sidebar showing the Media Link and Spotify cards with track artwork, playback controls, lyrics, progress, and a Spotify save button"></a>
</p>

In **Music text**, choose one line or two. Keep long titles still, scroll them with the clock visible, or pick what gets dropped when space runs out.

### See what connected to VRChat

The **VRChat connection** guide shows live OSC traffic, avatar input, and parameter discovery as separate checks. **Reconnect** helps you find the right PC or standalone mode.

<p align="center">
  <a href="docs/images/preview-2/vrchat-connection.png"><img src="docs/images/preview-2/vrchat-connection-preview.png" width="490" alt="VRChat connection setup with separate discovery, listening, and verified avatar input next to a live OSC graph"></a>
</p>

### Compose your chatbox

Add music, lyrics, live values, and Status to the timeline. Drag either edge of a strip to set its length, or open the resizable inspector for **Effects**, **Timing**, **Layouts**, and **Text**. Hover effects to preview them at chatbox width. Use **Status** to rotate saved messages and **Chatting** for a one-off line.

<p align="center">
  <a href="docs/images/preview-2/composer-inspector.png"><img src="docs/images/preview-2/composer-inspector-preview.png" width="49%" alt="Composer timeline with the Effects tab open in the resizable inspector"></a>
  <a href="docs/images/status.png"><img src="docs/images/status-preview.png" width="49%" alt="Status sets with live values and playback controls"></a>
</p>

### Give a boop something to do

Count boops, send a chatbox line when you go away, or turn a heart rate threshold into an avatar response. Set up a counter in the reaction editor or value picker. Use **Changes** to spot avatar parameters moving in real time.

[![A Reactions rule changes a sample avatar parameter when the player’s heart rate crosses a threshold](docs/images/reactions-detail.png)](docs/images/reactions.png)

### Connect the apps you use

Pick the integrations you want, including Spotify, Windows media, Pulsoid, weather, VR gear battery, and OBS. Some integrations need their own app or account. In **Heart rate**, you can see the battery of supported Pulsoid trackers. [Pulsoid BRO offer](https://github.com/BoiHanny/vrcosc-magicchatbox/wiki/Unlock-a-15%25-Discount-on-Pulsoid%27s-BRO-Plan)

[![Spotify playback controls and lyrics status next to Pulsoid heart rate and tracker battery](docs/images/integrations-detail.png)](docs/images/integrations.png)

<details>
<summary>Adult integrations (18+)</summary>

After the local 18+ check, enable Toys in **Options → Privacy and safety → Adult integrations**. Pair supported Lovense devices over Direct Bluetooth on Windows, or connect through Intiface Central. Select the device and adjust strength in the Toys panel. Session limits and the emergency stop apply. The 18+ check uses the local VRChat log to confirm access to a VRChat 18+ instance while you are in desktop mode.

</details>

### Pick a look

Try 16 looks in **Options → Appearance**, including dark, light, and high-contrast themes. Adjust the colors and interface size for your setup.

<p align="center">
  <a href="docs/images/appearance.png"><img src="docs/images/appearance-detail.png" width="380" alt="Appearance picker showing Midnight, Daylight, Paper, Clarity, and other themes"></a>
</p>

## Upgrade from 0.9.x

| Your setup | What to do |
| --- | --- |
| **0.9.226, default profile** | In the old app, open **Options → App options → Updates**. Set **Test versions** to **Tell me**, select **Check for updates**, and choose **Try new pre-release**. |
| **0.9.223 or later, default profile** | Download and verify the bridge ZIP. In the old app’s **Updates** section, choose **Install from a ZIP file** and select it. |
| **0.9.222 or earlier, or a custom profile** | Run the EXE in a separate folder. For a custom profile, pass the same `-profile=N` option to the new EXE to import the matching data. |

On first launch, 1.1 copies compatible settings and creates a recovery backup. **Import review** shows what came across and points you to statuses, layouts, sign-ins, and backups. You can inspect a verified backup from **Backup and recovery**.

Your 0.9.x data stays in its own folder. In-app upgrades replace the program files in the old folder and keep a copy of the previous program in `%APPDATA%\Vrcosc-MagicChatbox\backup` by default. [Bridge release and ZIP checksum](https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/v1.1.0-preview.4) · [Return to 0.9.226](https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/v0.9.226)

### Signature and SmartScreen

Right-click the EXE and open **Properties → Digital Signatures** to verify a valid **MagicChatbox** signature. Compare the SHA-256 checksum with the release page or its `.exe.sha256` asset.

<details>
<summary>PowerShell checksum command</summary>

Run this from your download folder.

```powershell
Get-FileHash .\MagicChatbox-1.1.0-preview.4-win-x64.exe -Algorithm SHA256
```

</details>

Windows may show **Windows protected your PC**. Use **More info → Run anyway** only after you confirm the valid signature and matching checksum. If Smart App Control blocks the EXE and **Run anyway** is unavailable, ask for help. [MagicChatbox Discord](https://discord.gg/magicchatbox)

## Preview notes

Preview 4 is a Windows pre-release. Dense layouts and long text can hit VRChat’s chatbox limits, and effects can skip steps at the in-game send rate. Language changes require an app restart. Player and Bluetooth support varies by provider, model, and firmware. [Release notes](https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/native-v1.1.0-preview.4)

Check for new previews in **Options → Updates**. **Update now** verifies the checksum and MagicChatbox signature before replacing the EXE, and the updater restores the previous version if the replacement fails to start.

## Privacy and data

Review access under **Options → Privacy and safety**. Online integrations list what they send and which services they use. The GitHub update check and the moderation check of your VRChat account ID run independently of optional Internet Access permission. The moderation check runs while VRChat is open. [Terms of Service](https://github.com/BoiHanny/vrcosc-magicchatbox/blob/master/Security.md)

Settings, backups, and logs live in `%APPDATA%\MagicChatbox` by default. Windows encrypts stored sign-in tokens and keys for your Windows account.

## Support

Include your MagicChatbox and Windows versions, the steps you took, and what went wrong. Use **Help → Create support report** to select diagnostics, then **Open report in browser** to review them before sharing. For reports with personal data, use a private Discord ticket. [Discord](https://discord.gg/magicchatbox) · [GitHub Issues](https://github.com/BoiHanny/vrcosc-magicchatbox/issues/new/choose) · [Support guide](Support.md) · [Security reporting](.github/SECURITY.md)

## License and terms

MagicChatbox 1.1 is closed-source software distributed as a built program. The Software License Agreement and Terms of Service are both version 2026.11.30, effective 30 November 2026. Third-party components keep their own licenses. [Software License Agreement](https://github.com/BoiHanny/vrcosc-magicchatbox/blob/master/License.md) · [Terms of Service](https://github.com/BoiHanny/vrcosc-magicchatbox/blob/master/Security.md) · [Third-party notices](THIRD-PARTY-NOTICES.md)

The 0.9.x archive remains available under its original source-available license. [Archived source](archive/0.9.x/README.md) · [Original license](archive/0.9.x/License.md)

Built by **BoiHanny** and the MagicChatbox team. [Meet the team](information/Staff.md)

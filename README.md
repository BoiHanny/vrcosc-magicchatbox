<h1 align="center">
  <img src="docs/images/preview-2/release-header.png" width="100%" alt="MagicChatbox for Windows · The second preview · 1.1.0-preview.2">
</h1>
<p align="center">
  Put your status, what’s playing, and live stats in your VRChat chatbox. Build layouts and reactions that make it yours.
</p>
<p align="center">
  <a href="https://github.com/BoiHanny/vrcosc-magicchatbox/releases/download/native-v1.1.0-preview.2/MagicChatbox-1.1.0-preview.2-win-x64.exe"><img src="docs/images/download-windows.png" width="232" height="42" alt="Download the Windows EXE"></a>
  &nbsp;
  <a href="https://github.com/BoiHanny/vrcosc-magicchatbox/releases/download/v1.1.0-preview.2/MagicChatbox-1.1.0-preview.2-win-x64.zip"><img src="docs/images/update-from-09.png" width="174" height="42" alt="Download the 0.9.x upgrade ZIP"></a>
</p>
<p align="center"><sub><strong>Windows 11 24H2 or newer · x64 · Prerelease</strong></sub></p>
<p align="center">
  <a href="#quick-start">Quick start</a> · <a href="#feature-tour">Feature tour</a> · <a href="#upgrade-from-09x">Upgrade from 0.9.x</a> · <a href="#support">Get help</a>
</p>

**New here or keeping your old app?** Run the EXE in its own writable folder. **Updating in place from 0.9.223 or later?** Use the ZIP with your default profile. **Already on Preview 1?** Open **Options → Updates**. [Windows release notes](https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/native-v1.1.0-preview.2) · [0.9.x upgrade guide](https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/v1.1.0-preview.2)

## New in Preview 2

### Little players in the Live panel

Play, pause, and skip without leaving the tab you’re on. Media Link and Spotify show larger lyrics, with color from your track artwork. The sidebar starts wider on new profiles and can be resized. Seek when the player supports it, or save a track when Spotify grants library access.

<p align="center">
  <a href="docs/images/preview-2/sidebar-media.png"><img src="docs/images/preview-2/sidebar-media.png" width="248" alt="Live sidebar showing the Media Link and Spotify cards with track artwork, playback controls, lyrics, progress, and a Spotify save button"></a>
</p>

- **See what connected.** The **VRChat connection** setup guide shows OSC activity, avatar input, and parameter discovery. **Reconnect** helps you choose the right PC or standalone mode.
- **Give text room to breathe.** In **Music text**, choose one or two lines, keep titles still, or scroll them with the clock kept visible. In **Composer**, preview effects at chatbox width and resize strips from either edge.
- **See what came over.** The first-run import review points you to statuses, layouts, sign-ins, or backup and recovery. You can inspect a verified backup and prepare a report ZIP with a browser-readable summary.

<p align="center">
  <a href="docs/images/preview-2/vrchat-connection.png"><img src="docs/images/preview-2/vrchat-connection-preview.png" width="490" alt="VRChat connection setup with separate discovery, listening, and verified avatar input next to a live OSC graph"></a>
</p>

[See all changes in Preview 2](https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/native-v1.1.0-preview.2)

## Quick start

1. Download the EXE and [verify it](#signature-and-smartscreen). Put it in its own writable folder. The .NET runtime is included.
2. Open it. On **Your privacy**, review permissions and accept the Terms of Service and Software License to continue.
3. In VRChat, open **Action Menu → Options → OSC** and turn on **Enabled**. In MagicChatbox, open **Composer** and check **Live** for your chatbox output.

If you’re connecting a headset, choose **This PC** when VRChat runs on your PC, including with Quest Link, Air Link, or Virtual Desktop. Choose standalone when you launch VRChat on the headset itself. Find the guide under **Options → App → VRChat connection**.

### Signature and SmartScreen

Right-click the EXE and open **Properties → Digital Signatures** to verify a valid **MagicChatbox** signature. Compare the SHA-256 checksum with the release page or its `.exe.sha256` asset.

<details>
<summary>PowerShell checksum command</summary>

Run this from your download folder.

```powershell
Get-FileHash .\MagicChatbox-1.1.0-preview.2-win-x64.exe -Algorithm SHA256
```

</details>

Windows may show **Windows protected your PC**. Use **More info → Run anyway** only after you confirm the valid signature and matching checksum. If Smart App Control blocks the EXE and **Run anyway** is unavailable, ask for help. [MagicChatbox Discord](https://discord.gg/magicchatbox)

## Feature tour

Screenshots use sample data. Select an image to open its full-size view.

### Compose your chatbox

Add music, lyrics, live values, and Status to a timeline. Use **Effects**, **Timing**, **Layouts**, and **Text** to control when each line appears, how it fits, and which effect it uses. Keep a few preset messages in Status, then rotate them, choose one set, or pick what to show now. For a one-off message, open **Chatting**.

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

On first launch, 1.1 copies compatible settings and creates a recovery backup. Your 0.9.x data stays in its own folder. In-app upgrades replace the program files in the old folder and keep a copy of the previous program in `%APPDATA%\Vrcosc-MagicChatbox\backup` by default. [Bridge release and ZIP checksum](https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/v1.1.0-preview.2) · [Return to 0.9.226](https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/v0.9.226)

## Preview notes

Avalonia lays the groundwork for a future Linux build. Dense layouts and long text can hit VRChat’s chatbox limits, and effects can skip steps at the in-game send rate. Language changes require an app restart. Playback and device features vary by provider and hardware. [Full release notes](https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/native-v1.1.0-preview.2#known-issues)

Check for new previews in **Options → Updates**. **Update now** verifies the checksum and MagicChatbox signature before replacing the EXE, and the updater restores the previous version if the replacement fails to start.

## Privacy and data

Review access under **Options → Privacy and safety**. Online integrations list what they send and which services they use. The GitHub update check and the moderation check of your VRChat account ID run independently of optional Internet Access permission. The moderation check runs while VRChat is open. [Terms of Service](https://github.com/BoiHanny/vrcosc-magicchatbox/blob/master/Security.md)

Settings, backups, and logs live in `%APPDATA%\MagicChatbox` by default. Windows encrypts stored sign-in tokens and keys for your Windows account.

## Support

Include your MagicChatbox and Windows versions, the steps you took, and what went wrong. Use **Help → Prepare report ZIP** to select diagnostics, then **Open report in browser** to review them before sharing. For reports with personal data, use a private Discord ticket. [Discord](https://discord.gg/magicchatbox) · [GitHub Issues](https://github.com/BoiHanny/vrcosc-magicchatbox/issues/new/choose) · [Support guide](Support.md) · [Security reporting](.github/SECURITY.md)

## License and terms

MagicChatbox 1.1 is closed-source software distributed as a built program. The Software License Agreement and Terms of Service are both version 2026.11.30, effective 30 November 2026. Third-party components keep their own licenses. [Software License Agreement](https://github.com/BoiHanny/vrcosc-magicchatbox/blob/master/License.md) · [Terms of Service](https://github.com/BoiHanny/vrcosc-magicchatbox/blob/master/Security.md) · [Third-party notices](THIRD-PARTY-NOTICES.md)

The 0.9.x archive remains available under its original source-available license. [Archived source](archive/0.9.x/README.md) · [Original license](archive/0.9.x/License.md)

Built by **BoiHanny** and the MagicChatbox team. [Meet the team](information/Staff.md)

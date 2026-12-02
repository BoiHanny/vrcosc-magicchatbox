<h1 align="center">
  <img src="docs/images/preview-banner.png" width="100%" alt="MagicChatbox · VRChat chatbox · Windows preview">
</h1>
<p align="center">
  Show your status, what’s playing, and your heart rate in VRChat. Build reactions for moments like going away or getting a boop.
</p>
<p align="center">
  <a href="https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/native-v1.1.0-preview.1"><img src="docs/images/download-windows.png" width="232" height="42" alt="Download Windows EXE"></a>
  &nbsp;
  <a href="https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/v1.1.0-preview.1"><img src="docs/images/update-from-09.png" width="174" height="42" alt="0.9.x ZIP update"></a>
</p>
<p align="center"><sub><strong>1.1.0-preview.1</strong> · Windows 11 24H2+, 64-bit · <a href="#quick-start">Quick start</a> · <a href="#feature-tour">Feature tour</a> · <a href="#coming-from-09x">Move from 0.9.x</a></sub></p>

<p align="center">
  <a href="docs/images/composer.png"><img src="docs/images/composer-preview.png" width="49%" alt="Composer timeline with status, Spotify, heart rate, and lyrics lanes"></a>
  <a href="docs/images/status.png"><img src="docs/images/status-preview.png" width="49%" alt="Status sets with sample lines, live values, and playback controls"></a>
</p>
<p align="center"><sub><strong>Composer</strong> for timed layouts · <strong>Status</strong> for the messages you want to show</sub></p>

> [!NOTE]
> **Trying the 1.1 preview?** Run the **EXE** in its own folder to keep 0.9.x installed. For an in-place upgrade from 0.9.223 or later, follow the [0.9.x upgrade steps](#coming-from-09x). See the [preview notes](#preview-notes) for current limitations.

## Feature tour

[Composer and Status](#composer-and-status) · [Reactions](#reactions) · [Integrations](#integrations) · [Appearance](#appearance) · [Linux](#linux)

The screenshots use sample data. Select a detail to open the full screenshot.

### Composer and Status

[![Composer illustration from the Discord announcement](docs/images/feature-composer.png)](docs/images/composer.png)

- **Build a layout.** Arrange music, lyrics, time, and live values in **Composer**. Add themes and effects and see what will go to VRChat in the **Live panel**.
- **Pick what goes live.** Group messages in **Status** and choose **Rotate**, **Random**, or **Only this set**. Set an away message from the Live panel or tray.
- **Send a quick message.** Use **Chatting** to type into VRChat. Live typing and message history are available there.

### Reactions

[![The boops got accounting · Reactions illustration from the Discord announcement](docs/images/feature-reactions.png)](docs/images/reactions.png)

Count jumps or boops, send a chatbox message when you go away, or change an avatar parameter when your heart rate crosses a threshold. **Live links** can keep an avatar parameter tied to a live value, and the value picker's **Changes** tab shows which parameters moved.

[![Reactions rule that sets a Demo Fox avatar parameter when heart rate rises above 120](docs/images/reactions-detail.png)](docs/images/reactions.png)

### Integrations

Choose what to enable from **22 integration tiles**, including Windows media, Spotify, Pulsoid, weather, VR gear battery, and OBS. Some integrations need their own app or account. The Heart rate tile shows battery information for supported Pulsoid trackers. MagicChatbox users can get [15% off Pulsoid’s BRO plan](https://github.com/BoiHanny/vrcosc-magicchatbox/wiki/Unlock-a-15%25-Discount-on-Pulsoid%27s-BRO-Plan).

[![Spotify playback controls and lyrics status alongside Pulsoid heart rate and tracker battery](docs/images/integrations-detail.png)](docs/images/integrations.png)

### Appearance

Choose from 16 looks in **Options → Appearance**. Try dark, light, and high-contrast looks, then set the interface size and fine-tune the colors.

[![Appearance picker with 16 looks, including Midnight, Daylight, Paper, and Clarity](docs/images/appearance-detail.png)](docs/images/appearance.png)

### Linux

![Linux people, I can hear you typing in there · MagicChatbox penguin illustration](docs/images/feature-linux.png)

The rebuild moves MagicChatbox to Avalonia, which gives us a way to bring the app to Linux. This preview is for Windows. The Linux build still needs work and testing.

## Quick start

Use **Windows 11 24H2 or newer, 64-bit (x64)** and VRChat with OSC enabled. The EXE includes the .NET runtime. Windows 10 is untested and unsupported for this preview.

1. **Download.** Get `MagicChatbox-1.1.0-preview.1-win-x64.exe` from the [Windows preview](https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/native-v1.1.0-preview.1). [Verify the download](#signature-and-smartscreen) and put the file in its own writable folder.
2. **Open.** Double-click the EXE. On **Your privacy**, choose what the app may access and accept the Terms of Service and Software License to continue. You can revisit permissions in **Options → Privacy and safety**.
3. **Connect.** In VRChat's **Action Menu → Options → OSC**, turn on **Enabled**. Open **Composer** in MagicChatbox to build a layout and check the Live panel.

### Signature and SmartScreen

Right-click the EXE and open **Properties → Digital Signatures** to verify a valid **MagicChatbox** signature. Compare the SHA-256 hash with the release page or its `.exe.sha256` asset.

<details>
<summary>PowerShell checksum command</summary>

Run this from your download folder.

```powershell
Get-FileHash .\MagicChatbox-1.1.0-preview.1-win-x64.exe -Algorithm SHA256
```

</details>

The new signing certificate can trigger **Windows protected your PC**. Choose **More info → Run anyway** only after you confirm the MagicChatbox signature is valid and the checksum matches. If Windows 11 Smart App Control blocks the EXE and **Run anyway** is unavailable, ask for help on [Discord](https://discord.gg/magicchatbox).

## Coming from 0.9.x

![Two ways in · Windows EXE and 0.9.x upgrade ZIP](docs/images/feature-download.png)

- **Update in 0.9.226.** In the old app, open **Options → App options → Updates**. Set **Test versions** to **Tell me** to receive pre-release notices. The default **Ignore** keeps them off. On the version card, select **Check for updates**, then click **Try new pre-release** to install and launch 1.1. The old updater keeps a copy of the previous program in `%APPDATA%\Vrcosc-MagicChatbox\backup` by default.
- **Install from the ZIP.** Download `MagicChatbox-1.1.0-preview.1-win-x64.zip` from the [0.9.x bridge release](https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/v1.1.0-preview.1) and verify its SHA-256 against the release notes. In 0.9.223 or later, use **Install from a ZIP file** in the old app’s **Updates** section and select the ZIP. You can leave **Test versions** set to **Ignore**. Both in-app routes require the default profile and replace the program files in the old app’s folder.
- **Keep both apps.** Put the [Windows EXE](https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/native-v1.1.0-preview.1) in a new folder and run it there. Use this route on 0.9.222 or earlier or with a custom 0.9.x profile. For a custom profile, start the new EXE with the same `-profile=N` option to import the matching data.

On first launch, 1.1 imports compatible 0.9.x settings and data once into its own data folder, keeps a recovery backup, and leaves the old data folder untouched. If you want to go back after updating in place, use the old updater’s backup or download [0.9.226](https://github.com/BoiHanny/vrcosc-magicchatbox/releases/tag/v0.9.226) again.

## Preview notes

- **Composer.** Long or wide text can briefly push another item out of a dense layout. Effects may skip steps to fit VRChat’s chatbox limits.
- **Pulsoid battery.** If the battery is missing after using an earlier build, use **Options → Heart rate → Sign in again**. Heart rate still works in the meantime. Wear OS watches do not report battery levels.
- **VRChat connection.** After you close VRChat, it may take about three seconds for MagicChatbox to release the connection.
- **Language changes.** Restart the app to apply a new language.

## Updating

The preview checks for updates on GitHub at startup and about every six hours while it is open if automatic checks are enabled. You can also use **Check for updates** in **Options → Updates**. Selecting **Update now** downloads the update, verifies the checksum and MagicChatbox signature, and restarts the app. If the replacement fails to start after the swap, the updater restores the previous version.

## Privacy and data

- **Permissions.** Review or change access in **Options → Privacy and safety**. Online integrations list the services they contact and what they send. The GitHub update check and the moderation check of your VRChat account ID are covered by the [Terms of Service](https://github.com/BoiHanny/vrcosc-magicchatbox/blob/master/Security.md) and run independently of optional Internet Access permission. The moderation check runs while VRChat is open.
- **Data on this PC.** Settings, backups, and logs live in `%APPDATA%\MagicChatbox` by default. Windows encrypts stored sign-in tokens and keys for your Windows account. Crash reports stay in the `Logs` folder for you to review and share if you choose.
- **Adult integrations (18+).** Toys through Intiface Central are hidden until you pass the 18+ age check and enable them in **Options → Privacy and safety → Adult integrations**. To verify age, use VRChat in desktop mode. MagicChatbox reads the local VRChat log to confirm access to a VRChat 18+ instance. The age check stays on the PC.

## Support

Report preview bugs on [Discord](https://discord.gg/magicchatbox) or [GitHub Issues](https://github.com/BoiHanny/vrcosc-magicchatbox/issues/new/choose). Include your MagicChatbox and Windows versions, the steps you took, what you expected, and what happened.

- **First run.** Share the last step you reached and any message Windows or MagicChatbox showed.
- **Upgrading from 0.9.x.** Include your previous version and whether you used the in-app update, the ZIP, or the EXE in a separate folder. Mention any settings you expected to carry over.
- **VRChat chatbox output.** Say whether you were in VR or desktop mode and what appeared in the Live panel and in VRChat.

If the app crashed, choose **Copy report** on the next launch, then review the report before sharing. See the [support guide](Support.md) and [security reporting policy](.github/SECURITY.md) for details.

## License and terms

MagicChatbox 1.1 is closed-source software distributed as a built program. Use is governed by the [Software License Agreement](https://github.com/BoiHanny/vrcosc-magicchatbox/blob/master/License.md) and the [Terms of Service](https://github.com/BoiHanny/vrcosc-magicchatbox/blob/master/Security.md), both version 2026.11.30, effective 30 November 2026. Third-party components keep their own licenses. See [Third-party notices](THIRD-PARTY-NOTICES.md).

The [archived 0.9.x source](archive/0.9.x/README.md) remains available under its [original source-available license](archive/0.9.x/License.md).

Built by **BoiHanny** and the [MagicChatbox team](information/Staff.md).

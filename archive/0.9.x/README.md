# MagicChatbox 0.9.x source (archived)

This folder holds the source code of the earlier MagicChatbox app, version 0.9.x.

- It is frozen at version 0.9.226, the last 0.9.x release.
- It is no longer maintained or built. There are no new 0.9.x releases, and pull requests for it are not accepted.
- It is kept here for reference only.

The code stays under the license it was published with: the MagicChatbox Software License Agreement of 22 March 2025, in [License.md](License.md) in this folder. The Terms of Service of the same date are in [Terms-2025-03-22.md](Terms-2025-03-22.md). The new MagicChatbox app does not change that license for this code.

The new MagicChatbox (1.1 and later) is a different app. It is closed source and is not built from this folder. See the [main page](../../README.md) to download it.

## What is here

| Path | What it is |
| :--- | :--- |
| [vrcosc-magicchatbox/](vrcosc-magicchatbox/) | The 0.9.x Windows app (WPF) |
| [MagicChatboxAPI/](MagicChatboxAPI/) | The client of the Monitoring and Ban API used by 0.9.x |
| [MagicChatbox.Tests/](MagicChatbox.Tests/) | The 0.9.x tests |
| [vrcosc-magicchatbox.sln](vrcosc-magicchatbox.sln) | The solution that ties the three projects together |
| [ci/build-and-release.yml](ci/build-and-release.yml) | The old GitHub Actions workflow. It no longer runs: workflows only run from `.github/workflows`. |

Older 0.9.x downloads stay on the [Releases page](https://github.com/BoiHanny/vrcosc-magicchatbox/releases).

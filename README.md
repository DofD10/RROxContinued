# RROx – updated fork for the UE5 version of Railroads Online

This is a fork of [tom-90/RROx](https://github.com/tom-90/RROx) (original author: _tom()). The original project was archived and no longer worked with the current version of Railroads Online. This fork adapts the **world** and **map** plugins to the current game and is maintained by [DofD10](https://github.com/DofD10). RROx is licensed under GPL-3.0 (see `LICENSE`); the original credits are kept.

**What works in this fork (plugin versions 1.4.x)**
- Tracks, switches (incl. the new track pieces), frame cars and locomotives, also the new ones (Class 125, Uintah, Bells Gap, Class 47, FEMV 480, RGS Rotary, ...)
- Remote control of locomotives (regulator, brake, reverser, whistle, generator, compressor) and cranes
- All four maps (Lake Valley, Pine Valley, Aurora Falls, Mesa Plains) are detected automatically, with the correct orientation and the in-game map as background
- New industries (Water Well, Cattle Farm, Gold Mine, ...). Their size on the map is only an estimate

**Not done yet:** industry storage amounts, teleport and player cheats.

**Plugins are used as development plugins.** The original plugin registry is offline. Build a plugin with `yarn build` in its folder (build `plugins/world` before `plugins/map`) and add the folder to `devFolders` in the RROx configuration (`%APPDATA%\RailroadsOnline Extended\configs\@rrox_electron.json`).

**Pictures from the game are not part of this repository.** The vehicle pictures in `plugins/map/src/renderer/images/cars` and `carsIcon` are placeholders for the newer vehicles. To get the real pictures from your own copy of the game, run `tools/game-images/extract_game_images.py` (see the header of the script; you have to supply the AES key of the game's pak files yourself). The in-game map backgrounds (`plugins/map/src/renderer/images/maps/map_lakevalley.jpg`, `map_pinevalley.jpg`, `map_aurorafalls.jpg`, `map_mesaplains.jpg`, 4096x4096) also come from the game and have to be added by yourself; without them the "In-game map" background stays empty.

---

## ⚠️ Unsupported ⚠️

RROx is no longer supported. It may or may not work with the current version of Railroads Online. This GitHub repository exists purely as an archive for RROx's code.

# How to download

All versions of RROx can be found on the [Releases](https://github.com/tom-90/RROx/releases) page. Download the file with the name `RailroadsOnline.Extended.msi` and run it to install RROx.

# Support & Info

For questions about or issues with RROx, please use [the Discord server](https://discord.gg/vPxGPCDFBp).

# Antivirus warning

RROx needs to inject code into the game to function. However, this is not something regular programs do, and as such, it might get detected by your antivirus.

If necessary, you can add an exception to your antivirus for the following folder: `C:\Program Files\RROx` (This is the default installation directory. It can be changed during the installation).

All of the code is open-source, such that it can be verified by others to make sure it does not contain any malicious code. RROx attaches to the game using [DLL injection](https://wikipedia.org/wiki/DLL_injection). This means that no game files are modified on disk. By closing RROx and restarting the game, the game will run completely unaffected. To start using RROx, click the attach button below.

# How to use

Watch the [demo video](https://www.youtube.com/watch?v=Vvz0CANFxD0) that shows the basic usage of RROx *(This video is outdated as it shows version 1. A new video for version 2 will be available soon)*. In addition, the Info tab gives more a more detailed explanation of how to use it.

# Running RROx locally

If you want to build a version yourself, you can follow the below instructions to get each part to work.

## Run Electron App

From within the root folder, run `yarn install` to install all dependencies.
Make sure you have NodeJS (tested with v16.13) and yarn installed.
(Yarn is required because the repository uses yarn workspaces)

Then to start the electron app run `yarn start` from the `packages/electron` directory.
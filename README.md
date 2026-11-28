![license](https://img.shields.io/github/license/iw4x/iw4x-rawfiles.svg)
![forks](https://img.shields.io/github/forks/iw4x/iw4x-rawfiles.svg)
![stars](https://img.shields.io/github/stars/iw4x/iw4x-rawfiles.svg)
![issues](https://img.shields.io/github/issues/iw4x/iw4x-rawfiles.svg)

# IW4x: Rawfiles

These are the rawfiles that are required (next to iw4x.dll) to launch and play IW4x.

.iwd Files (iw4x_00, iw4x_01, ...) are uncompressed in this repo and need to be compressed before they can be used by IW4x, simply create a .zip archive of the contents of the iw4x_00 and iw4x_.. folders and change the file extension to .iwd.

# Building

Almost all the **fastfiles** in this repo are already compiled and available for use by IW4x. Likewise, as stated above, the **IWDs** can be built using the provided build scripts found under the `scripts` folder. However, some fastfiles are easy to reproduce, and to simplify development, the language fastfiles are built using [OAT](https://github.com/Laupetin/OpenAssetTools). The repository already has these files set up in the correct folders so that OAT can read them and generate the language fastfiles. See [ci.yml](.github/workflows/ci.yml) for more information.

# Further information

## Unlinker.exe

Used to convert fastfiles from the x64 game version to x86 for IW4x to be able to use them.
It is licensed under GPLv3 and its source code for it can be found [here](https://github.com/iw4x-x64/oat).

## companion64.dll

Used to make IW4x appear under its own name in your friends' game activity on Steam. On Linux the same is done by `linux/companion` and `linux/lib/companion`.
It is licensed under GPLv3 and its source code can be found [here](https://github.com/iw4x/companion).

## binkw32.dll and mss32.dll

IW4 x86's video (Bink) and sound (Miles Sound System, with its plugins under `miles`) libraries, made by RAD Game Tools.
Steam no longer ships them since IW4 moved to x64, but installations still on x86 need them to work properly.

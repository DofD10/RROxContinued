#!/usr/bin/env python3
"""
Extracts the vehicle pictures used by the RROx map plugin from your own copy of Railroads Online.

The pictures belong to the game and are therefore NOT part of this repository. The repository only
contains placeholders; run this script once to replace them with the pictures from the game.

Requirements:  pip install pyuepak pillow
Usage:
    python extract_game_images.py --paks "<game folder>/arr/Content/Paks" --key 0x<AES key> \
        --out plugins/map/src/renderer/images

The AES key of the game's pak files is not included here. You have to supply it yourself.
"""
import argparse
import glob
import io
import os
import struct

from PIL import Image
from pyuepak import PakFile

UI_DIR = "arr/Content/UI/In-game/ConstructionMenu/Textures/Assets_Picture/Trains/"

# picture file name used by the map plugin  ->  texture name inside the game
MAPPING = {
    "handcar": "HandCar", "porter_040": "Porter_040", "porter_042": "Porter_042", "eureka": "Eureka",
    "climax": "Climax", "heisler": "Heisler", "class70": "Class70_New", "cooke260": "Cooke_260",
    "flatcar_logs": "FlatCar_Logs_New", "flatcar_cordwood": "FlatCar_Cordwood_New",
    "flatcar_stakes": "FlatCar_Stakes_New", "flatcar_hopper": "Flatcar_Hopper_New",
    "flatcar_tanker": "FlatCar_Tanker_New", "boxcar": "BoxCar_New", "caboose": "Caboose_New",
    "waycar": "WayCar", "montezuma": "Montezuma", "glenbrook": "Glenbrook", "shay": "Shay",
    "baldwin622D": "6-22-D", "mosca": "Mosca", "cooke280": "Cooke_280", "plow": "Plow",
    "stock_car": "StockCar", "skeleton_log_car": "SkeletonCar", "coffin_tanker": "TankCar_NCO",
    "ebt_hopper": "Hopper_BB", "ruby_basin": "Rubybasin", "mason_bogie": "Tenmile",
    "cooke260_coal": "Cooke_260_New", "etwnc280": "Tweetsie_280",
    "plantationcar_flatcar": "FlatCar", "plantationcar_flatcar_logs": "FlatCar_Logs",
    "plantationcar_flatcar_stakes": "FlatCar_Stakes",
    "plantationcar_flatcar_stakes_bulkhead": "FlatCar_Stakes_Bulkhead",
    "plantationcar_hopper_small": "FlatCar_Hopper_Small", "plantationcar_hopper_medium": "FlatCar_Hopper_Medium",
    "plantationcar_hopper_large": "FlatCar_Hopper_Large", "plantationcar_tanker": "FlatCar_Tanker",
    "plantationcar_boxcar": "FlatCar_Box", "DSPP_coach": "Coach_DSPRR", "lima280": "Lima_280",
    "CCventbox": "VentilatedBoxCar", "CPRwatertank": "WaterCar", "FC242": "Ferries_242T",
    "oahu_watertank": "OahuWaterCar", "class125": "Class125", "uintah_062st": "Uintah_062ST",
    "drgw_gondola_33ft": "drgw_gondola_33ft", "bellsgap": "BellsGap", "class47": "Icon_Class47",
    "drg_class2_caboose": "Icon_Drg_Caboose_Class2", "dspp_baggage": "DSPP_baggage", "femv480": "FEMV480",
    "sidedumpcar": "SideDumpCar", "uintah_2662t": "Uintah_2662T",
}
# this one lives in another folder
EXTRA = {"rgs_rotary": "arr/Content/Vehicles/RGS_Rotary/Textures/Icon_Rgs_Rotary"}


def decode(data: bytes) -> Image.Image:
    """Decodes a UE5 texture (.uexp) with a single mip level."""
    i = data.find(b"PF_")
    pixel_format = data[i:i + 12].split(b"\0")[0].decode()
    width, height = struct.unpack("<ii", data[i - 16:i - 8])
    tail = 28  # fixed size of the trailer behind the pixel data
    if pixel_format.startswith("PF_B8G8R8A8"):
        size = width * height * 4
        raw = data[len(data) - tail - size:len(data) - tail]
        return Image.frombuffer("RGBA", (width, height), raw, "raw", "BGRA", 0, 1)
    block = {"PF_DXT1": 8, "PF_DXT5": 16}[pixel_format]
    size = ((width + 3) // 4) * ((height + 3) // 4) * block
    raw = data[len(data) - tail - size:len(data) - tail]
    fourcc = {"PF_DXT1": b"DXT1", "PF_DXT5": b"DXT5"}[pixel_format]
    header = (b"DDS " + struct.pack("<7I", 124, 0x1007 | 0x80000, height, width, size, 0, 0) + b"\0" * 44 +
              struct.pack("<II4s5I", 32, 4, fourcc, 0, 0, 0, 0, 0) + struct.pack("<5I", 0x1000, 0, 0, 0, 0))
    return Image.open(io.BytesIO(header + raw)).convert("RGBA")


def fit(image: Image.Image, size: int) -> Image.Image:
    alpha = image.getchannel("A").point(lambda v: 255 if v > 40 else 0)
    image = image.crop(alpha.getbbox())
    scale = min((size - 8) / image.width, (size - 8) / image.height)
    image = image.resize((max(1, round(image.width * scale)), max(1, round(image.height * scale))), Image.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.paste(image, ((size - image.width) // 2, (size - image.height) // 2), image)
    return canvas


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--paks", required=True, help="folder with the *.pak files of the game")
    parser.add_argument("--key", required=True, help="AES key of the pak files (0x...)")
    parser.add_argument("--out", required=True, help="plugins/map/src/renderer/images")
    args = parser.parse_args()

    wanted = {name: UI_DIR + tex for name, tex in MAPPING.items()}
    wanted.update(EXTRA)
    found = {}
    for pak_path in sorted(glob.glob(os.path.join(args.paks, "*.pak"))):
        pak = PakFile()
        pak.set_key(args.key)
        try:
            pak.read(pak_path)
        except Exception as error:  # pak with another key or format
            print("skipped", pak_path, error)
            continue
        files = set(pak.list_files())
        for name, base in wanted.items():
            if name not in found and base + ".uexp" in files:
                found[name] = pak.read_file(base + ".uexp")

    for name in wanted:
        if name not in found:
            print("not found in the game files:", name)
            continue
        image = decode(found[name])
        fit(image, 300).save(os.path.join(args.out, "cars", name + ".png"), optimize=True)
        fit(image, 200).save(os.path.join(args.out, "carsIcon", name + ".png"), optimize=True)
        print("ok", name)


if __name__ == "__main__":
    main()

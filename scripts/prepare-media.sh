#!/usr/bin/env bash
# Builds web-sized copies of the original photos and clips into src/assets and public/media.
# Originals are only read, never changed. Metadata (EXIF, GPS) is stripped from every image.
set -euo pipefail
cd "$(dirname "$0")/.."
SRC="${IMG_SRC:-$HOME/Documents/img_website}"
ROB="${ROBOTICS_SRC:-$HOME/Robotics}"
VID="${VIDEO_SRC:-$HOME/Videos/fxteso_ibvs_hover_recordings}"
A=src/assets; M=public/media
mkdir -p "$A"/{vanttec,fxteso,go2,puzzlebot,truck,xarm,stitching,seirs,roscon,profile} "$M"

img() { convert "$1" -auto-orient -resize "${3:-1600x1600}>" -strip -interlace Plane -quality 80 "$A/$2"; }
frame() { ffmpeg -v error -y -ss "$2" -i "$1" -frames:v 1 -vf scale=1280:-2 -q:v 3 -map_metadata -1 "$A/$3"; }
clip() { ffmpeg -v error -y -i "$1" -an -c:v libx264 -crf 27 -preset slow -vf "scale='min(1280,iw)':-2" -pix_fmt yuv420p -movflags +faststart -map_metadata -1 "$M/$2"; }
ytposter() { [ -f "$A/$2" ] || curl -sfL "https://i.ytimg.com/vi/$1/hqdefault.jpg" -o "$A/$2" && mogrify -strip "$A/$2"; }

# VantTec
img "$SRC/vanttec/IMG-20260220-WA0273.jpg" vanttec/usv-flag.jpg
img "$SRC/vanttec/IMG-20260220-WA0259.jpg" vanttec/usv-buoys.jpg
img "$SRC/vanttec/IMG-20260221-WA0086.jpg" vanttec/usv-course.jpg
img "$SRC/vanttec/IMG-20260220-WA0310.jpg" vanttec/team-2026.jpg
img "$SRC/vanttec/IMG-20250311-WA0008.jpg" vanttec/team-2025.jpg
img "$SRC/vanttec/IMG-20250309-WA0007.jpg" vanttec/dock-2025.jpg
img "$SRC/vanttec/IMG-20250621-WA0009.jpg" vanttec/auv.jpg
# FxTESO (the F450 bench photo was filed under embedded_truck)
img "$SRC/fxteso_ibvs/WhatsApp Image 2026-12-03 at 5.13.27 PM.jpeg" fxteso/flight-dingo.jpg
img "$SRC/fxteso_ibvs/picture.jpeg" fxteso/talk.jpg
img "$SRC/embedded_truck/20261029_135841.jpg" fxteso/bench.jpg
frame "$VID/fxteso_hover.mp4" 40 fxteso/poster-hover.jpg
frame "$VID/fxteso_zD_variation.mp4" 40 fxteso/poster-depth.jpg
frame "$VID/fxteso_dingo_small_sine.mp4" 60 fxteso/poster-dingo.jpg
# Landscape cover: the lab camera's half of the split-screen moving-target video
ffmpeg -v error -y -ss 60 -i "$VID/fxteso_dingo_small_sine.mp4" -frames:v 1 -vf "crop=960:640:0:220" -q:v 2 -map_metadata -1 "$A/fxteso/cover.jpg"
# Go2
W="$ROB/go2_mjx_rl_experiments/presentation/writeup"
for v in rough asc15 desc13; do clip "$W/$v.mp4" "go2-$v.mp4"; frame "$W/$v.mp4" 3 "go2/$v.jpg"; done
# Puzzlebot
img "$SRC/puzzlebot/20260609_213725(1).jpg" puzzlebot/junction.jpg
img "$SRC/puzzlebot/20260609_213725.jpg" puzzlebot/front.jpg
img "$SRC/puzzlebot/20260604_183225.jpg" puzzlebot/track.jpg
# Embedded truck
img "$SRC/embedded_truck/20250612_073141.jpg" truck/tractor.jpg
img "$SRC/embedded_truck/20250611_095253.jpg" truck/lcd.jpg
img "$SRC/embedded_truck/IMG-20250525-WA0021.jpg" truck/breadboard.jpg
img "$SRC/embedded_truck/IMG-20250427-WA0012.jpeg" truck/pcb.jpg
img "$SRC/embedded_truck/20250428_214410.jpg" truck/keypad.jpg
img "$SRC/embedded_truck/IMG-20250411-WA0018.jpg" truck/fpga.jpg
for v in C8qpk20l40U NnBNtv2ZYZw iJyiJJFA5vY _7gL2t0C7UQ Ivq_Dl1afUk; do ytposter "$v" "truck/yt-$v.jpg"; done
# Stitching (images from the public stitchmrsl repo)
R=https://raw.githubusercontent.com/SoniDavid/stitchmrsl/HEAD
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
if [ ! -f "$A/stitching/panorama.jpg" ]; then
for f in izquierda central derecha; do curl -sfL "$R/imgs/$f.jpg" -o "$T/$f.jpg"; img "$T/$f.jpg" "stitching/$f.jpg" 1200x1200; done
curl -sfL "$R/cpp.jpg" -o "$T/cpp.jpg"; convert "$T/cpp.jpg" -rotate -90 -resize 1800x -strip -interlace Plane -quality 80 "$A/stitching/panorama.jpg"
fi
# SEIRS, ROSCon
img "$SRC/seirs/IMG-20250811-WA0068.jpg" seirs/board.jpg
convert "$SRC/seirs/seirs_larc.jpeg" -auto-orient -fuzz 12% -trim +repage -strip -quality 86 "$A/seirs/larc.jpg"
img "$SRC/Roscon/20260923_132127.jpg" roscon/robot.jpg
img "$SRC/Roscon/IMG-20260924-WA0052.jpg" roscon/scholars.jpg
convert "$SRC/Roscon/20260923_132127.jpg" -auto-orient -crop 2252x1689+0+640 +repage -resize 1600x -strip -interlace Plane -quality 80 "$A/roscon/robot-wide.jpg"
# xArm: the two videos linked from the Lab 4.2 report (public Drive folder), short cuts without audio
XV="${XARM_VIDEOS:-$HOME/Documents/img_website/xarm}"
xclip() { [ -f "$XV/$1" ] || return 0; ffmpeg -v error -y -ss "$2" -t "$3" -i "$XV/$1" -an -c:v libx264 -crf 28 -preset slow -vf "$4" -pix_fmt yuv420p -movflags +faststart -map_metadata -1 "$M/$5.mp4"; ffmpeg -v error -y -i "$M/$5.mp4" -frames:v 1 -q:v 3 "$A/xarm/$5.jpg"; }
xclip 20260225_152601.mp4 17 6.6 "scale=720:-2,crop=720:960:0:60" xarm-arm
xclip 20260225_163010.mp4 13.2 3 "scale=1080:-2,crop=720:960:200:480" xarm-rviz
[ -f "$XV/20260225_152601.mp4" ] && ffmpeg -v error -y -ss 17.2 -i "$XV/20260225_152601.mp4" -frames:v 1 -vf "crop=1080:760:0:300" -q:v 3 -map_metadata -1 "$A/xarm/cover.jpg"
# Portrait: David and the robot, whole figures, plus the same picture as a 168 px, 40-colour sprite
convert "$SRC/Roscon/20260923_132127.jpg" -auto-orient -crop 2252x2640+0+590 +repage -resize 900x -strip -interlace Plane -quality 82 "$A/profile/portrait.jpg"
convert "$SRC/Roscon/20260923_132127.jpg" -auto-orient -crop 2252x2640+0+590 +repage -modulate 104,120 -resize 168x -strip +dither -colors 40 PNG8:"$A/profile/portrait-pixel.png"
# Pictures from the portfolio slides (~/Downloads/David-Soni_Portafolio-1.pdf)
pdfimages -png "${PORTFOLIO_PDF:-$HOME/Downloads/David-Soni_Portafolio-1.pdf}" "$T/im"
mkdir -p "$A"/{dematic,lab}
slide() { convert "$T/im-$1.png" "${@:3}" -strip -interlace Plane -quality 84 "$A/$2"; }
slide 036 lab/hexacopters.jpg
slide 032 lab/hexa-telemetry.jpg
slide 035 lab/ibvs-telemetry.jpg
slide 033 lab/ibvs-gazebo.jpg -crop 560x600+42+48 +repage
slide 034 lab/f450.jpg
slide 011 vanttec/electronics.jpg
slide 016 vanttec/usv-dock.jpg
slide 017 vanttec/auv-sim.jpg
slide 025 seirs/fundamentals.jpg -crop 717x500+0+0 +repage   # without its sign-up QR code
# Dematic: team photos
D="$SRC/dematic"
img "$D/20260615_081047.jpg" dematic/welcome.jpg
convert "$D/WhatsApp Image 2026-12-21 at 12.37.44 PM.jpeg" -auto-orient -crop 100%x74%+0+780 +repage -resize 1600x -strip -interlace Plane -quality 80 "$A/dematic/team-tree.jpg"
convert "$D/Untitled.jpeg" -auto-orient -crop 2700x1800+720+720 +repage -resize 1600x -strip -interlace Plane -quality 80 "$A/dematic/team-dinner.jpg"
# Go2 extras
P="$ROB/go2_mjx_rl_experiments/presentation/assets"
convert "$P/terrain_train_kinds.png" -resize 1400x -strip -quality 82 "$A/go2/terrains.jpg"
convert "$P/go2.png" -resize 1400x -strip -quality 82 "$A/go2/robot.jpg"
ffmpeg -v error -y -i "$P/go2_training_terrain.mp4" -t 30 -an -c:v libx264 -crf 29 -preset slow -vf scale=960:-2 -pix_fmt yuv420p -movflags +faststart -map_metadata -1 "$M/go2-training.mp4"
frame "$P/go2_training_terrain.mp4" 12 go2/training.jpg
echo "done"; du -sh "$A" "$M"

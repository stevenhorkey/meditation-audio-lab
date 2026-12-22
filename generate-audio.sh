#!/bin/sh
set -eu
cd "$(dirname "$0")"
mkdir -p public
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cue() {
  ffmpeg -loglevel error -y -f lavfi -i "flite=voice=slt:text='$2'" -af "atempo=0.86,afade=t=in:d=0.08" -ar 44100 -ac 1 "$tmp/$1.wav"
}
cue 1 "Welcome. Let yourself settle into this moment."
cue 2 "Notice the movement of your breath. There is nothing you need to change."
cue 3 "Allow the sounds around you to be part of your experience."
cue 4 "Gently notice what is present in your body."
cue 5 "When you are ready, bring your attention back to the room."
# Every cue starts at an exact known offset, separated by encoded silence.
for pair in "1 15" "2 20" "3 20" "4 20" "5 15"; do
  set -- $pair
  ffmpeg -loglevel error -y -i "$tmp/$1.wav" -af "apad=whole_dur=$2" -t "$2" -ar 44100 -ac 1 "$tmp/slot$1.wav"
  printf "file 'slot%s.wav'\n" "$1" >> "$tmp/concat.txt"
done
ffmpeg -loglevel error -y -f concat -safe 0 -i "$tmp/concat.txt" -c:a libmp3lame -b:a 64k public/meditation.mp3
ffmpeg -loglevel error -y -i "$tmp/1.wav" -c:a libmp3lame -b:a 64k public/cue.mp3

#!/bin/sh
set -eu
cd "$(dirname "$0")"
convert -size 512x512 xc:'#214b40' -fill none -stroke '#648877' -strokewidth 14 -draw 'circle 256,256 256,124' -stroke '#e0e7c7' -strokewidth 22 -draw 'polyline 140,256 182,256 207,191 256,321 305,191 330,256 372,256' public/icon-512.png
convert public/icon-512.png -resize 180x180 public/apple-touch-icon.png

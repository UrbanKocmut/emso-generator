"""Rebuild the local web font with fonttools[woff]. License in fonts/Nunito-LICENSE.txt."""
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont


here = Path(__file__).resolve().parent
font = TTFont(here / "Nunito-Variable.ttf", recalcTimestamp=False)
# Some renderers use the default outline even when they measure the requested
# weight. Keep the full variable range but give those renderers a legible default.
instantiateVariableFont(font, {"wght": (200, 750, 1000)}, inplace=True)
font.flavor = "woff2"
font.save(here.parents[1] / "fonts" / "Nunito-Variable.woff2")

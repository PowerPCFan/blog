---
title: "Recapping my Macintosh LC"
date:
  created: 2026-12-19T11:08:00-05:00
  updated: 2026-12-20T14:57:00-05:00
categories:
  - Retro Computing
tags:
  - Macintosh LC
  - Repair
  - Soldering
authors:
  - charlie
---

# Recapping my Macintosh LC

<div class="excerpt-only" markdown="1">
I recently bought a Macintosh LC, and it's in need of a recapping. Follow me in my journey to get this Mac up and running!
</div>

<!-- more -->

## Introduction

I recently bought a Macintosh LC to play around with, create some cool upgrades for, and make up for what I did with my LC III a few years ago (...maybe I'll get into that another time). The seller listed it as working, but it turns out they hadn't tested it in a few years, and when I received it, it unfortunately didn't power on.

I opened it up to be greeted with the wonderful sight of leaking electrolytic surface-mount capacitors. That is extremely typical for these older machines, but quite frustrating nonetheless.

Note: This is my first time recapping a Macintosh and my first time doing SMD soldering, so I might make some mistakes throughout this process. Feel free to read over my notes and use this as a reference for your own recap, provided you don't blindly follow anything I do.

## Removing the old capacitors

I had never done this before, but it's really simple to remove the old capacitors: grab a pair of needlenose pliers, and grip each capacitor (no need to be too gentle, since you're throwing them away anyways). Twist them back and forth (but don't pull up, so you don't lift any pads) until the metal pins break off.

Here's what my board looks like with all of the old capacitors removed:
![Board with caps removed](images/corrosion.jpeg)

Then, you'll want to clean the board. People recommend using a dishwasher, but I didn't want to put a yucky old motherboard in the same dishwasher I use for food, so I opted for a more manual approach and used isopropyl alcohol on an old toothbrush.

After that, make sure to dry the board out completely (especially if you used water or a dishwasher) before soldering or powering anything on.

Finally, desolder any remaining pins from the old capacitors from the solder pads so you can properly test the board later on and solder on the new caps without any jank.

I'm still updating this post as I go (as of December 20 I'm waiting on my DigiKey order), but to clean mine, I brought the board outside and poured some 99% isopropyl alcohol on the damaged areas. Try not to use way too much alcohol like I did :). An old toothbrush ended up working nicely to scrub the board, which seems to have gotten most of the residue off. The only issues I've noticed so far are ~2-4 oxidized/corroded pads (green/brown colored) that might need additional cleaning or repairs later on.

This is the result of my initial cleaning of the board:

![Cleaned board](images/cleaned.jpg)

## Ordering caps

I decided to go with standard tantalum capacitors as they're cheap, easy to get, and should be sufficient. They do have some drawbacks, but for the sake of this recap, they should be just fine. It's crucial to pay attention to polarity and voltage when ordering and installing them, as tantalums fail violently (and fail short!) when they're wired backwards or don't have a sufficient voltage rating. This is why you should always derate tantalum caps by around ~50% to ensure that they survive voltage spikes and long-term operation without failure.

If anyone would like to use similar capacitors to the ones I used, here's a little capacitor reference (I grouped them by original spec so you can choose a replacement cap that covers all of the spots on the board that originally used that spec, if you wish):

### Capacitor Specs

#### 47µF 16V

**Replacement size**: **7343 / 2917** (7.3 x 4.3 mm)

| Capacitor | Qty | Usage                                            | Max voltage | Tantalum voltage |
| --------- | --- | ------------------------------------------------ | ----------- | ---------------- |
| **C4**    | 1   | Audio `+8V` decoupling                           | 8V          | 16V-25V          |
| **C9**    | 1   | Egret `+5V` power smoothing                      | 5V          | 10V-16V          |
| **C13**   | 1   | PSU decoupling `-5V` to `GND` (Polarity flipped) | 5V          | 10V-16V          |
| **C14**   | 1   | PSU decoupling `+12V` to `GND`                   | 12V         | 25V              |
| **C15**   | 1   | PSU decoupling `+5V` to `GND`                    | 5V          | 10V-16V          |

#### 10µF 16V

**Replacement size**: **6032 / 2312** (6.0 x 3.2 mm)

| Capacitor  | Qty | Usage                                 | Max voltage | Tantalum voltage |
| ---------- | --- | ------------------------------------- | ----------- | ---------------- |
| **C1, C5** | 2   | Audio AC coupling                     | ≤8V         | 16V              |
| **C3**     | 1   | Audio chip decoupling to `GND`        | ≤8V         | 16V              |
| **C6, C7** | 2   | Audio filtering and coupling to `+5V` | 5V          | 10V-16V          |
| **C105**   | 1   | Audio `+8V` reg output                | 8V          | 16V-25V          |
| **C108**   | 1   | Audio `+8V` reg input                 | ~12V        | 25V              |
| **C111**   | 1   | Audio `+8V` side                      | ≤8V         | 16V-25V          |

#### 100µF 6.3V

**Replacement size**: **7343 / 2917** (7.3 x 4.3 mm)

| Capacitor | Qty | Usage                   | Max voltage | Tantalum voltage |
| --------- | --- | ----------------------- | ----------- | ---------------- |
| **C8**    | 1   | Headphone jack coupling | ~2.5V-5V    | 10V-16V          |

#### 1µF 50V

**Replacement size**: **3528 / 1411** (3.5 x 2.8 mm)

| Capacitor | Qty | Usage                | Tantalum voltage |
| --------- | --- | -------------------- | ---------------- |
| **C100**  | 1   | Audio input coupling | 50V              |

### Filtering parts

**_In addition to the following items, include filters for all criteria listed in the capacitor tables above. Some items may overlap._**

- **Category:** _Tantalum Capacitors_ (You can also use _Tantalum - Polymer Capacitors_)
- **Tolerance & Temp:** ±10% to ±20%, −55°C to +125°C
- **Voltage:** Buy caps that are rated for ~2x the rail voltage (this is known as derating). It's best to keep tantalum caps running at ≤50% of their rated voltage since they'll fail closed/short and catch fire if subjected to voltage spikes too close to their limit.
- **ESR & Surge:** Standard, general-purpose tantalum caps work everywhere on this board.
- **Sizes:**
  - 3528 / 1411 (B): Tight 10µF pads
  - 6032 / 2312 (C): Wider 10µF pads, easy to hand-solder
  - 7343 / 2917 (D): 47µF and 100µF pads
- **Brands:** Stick to major "Tier 1" brands (for tantalums, that would be Kemet, Kyocera AVX, Vishay, Panasonic)
- **Polarity** (keep this in mind for soldering later): On tantalum caps, the stripe indicates the positive terminal, which is the opposite of the original aluminum electrolytics.

### My decision

I ended up going with the Kemet T491 tantalum series. These should work well for an LC recap/any similar Macintosh recaps.

This list only contains 4 part numbers since I consolidated multiple capacitor values into single part numbers where possible, just like Apple did with the original 4-cap setup. I recommend doing the same if you attempt your own recap.

I also recommend ordering 2x the necessary capacitors to leave room for mistakes or future repairs.

| Qty | Part Number    | Specs                      | Replaces   |
| --- | -------------- | -------------------------- | ---------- |
| 5   | T491D476M025AT | 47µF 25V, ±20%, Size 2917  | 47µF 16V   |
| 8   | T491C106K025AT | 10µF 25V, ±10%, Size 2312  | 10µF 16V   |
| 1   | T491D107K016AT | 100µF 16V, ±10%, Size 2917 | 100µF 6.3V |
| 1   | T491B105M050AT | 1µF 50V, ±20%, Size 1411   | 1µF 50V    |

The last one is particularly interesting since the audio signal line it sits on shouldn't reach anything near 50V, but since Apple used a 50V electrolytic cap on the original board, I figured it was safest to stick with the same rating even if it's largely unnecessary.

### Before I ordered the capacitors: testing surrounding components

Before I ordered, I wanted to make sure that all of the surrounding components weren't damaged by leaking electrolyte and/or corrosion. I made a few test tables so I could verify the integrity of the logic board and the remaining components before proceeding with this repair.

#### 1. Check continuity between points on power rails/capacitor pads

Multimeter mode: Continuity

| Component              | Pads to check continuity between                              | Pass                                                                                   | Fail                                                                    |
| ---------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| **All capacitor pads** | The two pads where each capacitor would be                    | No continuity                                                                          | Continuity between the two pads                                         |
| **`C108`**             | `C108-` and `UA10` pins 2, 3, 6, and 7                        | Continuity to all 4 pins                                                               | No continuity                                                           |
| **`C3`**               | `C3+` and `UB10` pin 2                                        | Continuity to `UB10` pin 2                                                             | No continuity                                                           |
| **`C8`**               | `C8+` and `UC9` pin 5; `C8-` and `R54`; `C8+`/`C8-` and `GND` | Continuity present to `UC9` pin 5 and `R54`; No continuity between both pads and `GND` | No continuity to `UC9` pin 5 or `R54`; Continuity between pad and `GND` |
| **`C100`**             | Both of `C100`'s pads and `R89`, `UB10` pins 1, 12, 13        | Continuity to `R89`, `UB10` pins 1, 12, 13                                             | No continuity                                                           |

#### 2. Resistors

Multimeter mode: Resistance (Ω)

| Component               | Where to probe                                   | Pass    | Fail        |
| ----------------------- | ------------------------------------------------ | ------- | ----------- |
| **`R90`**               | Across `R90` (next to `C108`)                    | ~47 Ω   | `OL` (open) |
| **`R54`**               | Across `R54` (above `C8`)                        | ~100 Ω  | `OL` (open) |
| **`R89`**               | Across `R89` (beside `C100`, near `FD1`)         | ~16 kΩ  | `OL` (open) |
| **`R72`, `R73`, `R74`** | Across each resistor (near `UB9`/`C1`/`C3`/`C4`) | ~1.6 kΩ | `OL` (open) |
| **`R84`**               | Across `R84`                                     | ~6.8 kΩ | `OL` (open) |
| **`R85`**               | Across `R85`                                     | ~200 kΩ | `OL` (open) |
| **`R55`, `R56`**        | Across each resistor                             | ~47 kΩ  | `OL` (open) |

#### 3. ICs & Voltage Regulator

Multimeter mode: Continuity

| Component  | Pins/pads to check continuity between                                                                        | Pass                                                                                         | Fail                                                                   |
| ---------- | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| **`UA10`** | Pin 8 (`VIN`) and `R90`/`C108+`; Pin 1 (`VOUT`) and `C105+`; Pins 2, 3, 6, 7 and `GND`; Pin 8 or 1 and `GND` | Continuity on listed pairs; no continuity from Pin 8 or 1 to `GND`                           | No continuity on listed pairs, or continuity from Pin 8 or 1 to `GND`  |
| **`UB10`** | Pins 3/4 and `C105+` (`+8V`); Pins 18/26 and `GND`; adjacent/other pins; each pin and its nearest via/part   | Continuity on power/ground and traces; no shorts between pins (except 3/4, 18/26, and 15/22) | No continuity on power/ground/traces, or unexpected short between pins |
| **`UB9`**  | Pin 4 and `GND`; Pin 7 and `C105+` (`+8V`); adjacent pins; each pin and its pad/trace                        | Continuity on Pins 4, 7, and traces; no continuity between adjacent pins                     | No continuity on Pins 4, 7, or traces, or short between adjacent pins  |
| **`UC9`**  | Pin 6 (`VCC`) and `C7+` (`+5V`); Pin 7 and `GND`; Pins 5/8 and `GND`/`+5V`                                   | Continuity on Pins 6 and 7; no continuity from Pins 5/8 to `GND` or `+5V`                    | No continuity on Pins 6 or 7, or short from Pins 5/8 to `GND` or `+5V` |

#### 4. Transistors / Remaining Capacitors

| Component | Mode                    | Where to probe                                     | Pass                                          | Fail                                             |
| --------- | ----------------------- | -------------------------------------------------- | --------------------------------------------- | ------------------------------------------------ |
| **`Q1`**  | Diode test              | Between its pins in both directions                | Normal diode reading                          | Dead short between any two legs                  |
| **`C2`**  | Resistance / Continuity | Across `C2`'s two ends; each end and its trace/via | No short across ends; continuity to trace/via | Short across ends, or no continuity to trace/via |

## Installing the caps

I made this diagram to make it easier to know where each cap is supposed to go.

![Macintosh LC Capacitor Reference Sheet](images/caps.png)

**December 20, 2026:** ...to be continued (waiting on DigiKey order, then I'll desolder old pins, install the new caps, and update this post)

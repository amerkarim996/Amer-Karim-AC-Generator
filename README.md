# Amer Karim — The AC Generator (المولد الكهربائي المتردد)

An Arabic electromagnetism page for the Thanawiya Amma physics course: the emf a rotating coil produces, the frequency needed for a wanted rms value, and the average emf over a quarter turn. Magnetism-and-Induction covers Faraday's law on a given flux change and the motor page covers torque and back emf; nothing in the factory covered the generator itself.

Live page: https://amerkarim996.github.io/Amer-Karim-AC-Generator/

## What it does

**Card 1 — peak, rms and the instantaneous value.** From the turns, the coil area, the flux density and the rotation frequency,

    ω = 2π f        emf₀ = N A B ω        emf_rms = emf₀ / √2        e = emf₀ sin θ

The page reports the peak and rms emf, the angular frequency, the period, and the emf at the angle you give. That angle is measured between the normal to the coil and the field, so the emf is zero when the normal lies along the field (the coil plane perpendicular to it) and at its peak a quarter turn later, when the coil plane is parallel to the field. That orientation pair is what the exam asks about.

**Card 2 — the frequency for a wanted rms emf.** With the same coil and field,

    emf₀ = √2 emf_rms        f = emf₀ / (2 π N A B)

The page reports the frequency in hertz, the same number as revolutions per second, and the speed in revolutions per minute, which is how a dynamo's speed is usually quoted.

**Card 3 — the average over a quarter turn.** The flux change over a quarter turn divided by the time it takes,

    ē = N ΔΦ / Δt = 4 N A B f

The page reports that average beside the peak and the rms, and the ratio to the peak, which is 2/π.

## Refusals (all in Arabic)

- A number of turns that is not a positive whole number.
- A coil area, a flux density, a frequency or a target rms emf of zero or less.
- An angle outside 0 to 360 degrees.

## Limits

- The field is uniform and the coil is a flat rectangle turning about an axis perpendicular to the field. The page does not model the shape of the pole pieces or the fringing at their edges.
- The coil is treated as ideal: no resistance, no self-inductance and no current drawn, so the emf is the open-circuit emf.
- The rms value assumes a pure sine wave over a whole number of cycles.
- A commutator is mentioned only in words. The page does not model a split-ring DC output, the ripple it leaves, or a three-phase machine.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.

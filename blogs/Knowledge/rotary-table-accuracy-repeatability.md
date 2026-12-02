---
title: "Rotary Table Indexing Accuracy vs Repeatability: Reading the Spec Sheet Correctly"
description: "Indexing accuracy and repeatability on a CNC rotary table measure different errors. See how ISO 230-2 defines each, how they convert to microns, and how to verify them."
date: 2026-09-23
---
# Rotary Table Indexing Accuracy vs Repeatability: Reading the Spec Sheet Correctly

![](https://www.tanshing.com/storage/media/technology/technology03.jpg)

A typical CNC rotary table data sheet lists two angular figures side by side, for example an indexing accuracy of ±5 arc seconds and a repeatability of ±1 arc second. Buyers often read the smaller number as the table's "real" precision. That is a mistake with a cost. The two values describe different kinds of error, they matter for different machining jobs, and a table can meet one comfortably while struggling with the other.

Knowing which number governs your part, and how it was measured, is what separates a useful specification from a catalog headline.

## What Each Number Actually Measures

The reference most machine tool builders use is ISO 230-2, the test code for determining the accuracy and repeatability of positioning of numerically controlled axes. The standard states that its methods apply equally to linear and rotary axes, so a rotary table is tested with the same logic as a linear slide.

The test works like this. The table is commanded to a set of target angles. At each one, the actual position is measured and the positioning deviation is recorded as actual minus target. For a rotary axis up to 360°, each target is approached five times from each direction.

From those readings, ISO 230-2 derives several parameters. Two of them map to the two spec sheet numbers:

**Repeatability (R)** is built from the scatter of repeated approaches to the same target. The standard calculates a standard deviation at each position and expresses repeatability as a range of four times that value (a coverage factor of k = 2 on each side). In plain terms, repeatability answers: if I send the table to 90° ten times, how tightly do the results cluster?

**Positioning accuracy (A)** combines two things: the systematic error of the axis (how far the average position at each target sits from where it should be, across the whole revolution) and the repeatability scatter. It answers a different question: across all the angles I might command, what is the full band in which the real position will fall?

Two other parameters are worth knowing because they explain gaps between the headline numbers. **Reversal error (B)** is the difference between the average position reached from the clockwise and counterclockwise directions, which is where worm gear backlash shows up. **Systematic positioning error (E)** is the spread of the average deviations and reflects things like gear pitch variation or encoder error that repeat every time.

This is why accuracy is normally the larger number. A table can return to the same wrong angle very consistently. That is high repeatability with a systematic offset, and only the accuracy figure reveals it.

## Converting Arc Seconds into Microns at the Part

Arc seconds feel abstract until they are converted into linear error at the radius where you are cutting. One arc second is about 4.85 microradians, so the linear error equals the radius multiplied by that angle.

| Radius from table center | Error per 1 arc second | Error at ±5 arc seconds |
|---|---|---|
| 100 mm | about 0.5 µm | about ±2.4 µm |
| 200 mm | about 1.0 µm | about ±4.8 µm |
| 300 mm | about 1.5 µm | about ±7.3 µm |
| 500 mm | about 2.4 µm | about ±12.1 µm |

The table makes one point obvious: the same angular specification produces very different part errors depending on part size and fixture layout. A ±5 arc second table is comfortable for a hole pattern on a 150 mm diameter flange with ±0.02 mm positional tolerance. The same table deserves a closer look for a large housing where the critical features sit 500 mm from the axis and the tolerance is tight.

The conversion also shows why the measurement report matters more than the catalog value. A Roketsan calibration study published at the 2019 International Congress of Metrology tested a turn table rated at ±3 arc seconds using a laser interferometer under ISO 230-2. It measured a bi-directional positioning error of 2.62 arc seconds, repeatability of 1.79 arc seconds, and a reversal error of only 0.16 arc seconds. Those figures show how the parameters relate in a real test: the accuracy band sat inside the rating, while repeatability consumed most of it.

## Which Number Governs Which Job

The practical question is whether your features depend on absolute angles or on returning to the same angle.

**Accuracy governs when features at different angles must relate to each other.** Four faces of a valve body, a bolt circle drilled in one setup, or a cam profile machined across many positions all depend on the table stopping where the program says, at every angle. Systematic error and reversal error both feed straight into the part.

**Repeatability governs when the same angle is revisited.** Batch production that indexes to the same few positions for every part, or a process that probes a feature once and then relies on returning to that position, depends on consistency more than on the absolute angle. A systematic offset at a given position can be measured once and compensated, while random scatter cannot.

**Direction of approach matters.** If the program approaches some targets clockwise and others counterclockwise, reversal error enters the result. Approaching critical angles from one direction keeps that error out of the part. If your process cannot do that, look at the bi-directional figures, not the unidirectional ones.

**Clamping changes the picture.** Many tables clamp the platter after indexing so cutting forces do not act on the drive. ISO 230-2 requires the machine to be tested unloaded, without a workpiece. A heavy fixture, an off-center load, or clamping-induced movement are not captured in a standard positioning test, so ask how the table behaves clamped and under your expected load.

Table design also sets limits. A table that locks on a toothed coupling can only stop at the increments its coupling allows, such as every 1° or 5°, while a worm-driven servo table can position at any commanded angle. If your part needs a 7.5° spacing, the coupling type decides the question before accuracy is even considered.

## How the Numbers Are Verified

ISO 230-2 names the typical instruments for rotary axes: precision polygons with autocollimators, reference indexing tables used with a laser interferometer or autocollimator, and reference rotary encoders. The Roketsan study compared a laser interferometer with a rotary reference head against the original equipment maker's polygon and autocollimator results and found the two methods gave very similar values, with the laser setup being faster to run.

Several conditions in the standard have a direct effect on the numbers you receive:

- **Target positions.** For a measurement travel beyond 180°, at least eight target positions are required, and the principal positions 0°, 90°, 180° and 270° should be included.
- **Compensation points.** Target positions used for acceptance tests must differ from the sampling points used to build the axis compensation table. Otherwise the test simply confirms the compensation at the points it was tuned for.
- **Temperature.** Measurements ideally take place at 20 °C, with the machine thermally stable, and actual temperatures must be stated in the report.
- **Warm-up and compensation disclosure.** The warm-up routine and any built-in compensation active during the test must be recorded.

The Roketsan paper groups rotary axis error sources into geometric, thermal and load-induced errors. When results fall outside specification, correction can be applied electronically from the measured deviations, and in some cases mechanical adjustment is needed, after which the full test is repeated.

For buyers, this translates into a short list of questions worth adding to a quotation request:

- Which standard and edition were used, and are the reported values uni-directional or bi-directional?
- How many target positions were measured, with which instrument, and at what temperature?
- Was the table clamped at each position, and was any controller compensation active?
- Is an individual test report supplied for each serial number, or only a catalog value?
- What does the maker recommend for re-checking accuracy after installation and over time?

## FAQ

**Q: Does a repeatability figure stay constant as the worm gear wears?**
A: Not necessarily. Wear in a worm set tends to increase backlash, which appears as a growing reversal error and can widen the bi-directional accuracy band even if one-direction repeatability looks stable. That is why backlash adjustment provisions and periodic re-verification are worth asking about at purchase, not only after problems appear.

**Q: Can the CNC control compensate for rotary table errors instead of mechanical adjustment?**
A: Partly. Systematic errors that repeat at each angle can be mapped and corrected in the control, and many machines carry backlash compensation parameters. Random scatter, which is what repeatability measures, cannot be compensated because it does not repeat. When compensation is used, the acceptance test should be run at angles different from the compensation points so the result reflects real performance.

**Q: Should I trust an accuracy value measured on the table alone or after it is mounted on my machine?**
A: Both have value, but they answer different questions. A bench test shows what the table can do. After mounting, the result also includes alignment to the machine, the controller, and the thermal environment of your shop. For critical work, an on-machine check after installation gives the number that actually applies to your parts.

## Conclusion

Repeatability tells you how consistently a rotary table returns to an angle. Accuracy tells you how close that angle is to the one you commanded, anywhere in the revolution. If your features depend on the relationship between several angles, the accuracy and reversal figures decide whether the table fits. If you revisit the same positions and can calibrate out offsets, repeatability carries more weight. In both cases, convert the arc seconds into microns at your working radius and ask for the ISO 230-2 test conditions behind the values before comparing quotations.

On the data sheet for its MINC series gear-coupling index tables, [TANSHING](https://www.tanshing.com/en) lists indexing accuracy (±5 arc seconds) and repeatability (±1 arc second) as separate lines, the distinction this article is about. For its worm-driven tables, the company describes a dual lead worm design in which backlash from long-term wear is taken up by shifting the worm lengthwise (Taiwan patent 098511), a detail that bears directly on the reversal error discussed above.

## References

1. [ISO 230-2:2014 Test code for machine tools, Part 2: Determination of accuracy and repeatability of positioning of numerically controlled axes (preview)](https://cdn.standards.iteh.ai/samples/55295/d776741d835544ee85a46c6a55e55719/ISO-230-2-2014.pdf), International Organization for Standardization, 2014
2. [Position accuracy and repeatability calibration of turn tables by using laser interferometers](https://cfmetrologie.edpsciences.org/articles/metrology/pdf/2019/01/metrology_cim2019_09002.pdf), 19th International Congress of Metrology (EDP Sciences), 2019
3. [CNC Index Table (MINC Series)](https://www.tanshing.com/en/product/minc-cnc-index-table), TANSHING Accurate Industrial, 2026
4. [Technology and Design of Rotary Indexing Table](https://www.tanshing.com/en/about/technology), TANSHING Accurate Industrial, 2026

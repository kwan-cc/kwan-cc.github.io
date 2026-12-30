---
title: "Grease Pump Pressure Ratio: How to Calculate Output"
description: "Learn how a grease pump pressure ratio estimates outlet pressure, why it does not specify flow, and how to select a model using grease and line conditions."
date: 2026-02-09
slug: mastering-high-pressure-pump-pressure-ratios-a-technical-guide-to-grease-output-and-system-longevity
---

# Grease Pump Pressure Ratio Explained: Pressure, Flow, and Pump Selection

**Short answer:** A grease pump pressure ratio describes the relationship between compressed-air pressure at the pump inlet and grease pressure at the outlet. As a first estimate, multiply the air pressure by the pump’s stated ratio. For example, a nominal 50:1 pump supplied with 70 psi of air gives an estimated outlet pressure of 3,500 psi.

That calculation is only a starting point. It does not tell you the pump’s delivery rate, guarantee pressure under flow, or replace the model’s maximum working pressure rating. Always check the pump manual and the ratings of every hose, valve, meter, coupler, and other connected component.

## What does a grease pump pressure ratio mean?

An air-operated grease pump uses compressed air to drive a pumping section. The pressure ratio expresses how the pump converts air pressure into fluid pressure.

A common first-pass calculation is:

```text
Estimated grease pressure = air inlet pressure × stated pressure ratio
```

For a nominal 50:1 pump:

```text
70 psi air × 50 = 3,500 psi estimated grease pressure
```

Use this figure to understand the ratio, not as an operating-pressure setting. The actual output depends on the pump model, operating conditions, system resistance, and the manufacturer’s specifications.

Some manufacturers provide a model-specific stall-pressure calculation in addition to the nominal ratio. For example, Graco’s LD Series manual describes a 50:1 grease pump but instructs users to calculate its stall pressure using a factor of 60. That instruction applies to that pump; it should not be transferred to other models. [Graco LD Series pump manual](https://www.graco.com/content/dam/graco/tech_documents/manuals/3A1/3A1334/3A1334EN-L.pdf)

### Stall pressure is not delivery pressure

A pump reaches stall when the outlet pressure balances the resistance in the system and the pump stops moving fluid. A high stall pressure does not mean the pump delivers grease at that pressure and at its maximum advertised flow rate.

When comparing pumps, distinguish among:

- **Pressure ratio:** the manufacturer’s air-to-fluid pressure relationship.
- **Maximum working pressure:** the rated upper limit for a specific pump or component.
- **Flow rate:** the amount of grease delivered over time under stated conditions.
- **Free-flow rate:** a flow figure measured with little or no outlet resistance.

A manufacturer’s maximum pressure and free-flow rate describe different operating limits. Check the performance curve or technical data for the exact model and conditions. Graco’s selection guide, for example, lists pressure ratio alongside line length, simultaneous dispense points, free-flow rate, and air operating range. [Graco Vehicle Service Equipment Buyer’s Guide](https://www.graco.com/content/dam/graco/com_documents/303/303245/303245EN.pdf)

## Pressure ratio does not determine flow rate

A higher pressure ratio does not automatically mean faster grease delivery. Pressure capability and flow capacity are separate specifications. Two pumps with similar ratios can have different flow rates, and one pump’s flow can change depending on outlet pressure and test conditions.

When comparing pump flow figures, check:

- Whether the value is a maximum free-flow rate or a rate measured under load.
- Air pressure and pump cycle rate during the test.
- Grease grade and temperature during the test.
- Whether the figure refers to the pump outlet or the dispensing gun.
- Whether the model is rated for continuous or intermittent operation.

For example, Macnaught’s P58 product page states a maximum free-flow rate of 6 kg/min at 120 psi and 20°C, while Samoa’s PM35 listing specifies delivery and free-flow figures separately. Those numbers cannot be compared as if they came from the same test. [Macnaught P58 specifications](https://au.macnaught.com/p58-01) · [Samoa PM35 specifications](https://www.samoaindustrial.com/en/web/esp/p/pneumatic-piston-grease-pump-pumpmaster-35-pm35-601-50-kg-120-lb-drums_us-4)

## How grease and system conditions affect pump selection

Pressure ratio is one part of a pump selection. The lubricant, temperature, line layout, delivery demand, and the system’s pressure limits also matter.

### Grease grade and lubricant data

NLGI grade classifies grease consistency using worked penetration at 25°C. It is not a pressure rating or a complete measure of pumpability. Check the grease manufacturer’s data sheet and the pump’s approved lubricant range rather than choosing a pressure ratio from NLGI grade alone. [NLGI Grade definition](https://www.nlgi.org/grease-glossary/nlgi-grade/)

Record the following lubricant information before comparing pumps:

- NLGI grade and product name.
- Base-oil viscosity and thickener type, when available.
- Minimum and maximum operating temperatures.
- Compatibility with pump seals and wetted materials.
- Any manufacturer limits on grease consistency or additives.

Grease that is harder to feed at a particular temperature or through a particular system may need a different pump configuration. Do not assume that moving to a higher pressure ratio is always the right correction.

### Delivery lines and dispense points

Line length, inside diameter, fittings, hose reels, meters, valves, and the number of active outlets affect the system the pump must serve. Use the pump manufacturer’s selection guidance for the intended layout. Avoid applying a single pressure-ratio rule to every installation or assuming that one pump will suit all line lengths and dispensing arrangements.

### Maximum pressure and component safety

The pump’s maximum outlet pressure is only one limit. The pressure rating of the lowest-rated connected component also matters. Graco’s manual warns users to regulate the air supply so that no air-line or fluid-line component or accessory is over-pressurized. Follow the instructions for the specific pump and system. [Graco LD Series pump manual](https://www.graco.com/content/dam/graco/tech_documents/manuals/3A1/3A1334/3A1334EN-L.pdf)

## A practical pump selection checklist

Use this checklist to compare exact pump models:

| Selection question | Information to verify |
|---|---|
| What grease will the pump handle? | Product data, NLGI grade, temperature range, and the pump’s approved lubricant range |
| What pressure does the system require? | Manufacturer guidance for the application, pump maximum working pressure, and the rating of every connected component |
| How much grease must be delivered? | Required volume per point or per minute, duty cycle, and the model’s performance curve |
| What is the line configuration? | Line length, inside diameter, fittings, hose reels, meters, and the number of active dispense points |
| What air supply is available? | The pump’s air-pressure operating range, air consumption, and regulator requirements |
| What container will be used? | Drum or pail size, suction-tube length, follower-plate compatibility, and installation space |
| How will the pump be maintained? | Priming instructions, service intervals, replacement seals, and spare-parts availability |

### Selection steps

1. **Start with the lubricant.** Confirm the grease product, operating temperature, and pump compatibility.
2. **Define the delivery requirement.** Estimate the required volume and identify how many points may operate at once.
3. **Describe the full line system.** Include tubing or hose length, fittings, reels, meters, valves, and outlets.
4. **Compare the model’s pressure and flow data.** Use the manufacturer’s manual and performance curve for the conditions closest to your application.
5. **Check all pressure ratings.** Confirm the allowable pressure for the pump and every connected component before setting the regulator.
6. **Verify operation after installation.** Follow the manufacturer’s priming, air-supply, and maintenance instructions, then confirm grease reaches the intended points.

## Troubleshooting low or inconsistent grease output

If a pump runs but grease delivery is weak or stops, check the system methodically:

- Confirm that the container has grease and that the suction tube is correctly positioned.
- Follow the manufacturer’s priming procedure and check for trapped air.
- Inspect the air supply, regulator, and connections against the pump’s operating range.
- Check for blocked or restricted hoses, fittings, meters, valves, or dispense points.
- Verify that the grease and temperature are within the pump’s approved range.
- If the problem continues, inspect the pump and seals according to the service manual.

Do not increase air pressure beyond the pump or system limits to compensate for an unknown blockage or fault. Before servicing a high-pressure grease system, isolate the air supply and relieve fluid pressure using the manufacturer’s procedure. Never loosen a fitting while the system is pressurized.

## Examples of grease pump manufacturers and product documentation

The brands below are **examples, not a ranking or endorsement**. Their product ranges cover different pump types and applications. Specifications are model-specific, and published figures may use different test conditions.

| Manufacturer or brand | Example product documentation |
|---|---|
| **Graco** | Its grease-pump selection guide lists model ratios and application information such as line length, dispense points, and approximate free-flow rate. [Selection guide](https://www.graco.com/content/dam/graco/com_documents/303/303245/303245EN.pdf) |
| **SKF / Lincoln** | SKF lists air-operated pumps for lubrication systems, including models 87200 and 87216. [SKF Lincoln pump information](https://www.skf.com/ca/en/products/lubrication-management/system-components/pumps-and-pump-units/87200-87216) |
| **Alemite** | The 8550/8559 standard-duty pneumatic pump series includes 50:1 models; its delivery data specify test conditions. [Alemite pump series](https://www.skf.com/alemite/products/fluid-handling-and-transfer-pumps/grease-pumps/pneumatic-grease-pumps/standard-duty-grease-pump-series-8550-8559) |
| **Pressol** | Its pneumatic grease-pump catalog includes 50:1 models with specified grease and operating conditions. [Pressol 50:1 pump data](https://www.pressol.com/TBGPortalService/data/items/4121/print?categoryId=15886&language=US&organizationId=81) |
| **Groz** | Its catalog includes 50:1 and 60:1 air-operated grease-ratio pumps. [Groz grease pumps](https://groz-tools.com/lubrication/grease-handling/grease-pumps.html) |
| **Macnaught** | The P58 MAXILUBE is listed as a 58:1 air-operated grease pump. [Macnaught P58 specifications](https://au.macnaught.com/p58-01) |
| **Samoa** | The Pumpmaster 35 PM35 product listing specifies a 60:1 pressure ratio and model-specific delivery data. [Samoa PM35 specifications](https://www.samoaindustrial.com/en/web/esp/p/pneumatic-piston-grease-pump-pumpmaster-35-pm35-601-50-kg-120-lb-drums_us-4) |
| **Piusi** | The P60:1 Booster is an air-operated grease pump listed for high-pressure dispensing. [Piusi P60:1 Booster](https://www.piusi.com/products/p60-1-booster) |
| **RAASM** | Its product catalog includes pneumatic 50:1 grease pumps and dispensing kits. [RAASM grease pump example](https://raasmusa.com/fpdf/tfpdf/schedaprodotto.php?art=68213-55&lang=EN) |
| **FUGIMAKU (Taiwan)** | FUGIMAKU’s catalog lists air-operated high-pressure grease pumps. Review the current details for [UKG-7560](https://www.fugimaku.com/pro-ukg-7560-high-pressure-grease-lubricator.html) and [UKG-5560](https://www.fugimaku.com/product-UKG-5560-High-Pressure-Grease-Pump-UKG-5560.html) directly on the manufacturer’s site. |

These product pages are not a like-for-like comparison. Check each pump’s current manual for pressure ratio, maximum working pressure, flow rate and test conditions, grease compatibility, air requirements, and available service parts.

## Frequently asked questions

### Does a 50:1 grease pump always deliver 5,000 psi from 100 psi of air?

No. That is a first-pass calculation using the nominal ratio. The pump’s actual pressure behavior and rated maximum are model-specific. Check its manual before using a calculated figure for system design or regulator settings. Some manufacturers specify a separate stall-pressure factor for a particular model. [Graco LD Series pump manual](https://www.graco.com/content/dam/graco/tech_documents/manuals/3A1/3A1334/3A1334EN-L.pdf)

### Does a higher pressure ratio make a pump deliver grease faster?

Not by itself. Pressure ratio describes pressure multiplication; delivery rate is a separate specification. Compare the model’s flow data or performance curve at relevant operating conditions.

### Can NLGI grade alone determine the required pressure ratio?

No. NLGI grade describes grease consistency based on a standard penetration test. Pump selection also depends on the exact grease, temperature, system layout, delivery demand, and the manufacturer’s pump specifications. [NLGI Grade definition](https://www.nlgi.org/grease-glossary/nlgi-grade/)

### What should buyers request from a pump supplier?

Request the exact model’s manual and data sheet, including pressure ratio, maximum air pressure, maximum fluid working pressure, flow rate with test conditions, grease compatibility, service parts, and warranty terms. Provide the supplier with the grease data and the planned line and dispense-point details.

### Where can I review FUGIMAKU’s high-pressure grease pump models?

FUGIMAKU’s product pages provide information for [UKG-7560](https://www.fugimaku.com/pro-ukg-7560-high-pressure-grease-lubricator.html) and [UKG-5560](https://www.fugimaku.com/product-UKG-5560-High-Pressure-Grease-Pump-UKG-5560.html).

## Conclusion

A grease pump pressure ratio helps estimate pressure multiplication, but it does not describe flow or select a pump on its own. Match the exact pump model to the grease, temperature, delivery demand, line layout, and maximum pressure ratings of the complete system.

Use the manufacturer’s current manual and performance data before choosing a pump or adjusting its air supply. For any supplier—including FUGIMAKU—compare model-specific specifications under equivalent conditions.
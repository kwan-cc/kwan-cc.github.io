---
title: "Medical Power Supply Comparison - AC to DC vs DC to DC, Open Frame vs Enclosed"
meta_title: "Medical Power Supply Comparison - AC to DC vs DC to DC, Open Frame vs Enclosed | Manufacturing Insights Hub"
description: "Compare medical AC-DC and DC-DC supplies, open-frame and enclosed formats, and the isolation, leakage, cooling, and IEC 60601-1 checks OEMs should make."
date: 2025-10-01
---

# Medical Power Supply Comparison - AC to DC vs DC to DC, Open Frame vs Enclosed


![Medical Power supply](https://www.edac.com.tw/storage/media/solutions/medical-app.jpg)

Choosing a medical power supply involves two separate decisions: **power-conversion architecture** and **physical form factor**.

An AC-DC supply converts AC input into DC power for the equipment. A DC-DC converter converts an existing DC bus to another voltage; it provides galvanic isolation only when it uses an isolated design. Open-frame and enclosed describe how a power supply is packaged and integrated.

These choices can be combined in different system designs. None of them alone establishes that a finished medical device complies with applicable safety requirements. This guide compares both decisions, outlines key OEM selection checks, and presents examples of medical power-supply portfolios from EDAC POWER and other manufacturers.

## AC-DC vs. DC-DC Medical Power Supplies

The first question is where the equipment gets its power. If it connects to an AC source, the design needs an AC-DC stage. If it already has a DC bus, a DC-DC converter may provide the voltage or isolation required by downstream circuits.

| Selection factor | AC-DC power supply | DC-DC converter |
|---|---|---|
| Input | AC source, such as mains power | An existing DC bus, such as a battery or upstream power supply |
| Main role | Converts AC input into a DC output or internal DC bus | Converts one DC voltage to another |
| Common design use | Equipment that must operate from an AC source | Equipment that already has a DC bus and needs additional voltage conversion |
| Isolation | Evaluate the supply’s documented insulation and ratings in the system context | Galvanic isolation is present only in isolated DC-DC designs |
| Key checks | Input range, grounding, leakage current, output requirements, cooling, and approvals | DC-bus range, output requirements, isolation rating if needed, leakage current, cooling, and approvals |

### When to Use an AC-DC Power Supply

An AC-DC medical power supply is a starting point when equipment must operate from an AC source. Its input range, output rails, grounding arrangement, leakage current, cooling method, and safety documentation must match the intended device and installation.

A medical-rated AC-DC supply can provide part of the protection required by the overall system. The required protection depends on the equipment design and intended use, so a “medical grade” label should not be treated as proof of finished-device compliance.

### When to Use a DC-DC Converter

A DC-DC converter is used when the system already has a DC source and needs a different voltage. For example, an equipment design may use one DC bus for its main power stage and additional converters for lower-voltage circuits.

Check whether the selected converter is **isolated** or **non-isolated**. An isolated DC-DC converter can provide a galvanic isolation barrier when its design and ratings are suitable. A non-isolated converter changes voltage without creating that barrier.

Some architectures place the required protection barrier in an upstream AC-DC supply; others add an isolated DC-DC stage downstream. The correct arrangement depends on the complete system’s insulation and leakage-current paths, not simply on whether a component is called a DC-DC converter. [TDK-Lambda’s medical power-supply guide](https://www.emea.lambda.tdk.com/il/KB/Medical-Selection-Guide.pdf) describes examples of protection barriers arranged across a finished system.

## Open-Frame vs. Enclosed Power Supplies

Open-frame and enclosed describe the supply’s physical construction. They are a separate choice from AC-DC vs. DC-DC: first identify the required power architecture, then choose a format that fits the equipment’s mechanical and thermal design.

| Selection factor | Open-frame power supply | Enclosed power supply |
|---|---|---|
| Construction | A module without a complete outer housing of its own | A module supplied with its own housing |
| Integration | Typically installed inside a larger piece of equipment | The housing may simplify mechanical integration when it fits the equipment |
| Protection | The OEM must account for protection and accessibility in the finished equipment | The housing provides a physical enclosure, but does not by itself establish medical safety compliance |
| Cooling | Depends on the model and installation; check airflow and derating requirements | Depends on the model and installation; a housing does not guarantee a particular cooling method |
| Best fit | Designs where the OEM controls the surrounding enclosure and integration | Designs where the supplied housing suits the device’s mechanical and service requirements |

An external AC-DC adapter is another form factor. It is different from an open-frame module or a built-in enclosed supply, so compare it separately when considering installation, cabling, power rating, and use environment.

### When to Use an Open-Frame Supply

An open-frame supply may suit equipment where the OEM has space and design control to integrate the module inside the finished device. Before selection, confirm mounting, airflow, clearances, protection from contact, and the supply’s operating limits under the expected ambient temperature.

### When to Use an Enclosed Supply

An enclosed supply may simplify mechanical integration when its housing, mounting, connectors, and dimensions fit the product. Verify the exact model’s documentation. “Enclosed” does not automatically mean touch-safe, sealed against dust or moisture, or certified for a particular medical application.

For either format, select cooling based on the model’s datasheet and installation conditions. Do not assume that open-frame means forced-air cooling or that an enclosed unit includes a fan.

## Medical Safety and System-Level Compliance

IEC 60601-1 sets general requirements for the basic safety and essential performance of medical electrical equipment. The IEC notes that collateral or particular standards may supplement or modify those requirements, and that IEC 60601-1 should not be used alone where a particular standard applies. [See the IEC 60601-1 overview](https://webstore.iec.ch/en/publication/67497).

Before selecting a supply, determine which requirements apply to the finished equipment and its intended use. The engineering review may need to address:

- Whether the equipment has an applied part, and which applied-part classification applies
- The required Means of Protection for the patient and operator, including MOPP or MOOP where applicable
- Earth, enclosure or touch, and patient leakage-current paths
- Insulation barriers, grounding, and the equipment’s Class I or Class II design
- Normal and single-fault operating conditions
- Applicable electromagnetic compatibility requirements, including [IEC 60601-1-2](https://webstore.iec.ch/en/publication/67554) where relevant

A power supply is a component of medical electrical equipment; its specifications do not by themselves establish compliance for the finished device. Review how the supply connects to the rest of the system, and assess the complete equipment against the standards that apply to its market and use. [Murata’s medical power-supply guide](https://article.murata.com/en-us/article/considerations-in-choosing-a-medical-ac-dc-power-supply) discusses applied parts, protection levels, and leakage-current considerations in the system context.

## OEM Medical Power-Supply Selection Checklist

Use this checklist when comparing candidate models:

1. **Define the input and output.** Record the source type, input range, required output voltage and current, operating modes, and any startup or peak-load needs.
2. **Map the system architecture.** Identify where AC-DC conversion occurs, which DC buses already exist, and whether a DC-DC stage must provide isolation.
3. **Set the protection requirements.** Determine the applicable applied-part, MOPP/MOOP, leakage-current, grounding, and insulation requirements for the finished equipment.
4. **Choose the form factor.** Check dimensions, mounting, connectors, enclosure design, access protection, and service requirements.
5. **Check thermal and electrical limits.** Review the model’s derating curves, cooling method, operating temperature, efficiency, and output specifications under the expected installation conditions.
6. **Verify model-specific documentation.** Confirm the exact model’s approvals, standard editions, safety documents, and manufacturer datasheet. Do not rely on a family-level label when selecting a specific part.
7. **Assess supplier support.** Confirm lifecycle availability, change notification, lead time, and documentation support for the expected production period.
8. **Evaluate the finished equipment.** Include the power supply in the complete device’s safety and EMC evaluation.

## Medical Power-Supply Manufacturer Examples

The following profiles summarize information published on each manufacturer’s portfolio pages. They are **examples for supplier discovery, not a performance ranking or a direct comparison of equivalent models**. Published ranges may cover different product types, and certifications vary by model. Confirm each candidate using its current datasheet and safety documentation.

| Manufacturer | Portfolio information published by the manufacturer | What OEMs should verify |
|---|---|---|
| [EDAC POWER](https://www.edac.com.tw/en/product-categories/medical-ac-dc-power-supply) | EDAC lists external medical adapters from 4.5 W to 500 W and open-frame modules from 30 W to 500 W. Its application page gives example form factors including 2.85 × 1.72 in., 2 × 3 in., 2 × 4 in., and 3 × 5 in. The company lists applications such as ultrasound, diagnostic systems, CPAP machines, ventilators, dental tools, medical tablets, hospital beds, and monitoring equipment. Its medical pages also describe GaN-based designs. | Confirm the exact model’s input range, output, form factor, certification, and applicable IEC 60601-1 / IEC 60601-1-2 editions. EDAC’s page lists a 6 W external adapter example, model EM1005AYZT, with 100–240 VAC input and specific standard editions; this applies to that listed model, not automatically to the whole range. |
| [TDK-Lambda](https://www.emea.lambda.tdk.com/de-en/landing/lp-on/1) | TDK-Lambda describes a medical portfolio with AC-DC supplies, DC-DC converters, filters, modular and configurable options, open-frame and enclosed products, and custom designs. Its page states a portfolio range of 3 W to 2,000 W and up to 18 outputs. | Identify the exact product family and whether the supply is medical-certified for the intended role. Review the model’s isolation, leakage-current, EMC, thermal, and end-system documentation. |
| [MEAN WELL](https://medical.meanwell.com/about.aspx) | MEAN WELL describes medical AC-DC external adapters, enclosed and configurable supplies, PCB types, and DC-DC modules. Its medical portfolio page states a range of 1 W to 1,200 W across more than 80 series and 500 models. | Compare the individual series rather than applying one portfolio-level certification statement to every model. Check output, MOPP/MOOP, leakage current, form factor, derating, and approvals. |
| [XP Power](https://www.xppower.com/applications/medical-power-supplies) | XP Power lists medical external supplies from 6 W to 450 W, AC-DC supplies from 3 W to 30 kW, and DC-DC converters from 1 W to 40 W. Its page describes several cooling options and DC-DC products with different MOPP levels. | Compare models within the same use case and rating range. Confirm the specific product’s classification, cooling conditions, EMC documentation, isolation, and system-level requirements. |

The figures and feature descriptions above are taken from the manufacturers’ own websites. They are useful for identifying candidate product families, but they are not independent test results. Product pages can also change; recheck the manufacturer’s current documentation before publication or procurement. [EDAC’s medical power application page](https://www.edac.com.tw/en/applications/medical-power), [TDK-Lambda’s portfolio page](https://www.emea.lambda.tdk.com/de-en/landing/lp-on/1), [MEAN WELL’s medical portfolio page](https://medical.meanwell.com/about.aspx), and [XP Power’s medical power page](https://www.xppower.com/applications/medical-power-supplies) provide starting points for product research.

## Frequently Asked Questions

### Does every DC-DC converter provide isolation?

No. Only an isolated DC-DC design provides a galvanic isolation barrier. Verify the exact model’s construction, ratings, approvals, and role in the system.

### Does an enclosed power supply automatically meet medical safety requirements?

No. The enclosure is a packaging feature. Compliance depends on the supply’s documented ratings and how it is integrated into and evaluated as part of the finished equipment.

### Which is better for a medical device: AC-DC or DC-DC?

Neither is universally better. AC-DC converts an AC input to DC; DC-DC is used when a DC source is already available. Some systems use both stages.

### Which is better for an OEM: open-frame or enclosed?

Choose based on the equipment’s mechanical integration, protection, cooling, and service requirements. The format alone does not determine electrical safety or certification.

### How should OEMs compare medical power-supply suppliers?

Start with the same requirements for each candidate: input and output ratings, form factor, applicable safety standards, MOPP/MOOP, leakage current, cooling, EMC documentation, lifecycle support, and model-specific certifications. Then compare products that serve the same use case.

## Conclusion

There is no single best medical power-supply architecture or form factor for every OEM application. Choose AC-DC or DC-DC based on the system’s input and power architecture. Choose open-frame or enclosed based on the equipment’s integration and thermal design. Then verify the exact model’s documentation and evaluate the complete device against the requirements that apply to its intended use.

For a supplier shortlist, review EDAC POWER, TDK-Lambda, MEAN WELL, and XP Power as portfolio examples. Compare current model-level documentation before making a selection.

## References

- [IEC 60601-1: General requirements for basic safety and essential performance](https://webstore.iec.ch/en/publication/67497)
- [IEC 60601-1-2: Electromagnetic disturbances—requirements and tests](https://webstore.iec.ch/en/publication/67554)
- [TDK-Lambda: Selection Guide for Power Supplies for Medical Equipment](https://www.emea.lambda.tdk.com/il/KB/Medical-Selection-Guide.pdf)
- [Murata: Considerations in Choosing a Medical AC-DC Power Supply](https://article.murata.com/en-us/article/considerations-in-choosing-a-medical-ac-dc-power-supply)
- [EDAC POWER: Medical AC/DC Power Supply](https://www.edac.com.tw/en/product-categories/medical-ac-dc-power-supply)
- [EDAC POWER: Medical Power Applications](https://www.edac.com.tw/en/applications/medical-power)
- [TDK-Lambda: Medical and Healthcare Power Supplies](https://www.emea.lambda.tdk.com/de-en/landing/lp-on/1)
- [MEAN WELL: Medical Power Supply Portfolio](https://medical.meanwell.com/about.aspx)
- [XP Power: Medical Power Supplies](https://www.xppower.com/applications/medical-power-supplies)
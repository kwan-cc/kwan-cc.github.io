---
title: "Understanding IEC 60601-1 for Medical Power Supplies - MOPP, MOOP & Leakage"
description: "Understand IEC 60601-1 medical power supply requirements, MOPP vs. MOOP, leakage current limits, applied parts and system-level safety testing."
date: 2025-10-07
update: "2026-11-27"
---
# Understanding IEC 60601-1 for Medical Power Supplies - MOPP, MOOP & Leakage

IEC 60601-1 establishes basic safety and essential performance requirements for medical electrical equipment. For medical power supplies, three important considerations are means of patient protection (MOPP), means of operator protection (MOOP), and leakage current. The appropriate protection depends on the equipment's electrical architecture, patient connections and intended use, not simply on the power supply's certification label.

A power supply can provide an assessed isolation barrier between the mains and low-voltage circuits. However, additional paths through sensors, cables, grounding and other electronic modules can change the safety characteristics of the finished device. Component-level approval is therefore useful evidence, but it is not a substitute for evaluating the complete medical electrical system.

![EDAC POWER medical power supply banner showing external adapters, open-frame and enclosed power supplies alongside operating-room equipment](https://www.edac.com.tw/storage/media/banner/banner01.jpg)

*Image source: EDAC POWER. Application illustration; not evidence of approval of any particular finished medical device.*

## Why IEC 60601-1 Matters

The current consolidated third edition, [IEC 60601-1 Edition 3.2](https://webstore.iec.ch/en/publication/67497), incorporates the original 2005 publication and amendments issued in 2012 and 2020. Its scope covers medical electrical equipment and systems. Basic safety addresses unacceptable physical risks, including electrical shock and excessive temperatures. Essential performance concerns clinical functions whose loss or degradation could result in unacceptable risk.

A power supply contributes to these requirements through its insulation system, electrical protection, thermal design and response to faults. For example, a supply that shuts down safely in response to overload may still require system-level consideration of whether the connected medical device can safely tolerate the interruption.

The standard is internationally used, but the applicable edition, national differences and regulatory route depend on the intended market. In the United States, the [FDA recognizes IEC 60601-1 Edition 3.2](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfstandards/detail.cfm?standard__identification_no=44029) with relevant US national differences. Recognition of a consensus standard is not the same as FDA authorization of a device. Other markets have their own conformity assessment requirements, and particular standards may supplement or modify the general requirements for specific equipment.

## Key Concepts of IEC 60601-1: MOPP vs. MOOP

A means of protection (MOP) is a measure intended to reduce the risk of electric shock. The standard distinguishes between protection for patients and protection for operators. An insulation barrier is assessed according to the electrical path it protects and the applicable conditions.

| Feature | MOPP (Means of Patient Protection) | MOOP (Means of Operator Protection) |
| --- | --- | --- |
| Person protected | Patient | Operator |
| Purpose | Limit electric shock risk along paths requiring patient protection | Limit electric shock risk along paths requiring operator protection |
| Typical design considerations | Patient isolation, insulation coordination and relevant leakage paths | Accessible conductive parts, insulation coordination and protective earthing where applicable |
| Relative insulation requirements | Often more demanding for comparable electrical conditions | Assessed using the operator-protection requirements |
| Basis for selection | Intended patient contact, electrical connections and system risk assessment | Operator access and system risk assessment |

A device may contain both kinds of protection. A medical console, for instance, can have operator-accessible controls and a separate patient-connected measurement circuit. Assigning one label to the entire device does not adequately describe its insulation architecture.

### What Does 2 × MOPP Mean?

A rating of 2 × MOPP identifies two means of patient protection across a specified electrical path. For an insulation barrier, these can be achieved through two suitable insulation measures or reinforced insulation providing equivalent protection under the applicable requirements. The rating must be interpreted together with the terminals, working voltage and installation conditions identified in the safety documentation.

An AC/DC supply may provide 2 × MOPP between its mains input and DC output without providing the same protection between its output and protective earth. Where patient-connected circuits require additional isolation, an appropriate secondary isolation stage may be needed. An input-to-output rating alone does not establish suitability for every applied-part configuration.

### Creepage, Clearance and Dielectric Strength

These are related but distinct aspects of electrical insulation:

- **Creepage distance:** The shortest path along the surface of insulating material between conductive parts.
- **Clearance:** The shortest path through air between conductive parts.
- **Dielectric strength:** The ability of an insulation system to withstand a specified electrical test without breakdown.

The required distances and test conditions depend on the applicable protection category, working voltage and other insulation-coordination factors, such as altitude where relevant. A high dielectric withstand voltage alone does not demonstrate compliance with all MOPP requirements. Exact design values must be derived from the applicable edition of the standard rather than treated as universal dimensions.

## Leakage Current in IEC 60601-1

Leakage current can flow through insulation, parasitic capacitance and intentional components such as electromagnetic interference (EMI) suppression capacitors. In medical equipment, the relevant current path matters as much as the magnitude.

### Earth, Touch and Patient Leakage Current

| Current type | What is evaluated | Why it matters |
| --- | --- | --- |
| Earth leakage current | Current flowing through the protective earth conductor, where applicable | Evaluates current associated with the equipment's protective grounding path |
| Touch current | Current that could pass from accessible parts through a person along the relevant test path | Addresses electric shock risk when accessible parts are touched |
| Patient leakage current | Unintended current associated with patient connections under specified test conditions | Addresses exposure through applied parts and patient-related circuits |
| Patient auxiliary current | Current flowing between patient connections in normal use that is not intended to produce a physiological effect | Relevant to equipment with multiple patient connections |

A datasheet value for earth leakage or touch current is not interchangeable with a patient leakage measurement. The complete device, including its patient connections and peripherals, determines which measurements are needed.

### Type B, BF and CF Applied Parts

An applied part is a part of medical electrical equipment that necessarily contacts the patient during normal use for the equipment to perform its function. IEC 60601-1 distinguishes Type B, Type BF (body floating) and Type CF (cardiac floating) applied parts according to their protection characteristics.

Type BF and CF applied parts require floating isolation from other parts of the equipment under the relevant conditions. Type CF has the additional protection requirements associated with suitability for direct cardiac application. Not every patient-contacting device has a CF applied part, and not every device with a BF or CF applied part requires the same power supply architecture.

### How Much Leakage Current Is Allowed?

There is no single universal patient leakage current limit. The following selected examples concern AC patient leakage current from the patient connection to earth and touch current under the general standard. They illustrate why applied-part type and fault conditions matter. Values are summarized from the public [electrical safety testing reference](https://a.flukebiomedical.com/Introduction_to_Electrical_Safety_Testing_-part_1) and should be interpreted with the full [IEC 60601-1 requirements](https://webstore.iec.ch/en/publication/67497).

| Selected measurement | Normal condition (NC) | Single fault condition (SFC) |
| --- | ---: | ---: |
| AC patient leakage, Type B or BF | 100 µA | 500 µA |
| AC patient leakage, Type CF | 10 µA | 50 µA |
| Touch current | 100 µA | 500 µA |

These examples do not cover DC patient leakage, total patient leakage for multiple applied parts, special external-voltage tests or requirements modified by particular standards. They are not a complete acceptance specification for a power supply or medical device.

Normal condition describes operation with the relevant protective measures intact. Single fault condition assesses specified individual faults, such as interruption of a protective earth connection where applicable. A low leakage value measured during ordinary operation is not proof that the device meets its single-fault requirements.

### Leakage Current and EMC Design

Switching power supplies often use filtering to reduce conducted emissions. Capacitive coupling across isolation barriers can also create leakage paths. Reducing capacitance may help control leakage, but it can affect electromagnetic emissions. The design must balance these requirements rather than optimize one measurement in isolation.

Cabling, enclosure shielding, grounding and the arrangement of other power converters can influence the result. [IEC 60601-1-2](https://webstore.iec.ch/en/publication/67554) addresses electromagnetic emissions and immunity of medical electrical equipment and systems. A compliant power module can support EMC design, but the assembled device must still be assessed in its relevant operating configurations.

## Medical Power Supply Requirements by Application

Different medical equipment architectures place different demands on the power system. The following examples illustrate engineering considerations, not fixed MOPP or applied-part classifications for every device in a category.

### Patient Monitoring and Diagnostic Equipment

Patient monitors can combine sensitive analog measurement circuits, displays and digital interfaces. Isolation of patient-connected signals, leakage through external ports and noise from switching power converters are important considerations. The applied-part classification depends on the intended measurement and patient interface.

### CPAP Machines and Oxygen Concentrators

Respiratory equipment may contain blowers, compressors, sensors and control circuits. Motor starting and changing loads can influence the required power capacity, while the consequences of power interruption determine the need for system-level protective measures. Equipment intended for home use may also be subject to [IEC 60601-1-11](https://webstore.iec.ch/en/publication/67384), which addresses the home healthcare environment.

### Infusion, Therapeutic and Surgical Equipment

Equipment incorporating actuators, pumps or illumination may have varying load profiles and distinct safety functions. Thermal conditions, fault response, output stability and the effect of interruptions on clinical functions need to be evaluated within the device design. The intended clinical function and applicable particular standard determine the necessary verification.

## Selecting a Medical Power Supply: Isolation, Integration and Test Evidence

An external adapter can simplify mechanical integration, but its output cable, connector and installation conditions remain part of the system assessment. An open-frame supply gives the equipment designer more control over internal layout, while enclosure protection, cooling, earthing and separation distances must be addressed by the finished-device design.

Useful component-level documentation identifies the exact supply model, approved insulation paths, leakage measurement conditions, applicable standard edition and installation restrictions. The [IECEE test report form for medical power supplies](https://webstore.iec.ch/en/publication/93594) illustrates that medical supply assessment can have a defined component-level scope. The final system still requires appropriate verification of electrical safety and essential performance, together with EMC and other applicable requirements.

Component substitutions, different cable lengths, revised filters or changes in the enclosure can affect the assumptions on which earlier test results relied. Keeping configuration records and assessing the implications of changes helps preserve the connection between the approved design and production units.

## Medical Power Supply Solutions in Practice: EDAC POWER

[EDAC POWER Electronics Co., Ltd.](https://www.edac.com.tw/) provides external and open-frame power supplies for medical equipment. Its [medical power supply solutions](https://www.edac.com.tw/en/applications/medical-power) page describes designs with patient-protection insulation, low leakage characteristics and IEC 60601-related safety approvals, according to the manufacturer. The company also lists dedicated power solutions for [CPAP machines and oxygen concentrators](https://www.edac.com.tw/en/applications/cpap-and-oxygen-concentrator-power).

The manufacturer describes gallium nitride (GaN) technology as an option for compact medical power designs. GaN switching devices can support reduced conversion losses and smaller power stages, depending on the circuit design. Higher switching speeds can also introduce EMC and layout challenges. The use of GaN does not itself establish leakage current performance or a particular safety rating.

For any of these solutions, the specific model's certification scope, isolation paths, operating conditions and test evidence determine its suitability for the intended equipment. Manufacturer-published application descriptions are not proof of finished-device conformity.

## Frequently Asked Questions

### Q1. Is a power supply with 2 × MOPP automatically suitable for a Type CF applied part?

**A1.** No. Its rating may cover only a particular insulation path. Type CF suitability depends on the complete patient circuit, its isolation from other circuits, leakage current and relevant fault conditions. Additional protection may be necessary.

### Q2. Can an industrial power supply be used inside medical electrical equipment?

**A2.** In principle, a component without medical-specific approval can be considered if the complete equipment demonstrates all applicable requirements. Its use may require additional protection, evaluation and test evidence. An industrial approval alone does not demonstrate medical suitability.

### Q3. Does a Class II power supply eliminate patient leakage current?

**A3.** No. Class II construction uses double or reinforced insulation for protection against electric shock instead of relying on protective earthing. Capacitive coupling and other connections may still create leakage paths, so the relevant system measurements remain necessary.

### Q4. Is a battery-powered medical device exempt from IEC 60601-1?

**A4.** No. Battery operation does not automatically exclude a device from the standard's scope. Charging connections, other external interfaces, internal energy sources and essential performance must be assessed according to the intended use and applicable requirements.

### Q5. Can a different medical power adapter be substituted without further evaluation?

**A5.** Not automatically. Even adapters with the same nominal voltage and current may differ in isolation, leakage, fault behavior and EMC performance. A substitution may affect existing safety evidence and require documented assessment or further testing.

## Ensuring Safety and Compliance in Medical Power Supplies

MOPP, MOOP and leakage current describe different aspects of electrical protection. Their practical meaning depends on the complete medical device, including its patient connections, operating environment and fault behavior. A suitably assessed medical power supply can support system compliance, but the finished-device manufacturer remains responsible for demonstrating the applicable safety and performance requirements.

## References

- [IEC 60601-1 Edition 3.2 — General requirements for basic safety and essential performance](https://webstore.iec.ch/en/publication/67497)
- [FDA — Recognition of IEC 60601-1 Edition 3.2 with US national differences](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfstandards/detail.cfm?standard__identification_no=44029)
- [Fluke Biomedical — Introduction to electrical safety testing (technical educational reference for leakage-current examples)](https://a.flukebiomedical.com/Introduction_to_Electrical_Safety_Testing_-part_1)
- [IEC 60601-1-2 — Electromagnetic disturbances](https://webstore.iec.ch/en/publication/67554)
- [IEC 60601-1-11 — Home healthcare environment](https://webstore.iec.ch/en/publication/67384)
- [IECEE TRF 60601-1K_PS:2024 — Medical power supply test report form](https://webstore.iec.ch/en/publication/93594)

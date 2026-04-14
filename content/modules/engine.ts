import { Module } from '@/lib/types'

export const ENGINE_MODULES: Module[] = [
  {
    id: 'engine-m96-fundamentals',
    systemId: 'engine',
    title: 'M96 Flat-Six — Know Your Engine',
    difficulty: 'beginner',
    estimatedMinutes: 25,
    description:
      'Architecture, specs, and the critical failure modes every 996 owner must understand before turning a spanner.',
    lessons: [
      {
        id: 'engine-m96-fundamentals-architecture',
        moduleId: 'engine-m96-fundamentals',
        title: 'Architecture & Specifications',
        blocks: [
          {
            type: 'text',
            content:
              'The Porsche 996 introduced the M96 engine — the first water-cooled flat-six in the 911 lineage. This was a significant departure from 30 years of air-cooled engineering, and it brings its own maintenance philosophy.',
          },
          {
            type: 'heading',
            content: 'Engine Layout',
          },
          {
            type: 'text',
            content:
              'The M96 is a horizontally-opposed (boxer) six-cylinder mounted at the rear of the car, ahead of the rear axle centreline. The engine drives through a rear-mounted transaxle — meaning the gearbox and differential live at the very back. This layout gives the 996 its characteristic rear-weight bias (~62% rear) and low centre of gravity.',
          },
          {
            type: 'tip',
            content:
              'Remember the layout: engine in the middle rear, gearbox behind it, differential in the tail. Everything you work on is accessed from the rear.',
          },
          {
            type: 'heading',
            content: 'Key Specifications — 996 C4S (3.6 litre)',
          },
          {
            type: 'spec-table',
            rows: [
              { label: 'Engine code',        value: 'M96/03' },
              { label: 'Displacement',        value: '3596', unit: 'cc' },
              { label: 'Bore × Stroke',       value: '96 × 82.8', unit: 'mm' },
              { label: 'Compression ratio',   value: '11.3 : 1' },
              { label: 'Power (DIN)',          value: '320', unit: 'hp @ 6800 rpm' },
              { label: 'Torque',              value: '370', unit: 'Nm @ 4250 rpm' },
              { label: 'Valvetrain',          value: 'DOHC, 4 valves per cylinder' },
              { label: 'VarioCam',            value: 'Intake cam phasing, 25° range' },
              { label: 'Firing order',        value: '1–6–2–4–3–5' },
              { label: 'Dry weight',          value: '~175', unit: 'kg' },
              { label: 'Oil capacity',        value: '9.5–11.5', unit: 'litres (check dipstick)' },
              { label: 'Coolant capacity',    value: '~20', unit: 'litres (full system)' },
            ],
          },
          {
            type: 'heading',
            content: 'Cooling Architecture',
          },
          {
            type: 'text',
            content:
              'Unlike the classic 911, the M96 uses liquid cooling with two front-mounted radiators (one per side) and an auxiliary oil-to-water heat exchanger. The cooling circuit runs a full-length water jacket around each cylinder — critical to understand because a single coolant leak left unchecked will kill the engine.',
          },
          {
            type: 'warning',
            content:
              'Never run the M96 low on coolant. Unlike air-cooled engines, it cannot shed excess heat through other means. Overheating causes warped cylinder liners, which leads to the catastrophic bore scoring failure mode.',
          },
        ],
        specs: [
          { label: 'Oil fill cap torque',  value: '5', unit: 'Nm' },
          { label: 'Drain plug torque',    value: '50', unit: 'Nm' },
        ],
      },

      {
        id: 'engine-m96-fundamentals-failure-modes',
        moduleId: 'engine-m96-fundamentals',
        title: 'The Four Failure Modes You Must Know',
        blocks: [
          {
            type: 'text',
            content:
              'The M96 has a reputation. Some of it is deserved. Understanding these failure modes — what causes them, how to spot them, and how to mitigate them — is the foundation of owning a 996 confidently.',
          },
          {
            type: 'heading',
            content: '1 — IMS Bearing (Intermediate Shaft Bearing)',
          },
          {
            type: 'text',
            content:
              'The intermediate shaft runs through the centre of the engine, driven off the crankshaft to drive both camshaft chains. Its rear bearing is a small, single-row ball bearing that lives inside the engine, bathed in oil — but insufficiently pressurised in early designs.',
          },
          {
            type: 'text',
            content:
              'When this bearing fails, it disintegrates. Metal debris circulates through the engine and usually causes total destruction of the bottom end within minutes. Failure rate is estimated at 8–10% of unmodified engines over their lifetime, with clustering in higher-mileage examples.',
          },
          {
            type: 'warning',
            content:
              'The IMS bearing can be replaced preventively with an upgraded LN Engineering or Jake Raby retrofit bearing. This job is done at clutch replacement time (gearbox must come out). If the clutch on a high-mileage 996 has never been changed, budget for the IMS upgrade at the same time.',
          },
          {
            type: 'tip',
            content:
              'Single-row IMS bearing (most M96/03 engines) is more vulnerable than the dual-row version found in some earlier 3.4 litre cars. Check your engine number to identify your variant.',
          },
          {
            type: 'heading',
            content: '2 — Bore Scoring',
          },
          {
            type: 'text',
            content:
              'Bore scoring is the progressive gouging of cylinder walls, caused by localised overheating at the Nikasil-coated bore surface. The root cause is usually loss of coolant flow to a specific cylinder — often from a failed coolant pipe, a neglected leak, or a partially blocked water jacket.',
          },
          {
            type: 'text',
            content:
              'Early symptoms are subtle: a slight misfire, slightly elevated oil consumption, a faint sweet smell from the exhaust. By the time blue smoke appears, significant damage is done. A compression and leak-down test will confirm cylinder health.',
          },
          {
            type: 'warning',
            content:
              'Bore scoring requires a full engine rebuild or replacement. Prevention is the only viable strategy: maintain the cooling system religiously, fix any coolant leaks immediately, and check coolant level at every fuel stop during run-in.',
          },
          {
            type: 'heading',
            content: '3 — AOS / Oil Separator',
          },
          {
            type: 'text',
            content:
              'The Air Oil Separator (AOS) removes oil vapour from crankcase blow-by gases before they re-enter the intake. Over time (typically 60,000–80,000 miles) the internal membrane fails. When it does, raw oil vapour enters the intake, fouling the throttle body, mass airflow sensor, and intake valves.',
          },
          {
            type: 'text',
            content:
              'Symptoms: blue smoke on startup and overrun, oil-soaked intake pipes, oily residue around the throttle body. A failed AOS also raises crankcase pressure, which accelerates other seal failures.',
          },
          {
            type: 'tip',
            content:
              'A failed AOS is a relatively inexpensive repair (~£150 in parts) but it must not be ignored. Lightly used engines on which this was left unfixed often also developed accelerated RMS failure.',
          },
          {
            type: 'heading',
            content: '4 — RMS (Rear Main Seal)',
          },
          {
            type: 'text',
            content:
              'The rear main seal sits at the back of the crankshaft, between the engine and gearbox. A seeping RMS will drip oil onto the clutch disc, destroying friction material and causing clutch slip. It also contaminates the flywheel mass.',
          },
          {
            type: 'text',
            content:
              'Symptoms: oil spots under the car (central rear), clutch slip under hard acceleration, burning oil smell from the drivetrain tunnel. Detection is only possible with the engine–gearbox interface visible, so this is another job best bundled with a clutch replacement.',
          },
          {
            type: 'tip',
            content:
              'Rule of thumb: if the clutch is coming out, do IMS bearing + RMS as a package. These three jobs share 90% of the labour cost. Doing them separately triples the total bill.',
          },
        ],
        quiz: [
          {
            id: 'q-ims-location',
            question: 'Where does the IMS bearing sit in the M96 engine?',
            options: [
              'Inside the engine, on the rear of the intermediate shaft',
              'On the outside of the engine block, accessible without disassembly',
              'Inside the gearbox housing',
              'On the front of the crankshaft',
            ],
            correctIndex: 0,
            explanation:
              'The IMS bearing is internal to the engine, located at the rear of the intermediate shaft. It requires engine–gearbox separation to access, which is why it is always bundled with a clutch replacement.',
          },
          {
            id: 'q-bore-scoring-cause',
            question: 'What is the primary cause of bore scoring in the M96?',
            options: [
              'Using the wrong grade of engine oil',
              'Localised overheating at the cylinder wall, usually from coolant flow disruption',
              'Overspeeding the engine beyond 7000 rpm',
              'Short-trip driving that prevents full warm-up',
            ],
            correctIndex: 1,
            explanation:
              'Bore scoring is a thermal failure caused by localised overheating. Inadequate coolant flow to a specific cylinder — from a leak, blockage, or maintenance neglect — allows the Nikasil bore coating to break down under heat.',
          },
          {
            id: 'q-aos-symptom',
            question: 'Which symptom most directly indicates a failed AOS?',
            options: [
              'Coolant loss with no visible external leak',
              'Oil-fouled intake pipes and blue smoke on startup',
              'Gearbox oil leak at the bellhousing',
              'Loss of power steering assistance',
            ],
            correctIndex: 1,
            explanation:
              'A failed AOS allows raw oil vapour into the intake tract. This produces blue smoke on startup/overrun and leaves oily deposits in the intake pipes, throttle body, and eventually on the intake valves.',
          },
          {
            id: 'q-rms-consequence',
            question: 'What is the main danger of an RMS leak that goes unaddressed?',
            options: [
              'Coolant contamination of the engine oil',
              'IMS bearing starvation',
              'Oil contamination of the clutch friction disc, causing clutch slip',
              'Overheating of the differential',
            ],
            correctIndex: 2,
            explanation:
              'The RMS seals the rear crankshaft. A leak deposits engine oil directly onto the clutch disc. Even a small amount of oil on the friction material causes severe clutch slip and ultimately requires clutch and flywheel replacement.',
          },
        ],
      },

      {
        id: 'engine-m96-fundamentals-inspection',
        moduleId: 'engine-m96-fundamentals',
        title: 'Pre-Purchase & Health Inspection Checklist',
        blocks: [
          {
            type: 'text',
            content:
              'Whether you are buying a 996 or assessing the health of one you already own, this structured checklist will help you identify the critical issues systematically. Work through it cold, warm, and at operating temperature for a complete picture.',
          },
          {
            type: 'warning',
            content:
              'Always check the engine cold first. Many symptoms — coolant level, oil level, AOS smoke — are most visible on a cold start. A seller who only allows warm inspections is masking something.',
          },
          {
            type: 'heading',
            content: 'Before Starting the Engine',
          },
        ],
        checklist: [
          {
            id: 'chk-oil-level',
            step: 'Check engine oil level on dipstick',
            detail:
              'Oil must be between MIN and MAX marks. The M96 is known to consume oil — some consumption is normal, but a very low reading on a car claimed to be serviced regularly is a red flag. Note the oil condition: black is fine, milky brown indicates coolant contamination.',
            warning: 'Milky oil = head gasket or worse. Walk away without further investigation.',
          },
          {
            id: 'chk-coolant-level',
            step: 'Check coolant expansion tank level',
            detail:
              'The translucent tank is visible in the right-rear of the engine bay. Level must sit between the MIN and MAX marks when cold. Low coolant on a supposedly maintained car suggests either a slow leak or consumption (which means it\'s going somewhere it shouldn\'t).',
          },
          {
            id: 'chk-coolant-colour',
            step: 'Inspect coolant colour and clarity',
            detail:
              'Should be pink/red (Porsche OAT coolant) or green, clear, and free of particulate. Brown, murky, or rusty coolant indicates the system has not been maintained. Oil droplets floating in the coolant are a very serious sign.',
            warning: 'Oil in the coolant = likely head gasket failure. Do not proceed with purchase without a specialist inspection.',
          },
          {
            id: 'chk-oil-filler',
            step: 'Inspect inside the oil filler cap',
            detail:
              'Remove the oil filler cap and look for sludge, mayonnaise deposits, or heavy carbon. A small amount of dark residue is normal. White emulsification means water/coolant contamination.',
          },
          {
            id: 'chk-engine-underbay',
            step: 'Inspect engine bay for oil seepage',
            detail:
              'Look around the valve covers, timing chain covers, and at the rear where the engine meets the gearbox. Some residual old oil film is normal on a high-mileage car; fresh wet oil is not.',
            warning: 'Oil weeping at the engine-gearbox join indicates RMS failure. Factor in clutch + IMS + RMS repair cost.',
          },
          {
            id: 'chk-intake-pipes',
            step: 'Check intake air pipes for oiliness',
            detail:
              'The flexible pipes connecting the airbox to the throttle body run above the engine. Disconnect one and feel inside — it should be dry or slightly dusty. An oily interior confirms AOS failure.',
          },
          {
            id: 'chk-cold-start-smoke',
            step: 'Observe cold start for smoke colour',
            detail:
              'White vapour on a cold morning is normal condensation. Blue-tinged smoke on cold start indicates oil burning — most likely AOS, worn valve stem seals, or bore scoring. Blue smoke from the exhaust on overrun (engine braking) is almost always AOS.',
          },
          {
            id: 'chk-idle-quality',
            step: 'Listen to idle quality when warm',
            detail:
              'A healthy M96 idles smoothly at ~700 rpm. A lumpy idle or misfire can indicate a fouled fuel injector, ignition issue, or in worse cases a bore scoring cylinder not contributing evenly. A rattling noise on cold start that disappears when warm can indicate chain tensioner issues.',
            warning: 'A pronounced ticking from the valve area that persists when warm needs investigation. Valve lash adjustment on the M96 is not routine but hydraulic lifter wear is a known issue.',
          },
          {
            id: 'chk-compression',
            step: 'Perform compression test on all six cylinders',
            detail:
              'A healthy M96 should show 165–180 psi across all cylinders, with no more than 15 psi variation between them. Low compression on a single cylinder with the others normal points to bore scoring, a failing valve, or a bad ring. Do this only when the engine is fully warm.',
            torqueSpec: 'Spark plug reinstall: 30 Nm',
          },
          {
            id: 'chk-leakdown',
            step: 'Perform cylinder leak-down test',
            detail:
              'More definitive than compression. Introduce compressed air to each cylinder at TDC and measure leakage percentage. Under 5% is excellent. 5–10% is acceptable. Above 15% needs investigation. Listen for air escaping from: the oil filler (rings), the exhaust pipe (exhaust valve), or the intake (intake valve).',
          },
          {
            id: 'chk-fault-codes',
            step: 'Read fault codes with OBD-II scanner',
            detail:
              'Connect a scanner and read all stored and pending fault codes. P030X codes = cylinder misfires. Any live data showing abnormal coolant or oil temperatures is significant. A clean fault code log on a high-mileage engine is a positive sign.',
          },
          {
            id: 'chk-service-history',
            step: 'Verify IMS bearing service history',
            detail:
              'Ask specifically: has the IMS bearing been replaced or upgraded? Can they document it? The LN Engineering retrofit and the Jake Raby solution both leave a visible retrofit plug on the back of the engine block. Ask to see it.',
            warning: 'No IMS history + over 60,000 miles = budget for IMS upgrade immediately. A failed IMS means a destroyed engine.',
          },
        ],
      },
    ],
  },
]

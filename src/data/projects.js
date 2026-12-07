export const cdNozzleSummary = `The geometry is a 2D converging–diverging nozzle, 254.46 mm long: a 100 mm inlet narrows over 88.74 mm to a 28.77 mm throat, then opens over 165.46 mm to a 172.33 mm outlet — an exit-to-throat area ratio of about 6.`;

export const projects = [
  {
    slug: `skysentinel`,
    title: `SkySentinel`,
    kicker: `A multi-altitude UAV for rapid human detection and localization`,
    category: `Robotics · UAV`,
    year: `2026`,
    status: `ME 366 course project`,
    role: `[[Your role — e.g. onboard vision]]`,
    team: `[[Team members, or team size]]`,
    summary: `SkySentinel is an unmanned aerial vehicle built to find people quickly from the air. It patrols an area, detects humans in its camera feed, projects each detection to a position on the ground, and verifies identity with face recognition at close range. It was built for ME 366 at BUET.`,
    cover: {
      src: ``,
      alt: `The SkySentinel UAV`,
      caption: `The aircraft — add a photo from a test flight`,
      ratio: `16 / 9`,
    },
    figures: [
      {
        value: `12`,
        unit: `m`,
        label: `Patrol altitude the camera is tuned for`,
      },
      {
        value: `2.5`,
        unit: `m/s`,
        label: `Patrol ground speed`,
      },
      {
        value: `≤10`,
        unit: `ms`,
        label: `Shutter ceiling, keeping motion blur under a pixel`,
      },
    ],
    overview: [
      `Everything runs on board, on a Raspberry Pi 5 (8 GB, CPU only) with a Pi Camera Module 3. The camera produces two streams at once: a 640 × 480 stream for detection and a full 2028 × 1520 stream for identifying faces.`,
      `A YOLO model finds people in the low-resolution stream. Each detection is projected to GPS coordinates using a calibrated camera matrix and the drone’s attitude at the instant the frame was captured — not 200 ms later, when inference finishes. Identification uses InsightFace on the full-resolution stream, where a face about 3 m away is roughly 96 px wide, enough for reliable recognition.`,
      `Moving from simulation to real flight changed the camera setup. The exposure is forced short so that someone 12 m below a drone doing 2.5 m/s isn’t smeared across several pixels. White balance is locked to daylight so it stops hunting between grass and tarmac. Focus is fixed — at infinity for patrol, at about 3 m for identification — because continuous autofocus produced runs of blurred frames. The detector also times itself on start-up, so the patrol logic can choose a speed and confirmation count the model can keep up with.`,
    ],
    contribution: [
      `[[Describe your part. If you wrote the onboard vision module in the repository — camera control, human detection and face verification — say so here, and mention anything else you worked on: airframe, flight control, testing.]]`,
    ],
    tools: [
      `Python`,
      `Raspberry Pi 5`,
      `Pi Camera Module 3`,
      `Ultralytics YOLO`,
      `PyTorch`,
      `InsightFace`,
      `OpenCV`,
      `NumPy`,
    ],
    gallery: [
      {
        src: ``,
        alt: `SkySentinel during assembly`,
        caption: `Build / assembly`,
        ratio: `4 / 5`,
      },
      {
        src: ``,
        alt: `Onboard view with a detected person outlined`,
        caption: `Onboard camera view with detections`,
        ratio: `4 / 5`,
      },
      {
        src: ``,
        alt: `Ground-station map showing localized detections`,
        caption: `Localized detections on the map`,
        ratio: `16 / 9`,
      },
    ],
    outcomes: [
      `The repository contains the flight build of the vision module, adapted from an earlier simulation build for outdoor conditions.`,
      `[[Add what happened in testing — flights flown, detection range, localization accuracy, course result. Only include what you measured.]]`,
    ],
    learnings: [
      `[[What the project taught you — e.g. why camera settings that work indoors fail outdoors, or why timing matters as much as model accuracy.]]`,
    ],
    links: [
      {
        label: `Source code on GitHub`,
        href: `https://github.com/Adib022/SkySentinel`,
      },
    ],
  },
  {
    slug: `cd-nozzle-cfd`,
    title: `Supersonic Nozzle`,
    kicker: `Compressible flow through a converging–diverging nozzle`,
    category: `CFD · Compressible flow`,
    year: `2026`,
    status: `Completed`,
    role: `Author`,
    team: `Solo`,
    summary: `A 2D CFD study of air flowing through a converging–diverging nozzle, built in ANSYS Fluent. The aim was to see how pressure, velocity and Mach number change through the converging section, the throat and the diverging section, and to compare the results with compressible-flow theory.`,
    cover: {
      src: `/images/projects/cd-nozzle/velocity.jpg`,
      alt: `Velocity-magnitude contour through the nozzle, peaking at 846 metres per second in the diverging section`,
      caption: `Velocity magnitude, 0–846 m/s`,
      ratio: `11 / 5`,
      plate: !0,
    },
    figures: [
      {
        value: `846`,
        unit: `m/s`,
        label: `Peak flow velocity`,
      },
      {
        value: `500`,
        unit: `kPa`,
        label: `Inlet pressure, at 600 K`,
      },
      {
        value: `21.4`,
        unit: `kPa`,
        label: `Minimum static pressure`,
      },
      {
        value: `≈200`,
        label: `Iterations to convergence`,
      },
    ],
    overview: [
      cdNozzleSummary,
      `The air is modelled as compressible with the SST k–ω turbulence model. It enters at 500 kPa and 600 K and leaves to an outlet pressure of 101,325 Pa. The solution converged in about 200 iterations.`,
    ],
    contribution: [
      `I built and ran the whole case myself: geometry in ANSYS SpaceClaim, mesh in ANSYS Meshing, solver setup in Fluent, and post-processing of the contour plots.`,
    ],
    tools: [
      `ANSYS Workbench`,
      `ANSYS Fluent`,
      `ANSYS SpaceClaim`,
      `ANSYS Meshing`,
    ],
    gallery: [
      {
        src: `/images/projects/cd-nozzle/pressure.jpg`,
        alt: `Static-pressure contour falling from 500 kilopascals at the inlet through the nozzle`,
        caption: `Static pressure`,
        ratio: `11 / 5`,
        plate: !0,
      },
      {
        src: `/images/projects/cd-nozzle/density.jpg`,
        alt: `Density contour through the nozzle`,
        caption: `Density`,
        ratio: `11 / 5`,
        plate: !0,
      },
    ],
    outcomes: [
      `The flow accelerates through the throat to a peak of about 846 m/s, and static pressure drops from 500 kPa at the inlet to a minimum of about 21.4 kPa.`,
      `The contours show a shock structure forming in the diverging section, where the expanding flow meets the higher back-pressure at the outlet.`,
    ],
    learnings: [
      `[[What you learned — e.g. how the computed results compared with isentropic-flow theory.]]`,
    ],
    links: [
      {
        label: `Case files and README on GitHub`,
        href: `https://github.com/Adib022/cd-nozzle-cfd-ansys`,
      },
    ],
  },
  {
    slug: `nozzle-particle-dpm`,
    title: `Droplets at Mach 3`,
    kicker: `Particle-laden flow through the nozzle, with Discrete Phase Modelling`,
    category: `CFD · Multiphase`,
    year: `2026`,
    status: `Completed`,
    role: `Author`,
    team: `Solo`,
    summary: `A follow-up to the nozzle study. Water droplets are injected into the same nozzle and tracked with ANSYS Fluent’s Discrete Phase Model to study their trajectories, velocities and residence times as the gas accelerates past Mach 3.`,
    cover: {
      src: ``,
      alt: `Particle tracks through the nozzle, coloured by velocity`,
      caption: `Particle tracks coloured by velocity — export from Fluent`,
      ratio: `11 / 5`,
    },
    figures: [
      {
        value: `3.42`,
        label: `Maximum Mach number`,
      },
      {
        value: `920`,
        unit: `m/s`,
        label: `Peak gas velocity`,
      },
      {
        value: `612`,
        unit: `m/s`,
        label: `Peak particle velocity`,
      },
      {
        value: `500`,
        label: `Particle streams tracked`,
      },
    ],
    overview: [
      cdNozzleSummary,
      `The carrier gas is compressible air with the SST k–ω turbulence model and an inlet pressure of 1.8 MPa. The dispersed phase is liquid-water droplets, 0.01 mm in diameter, injected as 500 particle streams and tracked unsteadily. The solution converged in about 400 iterations.`,
    ],
    contribution: [
      `I set up and ran the multiphase case myself in ANSYS Fluent, extending my earlier single-phase nozzle model.`,
    ],
    tools: [
      `ANSYS Workbench`,
      `ANSYS Fluent`,
      `Discrete Phase Model`,
      `ANSYS SpaceClaim`,
      `ANSYS Meshing`,
    ],
    gallery: [
      {
        src: ``,
        alt: `Mach-number contour through the nozzle`,
        caption: `Mach number`,
        ratio: `11 / 5`,
      },
      {
        src: ``,
        alt: `Close-up of particle tracks at the throat`,
        caption: `Particle tracks near the throat`,
        ratio: `11 / 5`,
      },
    ],
    outcomes: [
      `The gas reaches a maximum Mach number of 3.42 and a peak velocity of 920 m/s. The reported Mach number at the throat is 1.38.`,
      `The droplets reach at most 612 m/s, against the gas’s 920 m/s; the slowest tracked droplets move at 61.2 m/s. Static pressure falls from 1.8 MPa to a minimum of 26.3 kPa.`,
    ],
    learnings: [
      `[[What you learned — e.g. why the droplets lag the gas, and how residence time depends on droplet size.]]`,
    ],
    links: [
      {
        label: `Case files and README on GitHub`,
        href: `https://github.com/Adib022/Ansys_Discrete_Particle_Modeling`,
      },
    ],
  },
];

export const getProject = (e) => projects.find((t) => t.slug === e);

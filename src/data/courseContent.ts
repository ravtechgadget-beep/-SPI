import { CourseContent } from '../types';

export const courseContent: CourseContent = [
  {
    id: 'module-1',
    title: 'Module 1: Waves and Sound',
    description: 'Fundamental nature of sound and its properties.',
    topics: [
      {
        id: '1-1',
        title: 'Topic 1-1: Introduction to Waves',
        content: 'Sound is a mechanical, longitudinal wave that travels through a medium. It consists of compressions (high pressure) and rarefactions (low pressure).',
        visualId: 'LongitudinalWaveVisual',
        takeaways: [
          'Sound requires a medium to travel (cannot travel in vacuum).',
          'Longitudinal waves move parallel to particle motion.',
          'Compressions are areas of high pressure/density.'
        ],
        examTip: 'Remember: Sound is NOT a transverse wave. Transverse waves move perpendicular to particle motion (like light).'
      },
      {
        id: '1-2',
        title: 'Topic 1-2: Essential Wave Parameters',
        content: 'Key parameters include wavelength, period, frequency, amplitude, power, and intensity. These determine the wave\'s characteristics and how it interacts with tissue.',
        visualId: 'WaveParametersVisual',
        takeaways: [
          'Frequency and Period are reciprocals (f = 1/T).',
          'Wavelength is determined by both source and medium.',
          'Amplitude, Power, and Intensity describe wave strength.'
        ],
        examTip: 'Frequency is determined ONLY by the sound source, not the medium. Wavelength is the only parameter determined by BOTH.'
      },
      {
        id: '1-3',
        title: 'Topic 1-3: Interaction with Media',
        content: 'As sound travels, it encounters boundaries where reflection, refraction, and attenuation occur. Acoustic impedance (Z = ρc) differences determine the strength of reflections.',
        visualId: 'TissueInteractionVisual',
        takeaways: [
          'Reflection occurs at boundaries with impedance mismatches.',
          'Refraction requires oblique incidence and different propagation speeds.',
          'Attenuation is the weakening of sound as it travels (absorption, scattering, reflection).'
        ],
        examTip: 'For reflection to occur at a normal incidence (90°), there MUST be a difference in acoustic impedance. No difference = no reflection.'
      }
    ]
  },
  {
    id: 'module-2',
    title: 'Module 2: Transducers',
    description: 'Generation and reception of ultrasound waves.',
    topics: [
      {
        id: '2-1',
        title: 'Topic 2-1: Transducer Components',
        content: 'Transducers use the piezoelectric effect to convert electrical energy into mechanical sound waves and vice versa. Key parts: PZT crystal, backing material, and matching layer.',
        visualId: 'TransducerAnatomyVisual',
        takeaways: [
          'PZT (Lead Zirconate Titanate) is the active element.',
          'Matching layer reduces impedance mismatch between PZT and skin.',
          'Backing material (damping) shortens the pulse, improving axial resolution.'
        ],
        examTip: 'Damping material decreases sensitivity and quality factor (Q-factor) but increases bandwidth and improves axial resolution.'
      },
      {
        id: '2-2',
        title: 'Topic 2-2: Array Types',
        content: 'Different array types (Linear, Curvilinear, Phased) produce different image shapes and are used for various clinical applications.',
        visualId: 'ArrayTypesVisual',
        takeaways: [
          'Linear Sequential: Rectangular image, used for small parts.',
          'Phased Array: Sector (pie) shape, electronic steering and focusing.',
          'Convex/Curvilinear: Blunted sector, large field of view for abdominal imaging.'
        ],
        examTip: 'Phased array transducers steer the beam by using tiny time delays (phase shifts) between firing individual elements.'
      },
      {
        id: '2-3',
        title: 'Topic 2-3: Beam Focusing',
        content: 'Focusing narrows the beam at a specific depth to improve lateral resolution. Electronic focusing is achieved through time delays in firing elements.',
        visualId: 'BeamFocusingVisual',
        takeaways: [
          'The focal zone is where the beam is narrowest.',
          'Lateral resolution is best at the focus.',
          'Electronic focusing allows for adjustable focal depth.'
        ],
        examTip: 'Remember LATA: Lateral resolution is equal to the beam diameter. Narrower beam = better lateral resolution.'
      }
    ]
  },
  {
    id: 'module-3',
    title: 'Module 3: Pulsed Wave Operation',
    description: 'Timing and principles of pulsed ultrasound.',
    topics: [
      {
        id: '3-1',
        title: 'Topic 3-1: The Pulse-Echo Principle',
        content: 'The 13µs Rule states that it takes 13 microseconds for sound to travel 1cm and back in soft tissue. This is the basis for calculating depth.',
        visualId: 'PulseEchoPrincipleVisual',
        takeaways: [
          '13µs = 1cm depth (round trip).',
          'Total distance traveled is always double the depth.',
          'Speed of sound in soft tissue is assumed to be 1540 m/s.'
        ],
        examTip: 'If the question asks for TOTAL distance traveled at 26µs, the answer is 4cm (2cm depth x 2).'
      }
    ]
  },
  {
    id: 'module-4',
    title: 'Module 4: Doppler Effect',
    description: 'Measuring motion and blood flow.',
    topics: [
      {
        id: '4-1',
        title: 'Topic 4-1: The Doppler Principle',
        content: 'The Doppler shift is the change in frequency caused by motion. The angle of incidence (cosine θ) is critical for accurate velocity measurement.',
        visualId: 'DopplerPrincipleVisual',
        takeaways: [
          'Doppler shift = 2 * velocity * frequency * cos(θ) / c.',
          'Shift is positive when moving toward, negative when moving away.',
          'Best shift at 0° or 180° (cos = 1). No shift at 90° (cos = 0).'
        ],
        examTip: 'The Doppler equation has a "2" because there are two shifts: one when the sound hits the blood cell, and one when it reflects back.'
      },
      {
        id: '4-2',
        title: 'Topic 4-2: Doppler Modalities',
        content: 'Continuous Wave (CW), Pulsed Wave (PW), Color, and Power Doppler each have specific uses and limitations like aliasing.',
        visualId: 'DopplerModesVisual',
        takeaways: [
          'CW: No aliasing, but no depth resolution (range ambiguity).',
          'PW: Good depth resolution, but subject to aliasing.',
          'Color Doppler: Provides mean velocity and direction information.'
        ],
        examTip: 'Aliasing occurs when the Doppler shift exceeds the Nyquist limit (PRF / 2). To fix: increase PRF or use a lower frequency transducer.'
      }
    ]
  },
  {
    id: 'module-5',
    title: 'Module 5: Imaging Artifacts',
    description: 'Recognizing and understanding common artifacts.',
    topics: [
      {
        id: '5-1',
        title: 'Topic 5-1: Propagation Group',
        content: 'Artifacts like reverberation, comet tail, and mirror image are caused by the sound taking an unintended path or reflecting multiple times.',
        visualId: 'PropagationArtifactsVisual',
        takeaways: [
          'Reverberation: Multiple equally spaced reflections.',
          'Comet Tail: Solid vertical line (closely spaced reverberations).',
          'Mirror Image: Object appears deeper than it is due to a strong reflector.'
        ],
        examTip: 'Mirror image artifacts always appear DEEPER than the true anatomy and are located on the opposite side of a strong reflector (like the diaphragm).'
      },
      {
        id: '5-2',
        title: 'Topic 5-2: Attenuation Group',
        content: 'Shadowing occurs behind highly attenuating structures, while enhancement occurs behind weakly attenuating ones.',
        visualId: 'AttenuationArtifactsVisual',
        takeaways: [
          'Shadowing: Dark area behind a strong absorber (e.g., gallstone).',
          'Enhancement: Bright area behind a weak absorber (e.g., cyst).',
          'Edge Shadowing: Refraction at the edges of a curved structure.'
        ],
        examTip: 'Shadowing is unrelated to the speed of sound in the medium; it is entirely due to high attenuation (absorption).'
      }
    ]
  },
  {
    id: 'module-6',
    title: 'Module 6: Bioeffects and Safety',
    description: 'Safe and effective use of ultrasound.',
    topics: [
      {
        id: '6-1',
        title: 'Topic 6-1: ALARA & Mechanisms',
        content: 'As Low As Reasonably Achievable. Bioeffects include thermal (heating) and mechanical (cavitation) mechanisms.',
        visualId: 'BioeffectMechanismsVisual',
        takeaways: [
          'ALARA: Minimize exposure time and output power.',
          'Thermal: Absorption of sound energy converted to heat.',
          'Mechanical: Cavitation (stable vs. transient/inertial).'
        ],
        examTip: 'Transient cavitation is more dangerous than stable cavitation, as it involves the violent bursting of micro-bubbles.'
      },
      {
        id: '6-2',
        title: 'Topic 6-2: Safety Indices',
        content: 'Thermal Index (TI) and Mechanical Index (MI) provide real-time estimates of the potential for bioeffects.',
        visualId: 'SafetyIndicesVisual',
        takeaways: [
          'TI: Ratio of power to power needed to raise temp by 1°C.',
          'MI: Related to peak rarefactional pressure and frequency.',
          'Keep indices as low as possible while maintaining image quality.'
        ],
        examTip: 'MI is inversely proportional to the square root of frequency. Higher frequency = lower MI (less cavitation risk).'
      }
    ]
  },
  {
    id: 'module-7',
    title: 'Module 7: Hemodynamics',
    description: 'Principles of blood flow.',
    topics: [
      {
        id: '7-1',
        title: 'Topic 7-1: Flow Patterns',
        content: 'Laminar flow is orderly, while turbulent flow is chaotic. Resistance determines the shape of the velocity waveform.',
        visualId: 'FlowPatternsVisual',
        takeaways: [
          'Laminar: Plug flow (uniform) or Parabolic flow (bullet-shaped).',
          'Turbulent: Chaotic flow seen after a stenosis or in high-velocity areas.',
          'Reynolds Number: Predicts whether flow is laminar (<2000) or turbulent (>2000).'
        ],
        examTip: 'Spectral broadening on a Doppler waveform is a hallmark of turbulent flow.'
      },
      {
        id: '7-2',
        title: 'Topic 7-2: Physical Principles',
        content: 'Poiseuille\'s Law relates flow to pressure and resistance. Bernoulli\'s Principle relates pressure to velocity in a narrowing.',
        visualId: 'PhysicalPrinciplesVisual',
        takeaways: [
          'Poiseuille: Flow is proportional to radius to the 4th power.',
          'Bernoulli: As velocity increases, pressure decreases.',
          'Resistance: Determined by viscosity, length, and radius.'
        ],
        examTip: 'Radius has the greatest effect on flow. If radius doubles, flow increases by 16 times (2⁴).'
      }
    ]
  },
  {
    id: 'module-8',
    title: 'Module 8: Quality Assurance',
    description: 'Ensuring equipment performance.',
    topics: [
      {
        id: '8-1',
        title: 'Topic 8-1: QA Principles',
        content: 'Regular testing using phantoms ensures the machine is operating within specifications. This is a medical-legal requirement.',
        visualId: 'QaPhantomVisual',
        takeaways: [
          'Tissue Equivalent Phantoms: Simulate speed of sound (1540 m/s).',
          'Doppler Phantoms: Use vibrating strings or moving fluid.',
          'QA should be performed routinely (e.g., semi-annually).'
        ],
        examTip: 'Phantoms are used to evaluate objective performance, while humans are used for subjective evaluation.'
      },
      {
        id: '8-2',
        title: 'Topic 8-2: Performance Parameters',
        content: 'Metrics include sensitivity, dead zone, and registration accuracy (vertical and horizontal).',
        visualId: 'PerformanceParametersVisual',
        takeaways: [
          'Sensitivity: Ability to detect weak echoes.',
          'Dead Zone: Distance from transducer to first identifiable echo.',
          'Registration Accuracy: Ability to place echoes in correct positions.'
        ],
        examTip: 'An increasing dead zone may indicate a cracked crystal or detached matching layer.'
      }
    ]
  },
  {
    id: 'module-9',
    title: 'Module 9: Axial & Lateral Resolution',
    description: 'Spatial resolution principles.',
    topics: [
      {
        id: '9-1',
        title: 'Topic 9-1: Axial Resolution',
        content: 'LARRD: Longitudinal, Axial, Range, Radial, Depth. Determined by Spatial Pulse Length (SPL). Higher frequency = better axial resolution.',
        visualId: 'AxialResolutionVisual'
      },
      {
        id: '9-2',
        title: 'Topic 9-2: Lateral Resolution',
        content: 'LATA: Lateral, Angular, Transverse, Azimuthal. Determined by beam width. Best at the focal point.',
        visualId: 'LateralResolutionVisual',
        takeaways: [
          'Lateral resolution = beam diameter.',
          'Improved by focusing (narrowing the beam).',
          'Varies with depth (unlike axial resolution).'
        ],
        examTip: 'In the far field, higher frequency transducers have less divergence, which improves lateral resolution at depth.'
      }
    ]
  },
  {
    id: 'module-10',
    title: 'Module 10: Harmonics',
    description: 'Using harmonic frequencies for better images.',
    topics: [
      {
        id: '10-1',
        title: 'Topic 10-1: Non-Linear Propagation',
        content: 'Sound travels faster in compressions than rarefactions, distorting the wave and creating harmonics.',
        visualId: 'NonLinearPropagationVisual',
        takeaways: [
          'Non-linear behavior: Wave shape changes as it travels.',
          'Harmonics are multiples of the fundamental frequency.',
          'Harmonics are created in the tissue, not the transducer.'
        ],
        examTip: 'Harmonic signals are stronger in the center of the beam, which helps reduce side lobe artifacts.'
      },
      {
        id: '10-2',
        title: 'Topic 10-2: Tissue Harmonic Imaging',
        content: 'THI uses the second harmonic frequency to create images with fewer artifacts and better resolution.',
        visualId: 'HarmonicImagingVisual',
        takeaways: [
          'Improved signal-to-noise ratio.',
          'Reduced near-field clutter and artifacts.',
          'Better lateral resolution due to narrower harmonic beam.'
        ],
        examTip: 'THI is particularly useful for technically difficult patients (e.g., high BMI) to improve image clarity.'
      }
    ]
  },
  {
    id: 'module-11',
    title: 'Module 11: Instrumentation',
    description: 'Echo processing and display.',
    topics: [
      {
        id: '11-1',
        title: 'Topic 11-1: Receiver Functions',
        content: 'Order: Gain, TGC, Compression, Demodulation, Reject. These process the weak echoes for display.',
        visualId: 'ReceiverFunctionsVisual',
        takeaways: [
          'Amplification (Gain): Increases all signals equally.',
          'Compensation (TGC): Corrects for attenuation with depth.',
          'Compression: Reduces dynamic range for display.'
        ],
        examTip: 'Demodulation has two steps: Rectification (negative to positive) and Smoothing (enveloping). It cannot be adjusted by the sonographer.'
      },
      {
        id: '11-2',
        title: 'Topic 11-2: Display Modes',
        content: 'A-Mode (Amplitude), B-Mode (Brightness), and M-Mode (Motion) are the primary ways ultrasound data is visualized.',
        visualId: 'DisplayModesVisual',
        takeaways: [
          'A-Mode: X-axis = Depth, Y-axis = Amplitude.',
          'B-Mode: X-axis = Depth, Z-axis = Brightness.',
          'M-Mode: X-axis = Time, Y-axis = Depth.'
        ],
        examTip: 'M-mode is the only display mode that provides information about an object\'s changing position over time.'
      }
    ]
  }
];

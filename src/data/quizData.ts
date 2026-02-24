import { QuizData } from '../types';

export const quizData: QuizData = {
  'module-1': [
    {
      id: 'q1-1',
      question: 'Which of the following is NOT a characteristic of sound waves?',
      options: ['Mechanical', 'Longitudinal', 'Transverse', 'Travels in a medium'],
      correctIndex: 2,
      explanation: 'Sound is a mechanical, longitudinal wave. Transverse waves (like light) move perpendicular to particle motion.'
    },
    {
      id: 'q1-2',
      question: 'What happens to the period if the frequency is doubled?',
      options: ['It doubles', 'It is halved', 'It remains the same', 'It quadruples'],
      correctIndex: 1,
      explanation: 'Frequency and period are reciprocals (f = 1/T). If frequency increases, period must decrease proportionally.'
    }
  ],
  'module-3': [
    {
      id: 'q3-1',
      question: 'Using the 13µs rule, how long does it take for sound to travel to a depth of 3cm and back?',
      options: ['13µs', '26µs', '39µs', '52µs'],
      correctIndex: 2,
      explanation: 'The 13µs rule states it takes 13µs per 1cm of depth for a round trip. 3cm * 13µs/cm = 39µs.'
    }
  ],
  'module-4': [
    {
      id: 'q4-1',
      question: 'At what angle of incidence is the Doppler shift at its maximum?',
      options: ['0 degrees', '45 degrees', '60 degrees', '90 degrees'],
      correctIndex: 0,
      explanation: 'The Doppler shift is proportional to the cosine of the angle. cos(0) = 1, which is the maximum value.'
    },
    {
      id: 'q4-2',
      question: 'What is the Nyquist limit for a PRF of 5000 Hz?',
      options: ['2500 Hz', '5000 Hz', '10000 Hz', '1250 Hz'],
      correctIndex: 0,
      explanation: 'The Nyquist limit is half of the Pulse Repetition Frequency (PRF). 5000 / 2 = 2500 Hz.'
    }
  ],
  'module-2': [
    {
      id: 'q2-1',
      question: 'What is the purpose of the matching layer in a transducer?',
      options: ['To dampen the pulse', 'To increase the Q-factor', 'To reduce impedance mismatch', 'To steer the beam'],
      correctIndex: 2,
      explanation: 'The matching layer has an impedance between the PZT and the skin, reducing the reflection at the transducer-skin interface.'
    }
  ],
  'module-5': [
    {
      id: 'q5-1',
      question: 'Which artifact is characterized by multiple equally spaced reflections?',
      options: ['Shadowing', 'Enhancement', 'Reverberation', 'Mirror Image'],
      correctIndex: 2,
      explanation: 'Reverberation occurs when sound bounces back and forth between two strong reflectors, creating multiple equally spaced echoes.'
    }
  ],
  'module-6': [
    {
      id: 'q6-1',
      question: 'Which bioeffect mechanism is related to the formation of micro-bubbles?',
      options: ['Thermal', 'Cavitation', 'Refraction', 'Attenuation'],
      correctIndex: 1,
      explanation: 'Cavitation is the interaction of sound waves with microscopic, stabilized gas bubbles in the tissues.'
    }
  ],
  'module-7': [
    {
      id: 'q7-1',
      question: 'According to Poiseuille\'s Law, which factor has the greatest effect on flow resistance?',
      options: ['Viscosity', 'Vessel length', 'Vessel radius', 'Pressure gradient'],
      correctIndex: 2,
      explanation: 'Resistance is inversely proportional to the radius to the 4th power. Small changes in radius lead to massive changes in resistance.'
    }
  ],
  'module-8': [
    {
      id: 'q8-1',
      question: 'What is the standard speed of sound used in tissue-equivalent phantoms?',
      options: ['1450 m/s', '1540 m/s', '1640 m/s', '330 m/s'],
      correctIndex: 1,
      explanation: '1540 m/s is the assumed average speed of sound in soft tissue.'
    }
  ],
  'module-9': [
    {
      id: 'q9-1',
      question: 'Which type of resolution is determined by the spatial pulse length?',
      options: ['Lateral', 'Axial', 'Temporal', 'Contrast'],
      correctIndex: 1,
      explanation: 'Axial resolution = SPL / 2. Shorter pulses improve axial resolution.'
    }
  ],
  'module-10': [
    {
      id: 'q10-1',
      question: 'Where are tissue harmonics created?',
      options: ['In the transducer', 'In the receiver', 'In the tissues', 'In the display'],
      correctIndex: 2,
      explanation: 'Tissue harmonics are created during transmission as sound travels through the body due to non-linear propagation.'
    }
  ],
  'module-11': [
    {
      id: 'q11-1',
      question: 'Which receiver function is responsible for reducing the dynamic range of the signal?',
      options: ['Amplification', 'Compensation', 'Compression', 'Demodulation'],
      correctIndex: 2,
      explanation: 'Compression reduces the range of signals from the largest to the smallest while maintaining the relative differences.'
    }
  ]
};

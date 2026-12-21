import welcome from '../assets/dematic/welcome.jpg';
import teamTree from '../assets/dematic/team-tree.jpg';
import teamDinner from '../assets/dematic/team-dinner.jpg';
import flight from '../assets/fxteso/cover.jpg';
import hexas from '../assets/lab/hexacopters.jpg';
import telemetry from '../assets/lab/hexa-telemetry.jpg';
import dock from '../assets/vanttec/dock-2025.jpg';
import boat from '../assets/vanttec/usv-course.jpg';
import auvSim from '../assets/vanttec/auv-sim.jpg';
import larc from '../assets/seirs/larc.jpg';
import board from '../assets/seirs/board.jpg';

export const profile = {
  name: 'David Soni',
  fullName: 'David Alejandro Soni Cuevas',
  role: 'Robotics developer working on control, computer vision and simulation.',
  location: 'Monterrey, Mexico',
  bio: [
    "I'm a robotics developer with a major interest in control and computer vision. Lately I've been diving into reinforcement learning, optimal control and simulation for digital-twin robots.",
    "I'm pursuing a B.S. in Robotics and Digital Systems Engineering at Tecnológico de Monterrey. I work on UAV control at the Robotics System Control Laboratory and I'm a robotics software intern at Dematic (KION Group), where I use ROS 2 and Isaac Sim.",
    "Away from the keyboard I read, play guitar, take photos and play videogames, especially RPGs and JRPGs. Recommendations for any of these are more than welcome, and I'll gladly talk for hours about them.",
  ],
};

export const links = {
  email: 'sonidavid46@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sonidavid46/',
  github: 'https://github.com/SoniDavid',
  instagram: 'https://www.instagram.com/sonidavid46/',
  cv: '/cv.pdf',
};

export const equipment = [
  { slot: 'Languages', items: ['Python', 'C', 'C++', 'MATLAB', 'Rust', 'Bash'] },
  { slot: 'Robotics', items: ['ROS 2', 'PX4 Autopilot', 'Gazebo', 'Isaac Sim', 'MuJoCo'] },
  { slot: 'Design', items: ['SolidWorks', 'Fusion', 'Blender', 'Unity', 'KiCad'] },
  { slot: 'Tools', items: ['Git', 'Docker', 'Azure DevOps', 'Neovim', 'tmux', 'Linux'] },
];

export const spoken = [
  { name: 'Spanish', level: 'Native' },
  { name: 'English', level: 'B2' },
  { name: 'German', level: 'B1' },
  { name: 'Japanese', level: 'Basic' },
];

export const experience = [
  {
    title: 'Robotics Software Intern', org: 'Dematic, KION Group', dates: 'Jun 2026 – Present', active: true,
    points: [
      'Software-in-the-loop versions of the P+F R2000 and SICK microScan3 LiDARs for real-time synthetic data.',
      'Cut CPU overhead by 4x by refactoring a multithreaded architecture and its scheduling policies.',
      'Brought TCP and UDP response between companion and embedded computers from seconds down to milliseconds.',
    ],
    photos: [
      { src: teamTree, alt: 'David Soni and six teammates at the Dematic site in front of a Christmas tree' },
      { src: teamDinner, alt: 'The Dematic team at the end-of-year dinner' },
      { src: welcome, alt: 'Welcome card with the name David Soni on a Dematic polo shirt, next to a bottle' },
    ],
  },
  {
    title: 'Undergraduate Researcher', org: 'Robotics System Control Laboratory, Tec de Monterrey', dates: 'Jun 2025 – Present', active: true,
    points: [
      'Visual servoing for quadrotors with a fixed-time observer and adaptive sliding mode control under wind.',
      'C++/CUDA pipeline for fisheye rectification and panoramic stitching.',
      'Now working on NMPC and optimal control for a fully actuated hexacopter.',
    ],
    photos: [
      { src: flight, alt: 'Quadrotor hovering above a yellow ground robot in the flight lab' },
      { src: hexas, alt: 'Four simulated hexacopters in Gazebo' },
      { src: telemetry, alt: 'Telemetry of a simulated hexacopter following a helix' },
    ],
  },
  {
    title: 'ASV Team Leader and Software Lead', org: 'VantTec Robotics Club', dates: 'Oct 2023 – May 2026', active: false,
    points: [
      'Led the autonomous surface vehicle project and its 27 members from mid 2025 to early 2026.',
      "Competed in RoboNation's RoboBoat from 2024 to 2026 as part of a finalist team.",
      'LiDAR and camera fusion, real-time detection on Jetson Orin, simulation, and AUV control.',
    ],
    photos: [
      { src: boat, alt: 'The VantTec boat sailing between buoys' },
      { src: dock, alt: 'David Soni on a dock with the VantTec boat floating next to them' },
      { src: auvSim, alt: 'Underwater vehicle in a simulated pool in Gazebo' },
    ],
  },
  {
    title: 'President', org: 'SEIRS, Robotics Student Chapter', dates: 'Jul 2025 – Jun 2026', active: false,
    points: [
      'Head of the student organization at LARC-LARS 2025.',
      'Ran networking events and technical workshops that reached over 300 engineering students.',
    ],
    photos: [
      { src: larc, alt: 'The SEIRS board at LARC-LARS 2025' },
      { src: board, alt: 'The SEIRS board on a rooftop with Monterrey behind them' },
    ],
  },
  {
    title: 'B.S. Robotics and Digital Systems Engineering', org: 'Tecnológico de Monterrey', dates: 'Aug 2023 – Present', active: true,
    points: ['Average 97/100, GPA 4.0.'],
    photos: [],
  },
];

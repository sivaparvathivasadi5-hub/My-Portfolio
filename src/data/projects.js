// Public repositories checked from the GitHub profile. Update demo URLs only when
// a real deployed project URL is available.
import aarogyaCover from '../assets/aarogya-drishti-cover.svg';
import bloodDonorCover from '../assets/blood-donor-cover.svg';
import portfolioCover from '../assets/portfolio-cover.svg';
import pulseRoomCover from '../assets/pulse-room-cover.svg';
import travelPlannerCover from '../assets/travel-planner-cover.svg';
import learningProjectsCover from '../assets/learning-projects-cover.svg';

export const projects = [
  {
    id: 'aarogya-drishti',
    title: 'AAROGYA DRISHTI',
    image: aarogyaCover,
    imageAlt: 'Abstract indigo and blue oral health technology illustration',
    description: 'AI-assisted oral health screening and referral platform.',
    technologies: ['Artificial Intelligence', 'TypeScript', 'CSS', 'HTML'],
    isFork: true,
    repositoryUrl: 'https://github.com/sivaparvathivasadi5-hub/Aarogya-Drishti',
    liveDemoUrl: 'https://ai.studio/apps/e22e1bcd-7e1a-4d6f-979f-28114406eb8e',
  },
  {
    id: 'personal-portfolio',
    title: 'Portfolio',
    image: portfolioCover,
    imageAlt: 'Abstract preview of a portfolio repository interface',
    description: 'Portfolio repository organized into AI services, backend, and frontend directories.',
    technologies: [],
    repositoryUrl: 'https://github.com/sivaparvathivasadi5-hub/Portfolio',
    liveDemoUrl: 'PROJECT_LIVE_DEMO_URL',
  },
  {
    id: 'blood-donor',
    title: 'Blood Donor Finder',
    image: bloodDonorCover,
    imageAlt: 'Abstract red and blue blood donor matching project illustration',
    description: 'Web project for finding donors by blood group and city and managing urgent blood requests.',
    technologies: ['JavaScript', 'CSS', 'HTML'],
    repositoryUrl: 'https://github.com/sivaparvathivasadi5-hub/Blood-donor',
    liveDemoUrl: 'PROJECT_LIVE_DEMO_URL',
  },
  {
    id: 'pulse-room',
    title: 'PulseRoom — Collaborative Playlist',
    image: pulseRoomCover,
    imageAlt: 'Abstract purple and blue collaborative music listening-room illustration',
    description: 'A collaborative listening-room app with shared playlists, synchronized playback controls, and live room chat.',
    technologies: ['React', 'Vite', 'JavaScript', 'CSS', 'Express', 'MongoDB', 'Socket.IO'],
    repositoryUrl: 'https://github.com/sivaparvathivasadi5-hub/collaboarative-playlist',
    liveDemoUrl: 'PROJECT_LIVE_DEMO_URL',
  },
  {
    id: 'itda-mernstack',
    title: 'ITDA-MERNStack',
    image: pulseRoomCover,
    imageAlt: 'Abstract collaborative listening-room project illustration',
    description: 'Repository README describes PulseRoom, a collaborative listening-room app.',
    technologies: ['React', 'Vite', 'JavaScript', 'CSS', 'Express', 'MongoDB', 'Socket.IO'],
    repositoryUrl: 'https://github.com/sivaparvathivasadi5-hub/ITDA-MERNStack',
    liveDemoUrl: 'PROJECT_LIVE_DEMO_URL',
  },
  {
    id: 'travel-planner',
    title: 'Travel Planner',
    image: travelPlannerCover,
    imageAlt: 'Abstract blue travel route and destination illustration',
    description: 'Travel planner project files built with web fundamentals.',
    technologies: ['HTML', 'JavaScript', 'CSS'],
    repositoryUrl: 'https://github.com/sivaparvathivasadi5-hub/TRAVEL-PLANNER',
    liveDemoUrl: 'PROJECT_LIVE_DEMO_URL',
  },
  {
    id: 'itda-learning-projects',
    title: 'ITDA Learning Projects',
    image: learningProjectsCover,
    imageAlt: 'Abstract code and learning exercises project illustration',
    description: 'A collection of HTML, CSS, JavaScript, and React learning folders and practice projects.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
    isFork: true,
    repositoryUrl: 'https://github.com/sivaparvathivasadi5-hub/ITDA',
    liveDemoUrl: 'PROJECT_LIVE_DEMO_URL',
  },
];

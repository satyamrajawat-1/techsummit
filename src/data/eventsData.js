/**
 * Events Data
 * Dummy data for all event categories
 * Easy to replace with real data from an API
 */

export const eventsData = [
  // FLAGSHIP Events
  {
    id: 1,
    title: 'Tech Innovation Summit',
    category: 'FLAGSHIP',
    image: 'https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg',
    prizePool: '₹50,000',
    date: 'March 15, 2025',
    venue: 'Main Auditorium',
    isRegistrationOpen: true,
    description: 'Join industry leaders for groundbreaking discussions on the future of technology.',
  },
  {
    id: 2,
    title: 'AI & Machine Learning Expo',
    category: 'FLAGSHIP',
    image: 'https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg',
    prizePool: '₹75,000',
    date: 'March 16, 2025',
    venue: 'Convention Center',
    isRegistrationOpen: true,
    description: 'Explore the latest advancements in artificial intelligence and machine learning.',
  },
  {
    id: 3,
    title: 'Blockchain Revolution',
    category: 'FLAGSHIP',
    image: 'https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg',
    prizePool: '₹60,000',
    date: 'March 17, 2025',
    venue: 'Tech Hall',
    isRegistrationOpen: false,
    description: 'Dive deep into blockchain technology and its transformative potential.',
  },

  // COMPETITION Events
  {
    id: 4,
    title: 'Code Wars Championship',
    category: 'COMPETITION',
    image: 'https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg',
    prizePool: '₹1,00,000',
    date: 'March 18, 2025',
    venue: 'Computer Lab A',
    isRegistrationOpen: true,
    description: 'Compete in the ultimate coding challenge. Show your skills and win big!',
  },
  {
    id: 5,
    title: 'Hackathon 2025',
    category: 'COMPETITION',
    image: 'https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg',
    prizePool: '₹2,00,000',
    date: 'March 19-20, 2025',
    venue: 'Innovation Hub',
    isRegistrationOpen: true,
    description: '48-hour hackathon to build innovative solutions for real-world problems.',
  },
  {
    id: 6,
    title: 'CTF Challenge',
    category: 'COMPETITION',
    image: 'https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg',
    prizePool: '₹80,000',
    date: 'March 21, 2025',
    venue: 'Cyber Lab',
    isRegistrationOpen: true,
    description: 'Capture The Flag competition for cybersecurity enthusiasts.',
  },
  {
    id: 7,
    title: 'Robotics Battle',
    category: 'COMPETITION',
    image: 'https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg',
    prizePool: '₹90,000',
    date: 'March 22, 2025',
    venue: 'Robotics Arena',
    isRegistrationOpen: false,
    description: 'Build and battle with your custom robots in this exciting competition.',
  },

  // WORKSHOP Events

  {
    id: 9,
    title: 'Cloud Computing Essentials',
    category: 'WORKSHOP',
    image: 'https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg',
    prizePool: 'Free Workshop',
    date: 'March 16, 2025',
    venue: 'Workshop Room 2',
    isRegistrationOpen: true,
    description: 'Master AWS, Azure, and Google Cloud platforms in this hands-on workshop.',
  },
  {
    id: 10,
    title: 'UI/UX Design Workshop',
    category: 'WORKSHOP',
    image: 'https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg',
    prizePool: 'Free Workshop',
    date: 'March 17, 2025',
    venue: 'Design Studio',
    isRegistrationOpen: true,
    description: 'Create stunning user interfaces and experiences with modern design tools.',
  },
  {
    id: 11,
    title: 'DevOps & CI/CD Pipeline',
    category: 'WORKSHOP',
    image: 'https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg',
    prizePool: 'Free Workshop',
    date: 'March 18, 2025',
    venue: 'Workshop Room 3',
    isRegistrationOpen: false,
    description: 'Learn to automate your development workflow with DevOps tools.',
  },

  // FUN Events
  {
    id: 12,
    title: 'Gaming Tournament',
    category: 'FUN',
    image: 'https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg',
    prizePool: '₹40,000',
    date: 'March 19, 2025',
    venue: 'Gaming Zone',
    isRegistrationOpen: true,
    description: 'Compete in popular games like Valorant, CS:GO, and more!',
  },
  {
    id: 13,
    title: 'Tech Quiz Night',
    category: 'FUN',
    image: 'https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg',
    prizePool: '₹25,000',
    date: 'March 20, 2025',
    venue: 'Main Hall',
    isRegistrationOpen: true,
    description: 'Test your tech knowledge in this exciting quiz competition.',
  },
  {
    id: 14,
    title: 'VR Experience Zone',
    category: 'FUN',
    image: 'https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg',
    prizePool: 'Free Entry',
    date: 'March 21-22, 2025',
    venue: 'VR Lab',
    isRegistrationOpen: true,
    description: 'Experience cutting-edge virtual reality technology and games.',
  },
  {
    id: 15,
    title: 'Tech Meme Contest',
    category: 'FUN',
    image: 'https://images.pexels.com/photos/35564247/pexels-photo-35564247.jpeg',
    prizePool: '₹15,000',
    date: 'March 22, 2025',
    venue: 'Online',
    isRegistrationOpen: true,
    description: 'Show your creativity and humor in this fun meme-making contest.',
  },
]

/**
 * Get all unique categories from events
 */
export const categories = ['ALL', 'FLAGSHIP', 'COMPETITION', 'WORKSHOP', 'FUN']







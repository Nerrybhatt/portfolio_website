// Mock data for portfolio
export const personalInfo = {
  name: "Nabaraj Bhatta",
  title: "Frontend Developer",
  subtitle: "I build modern, responsive, and user-friendly websites.",
  email: "nareshbhatta48@gmail.com",
  linkedin: "https://www.linkedin.com/in/naresh-bhatta-73912325a",
  github: "https://github.com/Nerrybhatt",
  profileImage: "https://customer-assets.emergentagent.com/job_modern-nabdev/artifacts/9d7zz9cd_Screenshot_20251116_210646_Gallery.jpg",
  resumeUrl: "https://customer-assets.emergentagent.com/job_modern-nabdev/artifacts/9d7zz9cd_Screenshot_20251116_210646_Gallery.jpg"
};

export const aboutInfo = {
  description: "I'm a passionate Frontend Developer with expertise in building modern web applications. I specialize in creating responsive, user-friendly interfaces using the latest technologies and best practices.",
  skills: [
    "React",
    "JavaScript (ES6+)",
    "HTML5 & CSS3",
    "Tailwind CSS",
    "Responsive Design",
    "Git & GitHub",
    "RESTful APIs",
    "UI/UX Principles"
  ]
};

export const projects = [
  {
    id: 1,
    title: "Star Hair Saloon Website",
    description: "A modern, responsive website for a hair salon featuring booking system, gallery, and service information. Built with React and modern UI components.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    demoUrl: "#",
    githubUrl: "https://github.com/Nerrybhatt",
    technologies: ["React", "CSS3", "JavaScript"]
  },
  {
    id: 2,
    title: "Meme Sharing Website",
    description: "A social platform for sharing and discovering memes. Features include user uploads, voting system, and real-time feed updates with smooth animations.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
    demoUrl: "#",
    githubUrl: "https://github.com/Nerrybhatt",
    technologies: ["React", "API Integration", "Responsive Design"]
  },
  {
    id: 3,
    title: "Portfolio Website",
    description: "A sleek, modern portfolio website showcasing projects and skills. Features smooth animations, responsive design, and an intuitive user interface.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
    demoUrl: "#",
    githubUrl: "https://github.com/Nerrybhatt",
    technologies: ["React", "Tailwind CSS", "Modern UI"]
  }
];

// Mock contact form submission
export const submitContactForm = (formData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Mock form submission:', formData);
      resolve({ success: true, message: 'Message sent successfully!' });
    }, 1000);
  });
};
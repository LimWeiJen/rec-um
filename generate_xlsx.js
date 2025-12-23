
const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

const data = {
  "home": [
    { ref: "Welcome Text", content: "Welcome to REC" },
    { ref: "About Us Text", content: "Our mission is to create a dynamic and inclusive environment where students can explore their passion for robotics." },
    { ref: "About Us Preview Image Url", content: "https://placehold.co/600x400?text=About+Us" },
    { ref: "Our Team Text", content: "Meet the talented and dedicated individuals who form the backbone of our club." },
    { ref: "Our Team Preview Image Url", content: "https://placehold.co/600x400?text=Our+Team" },
    { ref: "Activities Text", content: "From workshops and guest lectures to fierce competitions, there's always something happening at REC Robotics." },
    { ref: "Activities Preview Image Url", content: "https://placehold.co/600x400?text=Activities" },
    { ref: "Robocon Text", content: "We are passionate competitors in the annual ABU Robocon." },
    { ref: "Robocon Preview Image Url", content: "https://placehold.co/600x400?text=Robocon" },
    { ref: "Instagram Link", content: "#" },
    { ref: "Facebook Link", content: "#" },
    { ref: "LinkedIn Link", content: "#" },
    { ref: "Hero Image Url", content: "https://placehold.co/1920x1080?text=Home+Hero" }
  ],
  "about-us": [
    { ref: "Hero Image Url", content: "https://placehold.co/1920x600?text=About+Hero" },
    { ref: "Our Founder Text", content: "Founded by a visionary with a passion for robotics, our club started as a small group of enthusiasts and has grown into a thriving community of innovators." },
    { ref: "Our Founder Image Url", content: "https://placehold.co/400x400?text=Founder" },
    { ref: "Our Mission Text", content: "Our mission is to create a dynamic and inclusive environment where students can explore their passion for robotics, develop technical and leadership skills, and collaborate on innovative projects that solve real-world problems." },
    { ref: "Our Vision Text", content: "To be a leading university robotics club, recognized for our innovation, competitive spirit, and contribution to the field of robotics." },
    { ref: "Hands On Experience Text", content: "Gain practical skills in designing, building, and programming robots." },
    { ref: "Team Collaboration Text", content: "Work with a diverse team of passionate students and learn from each other." },
    { ref: "Career Opportunities Text", content: "Network with industry professionals and enhance your resume for future careers." }
  ],
  "organization": [
    { ref: "Hero Image Url", content: "https://placehold.co/1920x600?text=Organization+Hero" }
  ],
  "organization-team-hierarchy": [
    { "img-url": "https://placehold.co/300x300?text=John", name: "John Doe", position: "President", description: "Leading the club towards excellence and innovation.", "ig-link": "#", "ws-link": "#", "linkedin-link": "#" },
    { "img-url": "https://placehold.co/300x300?text=Jane", name: "Jane Smith", position: "Vice President", description: "Supporting the president and overseeing daily operations.", "ig-link": "#", "ws-link": "#", "linkedin-link": "#" },
    { "img-url": "https://placehold.co/300x300?text=Mike", name: "Mike Johnson", position: "Secretary", description: "Managing communications and documentation for the club.", "ig-link": "#", "ws-link": "#", "linkedin-link": "#" }
  ],
  "organization-past-director": [
    { "img-url": "https://placehold.co/600x400?text=Alice", name: "Alice Brown", year: "2023-2024", description: "Led the team to victory in multiple national competitions.", "linkedin-link": "#" },
    { "img-url": "https://placehold.co/600x400?text=Bob", name: "Bob Wilson", year: "2022-2023", description: "Established the first annual robotics workshop series.", "linkedin-link": "#" }
  ],
  "activities": [
    { ref: "Hero Image Url", content: "https://placehold.co/1920x600?text=Activities+Hero" }
  ],
  "activities-upcoming": [
    { ref: "Image Url", content: "https://placehold.co/800x400?text=Upcoming+Activity" },
    { ref: "Activity Date", content: "Coming Soon" },
    { ref: "Activity Description", content: "Stay tuned for our next exciting event!" },
    { ref: "Activity Link", content: "#" }
  ],
  "activities-past": [
    { name: "Robotics Workshop 2024", date: "March 15, 2024", description: "A hands-on workshop introducing basic robotics concepts to students.", "img-url": "https://placehold.co/600x400?text=Workshop" },
    { name: "Industrial Visit", date: "January 20, 2024", description: "Visited a leading automotive manufacturing plant to see robotics in action.", "img-url": "https://placehold.co/600x400?text=Visit" }
  ],
  "activities-achievements": [
    { name: "National Robotics Champion", date: "2023", description: "Winner of the National Inter-University Robotics Competition." },
    { name: "Best Innovation Award", date: "2022", description: "Awarded for the most innovative robot design at the Regional Tech Expo." }
  ],
  "robocon": [
    { ref: "Hero Image Url", content: "https://placehold.co/1920x600?text=Robocon+Hero" },
    { ref: "What Is Robocon Text", content: "ABU Robocon is an annual international robotics competition for undergraduate students in the Asia-Pacific region." },
    { ref: "How We Prepare Text", content: "Our preparation is a year-long cycle of dedication and hard work, involving research, design, fabrication, and testing." },
    { ref: "How We Prepare Image Url", content: "https://placehold.co/600x400?text=Preparation" },
    { ref: "Mechanical Team Text", content: "Designs and fabricates the robot's structure, ensuring durability and agility using CAD and advanced manufacturing techniques." },
    { ref: "Mechanical Team Image Url", content: "https://placehold.co/600x400?text=Mech+Team" },
    { ref: "Electrical Team Text", content: "Manages all wiring, power distribution, and sensor integration to bring the robot to life." },
    { ref: "Electrical Team Image Url", content: "https://placehold.co/600x400?text=Elec+Team" },
    { ref: "Programming Team Text", content: "Develops the robot's control software, from autonomous logic to manual controls, ensuring precision and reliability." },
    { ref: "Programming Team Image Url", content: "https://placehold.co/600x400?text=Prog+Team" }
  ],
  "robocon-achievements": [
    { name: "Robocon 2024 Finalist", date: "August 2024", "image-url": "https://placehold.co/600x400?text=Finalist" },
    { name: "Best Engineering Award", date: "August 2023", "image-url": "https://placehold.co/600x400?text=Award" }
  ]
};

const wb = XLSX.utils.book_new();

for (const [sheetName, sheetData] of Object.entries(data)) {
  const ws = XLSX.utils.json_to_sheet(sheetData);
  XLSX.utils.book_append_sheet(wb, ws, sheetName);
}

const outputPath = path.join(process.cwd(), 'src', 'data', 'content.xlsx');

// Ensure directory exists
const dir = path.dirname(outputPath);
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

XLSX.writeFile(wb, outputPath);
console.log(`Created ${outputPath}`);

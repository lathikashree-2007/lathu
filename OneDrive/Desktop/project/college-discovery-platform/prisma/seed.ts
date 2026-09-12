import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  await prisma.review.deleteMany();
  await prisma.course.deleteMany();
  await prisma.savedCollege.deleteMany();
  await prisma.college.deleteMany();
  await prisma.user.deleteMany();

  const colleges = [
    {
      name: "IIT Madras",
      location: "Chennai, Tamil Nadu",
      fees: 250000,
      rating: 4.9,
      overview:
        "Indian Institute of Technology Madras is one of India's premier engineering and research institutions.",
      averagePlacement: 2200000,
      highestPlacement: 140000000,
      courses: [
        "Computer Science and Engineering",
        "Electrical Engineering",
        "Mechanical Engineering",
      ],
      reviews: [
        {
          userName: "Arun",
          rating: 5,
          comment: "Excellent academics, placements and campus opportunities.",
        },
        {
          userName: "Priya",
          rating: 5,
          comment: "Great environment for research and technical learning.",
        },
      ],
    },
    {
      name: "IIT Delhi",
      location: "New Delhi",
      fees: 260000,
      rating: 4.9,
      overview:
        "IIT Delhi is a leading technical institute known for engineering, research and innovation.",
      averagePlacement: 2500000,
      highestPlacement: 120000000,
      courses: [
        "Computer Science and Engineering",
        "Electrical Engineering",
        "Civil Engineering",
      ],
      reviews: [
        {
          userName: "Rahul",
          rating: 5,
          comment: "Very strong technical environment and placement opportunities.",
        },
      ],
    },
    {
      name: "IIT Bombay",
      location: "Mumbai, Maharashtra",
      fees: 250000,
      rating: 4.9,
      overview:
        "IIT Bombay is one of India's top institutes for engineering, technology and research.",
      averagePlacement: 2800000,
      highestPlacement: 135000000,
      courses: [
        "Computer Science and Engineering",
        "Electrical Engineering",
        "Aerospace Engineering",
      ],
      reviews: [
        {
          userName: "Karthik",
          rating: 5,
          comment: "Outstanding academics and career opportunities.",
        },
      ],
    },
    {
      name: "IIT Kanpur",
      location: "Kanpur, Uttar Pradesh",
      fees: 240000,
      rating: 4.8,
      overview:
        "IIT Kanpur is renowned for engineering education, research and innovation.",
      averagePlacement: 2600000,
      highestPlacement: 110000000,
      courses: [
        "Computer Science and Engineering",
        "Mechanical Engineering",
        "Mathematics and Computing",
      ],
      reviews: [
        {
          userName: "Vishal",
          rating: 5,
          comment: "Excellent technical culture and learning opportunities.",
        },
      ],
    },
    {
      name: "IIT Kharagpur",
      location: "Kharagpur, West Bengal",
      fees: 245000,
      rating: 4.8,
      overview:
        "IIT Kharagpur offers a wide range of engineering programs and strong research facilities.",
      averagePlacement: 2400000,
      highestPlacement: 100000000,
      courses: [
        "Computer Science and Engineering",
        "Electronics and Electrical Communication Engineering",
        "Mechanical Engineering",
      ],
      reviews: [
        {
          userName: "Sneha",
          rating: 5,
          comment: "Large campus with excellent academic facilities.",
        },
      ],
    },
    {
      name: "NIT Trichy",
      location: "Tiruchirappalli, Tamil Nadu",
      fees: 180000,
      rating: 4.7,
      overview:
        "NIT Trichy is one of India's leading NITs with strong academics and placement opportunities.",
      averagePlacement: 1400000,
      highestPlacement: 60000000,
      courses: [
        "Computer Science and Engineering",
        "Electronics and Communication Engineering",
        "Information Technology",
      ],
      reviews: [
        {
          userName: "Dinesh",
          rating: 5,
          comment: "Excellent placement record and strong alumni network.",
        },
      ],
    },
    {
      name: "NIT Surathkal",
      location: "Mangalore, Karnataka",
      fees: 175000,
      rating: 4.7,
      overview:
        "NITK Surathkal is a premier engineering institute located on the Karnataka coast.",
      averagePlacement: 1300000,
      highestPlacement: 55000000,
      courses: [
        "Computer Science and Engineering",
        "Information Technology",
        "Electronics and Communication Engineering",
      ],
      reviews: [
        {
          userName: "Ravi",
          rating: 5,
          comment: "Beautiful campus and good placement opportunities.",
        },
      ],
    },
    {
      name: "VIT Vellore",
      location: "Vellore, Tamil Nadu",
      fees: 200000,
      rating: 4.5,
      overview:
        "VIT Vellore is a private university offering a wide range of technology and engineering programs.",
      averagePlacement: 950000,
      highestPlacement: 8800000,
      courses: [
        "Computer Science and Engineering",
        "Information Technology",
        "Electronics and Communication Engineering",
      ],
      reviews: [
        {
          userName: "Meena",
          rating: 4,
          comment: "Good campus facilities and many placement opportunities.",
        },
      ],
    },
    {
      name: "SRM Institute of Science and Technology",
      location: "Chennai, Tamil Nadu",
      fees: 225000,
      rating: 4.4,
      overview:
        "SRM offers engineering, technology and research programs with a large student community.",
      averagePlacement: 750000,
      highestPlacement: 5200000,
      courses: [
        "Computer Science and Engineering",
        "Artificial Intelligence and Machine Learning",
        "Electronics and Communication Engineering",
      ],
      reviews: [
        {
          userName: "Harish",
          rating: 4,
          comment: "Good infrastructure and diverse opportunities.",
        },
      ],
    },
    {
      name: "Amrita Vishwa Vidyapeetham",
      location: "Coimbatore, Tamil Nadu",
      fees: 210000,
      rating: 4.6,
      overview:
        "Amrita is a multidisciplinary university known for engineering, technology and research.",
      averagePlacement: 850000,
      highestPlacement: 5600000,
      courses: [
        "Computer Science and Engineering",
        "Artificial Intelligence",
        "Electronics and Communication Engineering",
      ],
      reviews: [
        {
          userName: "Ananya",
          rating: 5,
          comment: "Strong academics and good technical exposure.",
        },
      ],
    },
    {
      name: "PSG College of Technology",
      location: "Coimbatore, Tamil Nadu",
      fees: 85000,
      rating: 4.6,
      overview:
        "PSG College of Technology is a well-known engineering institution with strong industry connections.",
      averagePlacement: 700000,
      highestPlacement: 4500000,
      courses: [
        "Computer Science and Engineering",
        "Information Technology",
        "Electronics and Communication Engineering",
      ],
      reviews: [
        {
          userName: "Sanjay",
          rating: 5,
          comment: "Strong industry connections and placement support.",
        },
      ],
    },
    {
      name: "Anna University",
      location: "Chennai, Tamil Nadu",
      fees: 65000,
      rating: 4.5,
      overview:
        "Anna University is a major public technical university in Tamil Nadu.",
      averagePlacement: 650000,
      highestPlacement: 4000000,
      courses: [
        "Computer Science and Engineering",
        "Information Technology",
        "Electronics and Communication Engineering",
      ],
      reviews: [
        {
          userName: "Sathya",
          rating: 4,
          comment: "Affordable education with good academic reputation.",
        },
      ],
    },
    {
      name: "Manipal Institute of Technology",
      location: "Manipal, Karnataka",
      fees: 350000,
      rating: 4.5,
      overview:
        "Manipal Institute of Technology offers a wide range of engineering and technology programs.",
      averagePlacement: 1000000,
      highestPlacement: 6500000,
      courses: [
        "Computer Science and Engineering",
        "Information Technology",
        "Electronics and Communication Engineering",
      ],
      reviews: [
        {
          userName: "Aditya",
          rating: 4,
          comment: "Good infrastructure and active student community.",
        },
      ],
    },
    {
      name: "SRM University AP",
      location: "Amaravati, Andhra Pradesh",
      fees: 230000,
      rating: 4.3,
      overview:
        "SRM University AP provides modern engineering education with an emphasis on innovation.",
      averagePlacement: 700000,
      highestPlacement: 5000000,
      courses: [
        "Computer Science and Engineering",
        "Artificial Intelligence",
        "Electronics and Communication Engineering",
      ],
      reviews: [
        {
          userName: "Rohan",
          rating: 4,
          comment: "Modern campus and growing placement opportunities.",
        },
      ],
    },
    {
      name: "Kumaraguru College of Technology",
      location: "Coimbatore, Tamil Nadu",
      fees: 90000,
      rating: 4.4,
      overview:
        "Kumaraguru College of Technology provides engineering education with strong industry exposure.",
      averagePlacement: 600000,
      highestPlacement: 3500000,
      courses: [
        "Computer Science and Engineering",
        "Information Technology",
        "Artificial Intelligence and Data Science",
      ],
      reviews: [
        {
          userName: "Vijay",
          rating: 4,
          comment: "Good technical clubs and placement preparation.",
        },
      ],
    },
  ];

  for (const collegeData of colleges) {
    const { courses, reviews, ...college } = collegeData;

    await prisma.college.create({
      data: {
        ...college,
        courses: {
          create: courses.map((name) => ({ name })),
        },
        reviews: {
          create: reviews,
        },
      },
    });
  }

  console.log("College seed data inserted successfully!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
import React from 'react'
import Card from './Card'

const Courses = () => {
    const courses = [
  {
    title: "PHP Development",
    description: [
      "Learn PHP fundamentals and syntax.",
      "Understand variables, loops and functions.",
      "Work with arrays and object-oriented PHP.",
      "Connect PHP with MySQL databases.",
      "Build dynamic and responsive websites.",
      "Learn CRUD operations and form handling.",
      "Develop real-world PHP projects."
    ],
    image: "/coursesimage/php.png"
  },
  {
    title: "Python Development",
    description: [
      "Learn Python fundamentals and syntax.",
      "Understand variables, loops and conditions.",
      "Work with functions and data structures.",
      "Learn object-oriented programming.",
      "Handle files and exceptions.",
      "Work with Python libraries.",
      "Build practical Python projects."
    ],
    image: "/coursesimage/python.png"
  },
  {
    title: "Digital Marketing",
    description: [
      "Understand digital marketing fundamentals.",
      "Learn Search Engine Optimization (SEO).",
      "Explore Social Media Marketing.",
      "Understand Google Ads and paid campaigns.",
      "Learn content marketing strategies.",
      "Analyze website traffic and performance.",
      "Work on practical marketing campaigns."
    ],
    image: "/coursesimage/digitalmarketing.png"
  },
  {
    title: "Full Stack Web Development",
    description: [
      "Learn HTML5, CSS3 and JavaScript.",
      "Build responsive websites using Tailwind CSS.",
      "Understand React.js fundamentals.",
      "Develop backend applications using Node.js.",
      "Learn Express.js and REST APIs.",
      "Work with MongoDB databases.",
      "Build and deploy full-stack projects."
    ],
    image: "/coursesimage/php.png"
  },
  {
    title: "React JS Development",
    description: [
      "Learn React fundamentals and JSX.",
      "Understand components and props.",
      "Manage state using React Hooks.",
      "Learn event handling and forms.",
      "Fetch data using APIs.",
      "Understand React Router.",
      "Build interactive React applications."
    ],
    image: "/coursesimage/react.png"
  },
  {
    title: "Java Development",
    description: [
      "Learn Java fundamentals and syntax.",
      "Understand variables and data types.",
      "Work with loops and conditional statements.",
      "Learn object-oriented programming.",
      "Understand exception handling.",
      "Work with collections and file handling.",
      "Build Java-based applications."
    ],
    image: "/coursesimage/python.png"
  },
  {
    title: "Graphic Designing",
    description: [
      "Learn design principles and color theory.",
      "Understand typography and layouts.",
      "Create logos and brand identities.",
      "Design social media creatives.",
      "Work with graphic design tools.",
      "Create posters and marketing materials.",
      "Build a creative design portfolio."
    ],
    image: "/coursesimage/digitalmarketing.png"
  },
  {
    title: "Data Analytics",
    description: [
      "Learn data analysis fundamentals.",
      "Understand Excel and data visualization.",
      "Learn Python for data analysis.",
      "Work with Pandas and NumPy.",
      "Understand SQL and database queries.",
      "Create reports and interactive dashboards.",
      "Analyze real-world datasets."
    ],
    image: "/coursesimage/react.png"
  }
];
  return (
    <div className="bg-olive-100 py-16 px-4">
        <div className="max-w-7xl mx-auto">
        <div className="text-center mb-9">
      <h1 className="text-4xl md:text-[40px] font-medium text-zinc-900 mt-6">Explore Our Training Programs</h1>
      <p className="text-base text-zinc-600 max-w-sm mx-auto mt-3">Choose the right course to build industry-ready skills and take the next step toward your career</p>
      </div>
      <div className="flex gap-10 justify-start items-stretch w-full overflow-x-auto overflow-y-hidden px-2 pb-5 scrollbar-none">
        {
            courses.map((item, index)=>(
                <Card title={item.title} description={item.description} image={item.image} key={index}/>
            ))
        }
        
      </div>
     
    </div>
    </div>
  )
}

export default Courses

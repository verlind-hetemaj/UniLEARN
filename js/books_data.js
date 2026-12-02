/* books_data.js - the book list and the specialization names.
 * Shared by books.html and shelf.html, so the data lives in ONE place.
 * Unknown details are null and show as "To be verified". Never invent an ISBN.
 */

/* ============ BOOK DATA ============ */
const books = [
  { id: "b-sse-1", spec: "SSE", title: "Clean Architecture", authors: ["Robert C. Martin"], publisher: "Pearson (Prentice Hall)", edition: null, year: 2017, isbn: null, level: "Intermediate",
    subjects: ["Software Architecture","Software Engineering"],
    short: "Principles for building software that stays maintainable as it grows.",
    detail: "Explains how to separate business rules from frameworks, databases and user interfaces, using SOLID principles and component design rules. Helpful for any course that asks you to justify architecture decisions.",
    reason: "Directly supports Software Architecture and Software System Design." },
  { id: "b-sse-2", spec: "SSE", title: "Head First Design Patterns", authors: ["Eric Freeman", "Elisabeth Robson"], publisher: "O'Reilly Media", edition: "2nd Edition", year: 2020, isbn: null, level: "Beginner",
    subjects: ["Software System Design"],
    short: "A visual, beginner-friendly introduction to classic object-oriented design patterns.",
    detail: "Teaches patterns such as Strategy, Observer, Decorator and Factory through illustrated examples and exercises, with code that shows when and why to apply each pattern.",
    reason: "A gentle first book for Design Patterns and Code Refactoring." },
  { id: "b-ce-1", spec: "CE", title: "Computer Networking: A Top-Down Approach", authors: ["James Kurose", "Keith Ross"], publisher: "Pearson", edition: "9th Edition", year: null, isbn: null, level: "Intermediate",
    subjects: ["Computer Network II", "Computer Networks and Communication"],
    short: "Network concepts taught from the application layer down to the link layer.",
    detail: "Starts from familiar applications such as the web and email, then explains transport, network and link layers, with wireless networks and network security included.",
    reason: "Covers the core protocol knowledge behind the networking subjects." },
  { id: "b-ce-2", spec: "CE", title: "Computer Networks", authors: ["Andrew S. Tanenbaum", "Nick Feamster", "David Wetherall"], publisher: "Pearson", edition: "6th Edition", year: 2021, isbn: null, level: "Intermediate",
    subjects: ["Computer Network II", "Computer Networks and Communication"],
    short: "A classic bottom-up textbook covering physical layer to applications.",
    detail: "A thorough reference on network design from the physical layer upward, including wireless and mobile networks, which fits the telecommunication topics of this specialization.",
    reason: "Complements the top-down view with physical-layer and wireless detail." },
  { id: "b-wmp-1", spec: "WMP", title: "Learning Web Design", authors: ["Jennifer Robbins"], publisher: "O'Reilly Media", edition: "6th Edition", year: null, isbn: null, level: "Beginner",
    subjects: ["Web Design and Development"],
    short: "A friendly start to HTML, CSS, images and responsive design.",
    detail: "Covers semantic HTML, CSS layout with Flexbox and Grid, responsive design and web graphics, with exercises that build up to complete pages.",
    reason: "Matches the front-end topics of Web Design and Development." },
  { id: "b-wmp-2", spec: "WMP", title: "Eloquent JavaScript", authors: ["Marijn Haverbeke"], publisher: "No Starch Press", edition: "4th Edition", year: 2024, isbn: null, level: "Beginner",
    subjects: ["Server-Side Programming", "Web Design and Development"],
    short: "A modern, in-depth introduction to JavaScript and programming.",
    detail: "Moves from language basics to data structures, asynchronous programming, the browser DOM and Node.js, with project chapters.",
    reason: "Builds the JavaScript foundation used across front-end and server-side work." },
  { id: "b-de-1", spec: "DE", title: "Fundamentals of Data Engineering", authors: ["Joe Reis", "Matt Housley"], publisher: "O'Reilly Media", edition: null, year: 2022, isbn: null, level: "Intermediate",
    subjects: ["Data Processing Systems", "Fundamentals of Big Data Technologies"],
    short: "The data engineering lifecycle: ingestion, storage, transformation and serving.",
    detail: "Gives a technology-neutral view of how data systems are designed and operated, including architecture, orchestration, security and data management.",
    reason: "Frames the whole Data Engineering specialization." },
  { id: "b-de-2", spec: "DE", title: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow", authors: ["Aurélien Géron"], publisher: "O'Reilly Media", edition: "3rd Edition", year: 2022, isbn: null, level: "Intermediate",
    subjects: ["Machine Learning Models", "Data Science and Visualisation with Python"],
    short: "Practical machine learning with Python, from classic models to neural networks.",
    detail: "Combines theory with code: end-to-end ML projects, model evaluation, and deep learning with Keras and TensorFlow.",
    reason: "Hands-on companion for Machine Learning Models and the Python data course." },
  { id: "b-cs-1", spec: "CS", title: "Computer Security: Principles and Practice", authors: ["William Stallings", "Lawrie Brown"], publisher: "Pearson", edition: "5th Edition", year: null, isbn: null, level: "Intermediate",
    subjects: ["Cyber Security", "Infrastructure Security and Data Protection"],
    short: "A broad university textbook on security concepts, threats and defences.",
    detail: "Covers cryptographic tools, authentication, access control, software and system security, and management topics in one structured text.",
    reason: "Core textbook coverage of the Cyber Security specialization." },
  { id: "b-cs-2", spec: "CS", title: "Security Engineering", authors: ["Ross Anderson"], publisher: "Wiley", edition: "3rd Edition", year: 2020, isbn: null, level: "Advanced",
    subjects: ["Cyber Security","Introduction to Information Security"],
    short: "A guide to building dependable systems, drawing on real-world failures.",
    detail: "Examines why systems fail and how to design them to resist attack, covering human factors, economics, hardware, networks and privacy.",
    reason: "A deeper, real-world perspective after the Stallings textbook." },
  { id: "b-gm-1", spec: "GM", title: "Fundamentals of Computer Graphics", authors: ["Steve Marschner", "Peter Shirley"], publisher: "CRC Press", edition: "5th Edition", year: 2021, isbn: null, level: "Advanced",
    subjects: ["Computer Graphics Basics", "3D Modelling and Rendering"],
    short: "The standard introduction to the mathematics and algorithms of rendering.",
    detail: "Covers ray tracing, the graphics pipeline, transformations, shading, textures and curves, with the linear algebra needed.",
    reason: "Supports Computer Graphics Basics and 3D Modelling and Rendering." },
  { id: "b-gm-2", spec: "GM", title: "Computer Animation: Algorithms and Techniques", authors: ["Rick Parent", "Andrew Hogue"], publisher: null, edition: "4th Edition", year: null, isbn: null, level: "Advanced",
    subjects: ["3D Modelling and Rendering"],
    short: "How motion is represented, controlled and simulated in computer animation.",
    detail: "Explains keyframing, motion capture, kinematics, physically based simulation and facial animation algorithms.",
    reason: "Fits Introduction to Computer Animation." }

];

// Full names for the specialization codes
const specNames = {
  SSE: "Software System Engineering", 
  CE: "Communication Engineering", 
  WMP: "Web & Mobile Programming",
  DE: "Data Engineering", 
  CS: "Cyber Security", 
  GM: "Graphics and Multimedia" 
 
};
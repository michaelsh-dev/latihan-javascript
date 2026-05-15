/*
soal 1

function displayMulti(str, n) {
    if (str.length < 3) {
        return str.split("").reverse().join("").repeat(n);
    }

    return str.substring(0, 3).repeat(n);
}


console.log(displayMulti("Jakarta", 2));
console.log(displayMulti("Jakarta", 3));
console.log(displayMulti("BBM", 2));
console.log(displayMulti("Or", 3));

*/

/*
Soal 2
class Contact {
  constructor(firstName, lastName, phoneNumber) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.phoneNumber = phoneNumber;
  }

  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  getDisplayText() {
    return `${this.getFullName()} - ${this.phoneNumber}`;
  }
}

class PhoneBook {
  constructor() {
    this.contacts = [];
    this.phoneNumbers = new Set();
  }

  insert(contact) {
    if (this.phoneNumbers.has(contact.phoneNumber)) {
      return `${contact.getDisplayText()} : duplicate phone number`;
    }

    this.contacts.push(contact);
    this.phoneNumbers.add(contact.phoneNumber);

    return `${contact.getDisplayText()} : insert success`;
  }

  getSortedContacts() {
    return this.contacts.sort((a, b) => {
      return a.getFullName().localeCompare(b.getFullName());
    });
  }
}

function main() {
  const input =
    "Charlie,Zoe,08123123123;Andre,Xavier,08111222333;Charlie,Xyz,08123123123;Jean,Summers,08001001001";

  const phoneBook = new PhoneBook();
  const logs = [];

  const people = input.split(";");

  for (const person of people) {
    const data = person.split(",");

    const firstName = data[0];
    const lastName = data[1];
    const phoneNumber = data[2];

    const contact = new Contact(firstName, lastName, phoneNumber);

    const log = phoneBook.insert(contact);
    logs.push(log);
  }

  console.log("=== Output START ===");
  console.log("Log:");

  for (const log of logs) {
    console.log(log);
  }

  console.log("");
  console.log("Phone book:");

  const sortedContacts = phoneBook.getSortedContacts();

  for (let i = 0; i < sortedContacts.length; i++) {
    console.log(`${i + 1}. ${sortedContacts[i].getDisplayText()}`);
  }

  console.log("=== Output END ===");
}

main();
*/

/* Soal 3
a. Select all messages which have attachment type video/mp4

SELECT messages.*
FROM messages
JOIN attachments ON messages.attachment_id = attachments.id
WHERE attachments.mime_type = 'video/mp4';


b. Select video/mp4 messages delivered after 3 hours ago, ordered by latest first

SELECT messages.*
FROM messages
JOIN attachments ON messages.attachment_id = attachments.id
WHERE attachments.mime_type = 'video/mp4'
  AND messages.delivered_at >= NOW() - INTERVAL '3 hours'
ORDER BY messages.delivered_at DESC;


c. Indexes to improve query performance

CREATE INDEX idx_messages_delivered_at_attachment_id
ON messages (delivered_at, attachment_id);

CREATE INDEX idx_attachments_mime_type_id
ON attachments (mime_type, id);
*/

/* Soal 4
a. I have heard of several programming languages and tools such as JavaScript, React.js, Node.js, MySQL, NoSQL databases, and Firebase.

b. I am interested in learning and using JavaScript, React.js, Node.js, MySQL, NoSQL databases, and Firebase.

c. I am interested in them because they are related to full stack web development. 
JavaScript is useful for building interactive websites, React.js helps create modern user interfaces, and Node.js can be used to build backend APIs. 
I am also interested in MySQL, NoSQL databases, and Firebase because databases are important for storing and managing application data. 
Learning these technologies will help me build complete web applications from frontend to backend.
*/

/* Soal 5
a. I have not written many automated tests in real projects yet, but I understand the basic purpose of automated testing, 
which is to make sure the code works as expected and to reduce bugs.

b. So far, most of my testing has been manual testing, such as testing login, register, CRUD features, API requests, and 
checking whether the frontend and backend are connected properly. 
I have also tested REST API endpoints using tools like Postman and Thunder Client.

c. I have used Postman, Thunder Client, browser developer tools, and console logs for testing and debugging. 
I am interested in learning automated testing tools such as Jest for JavaScript and React Testing Library for React applications.
*/

/* Soal 6
One project that I am proud of is CareerPath AI, a web application that helps users generate a career learning roadmap based on their skills, interests, and current level.

I built this project using React.js for the frontend and Node.js with Express.js for the backend. The application collects user input, sends it to the backend through a REST API, 
and the backend connects to an AI API to generate a structured career roadmap. The result includes career suggestions, skills to learn, project ideas, and next steps.

I am proud of this project because it combines frontend, backend, REST API integration, and AI in one application. It also helped me understand how to connect a React frontend with a Node.js backend, 
handle user input, create API endpoints, and process responses from an external AI service. This project is meaningful to me because it is not only a technical project, 
but also a useful tool for people who want guidance in choosing a career path in technology.

GitHub: https://github.com/michaelsh-dev
Portfolio: https://michaelsh-portfolio.vercel.app

// Example backend code from CareerPath AI
// This endpoint receives user input and generates a career roadmap using an AI API.

import express from "express";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

router.post("/generate", async (req, res) => {
  try {
    const { skills, interest, level } = req.body;

    if (!skills || !interest || !level) {
      return res.status(400).json({
        message: "Skills, interest, and level are required",
      });
    }

    const prompt = `
You are an AI career mentor.

Create a career roadmap based on the following user profile:

Skills:
${skills}

Interest:
${interest}

Current Level:
${level}

Please generate the result with this structure:
1. Recommended Career Path
2. Skills to Learn
3. Project Ideas
4. Next Steps
`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    });

    const data = await response.json();

    const result =
      data.choices?.[0]?.message?.content ||
      "Failed to generate career roadmap.";

    return res.status(200).json({
      roadmap: result,
    });
  } catch (error) {
    console.error("Error generating roadmap:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

export default router;
*/
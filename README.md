# Welcome to 04 Type Safe Development
***

## Task

The task is to build a **type-safe classroom chat application** using **Next.js**, **TypeScript**, and **Zod**.

The main challenge is ensuring that:
- all data is strictly typed
- invalid or unsafe input is blocked at runtime
- educational content remains safe and moderated

This project focuses on combining **compile-time type safety** with **runtime validation**, which is critical for real-world, large-scale applications.

---

## Description

The problem is solved by implementing a **type-safe chat system** with strong validation and error handling.

The solution includes:
- **Next.js with TypeScript** for strict compile-time safety
- **Zod schemas** for runtime validation of chat messages
- **React Hook Form** integrated with Zod for type-safe form handling
- **Content moderation rules** to block inappropriate language
- **Clear error messages** displayed under the input field

This approach ensures that only valid, safe, and well-structured data is processed by the application.

---

## Installation

To install and run the project locally:

```bash
npm install
npm run dev

## Usage
TODO - How does it work?    
```
./my_project argument1 argument2
```
Usage

After starting the development server, open the application in your browser:

http://localhost:3000/


How it works:
    1. Select a role (Student or Teacher)

    2. Type a message in the chat input

    3. Messages are validated at runtime using Zod

    4. Invalid input (empty message, blocked words, long messages) is rejected with a visible error message

    5. Valid messages are added to the chat

```


### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>

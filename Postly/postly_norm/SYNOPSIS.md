# POSTLY — Digital Letter Studio

**Submitted by:** Manya R  
**Programme:** Bachelor of Computer Applications (BCA)  
**Institution:** Mount Carmel University

## 1. Introduction

POSTLY is a web-based Digital Letter Studio designed to make online correspondence more personal and expressive. It allows users to compose digital letters and customize their appearance using stationery styles, typography, envelope seals, decorative stickers and optional music. Letters can be presented through an interactive envelope and accessed through a shareable web link. The project combines a React-based user interface with a Node.js and Express backend and MongoDB data models.

## 2. Problem Statement

Conventional email and instant-messaging platforms emphasize speed and convenience, but provide limited purpose-built tools for creating an immersive, personalized letter experience. Users may need separate applications to combine a message with decorative stationery, photographs, music and an interactive presentation. POSTLY addresses this gap by proposing a centralized platform for designing and sharing personalized digital letters.

## 3. Objectives

1. To develop a responsive and user-friendly digital letter creation platform.
2. To provide customizable stationery, typography, envelope seals and decorative elements.
3. To provide a live preview while composing a letter.
4. To generate a unique URL through which a published letter can be viewed.
5. To provide a dashboard for managing letter drafts and published letters.
6. To organize reusable letter designs through templates.
7. To provide an interactive envelope-opening experience for recipients.
8. To establish a database structure for users, letters, templates, media and recipient responses.

## 4. Scope of the Project

The project scope includes a landing page, login interface, letter studio, template gallery, dashboard and recipient letter-viewing page. The studio supports recipient and sender details, a letter title, greeting, message, hidden note, paper style, typography, seal selection, animation selection, optional soundtrack setting and stickers. The backend foundation includes API routes and Mongoose models for users, letters, templates, media and responses.

Features such as secure production authentication, persistent user-specific authorization, media upload/storage, password-protected delivery, scheduled release, expiry enforcement and saved recipient responses are proposed extensions and require further implementation before they can be treated as completed features.

## 5. Existing System

Existing systems such as email and instant-messaging applications support digital communication. However, users generally rely on separate tools or manual formatting to create a distinctive letter-like presentation with stationery, envelope interactions and decorative elements. This can make the process fragmented and less focused on the experience of receiving a personal letter.

## 6. Proposed System

POSTLY provides a dedicated web application for composing and presenting digital letters. Users can enter letter details, customize the visual design and preview the result. A published letter is assigned a URL that opens a recipient-facing page with an interactive envelope. The application is organized into frontend pages and reusable components, API routes, controllers and database models. The current uploaded project is a functional foundation/demo and uses demo authentication and in-memory fallback data in some workflows; production persistence and security require further development.

## 7. Diagrams

### A. Context-level Data Flow Diagram

```mermaid
flowchart LR
    U[Letter Creator] -->|Account details and letter content| P((POSTLY System))
    P -->|Authentication and letter link| U
    P <-->|User and letter records| DB[(MongoDB)]
    R[Recipient] -->|Open shared URL and submit response| P
    P -->|Interactive digital letter| R
```

### B. Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ LETTER : creates
    LETTER ||--o{ MEDIA : contains
    LETTER ||--o{ RESPONSE : receives
    TEMPLATE ||--o{ LETTER : configures

    USER {
      ObjectId _id PK
      string name
      string email
      string passwordHash
    }
    LETTER {
      ObjectId _id PK
      ObjectId userId FK
      string slug
      string title
      string recipientName
      string senderName
      string status
    }
    TEMPLATE {
      ObjectId _id PK
      string slug
      string name
      string theme
    }
    MEDIA {
      ObjectId _id PK
      ObjectId letterId FK
      string fileUrl
      string type
    }
    RESPONSE {
      ObjectId _id PK
      ObjectId letterId FK
      string authorName
      string reaction
      string message
    }
```

## 8. Software and Hardware Requirements

**Software requirements**

- Frontend: React.js, HTML5 and CSS3
- Build tool: Vite
- Backend runtime: Node.js
- Backend framework: Express.js
- Database: MongoDB
- ODM: Mongoose
- Routing: React Router
- Code editor: Visual Studio Code
- Browser: Google Chrome or another modern web browser
- Version control: Git and GitHub

**Hardware requirements**

- Processor: Intel Core i3 or equivalent and above
- RAM: Minimum 4 GB; 8 GB recommended
- Storage: At least 1 GB of free space for project files and development tools
- Internet connection for development, database access and sharing published links

## 9. Database Design

POSTLY uses MongoDB, a NoSQL database, with Mongoose schemas to define the data structure.

| Collection | Main fields |
|---|---|
| User | name, email, passwordHash, profile |
| Letter | userId, slug, title, recipientName, senderName, content, designSettings, privacy, status, viewsCount |
| Template | slug, name, theme, description, previewAccent, defaults |
| Media | letterId, fileUrl, type, caption |
| Response | letterId, authorName, reaction, message |

The intended relationships are: one user can create many letters; one letter can have multiple media items and responses; templates provide reusable design settings for letters. The current `Letter` schema also contains privacy-related fields and delivery status fields, though their complete workflows are not yet implemented.

## 10. Expected Outcome

The expected outcome is a responsive web application through which users can create visually customized digital letters and share them using unique links. Recipients can open an interactive envelope and view the letter in a browser. The project demonstrates the integration of frontend development, backend API design, database modelling and interactive user-interface components to create a more expressive form of digital communication.

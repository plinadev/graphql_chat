# GraphQL Chat App

A real-time chat application built using **GraphQL** (with subscriptions), enabling users to send and receive messages live.  

## Features

- Create and join chat rooms or direct chats  
- Send and receive messages in real time via GraphQL subscriptions   
- GraphQL API layer with queries, mutations, subscriptions  

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Apollo Client / GraphQL client |
| Backend / Server | Node.js, GraphQL server (Apollo ) |
| Real-time | GraphQL Subscriptions ( GraphQL-WS) |

## Installation & Setup

1. Clone the repo:
   ```bash
   git clone https://github.com/plinadev/graphql_chat.git
   cd graphql_chat

2. Install dependencies (for both frontend and backend, or monorepo):

   ```bash
   npm install
   ```
   
3. Create environment variables (e.g. `.env`):

   ```env
   # Backend
   GRAPHQL_SERVER_PORT=4000
   DATABASE_URL=your_database_connection_string
   JWT_SECRET=your_jwt_secret
   # Other configs for subscription endpoint, etc.
   ```

4. Start backend server:

   ```bash
   npm run start:backend
   ```

5. Start frontend application:

   ```bash
   npm run start:frontend
   ```

Open your browser at `http://localhost:3000` (or the port your frontend runs on).

## Schema & API

### Queries

* `messages(chatId, limit, cursor)`: fetch messages in a chat

### Mutations

* `createChat(participantIds)`: start a chat
* `sendMessage(chatId, content)`: send a message

### Subscriptions

* `messageAdded(chatId)`: subscribe to new messages in a chat
* `userPresenceChanged`: subscribe to online/offline status changes

## Real-time & Presence

* Backend broadcasts new messages via subscription channels
* Presence (user online/offline) is handled via WebSocket connections
* When a user connects/disconnects, subscription events are triggered


## Project Structure (Suggested)

```
graphql_chat/
├── backend/
│   ├── src/
│   │   ├── resolvers/
│   │   ├── schema/
│   │   ├── context/
│   │   └── server.ts
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── apollo/
│   └── package.json
└── README.md
```


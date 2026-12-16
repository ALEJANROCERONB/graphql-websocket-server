<div align="center">

# 🔌 GraphQL + WebSocket Server

**Real-time GraphQL API with subscriptions over WebSockets — Apollo Server 4 + graphql-ws**

[![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Apollo](https://img.shields.io/badge/Apollo_Server-4-311C87?style=for-the-badge&logo=apollographql&logoColor=white)](https://www.apollographql.com)
[![GraphQL](https://img.shields.io/badge/GraphQL-16-E10098?style=for-the-badge&logo=graphql&logoColor=white)](https://graphql.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://postgresql.org)

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" alt="-----------------------------------------------------" />

</div>

## ✨ Features

- 📡 **GraphQL Subscriptions** — real-time events over WebSocket (graphql-ws protocol)
- 🗺️ **Live GPS tracking** — `locationUpdated` subscription pushes coordinates to subscribers
- 📦 **Shipment events** — `shipmentUpdated` subscription on status changes
- 🗄️ **PostgreSQL** — persistent storage for shipments and locations
- 🔀 **HTTP + WS on one port** — Apollo Server 4 with graceful WebSocket cleanup

## 📐 Schema

```graphql
type Query {
  shipments(status: ShipmentStatus): [Shipment!]!
  shipment(id: ID!): Shipment
}

type Mutation {
  createShipment(input: CreateShipmentInput!): Shipment!
  updateShipmentStatus(id: ID!, status: ShipmentStatus!): Shipment!
  updateLocation(shipmentId: ID!, latitude: Float!, longitude: Float!): Location!
}

type Subscription {
  shipmentUpdated(id: ID!): Shipment!       # fires on status change
  locationUpdated(shipmentId: ID!): Location! # fires on GPS update
}
```

## 🔌 Example Subscription

```graphql
subscription TrackShipment {
  locationUpdated(shipmentId: "abc-123") {
    latitude
    longitude
    speed
    updatedAt
  }
}
```

## 🛠️ Tech Stack

Node.js · TypeScript · Apollo Server 4 · graphql-ws · WebSocketServer (ws) · graphql-subscriptions (PubSub) · PostgreSQL

## 🚀 Getting Started

```bash
npm install
cp .env.example .env
# Set DATABASE_URL and PORT
npm run dev
```

Endpoints:
- HTTP: `http://localhost:4000/graphql` (Apollo Sandbox)
- WS: `ws://localhost:4000/graphql`

## 📁 Project Structure

```
src/
├── index.ts       # HTTP + WS server bootstrap
├── schema.ts      # GraphQL type definitions
├── resolvers.ts   # Query, Mutation & Subscription resolvers + PubSub
└── db.ts          # PostgreSQL Pool
```

---

<div align="center">
Made with ❤️ by <a href="https://alejandrocerondev.com">Alejandro Cerón</a>
</div>

# GraphQL + WebSocket Server 🔌

Real-time GraphQL API with subscriptions over WebSockets, built with Apollo Server 4 and graphql-ws.

## Features

- 📡 GraphQL Queries, Mutations & **Subscriptions**
- 🔌 Real-time updates via WebSocket (graphql-ws protocol)
- 📍 Live GPS location updates via subscriptions
- 🗄️ PostgreSQL backend

## Tech Stack

Node.js · TypeScript · Apollo Server 4 · graphql-ws · WebSocketServer · PostgreSQL

## Getting Started

```bash
npm install
cp .env.example .env
npm run dev
```

## Example Subscription

```graphql
subscription TrackShipment {
  locationUpdated(shipmentId: "123") {
    latitude
    longitude
    speed
    updatedAt
  }
}
```

## Schema

- `Query`: shipments, shipment(id)
- `Mutation`: createShipment, updateShipmentStatus, updateLocation
- `Subscription`: shipmentUpdated(id), locationUpdated(shipmentId)

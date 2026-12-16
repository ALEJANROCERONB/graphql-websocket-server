import { gql } from 'graphql-tag';

export const typeDefs = gql`
  type Shipment {
    id: ID!
    origin: String!
    destination: String!
    driver: String!
    cargo: String!
    status: ShipmentStatus!
    location: Location
    createdAt: String!
  }

  type Location {
    latitude: Float!
    longitude: Float!
    speed: Float
    updatedAt: String!
  }

  enum ShipmentStatus {
    PENDING
    IN_TRANSIT
    DELIVERED
    CANCELLED
  }

  type Query {
    shipments(status: ShipmentStatus): [Shipment!]!
    shipment(id: ID!): Shipment
  }

  type Mutation {
    createShipment(input: CreateShipmentInput!): Shipment!
    updateShipmentStatus(id: ID!, status: ShipmentStatus!): Shipment!
    updateLocation(shipmentId: ID!, latitude: Float!, longitude: Float!, speed: Float): Location!
  }

  type Subscription {
    shipmentUpdated(id: ID!): Shipment!
    locationUpdated(shipmentId: ID!): Location!
  }

  input CreateShipmentInput {
    origin: String!
    destination: String!
    driver: String!
    cargo: String!
  }
`;

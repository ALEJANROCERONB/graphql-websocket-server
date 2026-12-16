import { PubSub } from 'graphql-subscriptions';
import { db } from './db';

const pubsub = new PubSub();

const SHIPMENT_UPDATED = 'SHIPMENT_UPDATED';
const LOCATION_UPDATED = 'LOCATION_UPDATED';

export const resolvers = {
  Query: {
    shipments: async (_: unknown, { status }: { status?: string }) => {
      const query = status
        ? 'SELECT * FROM shipments WHERE status = $1 ORDER BY created_at DESC'
        : 'SELECT * FROM shipments ORDER BY created_at DESC';
      const params = status ? [status] : [];
      const { rows } = await db.query(query, params);
      return rows;
    },
    shipment: async (_: unknown, { id }: { id: string }) => {
      const { rows } = await db.query('SELECT * FROM shipments WHERE id = $1', [id]);
      return rows[0] ?? null;
    },
  },

  Mutation: {
    createShipment: async (_: unknown, { input }: { input: Record<string, string> }) => {
      const { rows } = await db.query(
        'INSERT INTO shipments (origin, destination, driver, cargo) VALUES ($1,$2,$3,$4) RETURNING *',
        [input.origin, input.destination, input.driver, input.cargo]
      );
      return rows[0];
    },

    updateShipmentStatus: async (_: unknown, { id, status }: { id: string; status: string }) => {
      const { rows } = await db.query(
        'UPDATE shipments SET status=$1, updated_at=NOW() WHERE id=$2 RETURNING *',
        [status, id]
      );
      pubsub.publish(SHIPMENT_UPDATED, { shipmentUpdated: rows[0], id });
      return rows[0];
    },

    updateLocation: async (
      _: unknown,
      { shipmentId, latitude, longitude, speed }: { shipmentId: string; latitude: number; longitude: number; speed?: number }
    ) => {
      const { rows } = await db.query(
        `INSERT INTO locations (shipment_id, latitude, longitude, speed, updated_at)
         VALUES ($1, $2, $3, $4, NOW())
         ON CONFLICT (shipment_id) DO UPDATE
           SET latitude=$2, longitude=$3, speed=$4, updated_at=NOW()
         RETURNING *`,
        [shipmentId, latitude, longitude, speed ?? null]
      );
      pubsub.publish(LOCATION_UPDATED, { locationUpdated: rows[0], shipmentId });
      return rows[0];
    },
  },

  Subscription: {
    shipmentUpdated: {
      subscribe: (_: unknown, { id }: { id: string }) =>
        pubsub.asyncIterator([SHIPMENT_UPDATED]),
      resolve: (payload: { shipmentUpdated: unknown; id: string }, args: { id: string }) =>
        payload.id === args.id ? payload.shipmentUpdated : null,
    },
    locationUpdated: {
      subscribe: (_: unknown, { shipmentId }: { shipmentId: string }) =>
        pubsub.asyncIterator([LOCATION_UPDATED]),
      resolve: (payload: { locationUpdated: unknown; shipmentId: string }, args: { shipmentId: string }) =>
        payload.shipmentId === args.shipmentId ? payload.locationUpdated : null,
    },
  },
};

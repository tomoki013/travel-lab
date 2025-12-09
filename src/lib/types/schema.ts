import { z } from 'zod';

// Basic Types
export const CoordinateSchema = z.tuple([z.number(), z.number()]); // [lng, lat]
export type Coordinate = z.infer<typeof CoordinateSchema>;

// Node (Spot) Schema
export const TripNodeSchema = z.object({
  id: z.string(),
  type: z.enum(['visit', 'lodging', 'transit_hub']),
  name: z.string(),
  coordinate: CoordinateSchema,
  arrival_time: z.string().datetime().optional(),
  departure_time: z.string().datetime().optional(),
  cost: z.object({
    amount: z.number(),
    currency: z.enum(['JPY', 'USD']),
    category: z.enum(['food', 'ticket', 'transport', 'lodging', 'other']),
  }).optional(),
  metadata: z.record(z.any()).optional(), // Flexible metadata
});
export type TripNode = z.infer<typeof TripNodeSchema>;

// Edge (Route) Schema
export const TripEdgeSchema = z.object({
  source: z.string(),
  target: z.string(),
  mode: z.enum(['walking', 'train', 'flight', 'taxi', 'bus', 'ferry']),
  distance_m: z.number().min(0),
  duration_sec: z.number().min(0),
  path: z.array(CoordinateSchema).optional(), // Detailed geometry
});
export type TripEdge = z.infer<typeof TripEdgeSchema>;

// Itinerary Schema
export const ItinerarySchema = z.object({
  trip_id: z.string(),
  title: z.string(),
  summary: z.string(),
  author: z.object({
    name: z.string(),
    id: z.string(),
  }),
  dates: z.object({
    start: z.string().datetime(),
    end: z.string().datetime(),
  }),
  nodes: z.array(TripNodeSchema),
  edges: z.array(TripEdgeSchema),
});
export type Itinerary = z.infer<typeof ItinerarySchema>;

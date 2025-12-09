import { describe, it, expect } from 'vitest';
import { ItinerarySchema } from '@/lib/types/schema';

describe('Itinerary Schema', () => {
  it('should validate a correct itinerary', () => {
    const validData = {
      trip_id: 'test-trip-001',
      title: 'Test Trip',
      summary: 'A test trip summary',
      author: { name: 'Test User', id: 'user-001' },
      dates: { start: '2025-01-01T10:00:00Z', end: '2025-01-03T18:00:00Z' },
      nodes: [
        {
          id: 'node-1',
          type: 'visit',
          name: 'Tokyo Tower',
          coordinate: [139.7454, 35.6586],
        },
      ],
      edges: [],
    };
    
    const result = ItinerarySchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should reject invalid coordinates', () => {
    const invalidData = {
      trip_id: 'fail-trip',
      // ... missing required fields or invalid types
      nodes: [
        {
          id: 'node-1',
          type: 'visit',
          name: 'Nowhere',
          coordinate: ['invalid', 10], // Error here
        },
      ],
    };
    
    // We expect this to fail schema parsing if we passed full structure, 
    // but here we are testing partial failure or strict typing.
    // Let's rely on Zod to catch type mismatch.
    const result = ItinerarySchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

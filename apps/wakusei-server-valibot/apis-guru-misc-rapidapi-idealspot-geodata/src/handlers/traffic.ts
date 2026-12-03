import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTrafficCountsSegmentId = os
  .route({
    method: 'GET',
    path: '/traffic/counts/{segment_id}',
    tags: ['Traffic Count API'],
    summary: 'Vehicle Traffic Counts for Road Segment',
    description: 'Time of day, day of week, and side of street vehicle traffic counts.',
  })
  .input(
    v.object({
      segment_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrafficRoadsNearestLatitudeLongitude = os
  .route({
    method: 'GET',
    path: '/traffic/roads/nearest/{latitude}/{longitude}',
    tags: ['Traffic Count API'],
    summary: 'Fetch Nearest Road Segments',
    description: 'For given latitude and longitude, find `n` nearest road segments',
  })
  .input(
    v.object({
      latitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      longitude: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      n: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

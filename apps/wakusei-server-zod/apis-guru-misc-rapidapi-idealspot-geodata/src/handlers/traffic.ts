import { os } from '@orpc/server'
import * as z from 'zod'

export const getTrafficCountsSegmentId = os
  .route({
    method: 'GET',
    path: '/traffic/counts/{segment_id}',
    tags: ['Traffic Count API'],
    summary: 'Vehicle Traffic Counts for Road Segment',
    description: 'Time of day, day of week, and side of street vehicle traffic counts.',
  })
  .input(
    z.object({
      segment_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      latitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      longitude: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      n: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

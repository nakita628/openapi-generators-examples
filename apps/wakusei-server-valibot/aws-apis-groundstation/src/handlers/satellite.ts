import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetSatelliteResponseSchema, ListSatellitesResponseSchema } from '../components'

export const getSatelliteSatelliteId = os
  .route({
    method: 'GET',
    path: '/satellite/{satelliteId}',
    description: 'Returns a satellite.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      satelliteId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
    }),
  )
  .output(GetSatelliteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSatellite = os
  .route({
    method: 'GET',
    path: '/satellite',
    description: 'Returns a list of satellites.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
          v.minCodePoints(3),
          v.maxCodePoints(1000),
        ),
      ),
    }),
  )
  .output(ListSatellitesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

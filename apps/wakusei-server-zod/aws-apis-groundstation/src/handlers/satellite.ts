import { os } from '@orpc/server'
import * as z from 'zod'
import { GetSatelliteResponseSchema, ListSatellitesResponseSchema } from '../components'

export const getSatelliteSatelliteId = os
  .route({
    method: 'GET',
    path: '/satellite/{satelliteId}',
    description: 'Returns a satellite.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      satelliteId: z
        .string()
        .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .min(1)
        .max(128),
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9-\/+_.=]+$/)
        .min(3)
        .max(1000)
        .exactOptional(),
    }),
  )
  .output(ListSatellitesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

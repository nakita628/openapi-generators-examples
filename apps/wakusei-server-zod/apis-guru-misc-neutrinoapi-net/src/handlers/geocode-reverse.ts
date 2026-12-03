import { os } from '@orpc/server'
import * as z from 'zod'
import { GeocodeReverseResponseSchema } from '../components'

export const getGeocodeReverse = os
  .route({
    method: 'GET',
    path: '/geocode-reverse',
    tags: ['Geolocation'],
    summary: 'Geocode Reverse',
    description:
      'Convert a geographic coordinate (latitude and longitude) into a real world address',
  })
  .input(
    z.object({
      latitude: z.string(),
      longitude: z.string(),
      'language-code': z.string().default('en').exactOptional(),
      zoom: z.string().default('address').exactOptional(),
    }),
  )
  .output(GeocodeReverseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

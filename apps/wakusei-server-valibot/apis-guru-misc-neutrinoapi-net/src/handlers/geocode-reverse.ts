import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      latitude: v.string(),
      longitude: v.string(),
      'language-code': v.optional(v.optional(v.string(), 'en')),
      zoom: v.optional(v.optional(v.string(), 'address')),
    }),
  )
  .output(GeocodeReverseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

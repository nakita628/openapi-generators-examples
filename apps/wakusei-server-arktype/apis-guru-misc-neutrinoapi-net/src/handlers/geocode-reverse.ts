import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      latitude: type('string'),
      longitude: type('string'),
      'language-code?': type('string'),
      'zoom?': type('string'),
    }),
  )
  .output(GeocodeReverseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

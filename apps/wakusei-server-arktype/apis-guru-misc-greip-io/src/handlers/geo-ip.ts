import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGeoIP = os
  .route({
    method: 'GET',
    path: '/GeoIP',
    description: 'GeoIP endpoint: Returns the geolocation data of the visitor.',
  })
  .input(
    type({
      key: type('string'),
      'params?': type('string'),
      'lang?': type('string'),
      'format?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

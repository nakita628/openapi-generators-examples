import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBulkLookup = os
  .route({
    method: 'GET',
    path: '/BulkLookup',
    description: 'BulkLookup endpoint: Returns the geolocation data of multiple IP Addresses.',
  })
  .input(
    type({
      key: type('string'),
      ips: type('string'),
      'params?': type('string'),
      'lang?': type('string'),
      'format?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

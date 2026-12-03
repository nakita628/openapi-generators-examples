import { os } from '@orpc/server'
import { type } from 'arktype'

export const getIPLookup = os
  .route({
    method: 'GET',
    path: '/IPLookup',
    description: 'IPLookup endpoint: Returns the geolocation data of a specific IP Address.',
  })
  .input(
    type({
      key: type('string'),
      ip: type('string'),
      'params?': type('string'),
      'lang?': type('string'),
      'format?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

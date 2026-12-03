import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCountry = os
  .route({
    method: 'GET',
    path: '/Country',
    description:
      'Country endpoint: Returns the information of a specific country by passing the `countrCode`.',
  })
  .input(
    type({
      key: type('string'),
      CountryCode: type('string'),
      'params?': type('string'),
      'lang?': type('string'),
      'format?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

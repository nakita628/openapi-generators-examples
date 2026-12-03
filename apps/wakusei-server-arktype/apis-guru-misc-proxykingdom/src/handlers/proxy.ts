import { os } from '@orpc/server'
import { type } from 'arktype'
import { ProxySchema } from '../components'

export const getProxy = os
  .route({
    method: 'GET',
    path: '/proxy',
    tags: ['Proxy'],
    summary: 'Gets a random proxy for chosen parameters.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Token?': type('string'),
      'Address?': type('string'),
      'Port?': type('string'),
      'Protocol?': type('string'),
      'AccessType?': type('string'),
      'ResponseTime?': type('string'),
      'IsSsl?': type('string'),
      'Uptime?': type('string'),
      'Country?': type('string'),
      'Continent?': type('string'),
      'Timezone?': type('string'),
      'LastTested?': type('string'),
    }),
  )
  .output(ProxySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

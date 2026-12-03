import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ProxySchema } from './components'

export const contract = {
  getProxy: oc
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
    .output(ProxySchema),
}

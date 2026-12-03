import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      description: 'Lookup WHOIS information',
      successDescription: 'Get response from IP2WHOIS',
    })
    .input(type({ domain: type('string'), key: type('string'), 'format?': type('string') })),
}

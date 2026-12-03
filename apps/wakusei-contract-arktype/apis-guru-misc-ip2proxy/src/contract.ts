import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      description: 'Check if an IP address is proxy',
      successDescription: 'Get response from IP2Proxy',
    })
    .input(
      type({
        'package?': type('string'),
        ip: type('string'),
        'format?': type("'json' | 'xml'"),
        key: type('string'),
      }),
    ),
}

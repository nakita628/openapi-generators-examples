import { os } from '@orpc/server'
import { type } from 'arktype'

export const get = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

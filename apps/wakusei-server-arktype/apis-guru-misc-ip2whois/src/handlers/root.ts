import { os } from '@orpc/server'
import { type } from 'arktype'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    description: 'Lookup WHOIS information',
    successDescription: 'Get response from IP2WHOIS',
  })
  .input(type({ domain: type('string'), key: type('string'), 'format?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

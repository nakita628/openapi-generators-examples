import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDomainsDomainCheck = os
  .route({
    method: 'GET',
    path: '/domains/{domain}/check',
    description: 'Check domain availability',
  })
  .input(type({ domain: type('string') }))
  .output(type({ 'isAvailable?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainRank = os
  .route({
    method: 'GET',
    path: '/domains/{domain}/rank',
    description: 'Check domain rank (authority).',
  })
  .input(type({ domain: type('string') }))
  .output(type({ 'rank?': 'number' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainWhois = os
  .route({
    method: 'GET',
    path: '/domains/{domain}/whois',
    description: 'WHOIS query for a domain',
  })
  .input(type({ domain: type('string'), 'format?': type("'raw' | 'formatted' | 'json'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

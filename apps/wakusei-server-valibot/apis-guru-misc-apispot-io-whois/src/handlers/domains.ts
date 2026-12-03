import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDomainsDomainCheck = os
  .route({
    method: 'GET',
    path: '/domains/{domain}/check',
    description: 'Check domain availability',
  })
  .input(v.object({ domain: v.string() }))
  .output(v.partial(v.object({ isAvailable: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainRank = os
  .route({
    method: 'GET',
    path: '/domains/{domain}/rank',
    description: 'Check domain rank (authority).',
  })
  .input(v.object({ domain: v.string() }))
  .output(v.partial(v.object({ rank: v.number() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainWhois = os
  .route({
    method: 'GET',
    path: '/domains/{domain}/whois',
    description: 'WHOIS query for a domain',
  })
  .input(
    v.object({ domain: v.string(), format: v.optional(v.picklist(['raw', 'formatted', 'json'])) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

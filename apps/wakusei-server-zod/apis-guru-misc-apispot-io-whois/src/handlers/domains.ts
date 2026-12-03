import { os } from '@orpc/server'
import * as z from 'zod'

export const getDomainsDomainCheck = os
  .route({
    method: 'GET',
    path: '/domains/{domain}/check',
    description: 'Check domain availability',
  })
  .input(z.object({ domain: z.string() }))
  .output(z.object({ isAvailable: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainRank = os
  .route({
    method: 'GET',
    path: '/domains/{domain}/rank',
    description: 'Check domain rank (authority).',
  })
  .input(z.object({ domain: z.string() }))
  .output(z.object({ rank: z.number().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainWhois = os
  .route({
    method: 'GET',
    path: '/domains/{domain}/whois',
    description: 'WHOIS query for a domain',
  })
  .input(
    z.object({ domain: z.string(), format: z.enum(['raw', 'formatted', 'json']).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

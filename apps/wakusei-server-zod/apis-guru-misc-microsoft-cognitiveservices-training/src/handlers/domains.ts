import { os } from '@orpc/server'
import * as z from 'zod'
import { DomainSchema } from '../components'

export const getDomains = os
  .route({
    method: 'GET',
    path: '/domains',
    tags: ['DomainsApi'],
    summary: 'Get a list of the available domains.',
  })
  .output(z.array(DomainSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainId = os
  .route({
    method: 'GET',
    path: '/domains/{domainId}',
    tags: ['DomainsApi'],
    summary: 'Get information about a specific domain.',
  })
  .input(z.object({ domainId: z.uuid() }))
  .output(DomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

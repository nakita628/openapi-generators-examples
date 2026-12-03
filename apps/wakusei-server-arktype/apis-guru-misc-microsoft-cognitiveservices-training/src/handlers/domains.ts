import { os } from '@orpc/server'
import { type } from 'arktype'
import { DomainSchema } from '../components'

export const getDomains = os
  .route({
    method: 'GET',
    path: '/domains',
    tags: ['DomainsApi'],
    summary: 'Get a list of the available domains.',
  })
  .output(type(DomainSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainId = os
  .route({
    method: 'GET',
    path: '/domains/{domainId}',
    tags: ['DomainsApi'],
    summary: 'Get information about a specific domain.',
  })
  .input(type({ domainId: type('string.uuid') }))
  .output(DomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

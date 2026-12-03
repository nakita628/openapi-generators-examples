import { os } from '@orpc/server'
import * as v from 'valibot'
import { DomainSchema } from '../components'

export const getDomains = os
  .route({
    method: 'GET',
    path: '/domains',
    tags: ['DomainsApi'],
    summary: 'Get a list of the available domains.',
  })
  .output(v.array(DomainSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainId = os
  .route({
    method: 'GET',
    path: '/domains/{domainId}',
    tags: ['DomainsApi'],
    summary: 'Get information about a specific domain.',
  })
  .input(
    v.object({
      domainId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(DomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

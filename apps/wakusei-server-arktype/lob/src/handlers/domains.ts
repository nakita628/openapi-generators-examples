import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DomainDeleteSchema,
  DomainResponseSchema,
  DomainsResponseSchema,
  DomainsSchema,
} from '../components'

export const getDomainsDomainId = os
  .route({
    method: 'GET',
    path: '/domains/{domain_id}',
    tags: ['URL Shortener'],
    summary: 'Retrieve a domain',
    description: 'Retrieve details for a single domain.',
    successDescription: 'Returns domain related details.',
  })
  .input(type({ domain_id: type('string') }))
  .output(DomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainsDomainId = os
  .route({
    method: 'DELETE',
    path: '/domains/{domain_id}',
    tags: ['URL Shortener'],
    summary: 'Delete a Domain',
    description:
      'Delete a registered domain. This operation can only be performed if all associated links with the domain are deleted.',
    successDescription: 'Returns the deleted link object.',
  })
  .input(type({ domain_id: type('string') }))
  .output(DomainDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomains = os
  .route({
    method: 'GET',
    path: '/domains',
    tags: ['URL Shortener'],
    summary: 'List all domains',
    description: 'Retrieve a list of all created domains.',
    successDescription: 'Returns a list of all domains.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'before/after?': type(
        type({
          'before?': type('string').describe(
            'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
          ),
          'after?': type('string').describe(
            'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
          ),
        }),
      ).and('unknown | unknown'),
      'status?': type("'configured' | 'not_configured'"),
    }),
  )
  .output(DomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomains = os
  .route({
    method: 'POST',
    path: '/domains',
    tags: ['URL Shortener'],
    summary: 'Create Domain',
    description: 'Add a new custom domain that can be used to create custom links.',
    successDescription: 'Returns a domain object with details.',
  })
  .input(DomainsSchema)
  .output(DomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ domain_id: v.string() }))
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
  .input(v.object({ domain_id: v.string() }))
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      'before/after': v.optional(
        v.intersect([
          v.partial(
            v.object({
              before: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                ),
              ),
              after: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                ),
              ),
            }),
          ),
          v.union([v.any(), v.any()]),
        ]),
      ),
      status: v.optional(v.picklist(['configured', 'not_configured'])),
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

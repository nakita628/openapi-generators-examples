import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApiCoreDtoDomainsDomainSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../components'

export const getDomains = os
  .route({
    method: 'GET',
    path: '/domains',
    tags: ['Domains'],
    summary: 'Retrieve a list of domains',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      type: v.optional(v.optional(v.picklist(['system', 'go', 'personal', 'dedicated']), 'system')),
      name: v.optional(v.string()),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomains = os
  .route({ method: 'POST', path: '/domains', tags: ['Domains'], summary: 'Create a domain' })
  .input(ApiCoreDtoDomainsDomainSchema)
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsCount = os
  .route({
    method: 'GET',
    path: '/domains/count',
    tags: ['Domains'],
    summary: 'Retrieve count of domains',
  })
  .input(
    v.object({
      type: v.optional(v.optional(v.picklist(['system', 'go', 'personal', 'dedicated']), 'system')),
      name: v.optional(v.string()),
    }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsId = os
  .route({ method: 'GET', path: '/domains/{id}', tags: ['Domains'], summary: 'Get a domain' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ApiCoreDtoDomainsDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsId = os
  .route({ method: 'POST', path: '/domains/{id}', tags: ['Domains'], summary: 'Update a domain' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      custom404: v.optional(v.string()),
      customHomepage: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(v.picklist(['System', 'Go', 'Dedicated', 'Personal'])),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainsId = os
  .route({ method: 'DELETE', path: '/domains/{id}', tags: ['Domains'], summary: 'Delete a domain' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

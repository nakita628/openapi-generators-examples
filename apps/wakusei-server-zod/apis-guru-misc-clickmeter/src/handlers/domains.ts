import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      type: z.enum(['system', 'go', 'personal', 'dedicated']).default('system').exactOptional(),
      name: z.string().exactOptional(),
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
    z.object({
      type: z.enum(['system', 'go', 'personal', 'dedicated']).default('system').exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsId = os
  .route({ method: 'GET', path: '/domains/{id}', tags: ['Domains'], summary: 'Get a domain' })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(ApiCoreDtoDomainsDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsId = os
  .route({ method: 'POST', path: '/domains/{id}', tags: ['Domains'], summary: 'Update a domain' })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      custom404: z.string().exactOptional(),
      customHomepage: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z.enum(['System', 'Go', 'Dedicated', 'Personal']).exactOptional(),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainsId = os
  .route({ method: 'DELETE', path: '/domains/{id}', tags: ['Domains'], summary: 'Delete a domain' })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

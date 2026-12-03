import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccessPoliciesConfigSchema,
  AccessPolicyListResponseSchema,
  AuthAccessPolicySchema,
  AuthTokenSchema,
  AuthTokenWithSecretSchema,
  GetAccessPolicies200ResponseSchema,
  PaginatedResponseStackV1Schema,
  PostAccessPoliciesRequestAttributesSchema,
  PostAccessPoliciesRequestConditionsSchema,
  PostAccessPoliciesRequestRealmsInnerSchema,
  StackCheckReadinessV1Schema,
  StackCheckRequestV1Schema,
  StackCheckV1Schema,
  StackConnectionsV1Schema,
  StackCreateRequestV1Schema,
  StackV1Schema,
} from '../components'

export const getV1Accesspolicies = os
  .route({
    method: 'GET',
    path: '/v1/accesspolicies',
    tags: ['accesspolicies'],
    summary: 'Get a list of access policies',
  })
  .input(
    z.object({
      region: z.string(),
      name: z.string().exactOptional(),
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageCursor: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      realmIdentifier: z.string().exactOptional(),
      realmType: z.string().exactOptional(),
      status: z.string().exactOptional(),
    }),
  )
  .output(GetAccessPolicies200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Accesspolicies = os
  .route({
    method: 'POST',
    path: '/v1/accesspolicies',
    tags: ['accesspolicies'],
    summary: 'Create a new access policy',
  })
  .input(
    z.object({
      region: z.string(),
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      attributes: PostAccessPoliciesRequestAttributesSchema.exactOptional(),
      conditions: PostAccessPoliciesRequestConditionsSchema.exactOptional(),
      displayName: z.string().exactOptional(),
      name: z.string(),
      realms: z.array(PostAccessPoliciesRequestRealmsInnerSchema),
      scopes: z.array(z.string()),
    }),
  )
  .output(AuthAccessPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccesspoliciesConfig = os
  .route({
    method: 'GET',
    path: '/v1/accesspolicies/config',
    tags: ['accesspolicies'],
    summary: 'Get details about the Cloud Access Policy API',
  })
  .input(
    z.object({
      region: z.string(),
      includeOrgMetadata: z.stringbool().exactOptional(),
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(AccessPoliciesConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccesspoliciesId = os
  .route({
    method: 'GET',
    path: '/v1/accesspolicies/{id}',
    tags: ['accesspolicies'],
    summary: 'Get an access policy',
  })
  .input(
    z.object({
      id: z.string(),
      region: z.string(),
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(AuthAccessPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccesspoliciesId = os
  .route({
    method: 'POST',
    path: '/v1/accesspolicies/{id}',
    tags: ['accesspolicies'],
    summary: 'Update an access policy',
  })
  .input(
    z.object({
      id: z.string(),
      region: z.string(),
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      attributes: PostAccessPoliciesRequestAttributesSchema.exactOptional(),
      conditions: PostAccessPoliciesRequestConditionsSchema.exactOptional(),
      displayName: z.string().exactOptional(),
      realms: z.array(PostAccessPoliciesRequestRealmsInnerSchema).exactOptional(),
      scopes: z.array(z.string()).exactOptional(),
      status: z.string().exactOptional(),
    }),
  )
  .output(AuthAccessPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AccesspoliciesId = os
  .route({
    method: 'DELETE',
    path: '/v1/accesspolicies/{id}',
    tags: ['accesspolicies'],
    summary: 'Delete an access policy',
  })
  .input(
    z.object({
      id: z.string(),
      region: z.string(),
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Tokens = os
  .route({ method: 'GET', path: '/v1/tokens', tags: ['tokens'], summary: 'Get a list of tokens' })
  .input(
    z.object({
      region: z.string(),
      accessPolicyId: z.string().exactOptional(),
      accessPolicyIds: z.string().exactOptional(),
      accessPolicyName: z.string().exactOptional(),
      accessPolicyRealmIdentifier: z.string().exactOptional(),
      accessPolicyRealmType: z.string().exactOptional(),
      accessPolicyStatus: z.string().exactOptional(),
      expiresAfter: z.string().exactOptional(),
      expiresBefore: z.string().exactOptional(),
      includeExpired: z.stringbool().exactOptional(),
      name: z.string().exactOptional(),
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageCursor: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(AccessPolicyListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Tokens = os
  .route({ method: 'POST', path: '/v1/tokens', tags: ['tokens'], summary: 'Create a new token' })
  .input(
    z.object({
      region: z.string(),
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      accessPolicyId: z.string(),
      displayName: z.string().exactOptional(),
      expiresAt: z.iso.datetime({ offset: true }).exactOptional(),
      name: z.string(),
    }),
  )
  .output(AuthTokenWithSecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TokensId = os
  .route({
    method: 'GET',
    path: '/v1/tokens/{id}',
    tags: ['tokens'],
    summary: 'Get info for a specific token',
  })
  .input(
    z.object({
      id: z.string(),
      region: z.string(),
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(AuthTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TokensId = os
  .route({ method: 'POST', path: '/v1/tokens/{id}', tags: ['tokens'], summary: 'Update a token' })
  .input(
    z.object({
      id: z.string(),
      region: z.string(),
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      displayName: z.string().exactOptional(),
      expiresAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    }),
  )
  .output(AuthTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TokensId = os
  .route({ method: 'DELETE', path: '/v1/tokens/{id}', tags: ['tokens'], summary: 'Delete a token' })
  .input(
    z.object({
      id: z.string(),
      region: z.string(),
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Stacks = os
  .route({ method: 'GET', path: '/v1/stacks', tags: ['stacks'] })
  .input(
    z.object({
      org: z.string().meta({ description: 'slug of the org to restrict the search to' }),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).meta({ description: 'page to retrieve' }),
      pageSize: z.coerce
        .bigint()
        .pipe(z.int64())
        .default(10n)
        .meta({ description: 'page size to retrieve' }),
    }),
  )
  .output(PaginatedResponseStackV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Stacks = os
  .route({ method: 'POST', path: '/v1/stacks', tags: ['stacks'] })
  .input(StackCreateRequestV1Schema)
  .output(StackV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1StacksCheckUrl = os
  .route({ method: 'POST', path: '/v1/stacks/checkUrl', tags: ['stacks'] })
  .input(StackCheckRequestV1Schema)
  .output(StackCheckV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StacksIdOrSlug = os
  .route({ method: 'GET', path: '/v1/stacks/{idOrSlug}', tags: ['stacks'] })
  .input(z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to get' }) }))
  .output(StackV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1StacksIdOrSlug = os
  .route({ method: 'POST', path: '/v1/stacks/{idOrSlug}', tags: ['stacks'] })
  .input(
    z.object({
      idOrSlug: z.string().meta({ description: 'id of the stack to update' }),
      deleteProtection: z
        .boolean()
        .nullable()
        .meta({ description: 'protection active or not for the stack' })
        .exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'description of the stack' })
        .exactOptional(),
      labels: z
        .record(z.string(), z.string())
        .meta({ description: 'labels to add to the stack' })
        .exactOptional(),
      name: z.string().nullable().meta({ description: 'of the stack' }).exactOptional(),
      slug: z.string().nullable().meta({ description: 'slug of the stack' }).exactOptional(),
      url: z.string().nullable().meta({ description: 'url for the stack' }).exactOptional(),
    }),
  )
  .output(StackV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1StacksIdOrSlug = os
  .route({ method: 'DELETE', path: '/v1/stacks/{idOrSlug}', tags: ['stacks'] })
  .input(z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to delete' }) }))
  .output(StackV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StacksIdOrSlugConnections = os
  .route({ method: 'GET', path: '/v1/stacks/{idOrSlug}/connections', tags: ['stacks'] })
  .input(z.object({ idOrSlug: z.string().meta({ description: 'id or slug of the stack' }) }))
  .output(StackConnectionsV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StacksIdOrSlugReadiness = os
  .route({ method: 'GET', path: '/v1/stacks/{idOrSlug}/readiness', tags: ['stacks'] })
  .input(
    z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to check readiness' }) }),
  )
  .output(StackCheckReadinessV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

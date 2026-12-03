import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      region: v.string(),
      name: v.optional(v.string()),
      orgId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageCursor: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      realmIdentifier: v.optional(v.string()),
      realmType: v.optional(v.string()),
      status: v.optional(v.string()),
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
    v.object({
      region: v.string(),
      orgId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      attributes: v.optional(PostAccessPoliciesRequestAttributesSchema),
      conditions: v.optional(PostAccessPoliciesRequestConditionsSchema),
      displayName: v.optional(v.string()),
      name: v.string(),
      realms: v.array(PostAccessPoliciesRequestRealmsInnerSchema),
      scopes: v.array(v.string()),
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
    v.object({
      region: v.string(),
      includeOrgMetadata: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      orgId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      id: v.string(),
      region: v.string(),
      orgId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      id: v.string(),
      region: v.string(),
      orgId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      attributes: v.optional(PostAccessPoliciesRequestAttributesSchema),
      conditions: v.optional(PostAccessPoliciesRequestConditionsSchema),
      displayName: v.optional(v.string()),
      realms: v.optional(v.array(PostAccessPoliciesRequestRealmsInnerSchema)),
      scopes: v.optional(v.array(v.string())),
      status: v.optional(v.string()),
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
    v.object({
      id: v.string(),
      region: v.string(),
      orgId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Tokens = os
  .route({ method: 'GET', path: '/v1/tokens', tags: ['tokens'], summary: 'Get a list of tokens' })
  .input(
    v.object({
      region: v.string(),
      accessPolicyId: v.optional(v.string()),
      accessPolicyIds: v.optional(v.string()),
      accessPolicyName: v.optional(v.string()),
      accessPolicyRealmIdentifier: v.optional(v.string()),
      accessPolicyRealmType: v.optional(v.string()),
      accessPolicyStatus: v.optional(v.string()),
      expiresAfter: v.optional(v.string()),
      expiresBefore: v.optional(v.string()),
      includeExpired: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      name: v.optional(v.string()),
      orgId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageCursor: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(AccessPolicyListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Tokens = os
  .route({ method: 'POST', path: '/v1/tokens', tags: ['tokens'], summary: 'Create a new token' })
  .input(
    v.object({
      region: v.string(),
      orgId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      accessPolicyId: v.string(),
      displayName: v.optional(v.string()),
      expiresAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      name: v.string(),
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
    v.object({
      id: v.string(),
      region: v.string(),
      orgId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(AuthTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TokensId = os
  .route({ method: 'POST', path: '/v1/tokens/{id}', tags: ['tokens'], summary: 'Update a token' })
  .input(
    v.object({
      id: v.string(),
      region: v.string(),
      orgId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      displayName: v.optional(v.string()),
      expiresAt: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
    }),
  )
  .output(AuthTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TokensId = os
  .route({ method: 'DELETE', path: '/v1/tokens/{id}', tags: ['tokens'], summary: 'Delete a token' })
  .input(
    v.object({
      id: v.string(),
      region: v.string(),
      orgId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Stacks = os
  .route({ method: 'GET', path: '/v1/stacks', tags: ['stacks'] })
  .input(
    v.object({
      org: v.pipe(v.string(), v.description('slug of the org to restrict the search to')),
      page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
        v.description('page to retrieve'),
      ),
      pageSize: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
        ),
        v.description('page size to retrieve'),
      ),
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
  .input(v.object({ idOrSlug: v.pipe(v.string(), v.description('id of the stack to get')) }))
  .output(StackV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1StacksIdOrSlug = os
  .route({ method: 'POST', path: '/v1/stacks/{idOrSlug}', tags: ['stacks'] })
  .input(
    v.object({
      idOrSlug: v.pipe(v.string(), v.description('id of the stack to update')),
      deleteProtection: v.optional(
        v.pipe(v.nullable(v.boolean()), v.description('protection active or not for the stack')),
      ),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.description('description of the stack')),
      ),
      labels: v.optional(
        v.pipe(v.record(v.string(), v.string()), v.description('labels to add to the stack')),
      ),
      name: v.optional(v.pipe(v.nullable(v.string()), v.description('of the stack'))),
      slug: v.optional(v.pipe(v.nullable(v.string()), v.description('slug of the stack'))),
      url: v.optional(v.pipe(v.nullable(v.string()), v.description('url for the stack'))),
    }),
  )
  .output(StackV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1StacksIdOrSlug = os
  .route({ method: 'DELETE', path: '/v1/stacks/{idOrSlug}', tags: ['stacks'] })
  .input(v.object({ idOrSlug: v.pipe(v.string(), v.description('id of the stack to delete')) }))
  .output(StackV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StacksIdOrSlugConnections = os
  .route({ method: 'GET', path: '/v1/stacks/{idOrSlug}/connections', tags: ['stacks'] })
  .input(v.object({ idOrSlug: v.pipe(v.string(), v.description('id or slug of the stack')) }))
  .output(StackConnectionsV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StacksIdOrSlugReadiness = os
  .route({ method: 'GET', path: '/v1/stacks/{idOrSlug}/readiness', tags: ['stacks'] })
  .input(
    v.object({ idOrSlug: v.pipe(v.string(), v.description('id of the stack to check readiness')) }),
  )
  .output(StackCheckReadinessV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

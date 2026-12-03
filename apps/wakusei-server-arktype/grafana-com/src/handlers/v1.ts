import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      region: type('string'),
      'name?': type('string'),
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageCursor?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'realmIdentifier?': type('string'),
      'realmType?': type('string'),
      'status?': type('string'),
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
    type({
      region: type('string'),
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'attributes?': PostAccessPoliciesRequestAttributesSchema,
      'conditions?': PostAccessPoliciesRequestConditionsSchema,
      'displayName?': type('string'),
      name: type('string'),
      realms: type(PostAccessPoliciesRequestRealmsInnerSchema).array(),
      scopes: type('string[]'),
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
    type({
      region: type('string'),
      'includeOrgMetadata?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string'),
      region: type('string'),
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string'),
      region: type('string'),
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'attributes?': PostAccessPoliciesRequestAttributesSchema,
      'conditions?': PostAccessPoliciesRequestConditionsSchema,
      'displayName?': type('string'),
      'realms?': type(PostAccessPoliciesRequestRealmsInnerSchema).array(),
      'scopes?': type('string[]'),
      'status?': type('string'),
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
    type({
      id: type('string'),
      region: type('string'),
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Tokens = os
  .route({ method: 'GET', path: '/v1/tokens', tags: ['tokens'], summary: 'Get a list of tokens' })
  .input(
    type({
      region: type('string'),
      'accessPolicyId?': type('string'),
      'accessPolicyIds?': type('string'),
      'accessPolicyName?': type('string'),
      'accessPolicyRealmIdentifier?': type('string'),
      'accessPolicyRealmType?': type('string'),
      'accessPolicyStatus?': type('string'),
      'expiresAfter?': type('string'),
      'expiresBefore?': type('string'),
      'includeExpired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string'),
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageCursor?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(AccessPolicyListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Tokens = os
  .route({ method: 'POST', path: '/v1/tokens', tags: ['tokens'], summary: 'Create a new token' })
  .input(
    type({
      region: type('string'),
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      accessPolicyId: type('string'),
      'displayName?': type('string'),
      'expiresAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      name: type('string'),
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
    type({
      id: type('string'),
      region: type('string'),
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(AuthTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TokensId = os
  .route({ method: 'POST', path: '/v1/tokens/{id}', tags: ['tokens'], summary: 'Update a token' })
  .input(
    type({
      id: type('string'),
      region: type('string'),
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'displayName?': type('string'),
      'expiresAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
    }),
  )
  .output(AuthTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TokensId = os
  .route({ method: 'DELETE', path: '/v1/tokens/{id}', tags: ['tokens'], summary: 'Delete a token' })
  .input(
    type({
      id: type('string'),
      region: type('string'),
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Stacks = os
  .route({ method: 'GET', path: '/v1/stacks', tags: ['stacks'] })
  .input(
    type({
      org: type('string').describe('slug of the org to restrict the search to'),
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('page to retrieve'),
      pageSize: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('page size to retrieve'),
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
  .input(type({ idOrSlug: type('string').describe('id of the stack to get') }))
  .output(StackV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1StacksIdOrSlug = os
  .route({ method: 'POST', path: '/v1/stacks/{idOrSlug}', tags: ['stacks'] })
  .input(
    type({
      idOrSlug: type('string').describe('id of the stack to update'),
      'deleteProtection?': type('boolean | null').describe(
        'protection active or not for the stack',
      ),
      'description?': type('string | null').describe('description of the stack'),
      'labels?': type({ '[string]': 'string' }).describe('labels to add to the stack'),
      'name?': type('string | null').describe('of the stack'),
      'slug?': type('string | null').describe('slug of the stack'),
      'url?': type('string | null').describe('url for the stack'),
    }),
  )
  .output(StackV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1StacksIdOrSlug = os
  .route({ method: 'DELETE', path: '/v1/stacks/{idOrSlug}', tags: ['stacks'] })
  .input(type({ idOrSlug: type('string').describe('id of the stack to delete') }))
  .output(StackV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StacksIdOrSlugConnections = os
  .route({ method: 'GET', path: '/v1/stacks/{idOrSlug}/connections', tags: ['stacks'] })
  .input(type({ idOrSlug: type('string').describe('id or slug of the stack') }))
  .output(StackConnectionsV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StacksIdOrSlugReadiness = os
  .route({ method: 'GET', path: '/v1/stacks/{idOrSlug}/readiness', tags: ['stacks'] })
  .input(type({ idOrSlug: type('string').describe('id of the stack to check readiness') }))
  .output(StackCheckReadinessV1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

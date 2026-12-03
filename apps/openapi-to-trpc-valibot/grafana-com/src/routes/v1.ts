import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Accesspolicies: t.procedure
    .input(
      v.object({
        region: v.string(),
        name: v.optional(v.string()),
        orgId: v.optional(v.pipe(v.number(), v.integer())),
        pageCursor: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        realmIdentifier: v.optional(v.string()),
        realmType: v.optional(v.string()),
        status: v.optional(v.string()),
      }),
    )
    .output(GetAccessPolicies200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Accesspolicies: t.procedure
    .input(
      v.object({
        region: v.string(),
        orgId: v.optional(v.pipe(v.number(), v.integer())),
        attributes: v.optional(PostAccessPoliciesRequestAttributesSchema),
        conditions: v.optional(PostAccessPoliciesRequestConditionsSchema),
        displayName: v.optional(v.string()),
        name: v.string(),
        realms: v.array(PostAccessPoliciesRequestRealmsInnerSchema),
        scopes: v.array(v.string()),
      }),
    )
    .output(AuthAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccesspoliciesConfig: t.procedure
    .input(
      v.object({
        region: v.string(),
        includeOrgMetadata: v.optional(v.boolean()),
        orgId: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AccessPoliciesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccesspoliciesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        region: v.string(),
        orgId: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AuthAccessPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccesspoliciesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        region: v.string(),
        orgId: v.optional(v.pipe(v.number(), v.integer())),
        attributes: v.optional(PostAccessPoliciesRequestAttributesSchema),
        conditions: v.optional(PostAccessPoliciesRequestConditionsSchema),
        displayName: v.optional(v.string()),
        realms: v.optional(v.array(PostAccessPoliciesRequestRealmsInnerSchema)),
        scopes: v.optional(v.array(v.string())),
        status: v.optional(v.string()),
      }),
    )
    .output(AuthAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccesspoliciesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        region: v.string(),
        orgId: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tokens: t.procedure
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
        includeExpired: v.optional(v.boolean()),
        name: v.optional(v.string()),
        orgId: v.optional(v.pipe(v.number(), v.integer())),
        pageCursor: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AccessPolicyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Tokens: t.procedure
    .input(
      v.object({
        region: v.string(),
        orgId: v.optional(v.pipe(v.number(), v.integer())),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TokensId: t.procedure
    .input(
      v.object({
        id: v.string(),
        region: v.string(),
        orgId: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AuthTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TokensId: t.procedure
    .input(
      v.object({
        id: v.string(),
        region: v.string(),
        orgId: v.optional(v.pipe(v.number(), v.integer())),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TokensId: t.procedure
    .input(
      v.object({
        id: v.string(),
        region: v.string(),
        orgId: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Stacks: t.procedure
    .input(
      v.object({
        org: v.pipe(v.string(), v.description('slug of the org to restrict the search to')),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            1n,
          ),
          v.description('page to retrieve'),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            10n,
          ),
          v.description('page size to retrieve'),
        ),
      }),
    )
    .output(PaginatedResponseStackV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Stacks: t.procedure
    .input(StackCreateRequestV1Schema)
    .output(StackV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StacksCheckUrl: t.procedure
    .input(StackCheckRequestV1Schema)
    .output(StackCheckV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StacksIdOrSlug: t.procedure
    .input(v.object({ idOrSlug: v.pipe(v.string(), v.description('id of the stack to get')) }))
    .output(StackV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StacksIdOrSlug: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1StacksIdOrSlug: t.procedure
    .input(v.object({ idOrSlug: v.pipe(v.string(), v.description('id of the stack to delete')) }))
    .output(StackV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StacksIdOrSlugConnections: t.procedure
    .input(v.object({ idOrSlug: v.pipe(v.string(), v.description('id or slug of the stack')) }))
    .output(StackConnectionsV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StacksIdOrSlugReadiness: t.procedure
    .input(
      v.object({
        idOrSlug: v.pipe(v.string(), v.description('id of the stack to check readiness')),
      }),
    )
    .output(StackCheckReadinessV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Accesspolicies: t.procedure
    .input(
      z.object({
        region: z.string(),
        name: z.string().exactOptional(),
        orgId: z.int().exactOptional(),
        pageCursor: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        realmIdentifier: z.string().exactOptional(),
        realmType: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(GetAccessPolicies200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Accesspolicies: t.procedure
    .input(
      z.object({
        region: z.string(),
        orgId: z.int().exactOptional(),
        attributes: PostAccessPoliciesRequestAttributesSchema.exactOptional(),
        conditions: PostAccessPoliciesRequestConditionsSchema.exactOptional(),
        displayName: z.string().exactOptional(),
        name: z.string(),
        realms: z.array(PostAccessPoliciesRequestRealmsInnerSchema),
        scopes: z.array(z.string()),
      }),
    )
    .output(AuthAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccesspoliciesConfig: t.procedure
    .input(
      z.object({
        region: z.string(),
        includeOrgMetadata: z.boolean().exactOptional(),
        orgId: z.int().exactOptional(),
      }),
    )
    .output(AccessPoliciesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccesspoliciesId: t.procedure
    .input(z.object({ id: z.string(), region: z.string(), orgId: z.int().exactOptional() }))
    .output(AuthAccessPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccesspoliciesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        region: z.string(),
        orgId: z.int().exactOptional(),
        attributes: PostAccessPoliciesRequestAttributesSchema.exactOptional(),
        conditions: PostAccessPoliciesRequestConditionsSchema.exactOptional(),
        displayName: z.string().exactOptional(),
        realms: z.array(PostAccessPoliciesRequestRealmsInnerSchema).exactOptional(),
        scopes: z.array(z.string()).exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(AuthAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccesspoliciesId: t.procedure
    .input(z.object({ id: z.string(), region: z.string(), orgId: z.int().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tokens: t.procedure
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
        includeExpired: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        orgId: z.int().exactOptional(),
        pageCursor: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
      }),
    )
    .output(AccessPolicyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Tokens: t.procedure
    .input(
      z.object({
        region: z.string(),
        orgId: z.int().exactOptional(),
        accessPolicyId: z.string(),
        displayName: z.string().exactOptional(),
        expiresAt: z.iso.datetime({ offset: true }).exactOptional(),
        name: z.string(),
      }),
    )
    .output(AuthTokenWithSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TokensId: t.procedure
    .input(z.object({ id: z.string(), region: z.string(), orgId: z.int().exactOptional() }))
    .output(AuthTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TokensId: t.procedure
    .input(
      z.object({
        id: z.string(),
        region: z.string(),
        orgId: z.int().exactOptional(),
        displayName: z.string().exactOptional(),
        expiresAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(AuthTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TokensId: t.procedure
    .input(z.object({ id: z.string(), region: z.string(), orgId: z.int().exactOptional() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Stacks: t.procedure
    .input(
      z.object({
        org: z.string().meta({ description: 'slug of the org to restrict the search to' }),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'page to retrieve' }),
        pageSize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .meta({ description: 'page size to retrieve' }),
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
    .input(z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to get' }) }))
    .output(StackV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StacksIdOrSlug: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1StacksIdOrSlug: t.procedure
    .input(z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to delete' }) }))
    .output(StackV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StacksIdOrSlugConnections: t.procedure
    .input(z.object({ idOrSlug: z.string().meta({ description: 'id or slug of the stack' }) }))
    .output(StackConnectionsV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StacksIdOrSlugReadiness: t.procedure
    .input(
      z.object({
        idOrSlug: z.string().meta({ description: 'id of the stack to check readiness' }),
      }),
    )
    .output(StackCheckReadinessV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.String,
          name: Schema.optionalKey(Schema.String),
          orgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageCursor: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          realmIdentifier: Schema.optionalKey(Schema.String),
          realmType: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAccessPolicies200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Accesspolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.String,
          orgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          attributes: Schema.optionalKey(PostAccessPoliciesRequestAttributesSchema),
          conditions: Schema.optionalKey(PostAccessPoliciesRequestConditionsSchema),
          displayName: Schema.optionalKey(Schema.String),
          name: Schema.String,
          realms: Schema.Array(PostAccessPoliciesRequestRealmsInnerSchema),
          scopes: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthAccessPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccesspoliciesConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.String,
          includeOrgMetadata: Schema.optionalKey(Schema.Boolean),
          orgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessPoliciesConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccesspoliciesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          region: Schema.String,
          orgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthAccessPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccesspoliciesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          region: Schema.String,
          orgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          attributes: Schema.optionalKey(PostAccessPoliciesRequestAttributesSchema),
          conditions: Schema.optionalKey(PostAccessPoliciesRequestConditionsSchema),
          displayName: Schema.optionalKey(Schema.String),
          realms: Schema.optionalKey(Schema.Array(PostAccessPoliciesRequestRealmsInnerSchema)),
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthAccessPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccesspoliciesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          region: Schema.String,
          orgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.String,
          accessPolicyId: Schema.optionalKey(Schema.String),
          accessPolicyIds: Schema.optionalKey(Schema.String),
          accessPolicyName: Schema.optionalKey(Schema.String),
          accessPolicyRealmIdentifier: Schema.optionalKey(Schema.String),
          accessPolicyRealmType: Schema.optionalKey(Schema.String),
          accessPolicyStatus: Schema.optionalKey(Schema.String),
          expiresAfter: Schema.optionalKey(Schema.String),
          expiresBefore: Schema.optionalKey(Schema.String),
          includeExpired: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          orgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageCursor: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessPolicyListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Tokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.String,
          orgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          accessPolicyId: Schema.String,
          displayName: Schema.optionalKey(Schema.String),
          expiresAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthTokenWithSecretSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          region: Schema.String,
          orgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          region: Schema.String,
          orgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          displayName: Schema.optionalKey(Schema.String),
          expiresAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          region: Schema.String,
          orgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Stacks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.String.annotate({ description: 'slug of the org to restrict the search to' }),
          page: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1n)))
            .annotate({ description: 'page to retrieve' }),
          pageSize: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10n)))
            .annotate({ description: 'page size to retrieve' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseStackV1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Stacks: t.procedure
    .input(Schema.toStandardSchemaV1(StackCreateRequestV1Schema))
    .output(Schema.toStandardSchemaV1(StackV1Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StacksCheckUrl: t.procedure
    .input(Schema.toStandardSchemaV1(StackCheckRequestV1Schema))
    .output(Schema.toStandardSchemaV1(StackCheckV1Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StacksIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrSlug: Schema.String.annotate({ description: 'id of the stack to get' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StackV1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StacksIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrSlug: Schema.String.annotate({ description: 'id of the stack to update' }),
          deleteProtection: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'protection active or not for the stack',
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'description of the stack' }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'labels to add to the stack',
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'of the stack' }),
          ),
          slug: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'slug of the stack' }),
          ),
          url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'url for the stack' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StackV1Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1StacksIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrSlug: Schema.String.annotate({ description: 'id of the stack to delete' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StackV1Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StacksIdOrSlugConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrSlug: Schema.String.annotate({ description: 'id or slug of the stack' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StackConnectionsV1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StacksIdOrSlugReadiness: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrSlug: Schema.String.annotate({ description: 'id of the stack to check readiness' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StackCheckReadinessV1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

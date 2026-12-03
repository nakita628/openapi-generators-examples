import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  OrganizationSchema,
  OrganizationsSchema,
  PostOrganizationRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  SecretKeysResponseSchema,
  SecretsSchema,
} from '../components'

const t = initTRPC.create()

export const orgsRouter = t.router({
  getOrgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          descending: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          userID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgs: t.procedure
    .input(Schema.toStandardSchemaV1(PostOrganizationRequestSchema))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'New description to set on the organization' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'New name to set on the organization' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceMembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgIDMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgIDMembersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, orgID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDOwners: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceOwnersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgIDOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceOwnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgsOrgIDOwnersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, orgID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgsOrgIDSecrets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String })))
    .output(Schema.toStandardSchemaV1(SecretKeysResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgsOrgIDSecrets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String, body: SecretsSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrgsOrgIDSecretsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
          secrets: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

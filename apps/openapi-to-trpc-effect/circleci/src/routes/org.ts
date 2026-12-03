import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClaimResponseSchema, JSONDurationSchema } from '../components'

const t = initTRPC.create()

export const orgRouter = t.router({
  getOrgOrgIDOidcCustomClaims: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(ClaimResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIDOidcCustomClaims: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ orgID: Schema.String.check(Schema.isUUID()), claims: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClaimResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgOrgIDOidcCustomClaims: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String.check(Schema.isUUID()),
          audience: Schema.optionalKey(Schema.Array(Schema.String)),
          ttl: Schema.optionalKey(JSONDurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClaimResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrgOrgIDProjectProjectIDOidcCustomClaims: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String.check(Schema.isUUID()),
          projectID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClaimResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrgOrgIDProjectProjectIDOidcCustomClaims: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String.check(Schema.isUUID()),
          projectID: Schema.String.check(Schema.isUUID()),
          claims: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClaimResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrgOrgIDProjectProjectIDOidcCustomClaims: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String.check(Schema.isUUID()),
          projectID: Schema.String.check(Schema.isUUID()),
          audience: Schema.optionalKey(Schema.Array(Schema.String)),
          ttl: Schema.optionalKey(JSONDurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClaimResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

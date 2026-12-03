import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListOAuthGrantsResponseSchema, RevokeOAuthGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauthGrants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOAuthGrantsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauthGrantsOauthGrantId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ oauth_grant_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RevokeOAuthGrantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

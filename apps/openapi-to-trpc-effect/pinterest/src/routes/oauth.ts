import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConversionAccessTokenSchema, OauthAccessTokenSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthConversionToken: t.procedure
    .output(Schema.toStandardSchemaV1(ConversionAccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthToken: t.procedure
    .output(Schema.toStandardSchemaV1(OauthAccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthTokenRevoke: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

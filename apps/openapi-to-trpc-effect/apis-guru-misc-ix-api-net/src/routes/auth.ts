import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthTokenRequestSchema, AuthTokenSchema, RefreshTokenRequestSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(RefreshTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthToken: t.procedure
    .input(Schema.toStandardSchemaV1(AuthTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

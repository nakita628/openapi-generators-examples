import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccessTokenRequestSchema, AccessTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const generateNewTokenRouter = t.router({
  postGenerateNewToken: t.procedure
    .input(Schema.toStandardSchemaV1(AccessTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(AccessTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

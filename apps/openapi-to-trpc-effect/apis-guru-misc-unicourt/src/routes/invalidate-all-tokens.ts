import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccessTokenRequestSchema, SuccessSchema } from '../components'

const t = initTRPC.create()

export const invalidateAllTokensRouter = t.router({
  putInvalidateAllTokens: t.procedure
    .input(Schema.toStandardSchemaV1(AccessTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

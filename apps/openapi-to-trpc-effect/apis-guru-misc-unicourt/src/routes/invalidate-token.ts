import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InvalidateAccessTokenRequestSchema, SuccessSchema } from '../components'

const t = initTRPC.create()

export const invalidateTokenRouter = t.router({
  putInvalidateToken: t.procedure
    .input(Schema.toStandardSchemaV1(InvalidateAccessTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

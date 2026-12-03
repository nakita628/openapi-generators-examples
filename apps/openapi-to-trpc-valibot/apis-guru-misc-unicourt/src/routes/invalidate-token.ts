import { initTRPC, TRPCError } from '@trpc/server'
import { InvalidateAccessTokenRequestSchema, SuccessSchema } from '../components'

const t = initTRPC.create()

export const invalidateTokenRouter = t.router({
  putInvalidateToken: t.procedure
    .input(InvalidateAccessTokenRequestSchema)
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

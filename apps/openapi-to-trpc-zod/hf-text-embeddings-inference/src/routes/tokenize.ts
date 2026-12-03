import { initTRPC, TRPCError } from '@trpc/server'
import { TokenizeRequestSchema, TokenizeResponseSchema } from '../components'

const t = initTRPC.create()

export const tokenizeRouter = t.router({
  postTokenize: t.procedure
    .input(TokenizeRequestSchema)
    .output(TokenizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

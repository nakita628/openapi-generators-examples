import { initTRPC, TRPCError } from '@trpc/server'
import { GenerateRequestSchema, TokenizeResponseSchema } from '../components'

const t = initTRPC.create()

export const tokenizeRouter = t.router({
  postTokenize: t.procedure
    .input(GenerateRequestSchema)
    .output(TokenizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

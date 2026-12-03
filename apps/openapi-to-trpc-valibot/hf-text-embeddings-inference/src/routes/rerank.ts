import { initTRPC, TRPCError } from '@trpc/server'
import { RerankRequestSchema, RerankResponseSchema } from '../components'

const t = initTRPC.create()

export const rerankRouter = t.router({
  postRerank: t.procedure
    .input(RerankRequestSchema)
    .output(RerankResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

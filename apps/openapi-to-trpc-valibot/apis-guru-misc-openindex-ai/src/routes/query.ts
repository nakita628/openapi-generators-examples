import { initTRPC, TRPCError } from '@trpc/server'
import { QueryRequestSchema, QueryResponseSchema } from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  postQuery: t.procedure
    .input(QueryRequestSchema)
    .output(QueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

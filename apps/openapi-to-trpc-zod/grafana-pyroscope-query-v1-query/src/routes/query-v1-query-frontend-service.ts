import { initTRPC, TRPCError } from '@trpc/server'
import { QueryV1QueryRequestSchema, QueryV1QueryResponseSchema } from '../components'

const t = initTRPC.create()

export const queryV1QueryFrontendServiceRouter = t.router({
  postQueryV1QueryFrontendServiceQuery: t.procedure
    .input(QueryV1QueryRequestSchema)
    .output(QueryV1QueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

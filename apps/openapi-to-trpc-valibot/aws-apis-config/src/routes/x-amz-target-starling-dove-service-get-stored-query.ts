import { initTRPC, TRPCError } from '@trpc/server'
import { GetStoredQueryRequestSchema, GetStoredQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetStoredQueryRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetStoredQuery: t.procedure
    .input(GetStoredQueryRequestSchema)
    .output(GetStoredQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

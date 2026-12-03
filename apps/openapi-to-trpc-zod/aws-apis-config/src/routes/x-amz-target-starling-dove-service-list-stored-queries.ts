import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListStoredQueriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceListStoredQueriesRouter = t.router({
  postXAmzTargetStarlingDoveServiceListStoredQueries: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListStoredQueriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

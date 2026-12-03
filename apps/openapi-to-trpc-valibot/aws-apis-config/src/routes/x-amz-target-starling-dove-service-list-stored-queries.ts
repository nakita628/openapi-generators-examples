import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListStoredQueriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceListStoredQueriesRouter = t.router({
  postXAmzTargetStarlingDoveServiceListStoredQueries: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListStoredQueriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

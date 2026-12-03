import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListScheduledQueriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListScheduledQueriesRouter = t.router({
  postXAmzTargetTimestream20181101ListScheduledQueries: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListScheduledQueriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

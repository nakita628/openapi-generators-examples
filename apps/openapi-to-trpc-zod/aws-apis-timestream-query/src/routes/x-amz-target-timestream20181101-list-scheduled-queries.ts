import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListScheduledQueriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListScheduledQueriesRouter = t.router({
  postXAmzTargetTimestream20181101ListScheduledQueries: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListScheduledQueriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

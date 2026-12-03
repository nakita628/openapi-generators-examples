import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListCallAnalyticsCategoriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListCallAnalyticsCategoriesRouter = t.router({
  postXAmzTargetTranscribeListCallAnalyticsCategories: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListCallAnalyticsCategoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

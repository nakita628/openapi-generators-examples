import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListCallAnalyticsCategoriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListCallAnalyticsCategoriesRouter = t.router({
  postXAmzTargetTranscribeListCallAnalyticsCategories: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListCallAnalyticsCategoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

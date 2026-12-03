import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListDatasetGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastListDatasetGroupsRouter = t.router({
  postXAmzTargetAmazonForecastListDatasetGroups: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListDatasetGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

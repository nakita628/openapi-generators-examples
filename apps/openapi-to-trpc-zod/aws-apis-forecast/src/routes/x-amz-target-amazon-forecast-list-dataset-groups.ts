import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListDatasetGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastListDatasetGroupsRouter = t.router({
  postXAmzTargetAmazonForecastListDatasetGroups: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListDatasetGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

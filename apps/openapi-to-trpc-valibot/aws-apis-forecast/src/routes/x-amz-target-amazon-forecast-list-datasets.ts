import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListDatasetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastListDatasetsRouter = t.router({
  postXAmzTargetAmazonForecastListDatasets: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListDatasetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

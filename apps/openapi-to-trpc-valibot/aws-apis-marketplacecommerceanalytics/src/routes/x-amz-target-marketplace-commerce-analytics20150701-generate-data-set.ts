import { initTRPC, TRPCError } from '@trpc/server'
import { GenerateDataSetRequestSchema, GenerateDataSetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetRouter = t.router({
  postXAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSet: t.procedure
    .input(GenerateDataSetRequestSchema)
    .output(GenerateDataSetResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

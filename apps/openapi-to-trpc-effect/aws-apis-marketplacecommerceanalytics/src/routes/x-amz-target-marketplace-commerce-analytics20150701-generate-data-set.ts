import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenerateDataSetRequestSchema, GenerateDataSetResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetRouter = t.router({
  postXAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSet: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateDataSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GenerateDataSetResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteMetricAttributionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteMetricAttributionRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteMetricAttribution: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMetricAttributionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateMetricAttributionRequestSchema,
  UpdateMetricAttributionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeUpdateMetricAttributionRouter = t.router({
  postXAmzTargetAmazonPersonalizeUpdateMetricAttribution: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateMetricAttributionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateMetricAttributionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

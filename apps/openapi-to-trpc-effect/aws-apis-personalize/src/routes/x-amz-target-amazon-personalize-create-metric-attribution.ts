import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateMetricAttributionRequestSchema,
  CreateMetricAttributionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateMetricAttributionRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateMetricAttribution: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMetricAttributionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateMetricAttributionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

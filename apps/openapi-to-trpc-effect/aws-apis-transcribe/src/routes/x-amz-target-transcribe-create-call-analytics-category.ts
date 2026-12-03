import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCallAnalyticsCategoryRequestSchema,
  CreateCallAnalyticsCategoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeCreateCallAnalyticsCategoryRouter = t.router({
  postXAmzTargetTranscribeCreateCallAnalyticsCategory: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCallAnalyticsCategoryRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCallAnalyticsCategoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

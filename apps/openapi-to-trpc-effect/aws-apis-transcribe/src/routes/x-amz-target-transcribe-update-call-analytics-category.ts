import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateCallAnalyticsCategoryRequestSchema,
  UpdateCallAnalyticsCategoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeUpdateCallAnalyticsCategoryRouter = t.router({
  postXAmzTargetTranscribeUpdateCallAnalyticsCategory: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCallAnalyticsCategoryRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateCallAnalyticsCategoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

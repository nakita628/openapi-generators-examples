import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetCallAnalyticsCategoryRequestSchema,
  GetCallAnalyticsCategoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeGetCallAnalyticsCategoryRouter = t.router({
  postXAmzTargetTranscribeGetCallAnalyticsCategory: t.procedure
    .input(Schema.toStandardSchemaV1(GetCallAnalyticsCategoryRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCallAnalyticsCategoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

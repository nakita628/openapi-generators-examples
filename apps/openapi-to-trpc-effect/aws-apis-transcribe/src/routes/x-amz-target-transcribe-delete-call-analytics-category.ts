import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteCallAnalyticsCategoryRequestSchema,
  DeleteCallAnalyticsCategoryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteCallAnalyticsCategoryRouter = t.router({
  postXAmzTargetTranscribeDeleteCallAnalyticsCategory: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCallAnalyticsCategoryRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteCallAnalyticsCategoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

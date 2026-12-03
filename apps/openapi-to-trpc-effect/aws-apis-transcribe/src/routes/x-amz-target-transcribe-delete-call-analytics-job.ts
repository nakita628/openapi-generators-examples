import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteCallAnalyticsJobRequestSchema,
  DeleteCallAnalyticsJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteCallAnalyticsJobRouter = t.router({
  postXAmzTargetTranscribeDeleteCallAnalyticsJob: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCallAnalyticsJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteCallAnalyticsJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

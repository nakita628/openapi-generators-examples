import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCallAnalyticsJobRequestSchema, GetCallAnalyticsJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeGetCallAnalyticsJobRouter = t.router({
  postXAmzTargetTranscribeGetCallAnalyticsJob: t.procedure
    .input(Schema.toStandardSchemaV1(GetCallAnalyticsJobRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCallAnalyticsJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

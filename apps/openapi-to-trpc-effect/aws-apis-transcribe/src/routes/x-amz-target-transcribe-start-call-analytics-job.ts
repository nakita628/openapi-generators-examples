import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartCallAnalyticsJobRequestSchema,
  StartCallAnalyticsJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeStartCallAnalyticsJobRouter = t.router({
  postXAmzTargetTranscribeStartCallAnalyticsJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartCallAnalyticsJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartCallAnalyticsJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

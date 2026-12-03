import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetJobRunRequestSchema, GetJobRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetJobRunRouter = t.router({
  postXAmzTargetAWSGlueGetJobRun: t.procedure
    .input(Schema.toStandardSchemaV1(GetJobRunRequestSchema))
    .output(Schema.toStandardSchemaV1(GetJobRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

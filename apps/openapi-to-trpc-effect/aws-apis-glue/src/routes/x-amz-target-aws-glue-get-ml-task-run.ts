import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetMLTaskRunRequestSchema, GetMLTaskRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetMLTaskRunRouter = t.router({
  postXAmzTargetAWSGlueGetMLTaskRun: t.procedure
    .input(Schema.toStandardSchemaV1(GetMLTaskRunRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMLTaskRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

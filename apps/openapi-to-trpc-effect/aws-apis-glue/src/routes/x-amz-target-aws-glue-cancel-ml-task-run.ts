import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelMLTaskRunRequestSchema, CancelMLTaskRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCancelMLTaskRunRouter = t.router({
  postXAmzTargetAWSGlueCancelMLTaskRun: t.procedure
    .input(Schema.toStandardSchemaV1(CancelMLTaskRunRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelMLTaskRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

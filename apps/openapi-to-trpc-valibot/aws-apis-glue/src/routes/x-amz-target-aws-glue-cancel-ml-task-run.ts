import { initTRPC, TRPCError } from '@trpc/server'
import { CancelMLTaskRunRequestSchema, CancelMLTaskRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCancelMLTaskRunRouter = t.router({
  postXAmzTargetAWSGlueCancelMLTaskRun: t.procedure
    .input(CancelMLTaskRunRequestSchema)
    .output(CancelMLTaskRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

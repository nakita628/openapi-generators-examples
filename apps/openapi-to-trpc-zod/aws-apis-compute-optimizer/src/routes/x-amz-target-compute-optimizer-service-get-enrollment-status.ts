import { initTRPC, TRPCError } from '@trpc/server'
import { GetEnrollmentStatusRequestSchema, GetEnrollmentStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetEnrollmentStatusRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetEnrollmentStatus: t.procedure
    .input(GetEnrollmentStatusRequestSchema)
    .output(GetEnrollmentStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

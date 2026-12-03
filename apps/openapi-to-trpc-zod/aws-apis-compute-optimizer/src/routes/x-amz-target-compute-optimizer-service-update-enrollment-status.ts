import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateEnrollmentStatusRequestSchema,
  UpdateEnrollmentStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusRouter = t.router({
  postXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatus: t.procedure
    .input(UpdateEnrollmentStatusRequestSchema)
    .output(UpdateEnrollmentStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

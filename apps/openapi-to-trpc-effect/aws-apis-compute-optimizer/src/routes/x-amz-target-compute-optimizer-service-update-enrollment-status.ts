import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateEnrollmentStatusRequestSchema,
  UpdateEnrollmentStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusRouter = t.router({
  postXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatus: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEnrollmentStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateEnrollmentStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

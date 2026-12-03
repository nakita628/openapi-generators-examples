import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetEnrollmentStatusRequestSchema, GetEnrollmentStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetEnrollmentStatusRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetEnrollmentStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetEnrollmentStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(GetEnrollmentStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

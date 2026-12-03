import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopPHIDetectionJobRequestSchema, StopPHIDetectionJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StopPHIDetectionJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StopPHIDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopPHIDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopPHIDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

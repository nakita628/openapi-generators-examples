import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartPHIDetectionJobRequestSchema,
  StartPHIDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StartPHIDetectionJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StartPHIDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartPHIDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartPHIDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

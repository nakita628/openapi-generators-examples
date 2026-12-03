import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartPHIDetectionJobRequestSchema,
  StartPHIDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StartPHIDetectionJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StartPHIDetectionJob: t.procedure
    .input(StartPHIDetectionJobRequestSchema)
    .output(StartPHIDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

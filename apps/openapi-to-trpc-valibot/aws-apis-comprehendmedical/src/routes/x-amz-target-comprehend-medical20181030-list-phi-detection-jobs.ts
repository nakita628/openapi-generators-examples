import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListPHIDetectionJobsRequestSchema,
  ListPHIDetectionJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030ListPHIDetectionJobsRouter = t.router({
  postXAmzTargetComprehendMedical20181030ListPHIDetectionJobs: t.procedure
    .input(ListPHIDetectionJobsRequestSchema)
    .output(ListPHIDetectionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribePHIDetectionJobRequestSchema,
  DescribePHIDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DescribePHIDetectionJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030DescribePHIDetectionJob: t.procedure
    .input(DescribePHIDetectionJobRequestSchema)
    .output(DescribePHIDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

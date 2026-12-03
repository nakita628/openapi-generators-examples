import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribePiiEntitiesDetectionJobRequestSchema,
  DescribePiiEntitiesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribePiiEntitiesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribePiiEntitiesDetectionJob: t.procedure
    .input(DescribePiiEntitiesDetectionJobRequestSchema)
    .output(DescribePiiEntitiesDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

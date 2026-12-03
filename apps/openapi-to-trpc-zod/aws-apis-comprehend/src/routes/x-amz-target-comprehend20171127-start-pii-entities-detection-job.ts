import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartPiiEntitiesDetectionJobRequestSchema,
  StartPiiEntitiesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartPiiEntitiesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartPiiEntitiesDetectionJob: t.procedure
    .input(StartPiiEntitiesDetectionJobRequestSchema)
    .output(StartPiiEntitiesDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

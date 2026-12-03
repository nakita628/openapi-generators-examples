import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopEventsDetectionJobRequestSchema,
  StopEventsDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopEventsDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StopEventsDetectionJob: t.procedure
    .input(StopEventsDetectionJobRequestSchema)
    .output(StopEventsDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

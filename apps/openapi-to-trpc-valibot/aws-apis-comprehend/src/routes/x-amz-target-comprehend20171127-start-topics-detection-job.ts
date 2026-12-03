import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartTopicsDetectionJobRequestSchema,
  StartTopicsDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartTopicsDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartTopicsDetectionJob: t.procedure
    .input(StartTopicsDetectionJobRequestSchema)
    .output(StartTopicsDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

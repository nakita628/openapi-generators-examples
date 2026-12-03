import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopDominantLanguageDetectionJobRequestSchema,
  StopDominantLanguageDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopDominantLanguageDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StopDominantLanguageDetectionJob: t.procedure
    .input(StopDominantLanguageDetectionJobRequestSchema)
    .output(StopDominantLanguageDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

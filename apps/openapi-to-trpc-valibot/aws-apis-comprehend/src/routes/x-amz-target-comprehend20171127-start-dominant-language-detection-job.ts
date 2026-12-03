import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartDominantLanguageDetectionJobRequestSchema,
  StartDominantLanguageDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartDominantLanguageDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartDominantLanguageDetectionJob: t.procedure
    .input(StartDominantLanguageDetectionJobRequestSchema)
    .output(StartDominantLanguageDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

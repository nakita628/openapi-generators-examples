import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDominantLanguageDetectionJobRequestSchema,
  DescribeDominantLanguageDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeDominantLanguageDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeDominantLanguageDetectionJob: t.procedure
    .input(DescribeDominantLanguageDetectionJobRequestSchema)
    .output(DescribeDominantLanguageDetectionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

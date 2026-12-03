import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListRxNormInferenceJobsRequestSchema,
  ListRxNormInferenceJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030ListRxNormInferenceJobsRouter = t.router({
  postXAmzTargetComprehendMedical20181030ListRxNormInferenceJobs: t.procedure
    .input(ListRxNormInferenceJobsRequestSchema)
    .output(ListRxNormInferenceJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

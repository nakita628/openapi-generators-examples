import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListICD10CMInferenceJobsRequestSchema,
  ListICD10CMInferenceJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsRouter = t.router({
  postXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobs: t.procedure
    .input(ListICD10CMInferenceJobsRequestSchema)
    .output(ListICD10CMInferenceJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

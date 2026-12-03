import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopICD10CMInferenceJobRequestSchema,
  StopICD10CMInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StopICD10CMInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StopICD10CMInferenceJob: t.procedure
    .input(StopICD10CMInferenceJobRequestSchema)
    .output(StopICD10CMInferenceJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

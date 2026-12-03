import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartRxNormInferenceJobRequestSchema,
  StartRxNormInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StartRxNormInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StartRxNormInferenceJob: t.procedure
    .input(StartRxNormInferenceJobRequestSchema)
    .output(StartRxNormInferenceJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

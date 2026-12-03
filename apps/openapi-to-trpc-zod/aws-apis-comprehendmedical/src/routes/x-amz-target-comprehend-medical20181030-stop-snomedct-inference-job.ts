import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopSNOMEDCTInferenceJobRequestSchema,
  StopSNOMEDCTInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJob: t.procedure
    .input(StopSNOMEDCTInferenceJobRequestSchema)
    .output(StopSNOMEDCTInferenceJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

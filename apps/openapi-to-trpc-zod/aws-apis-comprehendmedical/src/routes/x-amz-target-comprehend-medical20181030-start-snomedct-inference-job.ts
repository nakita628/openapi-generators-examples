import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartSNOMEDCTInferenceJobRequestSchema,
  StartSNOMEDCTInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJob: t.procedure
    .input(StartSNOMEDCTInferenceJobRequestSchema)
    .output(StartSNOMEDCTInferenceJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

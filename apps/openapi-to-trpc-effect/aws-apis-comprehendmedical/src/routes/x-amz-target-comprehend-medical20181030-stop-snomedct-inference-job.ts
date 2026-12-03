import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopSNOMEDCTInferenceJobRequestSchema,
  StopSNOMEDCTInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StopSNOMEDCTInferenceJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopSNOMEDCTInferenceJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopSNOMEDCTInferenceJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

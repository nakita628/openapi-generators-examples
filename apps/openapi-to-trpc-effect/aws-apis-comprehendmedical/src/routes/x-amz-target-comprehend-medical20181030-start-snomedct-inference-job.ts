import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartSNOMEDCTInferenceJobRequestSchema,
  StartSNOMEDCTInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StartSNOMEDCTInferenceJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartSNOMEDCTInferenceJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartSNOMEDCTInferenceJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

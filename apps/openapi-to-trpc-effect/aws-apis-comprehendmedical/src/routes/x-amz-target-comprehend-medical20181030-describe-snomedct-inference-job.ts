import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeSNOMEDCTInferenceJobRequestSchema,
  DescribeSNOMEDCTInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030DescribeSNOMEDCTInferenceJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSNOMEDCTInferenceJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeSNOMEDCTInferenceJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

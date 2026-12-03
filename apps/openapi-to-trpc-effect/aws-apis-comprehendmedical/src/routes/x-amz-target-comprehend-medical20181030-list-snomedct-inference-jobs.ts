import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListSNOMEDCTInferenceJobsRequestSchema,
  ListSNOMEDCTInferenceJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobsRouter = t.router({
  postXAmzTargetComprehendMedical20181030ListSNOMEDCTInferenceJobs: t.procedure
    .input(Schema.toStandardSchemaV1(ListSNOMEDCTInferenceJobsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListSNOMEDCTInferenceJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

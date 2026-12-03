import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartRxNormInferenceJobRequestSchema,
  StartRxNormInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StartRxNormInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StartRxNormInferenceJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartRxNormInferenceJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartRxNormInferenceJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

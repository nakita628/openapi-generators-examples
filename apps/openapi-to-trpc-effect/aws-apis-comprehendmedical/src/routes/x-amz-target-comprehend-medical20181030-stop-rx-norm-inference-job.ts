import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopRxNormInferenceJobRequestSchema,
  StopRxNormInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StopRxNormInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StopRxNormInferenceJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopRxNormInferenceJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopRxNormInferenceJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

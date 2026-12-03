import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopICD10CMInferenceJobRequestSchema,
  StopICD10CMInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StopICD10CMInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StopICD10CMInferenceJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopICD10CMInferenceJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopICD10CMInferenceJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

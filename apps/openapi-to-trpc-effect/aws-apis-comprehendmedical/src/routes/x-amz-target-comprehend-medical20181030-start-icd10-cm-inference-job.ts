import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartICD10CMInferenceJobRequestSchema,
  StartICD10CMInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StartICD10CMInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StartICD10CMInferenceJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartICD10CMInferenceJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartICD10CMInferenceJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

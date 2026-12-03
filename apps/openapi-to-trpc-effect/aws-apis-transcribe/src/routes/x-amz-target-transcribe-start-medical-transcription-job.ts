import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartMedicalTranscriptionJobRequestSchema,
  StartMedicalTranscriptionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeStartMedicalTranscriptionJobRouter = t.router({
  postXAmzTargetTranscribeStartMedicalTranscriptionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartMedicalTranscriptionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartMedicalTranscriptionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetMedicalTranscriptionJobRequestSchema,
  GetMedicalTranscriptionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeGetMedicalTranscriptionJobRouter = t.router({
  postXAmzTargetTranscribeGetMedicalTranscriptionJob: t.procedure
    .input(Schema.toStandardSchemaV1(GetMedicalTranscriptionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMedicalTranscriptionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

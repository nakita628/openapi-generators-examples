import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteMedicalTranscriptionJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteMedicalTranscriptionJobRouter = t.router({
  postXAmzTargetTranscribeDeleteMedicalTranscriptionJob: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMedicalTranscriptionJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

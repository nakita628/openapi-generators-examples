import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteMedicalTranscriptionJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteMedicalTranscriptionJobRouter = t.router({
  postXAmzTargetTranscribeDeleteMedicalTranscriptionJob: t.procedure
    .input(DeleteMedicalTranscriptionJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

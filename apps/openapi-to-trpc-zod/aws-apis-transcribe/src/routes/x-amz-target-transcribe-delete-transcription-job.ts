import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTranscriptionJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteTranscriptionJobRouter = t.router({
  postXAmzTargetTranscribeDeleteTranscriptionJob: t.procedure
    .input(DeleteTranscriptionJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

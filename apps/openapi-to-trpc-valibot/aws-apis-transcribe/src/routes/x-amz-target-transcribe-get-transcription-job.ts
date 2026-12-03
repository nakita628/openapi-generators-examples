import { initTRPC, TRPCError } from '@trpc/server'
import { GetTranscriptionJobRequestSchema, GetTranscriptionJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeGetTranscriptionJobRouter = t.router({
  postXAmzTargetTranscribeGetTranscriptionJob: t.procedure
    .input(GetTranscriptionJobRequestSchema)
    .output(GetTranscriptionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

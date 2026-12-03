import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartTranscriptionJobRequestSchema,
  StartTranscriptionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeStartTranscriptionJobRouter = t.router({
  postXAmzTargetTranscribeStartTranscriptionJob: t.procedure
    .input(StartTranscriptionJobRequestSchema)
    .output(StartTranscriptionJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTranscriptionJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeDeleteTranscriptionJobRouter = t.router({
  postXAmzTargetTranscribeDeleteTranscriptionJob: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTranscriptionJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

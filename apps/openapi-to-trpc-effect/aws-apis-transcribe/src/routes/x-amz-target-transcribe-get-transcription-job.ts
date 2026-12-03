import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTranscriptionJobRequestSchema, GetTranscriptionJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeGetTranscriptionJobRouter = t.router({
  postXAmzTargetTranscribeGetTranscriptionJob: t.procedure
    .input(Schema.toStandardSchemaV1(GetTranscriptionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTranscriptionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

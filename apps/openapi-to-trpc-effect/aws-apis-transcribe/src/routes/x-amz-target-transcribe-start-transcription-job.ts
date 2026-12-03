import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartTranscriptionJobRequestSchema,
  StartTranscriptionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeStartTranscriptionJobRouter = t.router({
  postXAmzTargetTranscribeStartTranscriptionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartTranscriptionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartTranscriptionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

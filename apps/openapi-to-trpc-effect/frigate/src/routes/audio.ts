import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AudioTranscriptionBodySchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const audioRouter = t.router({
  putAudioTranscribe: t.procedure
    .input(Schema.toStandardSchemaV1(AudioTranscriptionBodySchema))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

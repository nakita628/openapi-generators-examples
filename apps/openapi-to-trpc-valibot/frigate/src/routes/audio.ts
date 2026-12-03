import { initTRPC, TRPCError } from '@trpc/server'
import { AudioTranscriptionBodySchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const audioRouter = t.router({
  putAudioTranscribe: t.procedure
    .input(AudioTranscriptionBodySchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

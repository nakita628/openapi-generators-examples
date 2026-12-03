import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FrameAudioQuerySchema, NoteSchema } from '../components'

const t = initTRPC.create()

export const singFrameAudioQueryRouter = t.router({
  postSingFrameAudioQuery: t.procedure
    .input(
      z.object({
        speaker: z.int(),
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
        notes: z.array(NoteSchema).meta({ description: '音符のリスト' }),
      }),
    )
    .output(FrameAudioQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

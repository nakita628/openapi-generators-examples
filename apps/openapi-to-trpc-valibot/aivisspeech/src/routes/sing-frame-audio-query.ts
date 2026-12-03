import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FrameAudioQuerySchema, NoteSchema } from '../components'

const t = initTRPC.create()

export const singFrameAudioQueryRouter = t.router({
  postSingFrameAudioQuery: t.procedure
    .input(
      v.object({
        speaker: v.pipe(v.number(), v.integer()),
        core_version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            ),
          ),
        ),
        notes: v.pipe(v.array(NoteSchema), v.description('音符のリスト')),
      }),
    )
    .output(FrameAudioQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

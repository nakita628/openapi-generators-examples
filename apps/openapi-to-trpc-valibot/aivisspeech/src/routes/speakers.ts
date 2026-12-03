import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SpeakerSchema } from '../components'

const t = initTRPC.create()

export const speakersRouter = t.router({
  getSpeakers: t.procedure
    .input(
      v.partial(
        v.object({
          core_version: v.pipe(
            v.string(),
            v.description(
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            ),
          ),
        }),
      ),
    )
    .output(v.array(SpeakerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

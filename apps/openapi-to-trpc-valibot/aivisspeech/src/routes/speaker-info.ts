import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SpeakerInfoSchema } from '../components'

const t = initTRPC.create()

export const speakerInfoRouter = t.router({
  getSpeakerInfo: t.procedure
    .input(
      v.object({
        speaker_uuid: v.string(),
        resource_format: v.optional(v.picklist(['base64', 'url']), 'base64'),
        core_version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            ),
          ),
        ),
      }),
    )
    .output(SpeakerInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

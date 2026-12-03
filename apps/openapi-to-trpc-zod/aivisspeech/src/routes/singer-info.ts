import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SpeakerInfoSchema } from '../components'

const t = initTRPC.create()

export const singerInfoRouter = t.router({
  getSingerInfo: t.procedure
    .input(
      z.object({
        speaker_uuid: z.string(),
        resource_format: z.enum(['base64', 'url']).default('base64').exactOptional(),
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
      }),
    )
    .output(SpeakerInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

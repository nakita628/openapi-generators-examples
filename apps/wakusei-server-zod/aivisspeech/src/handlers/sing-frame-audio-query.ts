import { os } from '@orpc/server'
import * as z from 'zod'
import { FrameAudioQuerySchema, NoteSchema } from '../components'

export const postSingFrameAudioQuery = os
  .route({
    method: 'POST',
    path: '/sing_frame_audio_query',
    tags: ['クエリ作成'],
    summary:
      'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      speaker: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

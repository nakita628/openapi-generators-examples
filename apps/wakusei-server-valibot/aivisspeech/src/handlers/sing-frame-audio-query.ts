import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      speaker: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

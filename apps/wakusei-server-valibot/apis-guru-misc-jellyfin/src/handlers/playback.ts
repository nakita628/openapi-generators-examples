import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPlaybackBitrateTest = os
  .route({
    method: 'GET',
    path: '/Playback/BitrateTest',
    tags: ['MediaInfo'],
    summary: 'Tests the network with a request with the size of the bitrate.',
    successDescription: 'Test buffer returned.',
  })
  .input(
    v.object({
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '102400',
          ),
          v.description('The bitrate. Defaults to 102400.'),
          v.metadata({ default: 102400 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

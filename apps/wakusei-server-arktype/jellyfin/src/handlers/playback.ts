import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPlaybackBitrateTest = os
  .route({
    method: 'GET',
    path: '/Playback/BitrateTest',
    tags: ['MediaInfo'],
    summary: 'Tests the network with a request with the size of the bitrate.',
    successDescription: 'Test buffer returned.',
  })
  .input(
    type({
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000000',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

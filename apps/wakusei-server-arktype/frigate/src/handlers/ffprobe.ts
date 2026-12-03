import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFfprobe = os
  .route({
    method: 'GET',
    path: '/ffprobe',
    tags: ['Camera'],
    summary: 'Ffprobe',
    description: '**Access:** Admin role required.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'paths?': type('string'),
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFfprobeSnapshot = os
  .route({
    method: 'GET',
    path: '/ffprobe/snapshot',
    tags: ['Camera'],
    summary: 'Ffprobe Snapshot',
    description:
      '**Access:** Admin role required.\n\nGet a snapshot from a stream URL using ffmpeg.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'url?': type('string'),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

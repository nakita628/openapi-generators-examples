import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      paths: z.string().default('').exactOptional(),
      detailed: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.any())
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
    z.object({
      url: z.string().default('').exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

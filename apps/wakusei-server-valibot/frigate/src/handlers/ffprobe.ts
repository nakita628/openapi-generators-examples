import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      paths: v.optional(v.optional(v.string(), '')),
      detailed: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      url: v.optional(v.optional(v.string(), '')),
      timeout: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

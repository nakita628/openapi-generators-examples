import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAssetsId = os
  .route({
    method: 'GET',
    path: '/assets/{id}',
    tags: ['Assets'],
    summary: 'Get an Asset',
    description: 'Image typed files can be dynamically resized and transformed to fit any need.',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      id: v.string(),
      key: v.optional(v.string()),
      transforms: v.optional(v.string()),
      download: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

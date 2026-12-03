import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCustomFiles = os
  .route({
    method: 'POST',
    path: '/custom_files',
    tags: ['PDF'],
    summary: 'Create a new custom file from a cached presign upload',
    successStatus: 201,
    successDescription: 'returns the custom file',
  })
  .input(
    v.pipe(
      v.strictObject({ cache_id: v.pipe(v.string(), v.minCodePoints(1)) }),
      v.metadata({ examples: [{ cache_id: '00000000000000001.pdf' }] }),
    ),
  )
  .output(
    v.object({
      custom_file: v.strictObject({ id: v.string(), url: v.string() }),
      errors: v.optional(v.array(v.string())),
      status: v.picklist(['success', 'error']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'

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
    z
      .strictObject({ cache_id: z.string().min(1) })
      .meta({ examples: [{ cache_id: '00000000000000001.pdf' }] }),
  )
  .output(
    z.object({
      custom_file: z.strictObject({ id: z.string(), url: z.string() }),
      errors: z.array(z.string()).exactOptional(),
      status: z.enum(['success', 'error']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

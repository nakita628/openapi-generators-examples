import { os } from '@orpc/server'
import * as z from 'zod'

export const postFileOperationsDelete = os
  .route({
    method: 'POST',
    path: '/fileOperations.delete',
    tags: ['FileOperations'],
    summary: 'Delete a file operation',
    description:
      'Delete a file operation and its associated files. This is useful for cleaning up completed or failed import/export operations.',
  })
  .input(
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the file operation.' }) }),
  )
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

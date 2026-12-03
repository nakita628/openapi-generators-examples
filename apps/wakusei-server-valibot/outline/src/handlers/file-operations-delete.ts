import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the file operation.'),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

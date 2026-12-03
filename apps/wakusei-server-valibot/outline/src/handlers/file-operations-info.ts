import { os } from '@orpc/server'
import * as v from 'valibot'
import { FileOperationSchema } from '../components'

export const postFileOperationsInfo = os
  .route({
    method: 'POST',
    path: '/fileOperations.info',
    tags: ['FileOperations'],
    summary: 'Retrieve a file operation',
    description:
      'Retrieve the details and current status of a file operation by its unique identifier. File operations represent long-running import or export tasks.',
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
  .output(v.partial(v.object({ data: FileOperationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

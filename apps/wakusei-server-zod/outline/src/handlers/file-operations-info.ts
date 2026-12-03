import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the file operation.' }) }),
  )
  .output(z.object({ data: FileOperationSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

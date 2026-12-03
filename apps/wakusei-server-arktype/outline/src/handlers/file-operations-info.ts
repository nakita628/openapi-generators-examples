import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string.uuid').describe('Unique identifier for the file operation.') }))
  .output(type({ 'data?': FileOperationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

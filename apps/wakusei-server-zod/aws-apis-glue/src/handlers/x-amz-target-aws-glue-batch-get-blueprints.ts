import { os } from '@orpc/server'
import { BatchGetBlueprintsRequestSchema, BatchGetBlueprintsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueBatchGetBlueprints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchGetBlueprints',
    description: 'Retrieves information about a list of blueprints.',
    successDescription: 'Success',
  })
  .input(BatchGetBlueprintsRequestSchema)
  .output(BatchGetBlueprintsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

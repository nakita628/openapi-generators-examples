import { os } from '@orpc/server'
import {
  GetWorkflowRunPropertiesRequestSchema,
  GetWorkflowRunPropertiesResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetWorkflowRunProperties = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetWorkflowRunProperties',
    description: 'Retrieves the workflow run properties which were set during the run.',
    successDescription: 'Success',
  })
  .input(GetWorkflowRunPropertiesRequestSchema)
  .output(GetWorkflowRunPropertiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

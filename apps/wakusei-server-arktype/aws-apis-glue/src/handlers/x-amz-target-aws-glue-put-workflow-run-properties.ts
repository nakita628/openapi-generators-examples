import { os } from '@orpc/server'
import {
  PutWorkflowRunPropertiesRequestSchema,
  PutWorkflowRunPropertiesResponseSchema,
} from '../components'

export const postXAmzTargetAWSGluePutWorkflowRunProperties = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.PutWorkflowRunProperties',
    description:
      'Puts the specified workflow run properties for the given workflow run. If a property already exists for the specified run, then it overrides the value otherwise adds the property to existing properties.',
    successDescription: 'Success',
  })
  .input(PutWorkflowRunPropertiesRequestSchema)
  .output(PutWorkflowRunPropertiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

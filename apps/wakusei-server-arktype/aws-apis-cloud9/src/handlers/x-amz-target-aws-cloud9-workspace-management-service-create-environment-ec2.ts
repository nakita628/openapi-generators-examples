import { os } from '@orpc/server'
import { CreateEnvironmentEC2RequestSchema, CreateEnvironmentEC2ResultSchema } from '../components'

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2 = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2',
    description:
      'Creates an Cloud9 development environment, launches an Amazon Elastic Compute Cloud (Amazon EC2) instance, and then connects from the instance to the environment.',
    successDescription: 'Success',
  })
  .input(CreateEnvironmentEC2RequestSchema)
  .output(CreateEnvironmentEC2ResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

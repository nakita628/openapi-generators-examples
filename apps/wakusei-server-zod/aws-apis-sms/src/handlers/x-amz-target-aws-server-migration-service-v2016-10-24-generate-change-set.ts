import { os } from '@orpc/server'
import { GenerateChangeSetRequestSchema, GenerateChangeSetResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GenerateChangeSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateChangeSet',
    description:
      'Generates a target change set for a currently launched stack and writes it to an Amazon S3 object in the customer’s Amazon S3 bucket.',
    successDescription: 'Success',
  })
  .input(GenerateChangeSetRequestSchema)
  .output(GenerateChangeSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { GenerateTemplateRequestSchema, GenerateTemplateResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GenerateTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GenerateTemplate',
    description:
      'Generates an CloudFormation template based on the current launch configuration and writes it to an Amazon S3 object in the customer’s Amazon S3 bucket.',
    successDescription: 'Success',
  })
  .input(GenerateTemplateRequestSchema)
  .output(GenerateTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

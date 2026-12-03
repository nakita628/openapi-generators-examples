import { os } from '@orpc/server'
import { CreateAppRequestSchema, CreateAppResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024CreateApp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.CreateApp',
    description:
      'Creates an application. An application consists of one or more server groups. Each server group contain one or more servers.',
    successDescription: 'Success',
  })
  .input(CreateAppRequestSchema)
  .output(CreateAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

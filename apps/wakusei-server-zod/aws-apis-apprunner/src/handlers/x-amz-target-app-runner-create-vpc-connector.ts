import { os } from '@orpc/server'
import { CreateVpcConnectorRequestSchema, CreateVpcConnectorResponseSchema } from '../components'

export const postXAmzTargetAppRunnerCreateVpcConnector = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.CreateVpcConnector',
    description:
      'Create an App Runner VPC connector resource. App Runner requires this resource when you want to associate your App Runner service to a custom Amazon Virtual Private Cloud (Amazon VPC).',
    successDescription: 'Success',
  })
  .input(CreateVpcConnectorRequestSchema)
  .output(CreateVpcConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

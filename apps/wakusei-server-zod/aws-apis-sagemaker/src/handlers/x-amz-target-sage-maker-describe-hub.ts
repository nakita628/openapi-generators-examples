import { os } from '@orpc/server'
import { DescribeHubRequestSchema, DescribeHubResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeHub = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeHub',
    description:
      '<p>Describe a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    successDescription: 'Success',
  })
  .input(DescribeHubRequestSchema)
  .output(DescribeHubResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

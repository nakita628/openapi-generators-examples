import { os } from '@orpc/server'
import { DescribeHubContentRequestSchema, DescribeHubContentResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeHubContent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeHubContent',
    description:
      '<p>Describe the content of a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    successDescription: 'Success',
  })
  .input(DescribeHubContentRequestSchema)
  .output(DescribeHubContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

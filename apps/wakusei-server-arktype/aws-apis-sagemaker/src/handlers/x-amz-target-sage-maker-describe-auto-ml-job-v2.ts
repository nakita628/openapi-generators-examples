import { os } from '@orpc/server'
import { DescribeAutoMLJobV2RequestSchema, DescribeAutoMLJobV2ResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeAutoMLJobV2 = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeAutoMLJobV2',
    description:
      '<p>Returns information about an Amazon SageMaker AutoML V2 job.</p> <note> <p>This API action is callable through SageMaker Canvas only. Calling it directly from the CLI or an SDK results in an error.</p> </note>',
    successDescription: 'Success',
  })
  .input(DescribeAutoMLJobV2RequestSchema)
  .output(DescribeAutoMLJobV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

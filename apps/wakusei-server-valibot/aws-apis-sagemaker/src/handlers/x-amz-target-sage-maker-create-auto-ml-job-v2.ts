import { os } from '@orpc/server'
import { CreateAutoMLJobV2RequestSchema, CreateAutoMLJobV2ResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateAutoMLJobV2 = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateAutoMLJobV2',
    description:
      '<p>Creates an Amazon SageMaker AutoML job that uses non-tabular data such as images or text for Computer Vision or Natural Language Processing problems.</p> <p>Find the resulting model after you run an AutoML job V2 by calling <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeAutoMLJobV2.html">DescribeAutoMLJobV2</a>.</p> <p>To create an <code>AutoMLJob</code> using tabular data, see <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateAutoMLJob.html">CreateAutoMLJob</a>.</p> <note> <p>This API action is callable through SageMaker Canvas only. Calling it directly from the CLI or an SDK results in an error.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreateAutoMLJobV2RequestSchema)
  .output(CreateAutoMLJobV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

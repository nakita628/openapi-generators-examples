import { os } from '@orpc/server'
import { CreateContextRequestSchema, CreateContextResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateContext = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateContext',
    description:
      'Creates a <i>context</i>. A context is a lineage tracking entity that represents a logical grouping of other tracking or experiment entities. Some examples are an endpoint and a model package. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html">Amazon SageMaker ML Lineage Tracking</a>.',
    successDescription: 'Success',
  })
  .input(CreateContextRequestSchema)
  .output(CreateContextResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

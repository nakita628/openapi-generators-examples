import { os } from '@orpc/server'
import { CreateArtifactRequestSchema, CreateArtifactResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateArtifact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateArtifact',
    description:
      'Creates an <i>artifact</i>. An artifact is a lineage tracking entity that represents a URI addressable object or data. Some examples are the S3 URI of a dataset and the ECR registry path of an image. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html">Amazon SageMaker ML Lineage Tracking</a>.',
    successDescription: 'Success',
  })
  .input(CreateArtifactRequestSchema)
  .output(CreateArtifactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

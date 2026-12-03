import { os } from '@orpc/server'
import { AddAssociationRequestSchema, AddAssociationResponseSchema } from '../components'

export const postXAmzTargetSageMakerAddAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.AddAssociation',
    description:
      'Creates an <i>association</i> between the source and the destination. A source can be associated with multiple destinations, and a destination can be associated with multiple sources. An association is a lineage tracking entity. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html">Amazon SageMaker ML Lineage Tracking</a>.',
    successDescription: 'Success',
  })
  .input(AddAssociationRequestSchema)
  .output(AddAssociationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

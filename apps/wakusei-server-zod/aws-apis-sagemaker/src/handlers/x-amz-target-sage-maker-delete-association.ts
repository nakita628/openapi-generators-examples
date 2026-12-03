import { os } from '@orpc/server'
import { DeleteAssociationRequestSchema, DeleteAssociationResponseSchema } from '../components'

export const postXAmzTargetSageMakerDeleteAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteAssociation',
    description: 'Deletes an association.',
    successDescription: 'Success',
  })
  .input(DeleteAssociationRequestSchema)
  .output(DeleteAssociationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

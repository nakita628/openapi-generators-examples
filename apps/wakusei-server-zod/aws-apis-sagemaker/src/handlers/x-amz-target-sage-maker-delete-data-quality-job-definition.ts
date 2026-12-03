import { os } from '@orpc/server'
import { DeleteDataQualityJobDefinitionRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteDataQualityJobDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteDataQualityJobDefinition',
    description: 'Deletes a data quality monitoring job definition.',
    successDescription: 'Success',
  })
  .input(DeleteDataQualityJobDefinitionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

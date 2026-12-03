import { os } from '@orpc/server'
import { DeletePipelineRequestSchema, DeletePipelineResponseSchema } from '../components'

export const postXAmzTargetSageMakerDeletePipeline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeletePipeline',
    description:
      'Deletes a pipeline if there are no running instances of the pipeline. To delete a pipeline, you must stop all running instances of the pipeline using the <code>StopPipelineExecution</code> API. When you delete a pipeline, all instances of the pipeline are deleted.',
    successDescription: 'Success',
  })
  .input(DeletePipelineRequestSchema)
  .output(DeletePipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

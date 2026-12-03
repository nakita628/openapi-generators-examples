import { os } from '@orpc/server'
import { DeactivatePipelineInputSchema, DeactivatePipelineOutputSchema } from '../components'

export const postXAmzTargetDataPipelineDeactivatePipeline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DataPipeline.DeactivatePipeline',
    description:
      '<p>Deactivates the specified running pipeline. The pipeline is set to the <code>DEACTIVATING</code> state until the deactivation process completes.</p> <p>To resume a deactivated pipeline, use <a>ActivatePipeline</a>. By default, the pipeline resumes from the last completed execution. Optionally, you can specify the date and time to resume the pipeline.</p>',
    successDescription: 'Success',
  })
  .input(DeactivatePipelineInputSchema)
  .output(DeactivatePipelineOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

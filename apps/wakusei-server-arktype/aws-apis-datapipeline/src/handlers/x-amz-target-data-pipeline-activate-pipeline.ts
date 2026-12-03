import { os } from '@orpc/server'
import { ActivatePipelineInputSchema, ActivatePipelineOutputSchema } from '../components'

export const postXAmzTargetDataPipelineActivatePipeline = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DataPipeline.ActivatePipeline',
    description:
      '<p>Validates the specified pipeline and starts processing pipeline tasks. If the pipeline does not pass validation, activation fails.</p> <p>If you need to pause the pipeline to investigate an issue with a component, such as a data source or script, call <a>DeactivatePipeline</a>.</p> <p>To activate a finished pipeline, modify the end date for the pipeline and then activate it.</p>',
    successDescription: 'Success',
  })
  .input(ActivatePipelineInputSchema)
  .output(ActivatePipelineOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { DescribePipelinesInputSchema, DescribePipelinesOutputSchema } from '../components'

export const postXAmzTargetDataPipelineDescribePipelines = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DataPipeline.DescribePipelines',
    description:
      '<p>Retrieves metadata about one or more pipelines. The information retrieved includes the name of the pipeline, the pipeline identifier, its current state, and the user account that owns the pipeline. Using account credentials, you can retrieve metadata about pipelines that you or your IAM users have created. If you are using an IAM user account, you can retrieve metadata about only those pipelines for which you have read permissions.</p> <p>To retrieve the full pipeline definition instead of metadata about the pipeline, call <a>GetPipelineDefinition</a>.</p>',
    successDescription: 'Success',
  })
  .input(DescribePipelinesInputSchema)
  .output(DescribePipelinesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

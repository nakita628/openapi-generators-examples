import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListPipelineExecutionsOutputSchema, PipelineNameSchema } from '../components'

export const postXAmzTargetCodePipeline20150709ListPipelineExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions',
    description: 'Gets a summary of the most recent executions for a pipeline.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      pipelineName: type(PipelineNameSchema).and(
        type('unknown').describe(
          'The name of the pipeline for which you want to get execution summary information.',
        ),
      ),
    }),
  )
  .output(ListPipelineExecutionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

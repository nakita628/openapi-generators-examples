import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ActionExecutionFilterSchema,
  ListActionExecutionsOutputSchema,
  PipelineNameSchema,
} from '../components'

export const postXAmzTargetCodePipeline20150709ListActionExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.ListActionExecutions',
    description: 'Lists the action executions that have occurred in a pipeline.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      pipelineName: type(PipelineNameSchema).and(
        type('unknown').describe(
          ' The name of the pipeline for which you want to list action execution history.',
        ),
      ),
      'filter?': type(ActionExecutionFilterSchema).and(
        type('unknown').describe('Input information used to filter action execution history.'),
      ),
    }),
  )
  .output(ListActionExecutionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

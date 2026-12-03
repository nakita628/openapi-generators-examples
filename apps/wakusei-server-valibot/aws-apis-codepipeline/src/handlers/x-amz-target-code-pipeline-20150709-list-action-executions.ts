import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      pipelineName: v.intersect([
        PipelineNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the pipeline for which you want to list action execution history.',
          ),
        ),
      ]),
      filter: v.optional(
        v.intersect([
          ActionExecutionFilterSchema,
          v.pipe(
            v.any(),
            v.description('Input information used to filter action execution history.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListActionExecutionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      pipelineName: z.intersection(
        PipelineNameSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the pipeline for which you want to list action execution history.',
          }),
      ),
      filter: z
        .intersection(
          ActionExecutionFilterSchema,
          z
            .any()
            .meta({ description: 'Input information used to filter action execution history.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListActionExecutionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

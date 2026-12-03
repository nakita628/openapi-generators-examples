import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListPipelineExecutionsResponseSchema,
  PipelineNameOrArnSchema,
  SortOrderSchema,
  SortPipelineExecutionsBySchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListPipelineExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListPipelineExecutions',
    description: 'Gets a list of the pipeline executions.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      PipelineName: v.intersect([
        PipelineNameOrArnSchema,
        v.pipe(v.any(), v.description('The name of the pipeline.')),
      ]),
      CreatedAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns the pipeline executions that were created after a specified time.',
            ),
          ),
        ]),
      ),
      CreatedBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns the pipeline executions that were created before a specified time.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          SortPipelineExecutionsBySchema,
          v.pipe(
            v.any(),
            v.description(
              'The field by which to sort results. The default is <code>CreatedTime</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(v.any(), v.description('The sort order for results.')),
        ]),
      ),
    }),
  )
  .output(ListPipelineExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

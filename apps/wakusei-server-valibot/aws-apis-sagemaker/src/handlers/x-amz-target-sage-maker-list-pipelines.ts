import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListPipelinesResponseSchema,
  PipelineNameSchema,
  SortOrderSchema,
  SortPipelinesBySchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListPipelines = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListPipelines',
    description: 'Gets a list of pipelines.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      PipelineNamePrefix: v.optional(
        v.intersect([
          PipelineNameSchema,
          v.pipe(v.any(), v.description('The prefix of the pipeline name.')),
        ]),
      ),
      CreatedAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns the pipelines that were created after a specified time.',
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
              'A filter that returns the pipelines that were created before a specified time.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          SortPipelinesBySchema,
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
  .output(ListPipelinesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

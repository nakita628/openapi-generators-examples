import { os } from '@orpc/server'
import * as z from 'zod'
import { ListFlowDefinitionsResponseSchema, SortOrderSchema, TimestampSchema } from '../components'

export const postXAmzTargetSageMakerListFlowDefinitions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListFlowDefinitions',
    description: 'Returns information about the flow definitions in your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CreationTimeAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only flow definitions with a creation time greater than or equal to the specified timestamp.',
            }),
        )
        .exactOptional(),
      CreationTimeBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only flow definitions that were created before the specified timestamp.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({
              description:
                'An optional value that specifies whether you want the results sorted in <code>Ascending</code> or <code>Descending</code> order.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListFlowDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

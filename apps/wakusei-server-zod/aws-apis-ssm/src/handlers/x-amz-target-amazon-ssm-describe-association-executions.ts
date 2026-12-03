import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AssociationExecutionFilterListSchema,
  AssociationIdSchema,
  DescribeAssociationExecutionsResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeAssociationExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions',
    description: 'Views all executions for a specific association ID. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AssociationId: z.intersection(
        AssociationIdSchema,
        z
          .any()
          .meta({
            description: 'The association ID for which you want to view execution history details.',
          }),
      ),
      Filters: z
        .intersection(
          AssociationExecutionFilterListSchema,
          z
            .any()
            .meta({
              description:
                '<p>Filters for the request. You can specify the following filters and values.</p> <p>ExecutionId (EQUAL)</p> <p>Status (EQUAL)</p> <p>CreatedTime (EQUAL, GREATER_THAN, LESS_THAN)</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeAssociationExecutionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

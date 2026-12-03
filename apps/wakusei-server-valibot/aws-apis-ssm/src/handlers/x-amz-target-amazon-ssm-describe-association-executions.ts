import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AssociationId: v.intersect([
        AssociationIdSchema,
        v.pipe(
          v.any(),
          v.description('The association ID for which you want to view execution history details.'),
        ),
      ]),
      Filters: v.optional(
        v.intersect([
          AssociationExecutionFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters for the request. You can specify the following filters and values.</p> <p>ExecutionId (EQUAL)</p> <p>Status (EQUAL)</p> <p>CreatedTime (EQUAL, GREATER_THAN, LESS_THAN)</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeAssociationExecutionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

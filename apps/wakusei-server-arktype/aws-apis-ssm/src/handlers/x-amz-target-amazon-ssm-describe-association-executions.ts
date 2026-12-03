import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      AssociationId: type(AssociationIdSchema).and(
        type('unknown').describe(
          'The association ID for which you want to view execution history details.',
        ),
      ),
      'Filters?': type(AssociationExecutionFilterListSchema).and(
        type('unknown').describe(
          '<p>Filters for the request. You can specify the following filters and values.</p> <p>ExecutionId (EQUAL)</p> <p>Status (EQUAL)</p> <p>CreatedTime (EQUAL, GREATER_THAN, LESS_THAN)</p>',
        ),
      ),
    }),
  )
  .output(DescribeAssociationExecutionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

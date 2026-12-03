import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AssociationExecutionIdSchema,
  AssociationExecutionTargetsFilterListSchema,
  AssociationIdSchema,
  DescribeAssociationExecutionTargetsResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeAssociationExecutionTargets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets',
    description: 'Views information about a specific execution of a specific association.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      AssociationId: type(AssociationIdSchema).and(
        type('unknown').describe(
          'The association ID that includes the execution for which you want to view details.',
        ),
      ),
      ExecutionId: type(AssociationExecutionIdSchema).and(
        type('unknown').describe('The execution ID for which you want to view details.'),
      ),
      'Filters?': type(AssociationExecutionTargetsFilterListSchema).and(
        type('unknown').describe(
          '<p>Filters for the request. You can specify the following filters and values.</p> <p>Status (EQUAL)</p> <p>ResourceId (EQUAL)</p> <p>ResourceType (EQUAL)</p>',
        ),
      ),
    }),
  )
  .output(DescribeAssociationExecutionTargetsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

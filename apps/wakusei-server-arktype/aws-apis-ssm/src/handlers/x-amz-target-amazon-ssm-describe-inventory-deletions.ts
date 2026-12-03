import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeInventoryDeletionsResultSchema, UUIDSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeInventoryDeletions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions',
    description: 'Describes a specific delete inventory operation.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'DeletionId?': type(UUIDSchema).and(
        type('unknown').describe(
          'Specify the delete inventory ID for which you want information. This ID was returned by the <code>DeleteInventory</code> operation.',
        ),
      ),
    }),
  )
  .output(DescribeInventoryDeletionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

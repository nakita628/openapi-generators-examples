import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeInventoryDeletionsResultSchema, UUIDSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeInventoryDeletions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions',
    description: 'Describes a specific delete inventory operation.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DeletionId: v.optional(
        v.intersect([
          UUIDSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specify the delete inventory ID for which you want information. This ID was returned by the <code>DeleteInventory</code> operation.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeInventoryDeletionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

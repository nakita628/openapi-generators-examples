import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeInventoryDeletionsResultSchema, UUIDSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeInventoryDeletions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions',
    description: 'Describes a specific delete inventory operation.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DeletionId: z
        .intersection(
          UUIDSchema,
          z
            .any()
            .meta({
              description:
                'Specify the delete inventory ID for which you want information. This ID was returned by the <code>DeleteInventory</code> operation.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeInventoryDeletionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

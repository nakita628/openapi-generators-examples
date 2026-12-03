import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeInstanceAssociationsStatusResultSchema, InstanceIdSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeInstanceAssociationsStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus',
    description: 'The status of the associations for the managed node(s).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InstanceId: z.intersection(
        InstanceIdSchema,
        z
          .any()
          .meta({
            description: 'The managed node IDs for which you want association status information.',
          }),
      ),
    }),
  )
  .output(DescribeInstanceAssociationsStatusResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeInstanceAssociationsStatusResultSchema, InstanceIdSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeInstanceAssociationsStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus',
    description: 'The status of the associations for the managed node(s).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(
          v.any(),
          v.description('The managed node IDs for which you want association status information.'),
        ),
      ]),
    }),
  )
  .output(DescribeInstanceAssociationsStatusResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

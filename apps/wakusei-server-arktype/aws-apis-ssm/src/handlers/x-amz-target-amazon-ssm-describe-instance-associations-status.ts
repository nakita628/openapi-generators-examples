import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeInstanceAssociationsStatusResultSchema, InstanceIdSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeInstanceAssociationsStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus',
    description: 'The status of the associations for the managed node(s).',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      InstanceId: type(InstanceIdSchema).and(
        type('unknown').describe(
          'The managed node IDs for which you want association status information.',
        ),
      ),
    }),
  )
  .output(DescribeInstanceAssociationsStatusResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

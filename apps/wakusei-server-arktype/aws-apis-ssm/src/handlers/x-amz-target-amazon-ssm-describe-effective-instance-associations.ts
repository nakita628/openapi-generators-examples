import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeEffectiveInstanceAssociationsResultSchema, InstanceIdSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations',
    description: 'All associations for the managed node(s).',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      InstanceId: type(InstanceIdSchema).and(
        type('unknown').describe(
          'The managed node ID for which you want to view all associations.',
        ),
      ),
    }),
  )
  .output(DescribeEffectiveInstanceAssociationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

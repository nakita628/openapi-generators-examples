import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeInstancePatchStatesResultSchema, InstanceIdListSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeInstancePatchStates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates',
    description: 'Retrieves the high-level patch state of one or more managed nodes.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      InstanceIds: type(InstanceIdListSchema).and(
        type('unknown').describe(
          'The ID of the managed node for which patch state information should be retrieved.',
        ),
      ),
    }),
  )
  .output(DescribeInstancePatchStatesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

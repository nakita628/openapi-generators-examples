import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeInstancePatchStatesResultSchema, InstanceIdListSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeInstancePatchStates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates',
    description: 'Retrieves the high-level patch state of one or more managed nodes.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      InstanceIds: v.intersect([
        InstanceIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the managed node for which patch state information should be retrieved.',
          ),
        ),
      ]),
    }),
  )
  .output(DescribeInstancePatchStatesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

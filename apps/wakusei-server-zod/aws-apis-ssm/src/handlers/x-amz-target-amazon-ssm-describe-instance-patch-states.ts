import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeInstancePatchStatesResultSchema, InstanceIdListSchema } from '../components'

export const postXAmzTargetAmazonSSMDescribeInstancePatchStates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates',
    description: 'Retrieves the high-level patch state of one or more managed nodes.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InstanceIds: z.intersection(
        InstanceIdListSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the managed node for which patch state information should be retrieved.',
          }),
      ),
    }),
  )
  .output(DescribeInstancePatchStatesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

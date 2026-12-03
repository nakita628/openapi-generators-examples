import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeInstancePatchStatesForPatchGroupResultSchema,
  InstancePatchStateFilterListSchema,
  PatchGroupSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup',
    description:
      'Retrieves the high-level patch state for the managed nodes in the specified patch group.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      PatchGroup: type(PatchGroupSchema).and(
        type('unknown').describe(
          'The name of the patch group for which the patch state information should be retrieved.',
        ),
      ),
      'Filters?': type(InstancePatchStateFilterListSchema).and(
        type('unknown').describe(
          '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key (string between 1 and 200 characters)</p> </li> <li> <p>Values (array containing a single string)</p> </li> <li> <p>Type (string "Equal", "NotEqual", "LessThan", "GreaterThan")</p> </li> </ul>',
        ),
      ),
    }),
  )
  .output(DescribeInstancePatchStatesForPatchGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

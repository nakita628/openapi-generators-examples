import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      PatchGroup: v.intersect([
        PatchGroupSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the patch group for which the patch state information should be retrieved.',
          ),
        ),
      ]),
      Filters: v.optional(
        v.intersect([
          InstancePatchStateFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key (string between 1 and 200 characters)</p> </li> <li> <p>Values (array containing a single string)</p> </li> <li> <p>Type (string "Equal", "NotEqual", "LessThan", "GreaterThan")</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeInstancePatchStatesForPatchGroupResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

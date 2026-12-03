import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeInstancePatchStatesForPatchGroupResultSchema,
  InstancePatchStateFilterListSchema,
  PatchGroupSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupRouter = t.router({
  postXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroup: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        PatchGroup: z.intersection(
          PatchGroupSchema,
          z
            .any()
            .meta({
              description:
                'The name of the patch group for which the patch state information should be retrieved.',
            }),
        ),
        Filters: z
          .intersection(
            InstancePatchStateFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key (string between 1 and 200 characters)</p> </li> <li> <p>Values (array containing a single string)</p> </li> <li> <p>Type (string "Equal", "NotEqual", "LessThan", "GreaterThan")</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeInstancePatchStatesForPatchGroupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

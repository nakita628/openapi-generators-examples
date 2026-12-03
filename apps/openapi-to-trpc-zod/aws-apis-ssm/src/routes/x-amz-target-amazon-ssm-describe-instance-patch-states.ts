import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeInstancePatchStatesResultSchema, InstanceIdListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeInstancePatchStatesRouter = t.router({
  postXAmzTargetAmazonSSMDescribeInstancePatchStates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeInstancePatchStatesResultSchema, InstanceIdListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeInstancePatchStatesRouter = t.router({
  postXAmzTargetAmazonSSMDescribeInstancePatchStates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

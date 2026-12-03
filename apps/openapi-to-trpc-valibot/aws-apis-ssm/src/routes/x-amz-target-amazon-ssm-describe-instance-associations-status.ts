import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeInstanceAssociationsStatusResultSchema, InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeInstanceAssociationsStatusRouter = t.router({
  postXAmzTargetAmazonSSMDescribeInstanceAssociationsStatus: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        InstanceId: v.intersect([
          InstanceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The managed node IDs for which you want association status information.',
            ),
          ),
        ]),
      }),
    )
    .output(DescribeInstanceAssociationsStatusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

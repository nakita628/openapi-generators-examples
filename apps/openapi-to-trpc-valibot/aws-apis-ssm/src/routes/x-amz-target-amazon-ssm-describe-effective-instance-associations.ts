import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeEffectiveInstanceAssociationsResultSchema, InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociations: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        InstanceId: v.intersect([
          InstanceIdSchema,
          v.pipe(
            v.any(),
            v.description('The managed node ID for which you want to view all associations.'),
          ),
        ]),
      }),
    )
    .output(DescribeEffectiveInstanceAssociationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

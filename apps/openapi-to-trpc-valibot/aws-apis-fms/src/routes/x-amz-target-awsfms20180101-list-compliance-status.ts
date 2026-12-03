import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListComplianceStatusResponseSchema, PolicyIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListComplianceStatusRouter = t.router({
  postXAmzTargetAWSFMS20180101ListComplianceStatus: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        PolicyId: v.intersect([
          PolicyIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the Firewall Manager policy that you want the details for.'),
          ),
        ]),
      }),
    )
    .output(ListComplianceStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

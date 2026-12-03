import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListComplianceStatusResponseSchema, PolicyIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListComplianceStatusRouter = t.router({
  postXAmzTargetAWSFMS20180101ListComplianceStatus: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        PolicyId: z.intersection(
          PolicyIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the Firewall Manager policy that you want the details for.',
            }),
        ),
      }),
    )
    .output(ListComplianceStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

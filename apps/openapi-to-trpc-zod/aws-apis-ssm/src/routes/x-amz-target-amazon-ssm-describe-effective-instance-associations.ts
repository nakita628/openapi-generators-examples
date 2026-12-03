import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeEffectiveInstanceAssociationsResultSchema, InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InstanceId: z.intersection(
          InstanceIdSchema,
          z
            .any()
            .meta({
              description: 'The managed node ID for which you want to view all associations.',
            }),
        ),
      }),
    )
    .output(DescribeEffectiveInstanceAssociationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeInstanceAssociationsStatusResultSchema, InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeInstanceAssociationsStatusRouter = t.router({
  postXAmzTargetAmazonSSMDescribeInstanceAssociationsStatus: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InstanceId: z.intersection(
          InstanceIdSchema,
          z
            .any()
            .meta({
              description:
                'The managed node IDs for which you want association status information.',
            }),
        ),
      }),
    )
    .output(DescribeInstanceAssociationsStatusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

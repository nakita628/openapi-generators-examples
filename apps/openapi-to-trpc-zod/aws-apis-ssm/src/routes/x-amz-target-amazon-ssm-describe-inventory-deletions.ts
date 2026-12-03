import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeInventoryDeletionsResultSchema, UUIDSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeInventoryDeletionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeInventoryDeletions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DeletionId: z
          .intersection(
            UUIDSchema,
            z
              .any()
              .meta({
                description:
                  'Specify the delete inventory ID for which you want information. This ID was returned by the <code>DeleteInventory</code> operation.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeInventoryDeletionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

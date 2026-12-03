import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeInventoryDeletionsResultSchema, UUIDSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeInventoryDeletionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeInventoryDeletions: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          DeletionId: v.intersect([
            UUIDSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specify the delete inventory ID for which you want information. This ID was returned by the <code>DeleteInventory</code> operation.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeInventoryDeletionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

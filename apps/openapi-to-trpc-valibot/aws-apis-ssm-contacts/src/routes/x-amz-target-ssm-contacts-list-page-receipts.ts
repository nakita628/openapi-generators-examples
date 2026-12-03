import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPageReceiptsResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListPageReceiptsRouter = t.router({
  postXAmzTargetSSMContactsListPageReceipts: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        PageId: v.intersect([
          SsmContactsArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the engagement to a specific contact channel.',
            ),
          ),
        ]),
      }),
    )
    .output(ListPageReceiptsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

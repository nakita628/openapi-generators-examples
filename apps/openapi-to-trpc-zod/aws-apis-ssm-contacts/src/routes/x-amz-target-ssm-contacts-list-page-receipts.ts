import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPageReceiptsResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListPageReceiptsRouter = t.router({
  postXAmzTargetSSMContactsListPageReceipts: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        PageId: z.intersection(
          SsmContactsArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the engagement to a specific contact channel.',
            }),
        ),
      }),
    )
    .output(ListPageReceiptsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DirectoryIdSchema, ListLogSubscriptionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ListLogSubscriptionsRouter = t.router({
  postXAmzTargetDirectoryService20150416ListLogSubscriptions: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z
          .intersection(
            DirectoryIdSchema,
            z
              .any()
              .meta({
                description:
                  'If a <i>DirectoryID</i> is provided, lists only the log subscription associated with that directory. If no <i>DirectoryId</i> is provided, lists all log subscriptions associated with your Amazon Web Services account. If there are no log subscriptions for the Amazon Web Services account or the directory, an empty list will be returned.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLogSubscriptionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

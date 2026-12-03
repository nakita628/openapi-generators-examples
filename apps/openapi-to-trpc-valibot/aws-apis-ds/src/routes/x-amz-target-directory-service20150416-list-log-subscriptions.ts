import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DirectoryIdSchema, ListLogSubscriptionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ListLogSubscriptionsRouter = t.router({
  postXAmzTargetDirectoryService20150416ListLogSubscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          DirectoryId: v.intersect([
            DirectoryIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'If a <i>DirectoryID</i> is provided, lists only the log subscription associated with that directory. If no <i>DirectoryId</i> is provided, lists all log subscriptions associated with your Amazon Web Services account. If there are no log subscriptions for the Amazon Web Services account or the directory, an empty list will be returned.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListLogSubscriptionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { os } from '@orpc/server'
import * as v from 'valibot'
import { DirectoryIdSchema, ListLogSubscriptionsResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416ListLogSubscriptions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions',
    description: 'Lists the active log subscriptions for the Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DirectoryId: v.optional(
        v.intersect([
          DirectoryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'If a <i>DirectoryID</i> is provided, lists only the log subscription associated with that directory. If no <i>DirectoryId</i> is provided, lists all log subscriptions associated with your Amazon Web Services account. If there are no log subscriptions for the Amazon Web Services account or the directory, an empty list will be returned.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListLogSubscriptionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { DirectoryIdSchema, ListLogSubscriptionsResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416ListLogSubscriptions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions',
    description: 'Lists the active log subscriptions for the Amazon Web Services account.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListNotificationsOutputSchema } from '../components'

export const postNotifications = os
  .route({
    method: 'POST',
    path: '/notifications',
    description: 'List lens notifications.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      WorkloadId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
      ),
    }),
  )
  .output(ListNotificationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

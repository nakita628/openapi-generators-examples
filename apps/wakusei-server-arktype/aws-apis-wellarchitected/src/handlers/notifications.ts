import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListNotificationsOutputSchema } from '../components'

export const postNotifications = os
  .route({
    method: 'POST',
    path: '/notifications',
    description: 'List lens notifications.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'WorkloadId?': type('string')
        .and(/[0-9a-f]{32}/)
        .describe(
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        ),
    }),
  )
  .output(ListNotificationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { ListNotificationsOutputSchema } from '../components'

export const postNotifications = os
  .route({
    method: 'POST',
    path: '/notifications',
    description: 'List lens notifications.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      WorkloadId: z
        .string()
        .regex(/[0-9a-f]{32}/)
        .meta({
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        })
        .exactOptional(),
    }),
  )
  .output(ListNotificationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

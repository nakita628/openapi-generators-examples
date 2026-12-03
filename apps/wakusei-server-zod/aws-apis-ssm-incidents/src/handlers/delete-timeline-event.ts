import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteTimelineEventOutputSchema } from '../components'

export const postDeleteTimelineEvent = os
  .route({
    method: 'POST',
    path: '/deleteTimelineEvent',
    description: 'Deletes a timeline event from an incident.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      eventId: z
        .string()
        .min(0)
        .max(50)
        .meta({
          description:
            "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
        }),
      incidentRecordArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
        }),
    }),
  )
  .output(DeleteTimelineEventOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

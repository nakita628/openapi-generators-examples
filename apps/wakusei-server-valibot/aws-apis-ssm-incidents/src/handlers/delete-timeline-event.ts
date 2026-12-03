import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      eventId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
        v.description(
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
        ),
      ),
      incidentRecordArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
        ),
      ),
    }),
  )
  .output(DeleteTimelineEventOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

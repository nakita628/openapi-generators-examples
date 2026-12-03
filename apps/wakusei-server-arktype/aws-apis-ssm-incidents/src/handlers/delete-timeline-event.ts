import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      eventId: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
        ),
      incidentRecordArn: type('string')
        .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
        ),
    }),
  )
  .output(DeleteTimelineEventOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

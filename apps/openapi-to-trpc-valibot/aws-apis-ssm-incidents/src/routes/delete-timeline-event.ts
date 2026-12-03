import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteTimelineEventOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteTimelineEventRouter = t.router({
  postDeleteTimelineEvent: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

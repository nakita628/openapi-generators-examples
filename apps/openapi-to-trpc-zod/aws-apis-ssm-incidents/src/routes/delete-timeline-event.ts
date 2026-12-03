import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteTimelineEventOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteTimelineEventRouter = t.router({
  postDeleteTimelineEvent: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

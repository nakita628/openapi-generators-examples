import { os } from '@orpc/server'
import * as z from 'zod'
import { EventReferenceSchema, UpdateTimelineEventOutputSchema } from '../components'

export const postUpdateTimelineEvent = os
  .route({
    method: 'POST',
    path: '/updateTimelineEvent',
    description:
      'Updates a timeline event. You can update events of type <code>Custom Event</code>.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      clientToken: z
        .string()
        .min(0)
        .max(128)
        .meta({
          description:
            'A token that ensures that a client calls the operation only once with the specified details.',
        })
        .exactOptional(),
      eventData: z
        .string()
        .min(0)
        .max(12000)
        .meta({ description: 'A short description of the event.' })
        .exactOptional(),
      eventId: z
        .string()
        .min(0)
        .max(50)
        .meta({
          description:
            "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
        }),
      eventReferences: z
        .array(EventReferenceSchema)
        .min(0)
        .max(10)
        .meta({
          description:
            "<p>Updates all existing references in a <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with that resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use its ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.</p> <important> <p>This update action overrides all existing references. If you want to keep existing references, you must specify them in the call. If you don't, this action removes any existing references and enters only new references.</p> </important>",
        })
        .exactOptional(),
      eventTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The time that the event occurred.' })
        .exactOptional(),
      eventType: z
        .string()
        .min(0)
        .max(100)
        .meta({
          description:
            'The type of event. You can update events of type <code>Custom Event</code>.',
        })
        .exactOptional(),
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
  .output(UpdateTimelineEventOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { CreateTimelineEventOutputSchema, EventReferenceSchema } from '../components'

export const postCreateTimelineEvent = os
  .route({
    method: 'POST',
    path: '/createTimelineEvent',
    description:
      'Creates a custom timeline event on the incident details page of an incident record. Incident Manager automatically creates timeline events that mark key moments during an incident. You can create custom timeline events to mark important events that Incident Manager can detect automatically.',
    successStatus: 201,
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
            'A token that ensures that a client calls the action only once with the specified details.',
        })
        .exactOptional(),
      eventData: z
        .string()
        .min(0)
        .max(12000)
        .meta({ description: 'A short description of the event.' }),
      eventReferences: z
        .array(EventReferenceSchema)
        .min(0)
        .max(10)
        .meta({
          description:
            "Adds one or more references to the <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with a resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.",
        })
        .exactOptional(),
      eventTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The time that the event occurred.' }),
      eventType: z
        .string()
        .min(0)
        .max(100)
        .meta({
          description:
            'The type of event. You can create timeline events of type <code>Custom Event</code>.',
        }),
      incidentRecordArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the incident record that the action adds the incident to.',
        }),
    }),
  )
  .output(CreateTimelineEventOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

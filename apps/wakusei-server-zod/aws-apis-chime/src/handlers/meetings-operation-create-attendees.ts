import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ArnSchema,
  CreateAttendeeRequestItemSchema,
  CreateMeetingWithAttendeesResponseSchema,
  TagSchema,
} from '../components'

export const postMeetingsOperationCreateAttendees = os
  .route({
    method: 'POST',
    path: '/meetings#operation=create-attendees',
    description:
      ' Creates a new Amazon Chime SDK meeting in the specified media Region, with attendees. For more information about specifying media Regions, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/chime-sdk-meetings-regions.html">Amazon Chime SDK Media Regions</a> in the <i>Amazon Chime SDK Developer Guide</i> . For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i> . ',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      operation: z.literal('create-attendees'),
      ClientRequestToken: z
        .string()
        .regex(/[-_a-zA-Z0-9]*/)
        .min(2)
        .max(64)
        .meta({
          description:
            'The unique identifier for the client request. Use a different token for different meetings.',
        }),
      ExternalMeetingId: z
        .string()
        .min(2)
        .max(64)
        .meta({ description: 'The external meeting ID.' })
        .exactOptional(),
      MeetingHostId: z.string().min(2).max(64).meta({ description: 'Reserved.' }).exactOptional(),
      MediaRegion: z
        .string()
        .meta({
          description:
            '<p> The Region in which to create the meeting. Default: <code>us-east-1</code> . </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
        })
        .exactOptional(),
      Tags: z
        .array(TagSchema)
        .min(1)
        .max(50)
        .meta({ description: 'The tag key-value pairs.' })
        .exactOptional(),
      NotificationsConfiguration: z
        .object({
          SnsTopicArn: z
            .intersection(ArnSchema, z.any().meta({ description: 'The SNS topic ARN.' }))
            .exactOptional(),
          SqsQueueArn: z
            .intersection(ArnSchema, z.any().meta({ description: 'The SQS queue ARN.' }))
            .exactOptional(),
        })
        .meta({
          description:
            ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
        })
        .exactOptional(),
      Attendees: z
        .array(CreateAttendeeRequestItemSchema)
        .min(1)
        .max(10)
        .meta({ description: 'The request containing the attendees to create.' })
        .exactOptional(),
    }),
  )
  .output(CreateMeetingWithAttendeesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

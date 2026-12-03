import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      operation: v.literal('create-attendees'),
      ClientRequestToken: v.pipe(
        v.pipe(v.string(), v.regex(/[-_a-zA-Z0-9]*/), v.minCodePoints(2), v.maxCodePoints(64)),
        v.description(
          'The unique identifier for the client request. Use a different token for different meetings.',
        ),
      ),
      ExternalMeetingId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description('The external meeting ID.'),
        ),
      ),
      MeetingHostId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description('Reserved.'),
        ),
      ),
      MediaRegion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '<p> The Region in which to create the meeting. Default: <code>us-east-1</code> . </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
          ),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
          v.description('The tag key-value pairs.'),
        ),
      ),
      NotificationsConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              SnsTopicArn: v.intersect([
                ArnSchema,
                v.pipe(v.any(), v.description('The SNS topic ARN.')),
              ]),
              SqsQueueArn: v.intersect([
                ArnSchema,
                v.pipe(v.any(), v.description('The SQS queue ARN.')),
              ]),
            }),
          ),
          v.description(
            ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
          ),
        ),
      ),
      Attendees: v.optional(
        v.pipe(
          v.pipe(v.array(CreateAttendeeRequestItemSchema), v.minLength(1), v.maxLength(10)),
          v.description('The request containing the attendees to create.'),
        ),
      ),
    }),
  )
  .output(CreateMeetingWithAttendeesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

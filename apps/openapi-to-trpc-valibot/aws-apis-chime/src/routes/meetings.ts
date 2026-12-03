import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ArnSchema,
  BatchCreateAttendeeResponseSchema,
  CreateAttendeeRequestItemSchema,
  CreateAttendeeResponseSchema,
  CreateMeetingDialOutResponseSchema,
  CreateMeetingResponseSchema,
  EngineTranscribeMedicalSettingsSchema,
  EngineTranscribeSettingsSchema,
  GetAttendeeResponseSchema,
  GetMeetingResponseSchema,
  ListAttendeeTagsResponseSchema,
  ListAttendeesResponseSchema,
  ListMeetingTagsResponseSchema,
  ListMeetingsResponseSchema,
  StartMeetingTranscriptionResponseSchema,
  StopMeetingTranscriptionResponseSchema,
  TagKeySchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const meetingsRouter = t.router({
  postMeetingsMeetingIdAttendeesOperationBatchCreate: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        operation: v.literal('batch-create'),
        Attendees: v.pipe(
          v.array(CreateAttendeeRequestItemSchema),
          v.description('The request containing the attendees to create.'),
        ),
      }),
    )
    .output(BatchCreateAttendeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdAttendees: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListAttendeesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdAttendees: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        ExternalUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description(
            'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(10)),
            v.description('The tag key-value pairs.'),
          ),
        ),
      }),
    )
    .output(CreateAttendeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetings: t.procedure
    .input(
      v.partial(
        v.object({
          'next-token': v.string(),
          'max-results': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListMeetingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetings: t.procedure
    .input(
      v.object({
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
              '<p> The Region in which to create the meeting. Default: <code>us-east-1</code>. </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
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
      }),
    )
    .output(CreateMeetingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdDialOuts: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        FromPhoneNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
          v.description(
            'Phone number used as the caller ID when the remote party receives a call.',
          ),
        ),
        ToPhoneNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
          v.description('Phone number called when inviting someone to a meeting.'),
        ),
        JoinToken: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9+\/]+$/),
            v.minCodePoints(2),
            v.maxCodePoints(2048),
          ),
          v.description(
            'Token used by the Amazon Chime SDK attendee. Call the <a href="https://docs.aws.amazon.com/chime/latest/APIReference/API_CreateAttendee.html">CreateAttendee</a> action to get a join token.',
          ),
        ),
      }),
    )
    .output(CreateMeetingDialOutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdAttendeesAttendeeId: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    )
    .output(GetAttendeeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingIdAttendeesAttendeeId: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingId: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    )
    .output(GetMeetingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingId: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdAttendeesAttendeeIdTags: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    )
    .output(ListAttendeeTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdTags: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
      }),
    )
    .output(ListMeetingTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdTranscriptionOperationStart: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        operation: v.literal('start'),
        TranscriptionConfiguration: v.pipe(
          v.partial(
            v.object({
              EngineTranscribeSettings: v.intersect([
                EngineTranscribeSettingsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The transcription configuration settings passed to Amazon Transcribe.',
                  ),
                ),
              ]),
              EngineTranscribeMedicalSettings: v.intersect([
                EngineTranscribeMedicalSettingsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The transcription configuration settings passed to Amazon Transcribe Medical.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
          ),
        ),
      }),
    )
    .output(StartMeetingTranscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdTranscriptionOperationStop: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        operation: v.literal('stop'),
      }),
    )
    .output(StopMeetingTranscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAdd: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        operation: v.literal('add'),
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(10)),
          v.description('The tag key-value pairs.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdTagsOperationAdd: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        operation: v.literal('add'),
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
          v.description('The tag key-value pairs.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDelete: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        attendeeId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        operation: v.literal('delete'),
        TagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(10)),
          v.description('The tag keys.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdTagsOperationDelete: t.procedure
    .input(
      v.object({
        meetingId: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ),
        operation: v.literal('delete'),
        TagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
          v.description('The tag keys.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

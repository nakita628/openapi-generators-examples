import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        operation: z.literal('batch-create'),
        Attendees: z
          .array(CreateAttendeeRequestItemSchema)
          .meta({ description: 'The request containing the attendees to create.' }),
      }),
    )
    .output(BatchCreateAttendeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdAttendees: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        'next-token': z.string().exactOptional(),
        'max-results': z.int().min(1).max(99).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListAttendeesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdAttendees: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        ExternalUserId: z
          .string()
          .min(2)
          .max(64)
          .meta({
            description:
              'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
          }),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(10)
          .meta({ description: 'The tag key-value pairs.' })
          .exactOptional(),
      }),
    )
    .output(CreateAttendeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetings: t.procedure
    .input(
      z.object({
        'next-token': z.string().exactOptional(),
        'max-results': z.int().min(1).max(99).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListMeetingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetings: t.procedure
    .input(
      z.object({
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
              '<p> The Region in which to create the meeting. Default: <code>us-east-1</code>. </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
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
      }),
    )
    .output(CreateMeetingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdDialOuts: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        FromPhoneNumber: z
          .string()
          .regex(/^\+?[1-9]\d{1,14}$/)
          .meta({
            description:
              'Phone number used as the caller ID when the remote party receives a call.',
          }),
        ToPhoneNumber: z
          .string()
          .regex(/^\+?[1-9]\d{1,14}$/)
          .meta({ description: 'Phone number called when inviting someone to a meeting.' }),
        JoinToken: z
          .string()
          .regex(/^[a-zA-Z0-9+\/]+$/)
          .min(2)
          .max(2048)
          .meta({
            description:
              'Token used by the Amazon Chime SDK attendee. Call the <a href="https://docs.aws.amazon.com/chime/latest/APIReference/API_CreateAttendee.html">CreateAttendee</a> action to get a join token.',
          }),
      }),
    )
    .output(CreateMeetingDialOutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdAttendeesAttendeeId: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        attendeeId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .output(GetAttendeeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingIdAttendeesAttendeeId: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        attendeeId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingId: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .output(GetMeetingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeetingsMeetingId: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdAttendeesAttendeeIdTags: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        attendeeId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .output(ListAttendeeTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeetingsMeetingIdTags: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      }),
    )
    .output(ListMeetingTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdTranscriptionOperationStart: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        operation: z.literal('start'),
        TranscriptionConfiguration: z
          .object({
            EngineTranscribeSettings: z
              .intersection(
                EngineTranscribeSettingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The transcription configuration settings passed to Amazon Transcribe.',
                  }),
              )
              .exactOptional(),
            EngineTranscribeMedicalSettings: z
              .intersection(
                EngineTranscribeMedicalSettingsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The transcription configuration settings passed to Amazon Transcribe Medical.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
          }),
      }),
    )
    .output(StartMeetingTranscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdTranscriptionOperationStop: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        operation: z.literal('stop'),
      }),
    )
    .output(StopMeetingTranscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAdd: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        attendeeId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        operation: z.literal('add'),
        Tags: z.array(TagSchema).min(1).max(10).meta({ description: 'The tag key-value pairs.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdTagsOperationAdd: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        operation: z.literal('add'),
        Tags: z.array(TagSchema).min(1).max(50).meta({ description: 'The tag key-value pairs.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDelete: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        attendeeId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        operation: z.literal('delete'),
        TagKeys: z.array(TagKeySchema).min(1).max(10).meta({ description: 'The tag keys.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeetingsMeetingIdTagsOperationDelete: t.procedure
    .input(
      z.object({
        meetingId: z.string().regex(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
        operation: z.literal('delete'),
        TagKeys: z.array(TagKeySchema).min(1).max(50).meta({ description: 'The tag keys.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

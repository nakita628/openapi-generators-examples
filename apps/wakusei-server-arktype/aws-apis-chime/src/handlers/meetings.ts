import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const postMeetingsMeetingIdAttendeesOperationBatchCreate = os
  .route({
    method: 'POST',
    path: '/meetings/{meetingId}/attendees#operation=batch-create',
    description:
      ' Creates up to 100 new attendees for an active Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>. ',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      operation: type("'batch-create'"),
      Attendees: type(CreateAttendeeRequestItemSchema)
        .array()
        .describe('The request containing the attendees to create.'),
    }),
  )
  .output(BatchCreateAttendeeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingIdAttendees = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}/attendees',
    description:
      ' Lists the attendees for the specified Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>. ',
    successDescription: 'Success',
  })
  .input(
    type({
      meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      'next-token?': type('string'),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 99'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListAttendeesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeetingsMeetingIdAttendees = os
  .route({
    method: 'POST',
    path: '/meetings/{meetingId}/attendees',
    description:
      ' Creates a new attendee for an active Amazon Chime SDK meeting. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>. ',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      ExternalUserId: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'The Amazon Chime SDK external user ID. An idempotency token. Links the attendee to an identity managed by a builder application.',
        ),
      'Tags?': type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('The tag key-value pairs.'),
    }),
  )
  .output(CreateAttendeeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetings = os
  .route({
    method: 'GET',
    path: '/meetings',
    description:
      ' Lists up to 100 active Amazon Chime SDK meetings. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'next-token?': type('string'),
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 99'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListMeetingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeetings = os
  .route({
    method: 'POST',
    path: '/meetings',
    description:
      ' Creates a new Amazon Chime SDK meeting in the specified media Region with no initial attendees. For more information about specifying media Regions, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/chime-sdk-meetings-regions.html">Amazon Chime SDK Media Regions</a> in the <i>Amazon Chime SDK Developer Guide</i> . For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i> . ',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      ClientRequestToken: type('string')
        .and(/[-_a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'The unique identifier for the client request. Use a different token for different meetings.',
        ),
      'ExternalMeetingId?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The external meeting ID.'),
      'MeetingHostId?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Reserved.'),
      'MediaRegion?': type('string').describe(
        '<p> The Region in which to create the meeting. Default: <code>us-east-1</code>. </p> <p> Available values: <code>af-south-1</code> , <code>ap-northeast-1</code> , <code>ap-northeast-2</code> , <code>ap-south-1</code> , <code>ap-southeast-1</code> , <code>ap-southeast-2</code> , <code>ca-central-1</code> , <code>eu-central-1</code> , <code>eu-north-1</code> , <code>eu-south-1</code> , <code>eu-west-1</code> , <code>eu-west-2</code> , <code>eu-west-3</code> , <code>sa-east-1</code> , <code>us-east-1</code> , <code>us-east-2</code> , <code>us-west-1</code> , <code>us-west-2</code> . </p>',
      ),
      'Tags?': type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The tag key-value pairs.'),
      'NotificationsConfiguration?': type({
        'SnsTopicArn?': type(ArnSchema).and(type('unknown').describe('The SNS topic ARN.')),
        'SqsQueueArn?': type(ArnSchema).and(type('unknown').describe('The SQS queue ARN.')),
      }).describe(
        ' The resource target configurations for receiving Amazon Chime SDK meeting and attendee event notifications. The Amazon Chime SDK supports resource targets located in the US East (N. Virginia) AWS Region (<code>us-east-1</code>). ',
      ),
    }),
  )
  .output(CreateMeetingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeetingsMeetingIdDialOuts = os
  .route({
    method: 'POST',
    path: '/meetings/{meetingId}/dial-outs',
    description:
      '<p>Uses the join token and call metadata in a meeting request (From number, To number, and so forth) to initiate an outbound call to a public switched telephone network (PSTN) and join them into a Chime meeting. Also ensures that the From number belongs to the customer.</p> <p>To play welcome audio or implement an interactive voice response (IVR), use the <code>CreateSipMediaApplicationCall</code> action with the corresponding SIP media application ID.</p>',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      FromPhoneNumber: type('string')
        .and(/^\+?[1-9]\d{1,14}$/)
        .describe('Phone number used as the caller ID when the remote party receives a call.'),
      ToPhoneNumber: type('string')
        .and(/^\+?[1-9]\d{1,14}$/)
        .describe('Phone number called when inviting someone to a meeting.'),
      JoinToken: type('string')
        .and(/^[a-zA-Z0-9+\/]+$/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'Token used by the Amazon Chime SDK attendee. Call the <a href="https://docs.aws.amazon.com/chime/latest/APIReference/API_CreateAttendee.html">CreateAttendee</a> action to get a join token.',
        ),
    }),
  )
  .output(CreateMeetingDialOutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingIdAttendeesAttendeeId = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}/attendees/{attendeeId}',
    description:
      ' Gets the Amazon Chime SDK attendee details for a specified meeting ID and attendee ID. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i> . ',
    successDescription: 'Success',
  })
  .input(
    type({
      meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      attendeeId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
    }),
  )
  .output(GetAttendeeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeetingsMeetingIdAttendeesAttendeeId = os
  .route({
    method: 'DELETE',
    path: '/meetings/{meetingId}/attendees/{attendeeId}',
    description:
      'Deletes an attendee from the specified Amazon Chime SDK meeting and deletes their <code>JoinToken</code>. Attendees are automatically deleted when a Amazon Chime SDK meeting is deleted. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      attendeeId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingId = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}',
    description:
      ' Gets the Amazon Chime SDK meeting details for the specified meeting ID. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i> . ',
    successDescription: 'Success',
  })
  .input(
    type({ meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/) }),
  )
  .output(GetMeetingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMeetingsMeetingId = os
  .route({
    method: 'DELETE',
    path: '/meetings/{meetingId}',
    description:
      'Deletes the specified Amazon Chime SDK meeting. The operation deletes all attendees, disconnects all clients, and prevents new clients from joining the meeting. For more information about the Amazon Chime SDK, see <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meetings-sdk.html">Using the Amazon Chime SDK</a> in the <i>Amazon Chime SDK Developer Guide</i>.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({ meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingIdAttendeesAttendeeIdTags = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}/attendees/{attendeeId}/tags',
    description: 'Lists the tags applied to an Amazon Chime SDK attendee resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      attendeeId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
    }),
  )
  .output(ListAttendeeTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMeetingsMeetingIdTags = os
  .route({
    method: 'GET',
    path: '/meetings/{meetingId}/tags',
    description: 'Lists the tags applied to an Amazon Chime SDK meeting resource.',
    successDescription: 'Success',
  })
  .input(
    type({ meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/) }),
  )
  .output(ListMeetingTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeetingsMeetingIdTranscriptionOperationStart = os
  .route({
    method: 'POST',
    path: '/meetings/{meetingId}/transcription#operation=start',
    description:
      '<p>Starts transcription for the specified <code>meetingId</code>. For more information, refer to <a href="https://docs.aws.amazon.com/chime-sdk/latest/dg/meeting-transcription.html"> Using Amazon Chime SDK live transcription </a> in the <i>Amazon Chime SDK Developer Guide</i>.</p> <p>If you specify an invalid configuration, a <code>TranscriptFailed</code> event will be sent with the contents of the <code>BadRequestException</code> generated by Amazon Transcribe. For more information on each parameter and which combinations are valid, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/API_streaming_StartStreamTranscription.html">StartStreamTranscription</a> API in the <i>Amazon Transcribe Developer Guide</i>.</p> <important> <p>Amazon Chime SDK live transcription is powered by Amazon Transcribe. Use of Amazon Transcribe is subject to the <a href="https://aws.amazon.com/service-terms/">AWS Service Terms</a>, including the terms specific to the AWS Machine Learning and Artificial Intelligence Services.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    type({
      meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      operation: type("'start'"),
      TranscriptionConfiguration: type({
        'EngineTranscribeSettings?': type(EngineTranscribeSettingsSchema).and(
          type('unknown').describe(
            'The transcription configuration settings passed to Amazon Transcribe.',
          ),
        ),
        'EngineTranscribeMedicalSettings?': type(EngineTranscribeMedicalSettingsSchema).and(
          type('unknown').describe(
            'The transcription configuration settings passed to Amazon Transcribe Medical.',
          ),
        ),
      }).describe(
        'The configuration for the current transcription operation. Must contain <code>EngineTranscribeSettings</code> or <code>EngineTranscribeMedicalSettings</code>.',
      ),
    }),
  )
  .output(StartMeetingTranscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeetingsMeetingIdTranscriptionOperationStop = os
  .route({
    method: 'POST',
    path: '/meetings/{meetingId}/transcription#operation=stop',
    description: 'Stops transcription for the specified <code>meetingId</code>.',
    successDescription: 'Success',
  })
  .input(
    type({
      meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      operation: type("'stop'"),
    }),
  )
  .output(StopMeetingTranscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationAdd = os
  .route({
    method: 'POST',
    path: '/meetings/{meetingId}/attendees/{attendeeId}/tags#operation=add',
    description: 'Applies the specified tags to the specified Amazon Chime SDK attendee.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      attendeeId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      operation: type("'add'"),
      Tags: type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('The tag key-value pairs.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeetingsMeetingIdTagsOperationAdd = os
  .route({
    method: 'POST',
    path: '/meetings/{meetingId}/tags#operation=add',
    description: 'Applies the specified tags to the specified Amazon Chime SDK meeting.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      operation: type("'add'"),
      Tags: type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The tag key-value pairs.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeetingsMeetingIdAttendeesAttendeeIdTagsOperationDelete = os
  .route({
    method: 'POST',
    path: '/meetings/{meetingId}/attendees/{attendeeId}/tags#operation=delete',
    description: 'Untags the specified tags from the specified Amazon Chime SDK attendee.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      attendeeId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      operation: type("'delete'"),
      TagKeys: type(type(TagKeySchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('The tag keys.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeetingsMeetingIdTagsOperationDelete = os
  .route({
    method: 'POST',
    path: '/meetings/{meetingId}/tags#operation=delete',
    description: 'Untags the specified tags from the specified Amazon Chime SDK meeting.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      meetingId: type('string').and(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
      operation: type("'delete'"),
      TagKeys: type(type(TagKeySchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The tag keys.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

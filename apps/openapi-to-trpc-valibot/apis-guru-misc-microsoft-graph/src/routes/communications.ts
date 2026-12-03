import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphAddLargeGalleryViewOperationSchema,
  MicrosoftGraphAttendanceRecordCollectionResponseSchema,
  MicrosoftGraphAttendanceRecordSchema,
  MicrosoftGraphAudioRoutingGroupCollectionResponseSchema,
  MicrosoftGraphAudioRoutingGroupSchema,
  MicrosoftGraphCallCollectionResponseSchema,
  MicrosoftGraphCallRecordsCallRecordCollectionResponseSchema,
  MicrosoftGraphCallRecordsCallRecordSchema,
  MicrosoftGraphCallRecordsDirectRoutingLogRowSchema,
  MicrosoftGraphCallRecordsPstnCallLogRowSchema,
  MicrosoftGraphCallRecordsSegmentCollectionResponseSchema,
  MicrosoftGraphCallRecordsSegmentSchema,
  MicrosoftGraphCallRecordsSessionCollectionResponseSchema,
  MicrosoftGraphCallRecordsSessionSchema,
  MicrosoftGraphCallSchema,
  MicrosoftGraphCancelMediaProcessingOperationSchema,
  MicrosoftGraphChatInfoSchema,
  MicrosoftGraphCloudCommunicationsSchema,
  MicrosoftGraphCommsOperationCollectionResponseSchema,
  MicrosoftGraphCommsOperationSchema,
  MicrosoftGraphContentSharingSessionCollectionResponseSchema,
  MicrosoftGraphContentSharingSessionSchema,
  MicrosoftGraphIncomingCallOptionsSchema,
  MicrosoftGraphInvitationParticipantInfoSchema,
  MicrosoftGraphInviteParticipantsOperationSchema,
  MicrosoftGraphMediaConfigSchema,
  MicrosoftGraphMeetingAttendanceReportCollectionResponseSchema,
  MicrosoftGraphMeetingAttendanceReportSchema,
  MicrosoftGraphMeetingParticipantsSchema,
  MicrosoftGraphModalitySchema,
  MicrosoftGraphMuteParticipantOperationSchema,
  MicrosoftGraphOnlineMeetingCollectionResponseSchema,
  MicrosoftGraphOnlineMeetingSchema,
  MicrosoftGraphParticipantCollectionResponseSchema,
  MicrosoftGraphParticipantInfoSchema,
  MicrosoftGraphParticipantSchema,
  MicrosoftGraphPlayPromptOperationSchema,
  MicrosoftGraphPresenceCollectionResponseSchema,
  MicrosoftGraphPresenceSchema,
  MicrosoftGraphPromptSchema,
  MicrosoftGraphRecordOperationSchema,
  MicrosoftGraphRecordingStatusSchema,
  MicrosoftGraphRejectReasonSchema,
  MicrosoftGraphScreenSharingRoleSchema,
  MicrosoftGraphStartHoldMusicOperationSchema,
  MicrosoftGraphStopHoldMusicOperationSchema,
  MicrosoftGraphSubscribeToToneOperationSchema,
  MicrosoftGraphTeleconferenceDeviceQualitySchema,
  MicrosoftGraphUnmuteParticipantOperationSchema,
  MicrosoftGraphUpdateRecordingStatusOperationSchema,
} from '../components'

const t = initTRPC.create()

export const communicationsRouter = t.router({
  getCommunications: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['id', 'calls', 'callRecords', 'onlineMeetings', 'presences'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'calls', 'callRecords', 'onlineMeetings', 'presences'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphCloudCommunicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunications: t.procedure
    .input(MicrosoftGraphCloudCommunicationsSchema)
    .output(MicrosoftGraphCloudCommunicationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecords: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'endDateTime',
                'endDateTime desc',
                'joinWebUrl',
                'joinWebUrl desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'modalities',
                'modalities desc',
                'organizer',
                'organizer desc',
                'participants',
                'participants desc',
                'startDateTime',
                'startDateTime desc',
                'type',
                'type desc',
                'version',
                'version desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'endDateTime',
                'joinWebUrl',
                'lastModifiedDateTime',
                'modalities',
                'organizer',
                'participants',
                'startDateTime',
                'type',
                'version',
                'sessions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'sessions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphCallRecordsCallRecordCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallRecords: t.procedure
    .input(MicrosoftGraphCallRecordsCallRecordSchema)
    .output(MicrosoftGraphCallRecordsCallRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsMicrosoftGraphCallRecordsGetDirectRoutingCallsFromDateTimeFromDateTimeToDateTimeToDateTime:
    t.procedure
      .input(
        v.object({
          fromDateTime: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
              ),
            ),
          ),
          toDateTime: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
              ),
            ),
          ),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphCallRecordsDirectRoutingLogRowSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsCallRecordsMicrosoftGraphCallRecordsGetPstnCallsFromDateTimeFromDateTimeToDateTimeToDateTime:
    t.procedure
      .input(
        v.object({
          fromDateTime: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
              ),
            ),
          ),
          toDateTime: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
              ),
            ),
          ),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([MicrosoftGraphCallRecordsPstnCallLogRowSchema, v.nullable(v.object({}))]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsCallRecordsCallRecordId: t.procedure
    .input(
      v.object({
        'callRecord-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'endDateTime',
                'joinWebUrl',
                'lastModifiedDateTime',
                'modalities',
                'organizer',
                'participants',
                'startDateTime',
                'type',
                'version',
                'sessions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'sessions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphCallRecordsCallRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallRecordsCallRecordId: t.procedure
    .input(v.object({ 'callRecord-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallRecordsCallRecordId: t.procedure
    .input(
      v.object({ 'callRecord-id': v.string(), body: MicrosoftGraphCallRecordsCallRecordSchema }),
    )
    .output(MicrosoftGraphCallRecordsCallRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessions: t.procedure
    .input(
      v.object({
        'callRecord-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'callee',
                'callee desc',
                'caller',
                'caller desc',
                'endDateTime',
                'endDateTime desc',
                'failureInfo',
                'failureInfo desc',
                'modalities',
                'modalities desc',
                'startDateTime',
                'startDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'callee',
                'caller',
                'endDateTime',
                'failureInfo',
                'modalities',
                'startDateTime',
                'segments',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'segments'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphCallRecordsSessionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallRecordsCallRecordIdSessions: t.procedure
    .input(v.object({ 'callRecord-id': v.string(), body: MicrosoftGraphCallRecordsSessionSchema }))
    .output(MicrosoftGraphCallRecordsSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsCount: t.procedure
    .input(
      v.object({
        'callRecord-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionId: t.procedure
    .input(
      v.object({
        'callRecord-id': v.string(),
        'session-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'callee',
                'caller',
                'endDateTime',
                'failureInfo',
                'modalities',
                'startDateTime',
                'segments',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'segments'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphCallRecordsSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallRecordsCallRecordIdSessionsSessionId: t.procedure
    .input(v.object({ 'callRecord-id': v.string(), 'session-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallRecordsCallRecordIdSessionsSessionId: t.procedure
    .input(
      v.object({
        'callRecord-id': v.string(),
        'session-id': v.string(),
        body: MicrosoftGraphCallRecordsSessionSchema,
      }),
    )
    .output(MicrosoftGraphCallRecordsSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegments: t.procedure
    .input(
      v.object({
        'callRecord-id': v.string(),
        'session-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'callee',
                'callee desc',
                'caller',
                'caller desc',
                'endDateTime',
                'endDateTime desc',
                'failureInfo',
                'failureInfo desc',
                'media',
                'media desc',
                'startDateTime',
                'startDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'callee',
                'caller',
                'endDateTime',
                'failureInfo',
                'media',
                'startDateTime',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphCallRecordsSegmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegments: t.procedure
    .input(
      v.object({
        'callRecord-id': v.string(),
        'session-id': v.string(),
        body: MicrosoftGraphCallRecordsSegmentSchema,
      }),
    )
    .output(MicrosoftGraphCallRecordsSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsCount: t.procedure
    .input(
      v.object({
        'callRecord-id': v.string(),
        'session-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId: t.procedure
    .input(
      v.object({
        'callRecord-id': v.string(),
        'session-id': v.string(),
        'segment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'callee',
                'caller',
                'endDateTime',
                'failureInfo',
                'media',
                'startDateTime',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphCallRecordsSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId: t.procedure
    .input(
      v.object({ 'callRecord-id': v.string(), 'session-id': v.string(), 'segment-id': v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId: t.procedure
    .input(
      v.object({
        'callRecord-id': v.string(),
        'session-id': v.string(),
        'segment-id': v.string(),
        body: MicrosoftGraphCallRecordsSegmentSchema,
      }),
    )
    .output(MicrosoftGraphCallRecordsSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCalls: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'callbackUri',
                'callbackUri desc',
                'callChainId',
                'callChainId desc',
                'callOptions',
                'callOptions desc',
                'callRoutes',
                'callRoutes desc',
                'chatInfo',
                'chatInfo desc',
                'direction',
                'direction desc',
                'incomingContext',
                'incomingContext desc',
                'mediaConfig',
                'mediaConfig desc',
                'mediaState',
                'mediaState desc',
                'meetingInfo',
                'meetingInfo desc',
                'myParticipantId',
                'myParticipantId desc',
                'requestedModalities',
                'requestedModalities desc',
                'resultInfo',
                'resultInfo desc',
                'source',
                'source desc',
                'state',
                'state desc',
                'subject',
                'subject desc',
                'targets',
                'targets desc',
                'tenantId',
                'tenantId desc',
                'toneInfo',
                'toneInfo desc',
                'transcription',
                'transcription desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'callbackUri',
                'callChainId',
                'callOptions',
                'callRoutes',
                'chatInfo',
                'direction',
                'incomingContext',
                'mediaConfig',
                'mediaState',
                'meetingInfo',
                'myParticipantId',
                'requestedModalities',
                'resultInfo',
                'source',
                'state',
                'subject',
                'targets',
                'tenantId',
                'toneInfo',
                'transcription',
                'audioRoutingGroups',
                'contentSharingSessions',
                'operations',
                'participants',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'audioRoutingGroups',
                'contentSharingSessions',
                'operations',
                'participants',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphCallCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCalls: t.procedure
    .input(MicrosoftGraphCallSchema)
    .output(MicrosoftGraphCallSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsMicrosoftGraphLogTeleconferenceDeviceQuality: t.procedure
    .input(v.partial(v.object({ quality: MicrosoftGraphTeleconferenceDeviceQualitySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallId: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'callbackUri',
                'callChainId',
                'callOptions',
                'callRoutes',
                'chatInfo',
                'direction',
                'incomingContext',
                'mediaConfig',
                'mediaState',
                'meetingInfo',
                'myParticipantId',
                'requestedModalities',
                'resultInfo',
                'source',
                'state',
                'subject',
                'targets',
                'tenantId',
                'toneInfo',
                'transcription',
                'audioRoutingGroups',
                'contentSharingSessions',
                'operations',
                'participants',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'audioRoutingGroups',
                'contentSharingSessions',
                'operations',
                'participants',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphCallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallId: t.procedure
    .input(v.object({ 'call-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallId: t.procedure
    .input(v.object({ 'call-id': v.string(), body: MicrosoftGraphCallSchema }))
    .output(MicrosoftGraphCallSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdAudioRoutingGroups: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'receivers',
                'receivers desc',
                'routingMode',
                'routingMode desc',
                'sources',
                'sources desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'receivers', 'routingMode', 'sources'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAudioRoutingGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdAudioRoutingGroups: t.procedure
    .input(v.object({ 'call-id': v.string(), body: MicrosoftGraphAudioRoutingGroupSchema }))
    .output(MicrosoftGraphAudioRoutingGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdAudioRoutingGroupsCount: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        'audioRoutingGroup-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'receivers', 'routingMode', 'sources'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAudioRoutingGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId: t.procedure
    .input(v.object({ 'call-id': v.string(), 'audioRoutingGroup-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        'audioRoutingGroup-id': v.string(),
        body: MicrosoftGraphAudioRoutingGroupSchema,
      }),
    )
    .output(MicrosoftGraphAudioRoutingGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdContentSharingSessions: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.literal('id')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphContentSharingSessionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdContentSharingSessions: t.procedure
    .input(v.object({ 'call-id': v.string(), body: MicrosoftGraphContentSharingSessionSchema }))
    .output(MicrosoftGraphContentSharingSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdContentSharingSessionsCount: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        'contentSharingSession-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.literal('id')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphContentSharingSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId: t.procedure
    .input(v.object({ 'call-id': v.string(), 'contentSharingSession-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        'contentSharingSession-id': v.string(),
        body: MicrosoftGraphContentSharingSessionSchema,
      }),
    )
    .output(MicrosoftGraphContentSharingSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphAddLargeGalleryView: t.procedure
    .input(v.object({ 'call-id': v.string(), clientContext: v.optional(v.nullable(v.string())) }))
    .output(v.union([MicrosoftGraphAddLargeGalleryViewOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphAnswer: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        acceptedModalities: v.optional(
          v.array(v.union([MicrosoftGraphModalitySchema, v.nullable(v.object({}))])),
        ),
        callOptions: v.optional(
          v.union([MicrosoftGraphIncomingCallOptionsSchema, v.nullable(v.object({}))]),
        ),
        callbackUri: v.optional(v.string()),
        mediaConfig: v.optional(MicrosoftGraphMediaConfigSchema),
        participantCapacity: v.optional(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphCancelMediaProcessing: t.procedure
    .input(v.object({ 'call-id': v.string(), clientContext: v.optional(v.nullable(v.string())) }))
    .output(v.union([MicrosoftGraphCancelMediaProcessingOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphChangeScreenSharingRole: t.procedure
    .input(
      v.object({ 'call-id': v.string(), role: v.optional(MicrosoftGraphScreenSharingRoleSchema) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphKeepAlive: t.procedure
    .input(v.object({ 'call-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphMute: t.procedure
    .input(v.object({ 'call-id': v.string(), clientContext: v.optional(v.nullable(v.string())) }))
    .output(v.union([MicrosoftGraphMuteParticipantOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphPlayPrompt: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        clientContext: v.optional(v.nullable(v.string())),
        prompts: v.optional(v.array(MicrosoftGraphPromptSchema)),
      }),
    )
    .output(v.union([MicrosoftGraphPlayPromptOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphRecordResponse: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        bargeInAllowed: v.optional(v.nullable(v.boolean()), false),
        clientContext: v.optional(v.nullable(v.string())),
        initialSilenceTimeoutInSeconds: v.optional(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        maxRecordDurationInSeconds: v.optional(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        maxSilenceTimeoutInSeconds: v.optional(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        playBeep: v.optional(v.nullable(v.boolean()), false),
        prompts: v.optional(
          v.array(v.union([MicrosoftGraphPromptSchema, v.nullable(v.object({}))])),
        ),
        stopTones: v.optional(v.array(v.nullable(v.string()))),
      }),
    )
    .output(v.union([MicrosoftGraphRecordOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphRedirect: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        callbackUri: v.optional(v.nullable(v.string())),
        targets: v.optional(v.array(MicrosoftGraphInvitationParticipantInfoSchema)),
        timeout: v.optional(
          v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphReject: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        callbackUri: v.optional(v.nullable(v.string())),
        reason: v.optional(v.union([MicrosoftGraphRejectReasonSchema, v.nullable(v.object({}))])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphSubscribeToTone: t.procedure
    .input(v.object({ 'call-id': v.string(), clientContext: v.optional(v.nullable(v.string())) }))
    .output(v.union([MicrosoftGraphSubscribeToToneOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphTransfer: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        transferTarget: v.optional(MicrosoftGraphInvitationParticipantInfoSchema),
        transferee: v.optional(
          v.union([MicrosoftGraphParticipantInfoSchema, v.nullable(v.object({}))]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphUnmute: t.procedure
    .input(v.object({ 'call-id': v.string(), clientContext: v.optional(v.nullable(v.string())) }))
    .output(v.union([MicrosoftGraphUnmuteParticipantOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphUpdateRecordingStatus: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        clientContext: v.optional(v.nullable(v.string())),
        status: v.optional(MicrosoftGraphRecordingStatusSchema),
      }),
    )
    .output(v.union([MicrosoftGraphUpdateRecordingStatusOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdOperations: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'clientContext',
                'clientContext desc',
                'resultInfo',
                'resultInfo desc',
                'status',
                'status desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'clientContext', 'resultInfo', 'status'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphCommsOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdOperations: t.procedure
    .input(v.object({ 'call-id': v.string(), body: MicrosoftGraphCommsOperationSchema }))
    .output(MicrosoftGraphCommsOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdOperationsCount: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdOperationsCommsOperationId: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        'commsOperation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'clientContext', 'resultInfo', 'status'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphCommsOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdOperationsCommsOperationId: t.procedure
    .input(v.object({ 'call-id': v.string(), 'commsOperation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdOperationsCommsOperationId: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        'commsOperation-id': v.string(),
        body: MicrosoftGraphCommsOperationSchema,
      }),
    )
    .output(MicrosoftGraphCommsOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdParticipants: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'info',
                'info desc',
                'isInLobby',
                'isInLobby desc',
                'isMuted',
                'isMuted desc',
                'mediaStreams',
                'mediaStreams desc',
                'metadata',
                'metadata desc',
                'recordingInfo',
                'recordingInfo desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'info',
                'isInLobby',
                'isMuted',
                'mediaStreams',
                'metadata',
                'recordingInfo',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphParticipantCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipants: t.procedure
    .input(v.object({ 'call-id': v.string(), body: MicrosoftGraphParticipantSchema }))
    .output(MicrosoftGraphParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdParticipantsCount: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsMicrosoftGraphInvite: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        clientContext: v.optional(v.nullable(v.string())),
        participants: v.optional(v.array(MicrosoftGraphInvitationParticipantInfoSchema)),
      }),
    )
    .output(v.union([MicrosoftGraphInviteParticipantsOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdParticipantsParticipantId: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        'participant-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'info',
                'isInLobby',
                'isMuted',
                'mediaStreams',
                'metadata',
                'recordingInfo',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphParticipantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdParticipantsParticipantId: t.procedure
    .input(v.object({ 'call-id': v.string(), 'participant-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdParticipantsParticipantId: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        'participant-id': v.string(),
        body: MicrosoftGraphParticipantSchema,
      }),
    )
    .output(MicrosoftGraphParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphMute: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        'participant-id': v.string(),
        clientContext: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.union([MicrosoftGraphMuteParticipantOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphStartHoldMusic: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        'participant-id': v.string(),
        clientContext: v.optional(v.nullable(v.string())),
        customPrompt: v.optional(v.union([MicrosoftGraphPromptSchema, v.nullable(v.object({}))])),
      }),
    )
    .output(v.union([MicrosoftGraphStartHoldMusicOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphStopHoldMusic: t.procedure
    .input(
      v.object({
        'call-id': v.string(),
        'participant-id': v.string(),
        clientContext: v.optional(v.nullable(v.string())),
      }),
    )
    .output(v.union([MicrosoftGraphStopHoldMusicOperationSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsMicrosoftGraphGetPresencesByUserId: t.procedure
    .input(v.partial(v.object({ ids: v.array(v.string()) })))
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphPresenceSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetings: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'allowAttendeeToEnableCamera',
                'allowAttendeeToEnableCamera desc',
                'allowAttendeeToEnableMic',
                'allowAttendeeToEnableMic desc',
                'allowedPresenters',
                'allowedPresenters desc',
                'allowMeetingChat',
                'allowMeetingChat desc',
                'allowTeamworkReactions',
                'allowTeamworkReactions desc',
                'attendeeReport',
                'attendeeReport desc',
                'audioConferencing',
                'audioConferencing desc',
                'broadcastSettings',
                'broadcastSettings desc',
                'chatInfo',
                'chatInfo desc',
                'creationDateTime',
                'creationDateTime desc',
                'endDateTime',
                'endDateTime desc',
                'externalId',
                'externalId desc',
                'isBroadcast',
                'isBroadcast desc',
                'isEntryExitAnnounced',
                'isEntryExitAnnounced desc',
                'joinInformation',
                'joinInformation desc',
                'joinMeetingIdSettings',
                'joinMeetingIdSettings desc',
                'joinWebUrl',
                'joinWebUrl desc',
                'lobbyBypassSettings',
                'lobbyBypassSettings desc',
                'participants',
                'participants desc',
                'recordAutomatically',
                'recordAutomatically desc',
                'startDateTime',
                'startDateTime desc',
                'subject',
                'subject desc',
                'videoTeleconferenceId',
                'videoTeleconferenceId desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'allowAttendeeToEnableCamera',
                'allowAttendeeToEnableMic',
                'allowedPresenters',
                'allowMeetingChat',
                'allowTeamworkReactions',
                'attendeeReport',
                'audioConferencing',
                'broadcastSettings',
                'chatInfo',
                'creationDateTime',
                'endDateTime',
                'externalId',
                'isBroadcast',
                'isEntryExitAnnounced',
                'joinInformation',
                'joinMeetingIdSettings',
                'joinWebUrl',
                'lobbyBypassSettings',
                'participants',
                'recordAutomatically',
                'startDateTime',
                'subject',
                'videoTeleconferenceId',
                'attendanceReports',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'attendanceReports'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphOnlineMeetingCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsOnlineMeetings: t.procedure
    .input(MicrosoftGraphOnlineMeetingSchema)
    .output(MicrosoftGraphOnlineMeetingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsOnlineMeetingsMicrosoftGraphCreateOrGet: t.procedure
    .input(
      v.partial(
        v.object({
          chatInfo: v.union([MicrosoftGraphChatInfoSchema, v.nullable(v.object({}))]),
          endDateTime: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
              ),
            ),
          ),
          externalId: v.string(),
          participants: v.union([
            MicrosoftGraphMeetingParticipantsSchema,
            v.nullable(v.object({})),
          ]),
          startDateTime: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
              ),
            ),
          ),
          subject: v.nullable(v.string()),
        }),
      ),
    )
    .output(v.union([MicrosoftGraphOnlineMeetingSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingId: t.procedure
    .input(
      v.object({
        'onlineMeeting-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'allowAttendeeToEnableCamera',
                'allowAttendeeToEnableMic',
                'allowedPresenters',
                'allowMeetingChat',
                'allowTeamworkReactions',
                'attendeeReport',
                'audioConferencing',
                'broadcastSettings',
                'chatInfo',
                'creationDateTime',
                'endDateTime',
                'externalId',
                'isBroadcast',
                'isEntryExitAnnounced',
                'joinInformation',
                'joinMeetingIdSettings',
                'joinWebUrl',
                'lobbyBypassSettings',
                'participants',
                'recordAutomatically',
                'startDateTime',
                'subject',
                'videoTeleconferenceId',
                'attendanceReports',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'attendanceReports'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOnlineMeetingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsOnlineMeetingsOnlineMeetingId: t.procedure
    .input(v.object({ 'onlineMeeting-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsOnlineMeetingsOnlineMeetingId: t.procedure
    .input(v.object({ 'onlineMeeting-id': v.string(), body: MicrosoftGraphOnlineMeetingSchema }))
    .output(MicrosoftGraphOnlineMeetingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReports: t.procedure
    .input(
      v.object({
        'onlineMeeting-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'meetingEndDateTime',
                'meetingEndDateTime desc',
                'meetingStartDateTime',
                'meetingStartDateTime desc',
                'totalParticipantCount',
                'totalParticipantCount desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'meetingEndDateTime',
                'meetingStartDateTime',
                'totalParticipantCount',
                'attendanceRecords',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'attendanceRecords'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphMeetingAttendanceReportCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReports: t.procedure
    .input(
      v.object({
        'onlineMeeting-id': v.string(),
        body: MicrosoftGraphMeetingAttendanceReportSchema,
      }),
    )
    .output(MicrosoftGraphMeetingAttendanceReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsCount: t.procedure
    .input(
      v.object({
        'onlineMeeting-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId:
    t.procedure
      .input(
        v.object({
          'onlineMeeting-id': v.string(),
          'meetingAttendanceReport-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'meetingEndDateTime',
                  'meetingStartDateTime',
                  'totalParticipantCount',
                  'attendanceRecords',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'attendanceRecords'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphMeetingAttendanceReportSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId:
    t.procedure
      .input(v.object({ 'onlineMeeting-id': v.string(), 'meetingAttendanceReport-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId:
    t.procedure
      .input(
        v.object({
          'onlineMeeting-id': v.string(),
          'meetingAttendanceReport-id': v.string(),
          body: MicrosoftGraphMeetingAttendanceReportSchema,
        }),
      )
      .output(MicrosoftGraphMeetingAttendanceReportSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecords:
    t.procedure
      .input(
        v.object({
          'onlineMeeting-id': v.string(),
          'meetingAttendanceReport-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'id desc',
                  'attendanceIntervals',
                  'attendanceIntervals desc',
                  'emailAddress',
                  'emailAddress desc',
                  'identity',
                  'identity desc',
                  'role',
                  'role desc',
                  'totalAttendanceInSeconds',
                  'totalAttendanceInSeconds desc',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'attendanceIntervals',
                  'emailAddress',
                  'identity',
                  'role',
                  'totalAttendanceInSeconds',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAttendanceRecordCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecords:
    t.procedure
      .input(
        v.object({
          'onlineMeeting-id': v.string(),
          'meetingAttendanceReport-id': v.string(),
          body: MicrosoftGraphAttendanceRecordSchema,
        }),
      )
      .output(MicrosoftGraphAttendanceRecordSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsCount:
    t.procedure
      .input(
        v.object({
          'onlineMeeting-id': v.string(),
          'meetingAttendanceReport-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId:
    t.procedure
      .input(
        v.object({
          'onlineMeeting-id': v.string(),
          'meetingAttendanceReport-id': v.string(),
          'attendanceRecord-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'attendanceIntervals',
                  'emailAddress',
                  'identity',
                  'role',
                  'totalAttendanceInSeconds',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphAttendanceRecordSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId:
    t.procedure
      .input(
        v.object({
          'onlineMeeting-id': v.string(),
          'meetingAttendanceReport-id': v.string(),
          'attendanceRecord-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId:
    t.procedure
      .input(
        v.object({
          'onlineMeeting-id': v.string(),
          'meetingAttendanceReport-id': v.string(),
          'attendanceRecord-id': v.string(),
          body: MicrosoftGraphAttendanceRecordSchema,
        }),
      )
      .output(MicrosoftGraphAttendanceRecordSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendeeReport: t.procedure
    .input(v.object({ 'onlineMeeting-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommunicationsOnlineMeetingsOnlineMeetingIdAttendeeReport: t.procedure
    .input(v.object({ 'onlineMeeting-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsPresences: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'activity',
                'activity desc',
                'availability',
                'availability desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'activity', 'availability'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphPresenceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresences: t.procedure
    .input(MicrosoftGraphPresenceSchema)
    .output(MicrosoftGraphPresenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsPresencesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsPresencesPresenceId: t.procedure
    .input(
      v.object({
        'presence-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'activity', 'availability'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphPresenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsPresencesPresenceId: t.procedure
    .input(v.object({ 'presence-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsPresencesPresenceId: t.procedure
    .input(v.object({ 'presence-id': v.string(), body: MicrosoftGraphPresenceSchema }))
    .output(MicrosoftGraphPresenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphClearPresence: t.procedure
    .input(v.object({ 'presence-id': v.string(), sessionId: v.optional(v.nullable(v.string())) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphClearUserPreferredPresence: t.procedure
    .input(v.object({ 'presence-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphSetPresence: t.procedure
    .input(
      v.object({
        'presence-id': v.string(),
        activity: v.optional(v.string()),
        availability: v.optional(v.string()),
        expirationDuration: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
              v.regex(/^-?P([0-9]+D)?(T([0-9]+H)?([0-9]+M)?([0-9]+([.][0-9]+)?S)?)?$/),
            ),
          ),
        ),
        sessionId: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphSetUserPreferredPresence: t.procedure
    .input(
      v.object({
        'presence-id': v.string(),
        activity: v.optional(v.string()),
        availability: v.optional(v.string()),
        expirationDuration: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
              v.regex(/^-?P([0-9]+D)?(T([0-9]+H)?([0-9]+M)?([0-9]+([.][0-9]+)?S)?)?$/),
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

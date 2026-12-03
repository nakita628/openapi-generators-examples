import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $select: z
          .array(z.enum(['id', 'calls', 'callRecords', 'onlineMeetings', 'presences']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'calls', 'callRecords', 'onlineMeetings', 'presences']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'sessions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsMicrosoftGraphCallRecordsGetDirectRoutingCallsFromDateTimeFromDateTimeToDateTimeToDateTime:
    t.procedure
      .input(
        z.object({
          fromDateTime: z.iso
            .datetime({ offset: true })
            .regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            )
            .nullable(),
          toDateTime: z.iso
            .datetime({ offset: true })
            .regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            )
            .nullable(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphCallRecordsDirectRoutingLogRowSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsCallRecordsMicrosoftGraphCallRecordsGetPstnCallsFromDateTimeFromDateTimeToDateTimeToDateTime:
    t.procedure
      .input(
        z.object({
          fromDateTime: z.iso
            .datetime({ offset: true })
            .regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            )
            .nullable(),
          toDateTime: z.iso
            .datetime({ offset: true })
            .regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            )
            .nullable(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([MicrosoftGraphCallRecordsPstnCallLogRowSchema, z.object({}).nullable()]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsCallRecordsCallRecordId: t.procedure
    .input(
      z.object({
        'callRecord-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'sessions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphCallRecordsCallRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallRecordsCallRecordId: t.procedure
    .input(z.object({ 'callRecord-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallRecordsCallRecordId: t.procedure
    .input(
      z.object({ 'callRecord-id': z.string(), body: MicrosoftGraphCallRecordsCallRecordSchema }),
    )
    .output(MicrosoftGraphCallRecordsCallRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessions: t.procedure
    .input(
      z.object({
        'callRecord-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'callee',
              'caller',
              'endDateTime',
              'failureInfo',
              'modalities',
              'startDateTime',
              'segments',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'segments']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphCallRecordsSessionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallRecordsCallRecordIdSessions: t.procedure
    .input(z.object({ 'callRecord-id': z.string(), body: MicrosoftGraphCallRecordsSessionSchema }))
    .output(MicrosoftGraphCallRecordsSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsCount: t.procedure
    .input(
      z.object({
        'callRecord-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionId: t.procedure
    .input(
      z.object({
        'callRecord-id': z.string(),
        'session-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'callee',
              'caller',
              'endDateTime',
              'failureInfo',
              'modalities',
              'startDateTime',
              'segments',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'segments']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphCallRecordsSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallRecordsCallRecordIdSessionsSessionId: t.procedure
    .input(z.object({ 'callRecord-id': z.string(), 'session-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallRecordsCallRecordIdSessionsSessionId: t.procedure
    .input(
      z.object({
        'callRecord-id': z.string(),
        'session-id': z.string(),
        body: MicrosoftGraphCallRecordsSessionSchema,
      }),
    )
    .output(MicrosoftGraphCallRecordsSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegments: t.procedure
    .input(
      z.object({
        'callRecord-id': z.string(),
        'session-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'callee',
              'caller',
              'endDateTime',
              'failureInfo',
              'media',
              'startDateTime',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphCallRecordsSegmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegments: t.procedure
    .input(
      z.object({
        'callRecord-id': z.string(),
        'session-id': z.string(),
        body: MicrosoftGraphCallRecordsSegmentSchema,
      }),
    )
    .output(MicrosoftGraphCallRecordsSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsCount: t.procedure
    .input(
      z.object({
        'callRecord-id': z.string(),
        'session-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId: t.procedure
    .input(
      z.object({
        'callRecord-id': z.string(),
        'session-id': z.string(),
        'segment-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'callee',
              'caller',
              'endDateTime',
              'failureInfo',
              'media',
              'startDateTime',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphCallRecordsSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId: t.procedure
    .input(
      z.object({ 'callRecord-id': z.string(), 'session-id': z.string(), 'segment-id': z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId: t.procedure
    .input(
      z.object({
        'callRecord-id': z.string(),
        'session-id': z.string(),
        'segment-id': z.string(),
        body: MicrosoftGraphCallRecordsSegmentSchema,
      }),
    )
    .output(MicrosoftGraphCallRecordsSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCalls: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'audioRoutingGroups',
              'contentSharingSessions',
              'operations',
              'participants',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsMicrosoftGraphLogTeleconferenceDeviceQuality: t.procedure
    .input(z.object({ quality: MicrosoftGraphTeleconferenceDeviceQualitySchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallId: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'audioRoutingGroups',
              'contentSharingSessions',
              'operations',
              'participants',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphCallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallId: t.procedure
    .input(z.object({ 'call-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallId: t.procedure
    .input(z.object({ 'call-id': z.string(), body: MicrosoftGraphCallSchema }))
    .output(MicrosoftGraphCallSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdAudioRoutingGroups: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'receivers',
              'receivers desc',
              'routingMode',
              'routingMode desc',
              'sources',
              'sources desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'receivers', 'routingMode', 'sources']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAudioRoutingGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdAudioRoutingGroups: t.procedure
    .input(z.object({ 'call-id': z.string(), body: MicrosoftGraphAudioRoutingGroupSchema }))
    .output(MicrosoftGraphAudioRoutingGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdAudioRoutingGroupsCount: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        'audioRoutingGroup-id': z.string(),
        $select: z
          .array(z.enum(['id', 'receivers', 'routingMode', 'sources']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAudioRoutingGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId: t.procedure
    .input(z.object({ 'call-id': z.string(), 'audioRoutingGroup-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        'audioRoutingGroup-id': z.string(),
        body: MicrosoftGraphAudioRoutingGroupSchema,
      }),
    )
    .output(MicrosoftGraphAudioRoutingGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdContentSharingSessions: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.literal('id'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphContentSharingSessionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdContentSharingSessions: t.procedure
    .input(z.object({ 'call-id': z.string(), body: MicrosoftGraphContentSharingSessionSchema }))
    .output(MicrosoftGraphContentSharingSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdContentSharingSessionsCount: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        'contentSharingSession-id': z.string(),
        $select: z
          .array(z.literal('id'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphContentSharingSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId: t.procedure
    .input(z.object({ 'call-id': z.string(), 'contentSharingSession-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        'contentSharingSession-id': z.string(),
        body: MicrosoftGraphContentSharingSessionSchema,
      }),
    )
    .output(MicrosoftGraphContentSharingSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphAddLargeGalleryView: t.procedure
    .input(
      z.object({ 'call-id': z.string(), clientContext: z.string().nullable().exactOptional() }),
    )
    .output(z.union([MicrosoftGraphAddLargeGalleryViewOperationSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphAnswer: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        acceptedModalities: z
          .array(z.union([MicrosoftGraphModalitySchema, z.object({}).nullable()]))
          .exactOptional(),
        callOptions: z
          .union([MicrosoftGraphIncomingCallOptionsSchema, z.object({}).nullable()])
          .exactOptional(),
        callbackUri: z.string().exactOptional(),
        mediaConfig: MicrosoftGraphMediaConfigSchema.exactOptional(),
        participantCapacity: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphCancelMediaProcessing: t.procedure
    .input(
      z.object({ 'call-id': z.string(), clientContext: z.string().nullable().exactOptional() }),
    )
    .output(z.union([MicrosoftGraphCancelMediaProcessingOperationSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphChangeScreenSharingRole: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        role: MicrosoftGraphScreenSharingRoleSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphKeepAlive: t.procedure
    .input(z.object({ 'call-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphMute: t.procedure
    .input(
      z.object({ 'call-id': z.string(), clientContext: z.string().nullable().exactOptional() }),
    )
    .output(z.union([MicrosoftGraphMuteParticipantOperationSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphPlayPrompt: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        clientContext: z.string().nullable().exactOptional(),
        prompts: z.array(MicrosoftGraphPromptSchema).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphPlayPromptOperationSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphRecordResponse: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        bargeInAllowed: z.boolean().nullable().default(false).exactOptional(),
        clientContext: z.string().nullable().exactOptional(),
        initialSilenceTimeoutInSeconds: z
          .int32()
          .min(-2147483648)
          .max(2147483647)
          .nullable()
          .exactOptional(),
        maxRecordDurationInSeconds: z
          .int32()
          .min(-2147483648)
          .max(2147483647)
          .nullable()
          .exactOptional(),
        maxSilenceTimeoutInSeconds: z
          .int32()
          .min(-2147483648)
          .max(2147483647)
          .nullable()
          .exactOptional(),
        playBeep: z.boolean().nullable().default(false).exactOptional(),
        prompts: z
          .array(z.union([MicrosoftGraphPromptSchema, z.object({}).nullable()]))
          .exactOptional(),
        stopTones: z.array(z.string().nullable()).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphRecordOperationSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphRedirect: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        callbackUri: z.string().nullable().exactOptional(),
        targets: z.array(MicrosoftGraphInvitationParticipantInfoSchema).exactOptional(),
        timeout: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphReject: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        callbackUri: z.string().nullable().exactOptional(),
        reason: z
          .union([MicrosoftGraphRejectReasonSchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphSubscribeToTone: t.procedure
    .input(
      z.object({ 'call-id': z.string(), clientContext: z.string().nullable().exactOptional() }),
    )
    .output(z.union([MicrosoftGraphSubscribeToToneOperationSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphTransfer: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        transferTarget: MicrosoftGraphInvitationParticipantInfoSchema.exactOptional(),
        transferee: z
          .union([MicrosoftGraphParticipantInfoSchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphUnmute: t.procedure
    .input(
      z.object({ 'call-id': z.string(), clientContext: z.string().nullable().exactOptional() }),
    )
    .output(z.union([MicrosoftGraphUnmuteParticipantOperationSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphUpdateRecordingStatus: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        clientContext: z.string().nullable().exactOptional(),
        status: MicrosoftGraphRecordingStatusSchema.exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphUpdateRecordingStatusOperationSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdOperations: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'clientContext',
              'clientContext desc',
              'resultInfo',
              'resultInfo desc',
              'status',
              'status desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'clientContext', 'resultInfo', 'status']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphCommsOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdOperations: t.procedure
    .input(z.object({ 'call-id': z.string(), body: MicrosoftGraphCommsOperationSchema }))
    .output(MicrosoftGraphCommsOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdOperationsCount: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdOperationsCommsOperationId: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        'commsOperation-id': z.string(),
        $select: z
          .array(z.enum(['id', 'clientContext', 'resultInfo', 'status']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphCommsOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdOperationsCommsOperationId: t.procedure
    .input(z.object({ 'call-id': z.string(), 'commsOperation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdOperationsCommsOperationId: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        'commsOperation-id': z.string(),
        body: MicrosoftGraphCommsOperationSchema,
      }),
    )
    .output(MicrosoftGraphCommsOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdParticipants: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'info',
              'isInLobby',
              'isMuted',
              'mediaStreams',
              'metadata',
              'recordingInfo',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphParticipantCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipants: t.procedure
    .input(z.object({ 'call-id': z.string(), body: MicrosoftGraphParticipantSchema }))
    .output(MicrosoftGraphParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdParticipantsCount: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsMicrosoftGraphInvite: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        clientContext: z.string().nullable().exactOptional(),
        participants: z.array(MicrosoftGraphInvitationParticipantInfoSchema).exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphInviteParticipantsOperationSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdParticipantsParticipantId: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        'participant-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'info',
              'isInLobby',
              'isMuted',
              'mediaStreams',
              'metadata',
              'recordingInfo',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphParticipantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdParticipantsParticipantId: t.procedure
    .input(z.object({ 'call-id': z.string(), 'participant-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdParticipantsParticipantId: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        'participant-id': z.string(),
        body: MicrosoftGraphParticipantSchema,
      }),
    )
    .output(MicrosoftGraphParticipantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphMute: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        'participant-id': z.string(),
        clientContext: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphMuteParticipantOperationSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphStartHoldMusic: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        'participant-id': z.string(),
        clientContext: z.string().nullable().exactOptional(),
        customPrompt: z
          .union([MicrosoftGraphPromptSchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphStartHoldMusicOperationSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphStopHoldMusic: t.procedure
    .input(
      z.object({
        'call-id': z.string(),
        'participant-id': z.string(),
        clientContext: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphStopHoldMusicOperationSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsMicrosoftGraphGetPresencesByUserId: t.procedure
    .input(z.object({ ids: z.array(z.string()).exactOptional() }))
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphPresenceSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetings: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'attendanceReports']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsOnlineMeetingsMicrosoftGraphCreateOrGet: t.procedure
    .input(
      z.object({
        chatInfo: z.union([MicrosoftGraphChatInfoSchema, z.object({}).nullable()]).exactOptional(),
        endDateTime: z.iso
          .datetime({ offset: true })
          .regex(
            /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
          )
          .nullable()
          .exactOptional(),
        externalId: z.string().exactOptional(),
        participants: z
          .union([MicrosoftGraphMeetingParticipantsSchema, z.object({}).nullable()])
          .exactOptional(),
        startDateTime: z.iso
          .datetime({ offset: true })
          .regex(
            /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
          )
          .nullable()
          .exactOptional(),
        subject: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.union([MicrosoftGraphOnlineMeetingSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingId: t.procedure
    .input(
      z.object({
        'onlineMeeting-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'attendanceReports']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOnlineMeetingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsOnlineMeetingsOnlineMeetingId: t.procedure
    .input(z.object({ 'onlineMeeting-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsOnlineMeetingsOnlineMeetingId: t.procedure
    .input(z.object({ 'onlineMeeting-id': z.string(), body: MicrosoftGraphOnlineMeetingSchema }))
    .output(MicrosoftGraphOnlineMeetingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReports: t.procedure
    .input(
      z.object({
        'onlineMeeting-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'meetingEndDateTime',
              'meetingEndDateTime desc',
              'meetingStartDateTime',
              'meetingStartDateTime desc',
              'totalParticipantCount',
              'totalParticipantCount desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'meetingEndDateTime',
              'meetingStartDateTime',
              'totalParticipantCount',
              'attendanceRecords',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'attendanceRecords']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphMeetingAttendanceReportCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReports: t.procedure
    .input(
      z.object({
        'onlineMeeting-id': z.string(),
        body: MicrosoftGraphMeetingAttendanceReportSchema,
      }),
    )
    .output(MicrosoftGraphMeetingAttendanceReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsCount: t.procedure
    .input(
      z.object({
        'onlineMeeting-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId:
    t.procedure
      .input(
        z.object({
          'onlineMeeting-id': z.string(),
          'meetingAttendanceReport-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'meetingEndDateTime',
                'meetingStartDateTime',
                'totalParticipantCount',
                'attendanceRecords',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'attendanceRecords']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphMeetingAttendanceReportSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId:
    t.procedure
      .input(z.object({ 'onlineMeeting-id': z.string(), 'meetingAttendanceReport-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId:
    t.procedure
      .input(
        z.object({
          'onlineMeeting-id': z.string(),
          'meetingAttendanceReport-id': z.string(),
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
        z.object({
          'onlineMeeting-id': z.string(),
          'meetingAttendanceReport-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'attendanceIntervals',
                'emailAddress',
                'identity',
                'role',
                'totalAttendanceInSeconds',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAttendanceRecordCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecords:
    t.procedure
      .input(
        z.object({
          'onlineMeeting-id': z.string(),
          'meetingAttendanceReport-id': z.string(),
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
        z.object({
          'onlineMeeting-id': z.string(),
          'meetingAttendanceReport-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId:
    t.procedure
      .input(
        z.object({
          'onlineMeeting-id': z.string(),
          'meetingAttendanceReport-id': z.string(),
          'attendanceRecord-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'attendanceIntervals',
                'emailAddress',
                'identity',
                'role',
                'totalAttendanceInSeconds',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAttendanceRecordSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId:
    t.procedure
      .input(
        z.object({
          'onlineMeeting-id': z.string(),
          'meetingAttendanceReport-id': z.string(),
          'attendanceRecord-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId:
    t.procedure
      .input(
        z.object({
          'onlineMeeting-id': z.string(),
          'meetingAttendanceReport-id': z.string(),
          'attendanceRecord-id': z.string(),
          body: MicrosoftGraphAttendanceRecordSchema,
        }),
      )
      .output(MicrosoftGraphAttendanceRecordSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendeeReport: t.procedure
    .input(z.object({ 'onlineMeeting-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommunicationsOnlineMeetingsOnlineMeetingIdAttendeeReport: t.procedure
    .input(z.object({ 'onlineMeeting-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsPresences: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'activity',
              'activity desc',
              'availability',
              'availability desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'activity', 'availability']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsPresencesPresenceId: t.procedure
    .input(
      z.object({
        'presence-id': z.string(),
        $select: z
          .array(z.enum(['id', 'activity', 'availability']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphPresenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsPresencesPresenceId: t.procedure
    .input(z.object({ 'presence-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsPresencesPresenceId: t.procedure
    .input(z.object({ 'presence-id': z.string(), body: MicrosoftGraphPresenceSchema }))
    .output(MicrosoftGraphPresenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphClearPresence: t.procedure
    .input(
      z.object({ 'presence-id': z.string(), sessionId: z.string().nullable().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphClearUserPreferredPresence: t.procedure
    .input(z.object({ 'presence-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphSetPresence: t.procedure
    .input(
      z.object({
        'presence-id': z.string(),
        activity: z.string().exactOptional(),
        availability: z.string().exactOptional(),
        expirationDuration: z.iso
          .duration()
          .regex(/^-?P([0-9]+D)?(T([0-9]+H)?([0-9]+M)?([0-9]+([.][0-9]+)?S)?)?$/)
          .nullable()
          .exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphSetUserPreferredPresence: t.procedure
    .input(
      z.object({
        'presence-id': z.string(),
        activity: z.string().exactOptional(),
        availability: z.string().exactOptional(),
        expirationDuration: z.iso
          .duration()
          .regex(/^-?P([0-9]+D)?(T([0-9]+H)?([0-9]+M)?([0-9]+([.][0-9]+)?S)?)?$/)
          .nullable()
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

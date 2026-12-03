import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'calls', 'callRecords', 'onlineMeetings', 'presences']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'calls', 'callRecords', 'onlineMeetings', 'presences']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCloudCommunicationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunications: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphCloudCommunicationsSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCloudCommunicationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'sessions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallRecordsCallRecordCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallRecords: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphCallRecordsCallRecordSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallRecordsCallRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsMicrosoftGraphCallRecordsGetDirectRoutingCallsFromDateTimeFromDateTimeToDateTimeToDateTime:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            fromDateTime: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
            toDateTime: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphCallRecordsDirectRoutingLogRowSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
                ),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsCallRecordsMicrosoftGraphCallRecordsGetPstnCallsFromDateTimeFromDateTimeToDateTimeToDateTime:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            fromDateTime: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
            toDateTime: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphCallRecordsPstnCallLogRowSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
                ),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsCallRecordsCallRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'callRecord-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'sessions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallRecordsCallRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallRecordsCallRecordId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'callRecord-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallRecordsCallRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'callRecord-id': Schema.String,
          body: MicrosoftGraphCallRecordsCallRecordSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallRecordsCallRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'callRecord-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'callee',
                'caller',
                'endDateTime',
                'failureInfo',
                'modalities',
                'startDateTime',
                'segments',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'segments'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallRecordsSessionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallRecordsCallRecordIdSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'callRecord-id': Schema.String,
          body: MicrosoftGraphCallRecordsSessionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallRecordsSessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'callRecord-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'callRecord-id': Schema.String,
          'session-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'callee',
                'caller',
                'endDateTime',
                'failureInfo',
                'modalities',
                'startDateTime',
                'segments',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'segments'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallRecordsSessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallRecordsCallRecordIdSessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'callRecord-id': Schema.String, 'session-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallRecordsCallRecordIdSessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'callRecord-id': Schema.String,
          'session-id': Schema.String,
          body: MicrosoftGraphCallRecordsSessionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallRecordsSessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'callRecord-id': Schema.String,
          'session-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'callee',
                'caller',
                'endDateTime',
                'failureInfo',
                'media',
                'startDateTime',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallRecordsSegmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'callRecord-id': Schema.String,
          'session-id': Schema.String,
          body: MicrosoftGraphCallRecordsSegmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallRecordsSegmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'callRecord-id': Schema.String,
          'session-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'callRecord-id': Schema.String,
          'session-id': Schema.String,
          'segment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'callee',
                'caller',
                'endDateTime',
                'failureInfo',
                'media',
                'startDateTime',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallRecordsSegmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'callRecord-id': Schema.String,
          'session-id': Schema.String,
          'segment-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'callRecord-id': Schema.String,
          'session-id': Schema.String,
          'segment-id': Schema.String,
          body: MicrosoftGraphCallRecordsSegmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallRecordsSegmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCalls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'audioRoutingGroups',
                'contentSharingSessions',
                'operations',
                'participants',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCalls: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphCallSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsMicrosoftGraphLogTeleconferenceDeviceQuality: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quality: Schema.optionalKey(MicrosoftGraphTeleconferenceDeviceQualitySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'audioRoutingGroups',
                'contentSharingSessions',
                'operations',
                'participants',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'call-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'call-id': Schema.String, body: MicrosoftGraphCallSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCallSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdAudioRoutingGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'receivers',
                'receivers desc',
                'routingMode',
                'routingMode desc',
                'sources',
                'sources desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'receivers', 'routingMode', 'sources'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAudioRoutingGroupCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdAudioRoutingGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'call-id': Schema.String, body: MicrosoftGraphAudioRoutingGroupSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAudioRoutingGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdAudioRoutingGroupsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          'audioRoutingGroup-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'receivers', 'routingMode', 'sources'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAudioRoutingGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'call-id': Schema.String, 'audioRoutingGroup-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          'audioRoutingGroup-id': Schema.String,
          body: MicrosoftGraphAudioRoutingGroupSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAudioRoutingGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdContentSharingSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'id desc'])).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphContentSharingSessionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdContentSharingSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          body: MicrosoftGraphContentSharingSessionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphContentSharingSessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdContentSharingSessionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          'contentSharingSession-id': Schema.String,
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphContentSharingSessionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'call-id': Schema.String, 'contentSharingSession-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          'contentSharingSession-id': Schema.String,
          body: MicrosoftGraphContentSharingSessionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphContentSharingSessionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphAddLargeGalleryView: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          clientContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphAddLargeGalleryViewOperationSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphAnswer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          acceptedModalities: Schema.optionalKey(
            Schema.Array(
              Schema.Union([MicrosoftGraphModalitySchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          ),
          callOptions: Schema.optionalKey(
            Schema.Union([
              MicrosoftGraphIncomingCallOptionsSchema,
              Schema.NullOr(Schema.Struct({})),
            ]),
          ),
          callbackUri: Schema.optionalKey(Schema.String),
          mediaConfig: Schema.optionalKey(MicrosoftGraphMediaConfigSchema),
          participantCapacity: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphCancelMediaProcessing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          clientContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphCancelMediaProcessingOperationSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphChangeScreenSharingRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          role: Schema.optionalKey(MicrosoftGraphScreenSharingRoleSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphKeepAlive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'call-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphMute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          clientContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphMuteParticipantOperationSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphPlayPrompt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          clientContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
          prompts: Schema.optionalKey(Schema.Array(MicrosoftGraphPromptSchema)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphPlayPromptOperationSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphRecordResponse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          bargeInAllowed: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          clientContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
          initialSilenceTimeoutInSeconds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          maxRecordDurationInSeconds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          maxSilenceTimeoutInSeconds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          playBeep: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          prompts: Schema.optionalKey(
            Schema.Array(
              Schema.Union([MicrosoftGraphPromptSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          ),
          stopTones: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphRecordOperationSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphRedirect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          callbackUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
          targets: Schema.optionalKey(Schema.Array(MicrosoftGraphInvitationParticipantInfoSchema)),
          timeout: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          callbackUri: Schema.optionalKey(Schema.NullOr(Schema.String)),
          reason: Schema.optionalKey(
            Schema.Union([MicrosoftGraphRejectReasonSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphSubscribeToTone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          clientContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphSubscribeToToneOperationSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphTransfer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          transferTarget: Schema.optionalKey(MicrosoftGraphInvitationParticipantInfoSchema),
          transferee: Schema.optionalKey(
            Schema.Union([MicrosoftGraphParticipantInfoSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphUnmute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          clientContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphUnmuteParticipantOperationSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdMicrosoftGraphUpdateRecordingStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          clientContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
          status: Schema.optionalKey(MicrosoftGraphRecordingStatusSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphUpdateRecordingStatusOperationSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'clientContext',
                'clientContext desc',
                'resultInfo',
                'resultInfo desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'clientContext', 'resultInfo', 'status'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCommsOperationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'call-id': Schema.String, body: MicrosoftGraphCommsOperationSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCommsOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdOperationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdOperationsCommsOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          'commsOperation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'clientContext', 'resultInfo', 'status'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCommsOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdOperationsCommsOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'call-id': Schema.String, 'commsOperation-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdOperationsCommsOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          'commsOperation-id': Schema.String,
          body: MicrosoftGraphCommsOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphCommsOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'info',
                'isInLobby',
                'isMuted',
                'mediaStreams',
                'metadata',
                'recordingInfo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphParticipantCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'call-id': Schema.String, body: MicrosoftGraphParticipantSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphParticipantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdParticipantsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsMicrosoftGraphInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          clientContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
          participants: Schema.optionalKey(
            Schema.Array(MicrosoftGraphInvitationParticipantInfoSchema),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphInviteParticipantsOperationSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsCallsCallIdParticipantsParticipantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          'participant-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'info',
                'isInLobby',
                'isMuted',
                'mediaStreams',
                'metadata',
                'recordingInfo',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphParticipantSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsCallsCallIdParticipantsParticipantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'call-id': Schema.String, 'participant-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsCallsCallIdParticipantsParticipantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          'participant-id': Schema.String,
          body: MicrosoftGraphParticipantSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphParticipantSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphMute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          'participant-id': Schema.String,
          clientContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphMuteParticipantOperationSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphStartHoldMusic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          'participant-id': Schema.String,
          clientContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
          customPrompt: Schema.optionalKey(
            Schema.Union([MicrosoftGraphPromptSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphStartHoldMusicOperationSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphStopHoldMusic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call-id': Schema.String,
          'participant-id': Schema.String,
          clientContext: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphStopHoldMusicOperationSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsMicrosoftGraphGetPresencesByUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ids: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphPresenceSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'attendanceReports'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOnlineMeetingCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsOnlineMeetings: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphOnlineMeetingSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOnlineMeetingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsOnlineMeetingsMicrosoftGraphCreateOrGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chatInfo: Schema.optionalKey(
            Schema.Union([MicrosoftGraphChatInfoSchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          endDateTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
          ),
          externalId: Schema.optionalKey(Schema.String),
          participants: Schema.optionalKey(
            Schema.Union([
              MicrosoftGraphMeetingParticipantsSchema,
              Schema.NullOr(Schema.Struct({})),
            ]),
          ),
          startDateTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
          ),
          subject: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphOnlineMeetingSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'onlineMeeting-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'attendanceReports'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOnlineMeetingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsOnlineMeetingsOnlineMeetingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'onlineMeeting-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsOnlineMeetingsOnlineMeetingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'onlineMeeting-id': Schema.String,
          body: MicrosoftGraphOnlineMeetingSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOnlineMeetingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'onlineMeeting-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'meetingEndDateTime',
                'meetingEndDateTime desc',
                'meetingStartDateTime',
                'meetingStartDateTime desc',
                'totalParticipantCount',
                'totalParticipantCount desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'meetingEndDateTime',
                'meetingStartDateTime',
                'totalParticipantCount',
                'attendanceRecords',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'attendanceRecords'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphMeetingAttendanceReportCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'onlineMeeting-id': Schema.String,
          body: MicrosoftGraphMeetingAttendanceReportSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMeetingAttendanceReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'onlineMeeting-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'onlineMeeting-id': Schema.String,
            'meetingAttendanceReport-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'meetingEndDateTime',
                  'meetingStartDateTime',
                  'totalParticipantCount',
                  'attendanceRecords',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'attendanceRecords'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphMeetingAttendanceReportSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'onlineMeeting-id': Schema.String,
            'meetingAttendanceReport-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'onlineMeeting-id': Schema.String,
            'meetingAttendanceReport-id': Schema.String,
            body: MicrosoftGraphMeetingAttendanceReportSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphMeetingAttendanceReportSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecords:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'onlineMeeting-id': Schema.String,
            'meetingAttendanceReport-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'attendanceIntervals',
                  'emailAddress',
                  'identity',
                  'role',
                  'totalAttendanceInSeconds',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAttendanceRecordCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecords:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'onlineMeeting-id': Schema.String,
            'meetingAttendanceReport-id': Schema.String,
            body: MicrosoftGraphAttendanceRecordSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAttendanceRecordSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'onlineMeeting-id': Schema.String,
            'meetingAttendanceReport-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'onlineMeeting-id': Schema.String,
            'meetingAttendanceReport-id': Schema.String,
            'attendanceRecord-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'attendanceIntervals',
                  'emailAddress',
                  'identity',
                  'role',
                  'totalAttendanceInSeconds',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAttendanceRecordSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'onlineMeeting-id': Schema.String,
            'meetingAttendanceReport-id': Schema.String,
            'attendanceRecord-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'onlineMeeting-id': Schema.String,
            'meetingAttendanceReport-id': Schema.String,
            'attendanceRecord-id': Schema.String,
            body: MicrosoftGraphAttendanceRecordSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphAttendanceRecordSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getCommunicationsOnlineMeetingsOnlineMeetingIdAttendeeReport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'onlineMeeting-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommunicationsOnlineMeetingsOnlineMeetingIdAttendeeReport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'onlineMeeting-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsPresences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'activity',
                'activity desc',
                'availability',
                'availability desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'activity', 'availability'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPresenceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresences: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphPresenceSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPresenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsPresencesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationsPresencesPresenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'presence-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'activity', 'availability'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPresenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommunicationsPresencesPresenceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'presence-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommunicationsPresencesPresenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'presence-id': Schema.String, body: MicrosoftGraphPresenceSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPresenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphClearPresence: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'presence-id': Schema.String,
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphClearUserPreferredPresence: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'presence-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphSetPresence: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'presence-id': Schema.String,
          activity: Schema.optionalKey(Schema.String),
          availability: Schema.optionalKey(Schema.String),
          expirationDuration: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
                ),
                Schema.isPattern(/^-?P([0-9]+D)?(T([0-9]+H)?([0-9]+M)?([0-9]+([.][0-9]+)?S)?)?$/),
              ),
            ),
          ),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationsPresencesPresenceIdMicrosoftGraphSetUserPreferredPresence: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'presence-id': Schema.String,
          activity: Schema.optionalKey(Schema.String),
          availability: Schema.optionalKey(Schema.String),
          expirationDuration: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
                ),
                Schema.isPattern(/^-?P([0-9]+D)?(T([0-9]+H)?([0-9]+M)?([0-9]+([.][0-9]+)?S)?)?$/),
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

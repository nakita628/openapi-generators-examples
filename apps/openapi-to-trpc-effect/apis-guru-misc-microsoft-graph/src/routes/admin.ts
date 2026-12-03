import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  MicrosoftGraphAdminSchema,
  MicrosoftGraphServiceAnnouncementAttachmentCollectionResponseSchema,
  MicrosoftGraphServiceAnnouncementAttachmentSchema,
  MicrosoftGraphServiceAnnouncementSchema,
  MicrosoftGraphServiceHealthCollectionResponseSchema,
  MicrosoftGraphServiceHealthIssueCollectionResponseSchema,
  MicrosoftGraphServiceHealthIssueSchema,
  MicrosoftGraphServiceHealthSchema,
  MicrosoftGraphServiceUpdateMessageCollectionResponseSchema,
  MicrosoftGraphServiceUpdateMessageSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdmin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literal('serviceAnnouncement')).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'serviceAnnouncement'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAdminSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdmin: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAdminSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAdminSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'healthOverviews', 'issues', 'messages'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'healthOverviews', 'issues', 'messages'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceAnnouncementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncement: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAdminServiceAnnouncement: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphServiceAnnouncementSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceAnnouncementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviews: t.procedure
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
                'service',
                'service desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'service', 'status', 'issues'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'issues'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceHealthCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementHealthOverviews: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphServiceHealthSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceHealthSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsCount: t.procedure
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
  getAdminServiceAnnouncementHealthOverviewsServiceHealthId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'serviceHealth-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'service', 'status', 'issues'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'issues'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceHealthSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementHealthOverviewsServiceHealthId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'serviceHealth-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminServiceAnnouncementHealthOverviewsServiceHealthId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'serviceHealth-id': Schema.String,
          body: MicrosoftGraphServiceHealthSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceHealthSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'serviceHealth-id': Schema.String,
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
                'details',
                'details desc',
                'endDateTime',
                'endDateTime desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'startDateTime',
                'startDateTime desc',
                'title',
                'title desc',
                'classification',
                'classification desc',
                'feature',
                'feature desc',
                'featureGroup',
                'featureGroup desc',
                'impactDescription',
                'impactDescription desc',
                'isResolved',
                'isResolved desc',
                'origin',
                'origin desc',
                'posts',
                'posts desc',
                'service',
                'service desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'details',
                'endDateTime',
                'lastModifiedDateTime',
                'startDateTime',
                'title',
                'classification',
                'feature',
                'featureGroup',
                'impactDescription',
                'isResolved',
                'origin',
                'posts',
                'service',
                'status',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceHealthIssueCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'serviceHealth-id': Schema.String,
          body: MicrosoftGraphServiceHealthIssueSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceHealthIssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'serviceHealth-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'serviceHealth-id': Schema.String,
          'serviceHealthIssue-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'details',
                'endDateTime',
                'lastModifiedDateTime',
                'startDateTime',
                'title',
                'classification',
                'feature',
                'featureGroup',
                'impactDescription',
                'isResolved',
                'origin',
                'posts',
                'service',
                'status',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceHealthIssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'serviceHealth-id': Schema.String,
            'serviceHealthIssue-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'serviceHealth-id': Schema.String,
          'serviceHealthIssue-id': Schema.String,
          body: MicrosoftGraphServiceHealthIssueSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceHealthIssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'serviceHealth-id': Schema.String,
            'serviceHealthIssue-id': Schema.String,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminServiceAnnouncementIssues: t.procedure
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
                'details',
                'details desc',
                'endDateTime',
                'endDateTime desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'startDateTime',
                'startDateTime desc',
                'title',
                'title desc',
                'classification',
                'classification desc',
                'feature',
                'feature desc',
                'featureGroup',
                'featureGroup desc',
                'impactDescription',
                'impactDescription desc',
                'isResolved',
                'isResolved desc',
                'origin',
                'origin desc',
                'posts',
                'posts desc',
                'service',
                'service desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'details',
                'endDateTime',
                'lastModifiedDateTime',
                'startDateTime',
                'title',
                'classification',
                'feature',
                'featureGroup',
                'impactDescription',
                'isResolved',
                'origin',
                'posts',
                'service',
                'status',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceHealthIssueCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementIssues: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphServiceHealthIssueSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceHealthIssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementIssuesCount: t.procedure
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
  getAdminServiceAnnouncementIssuesServiceHealthIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'serviceHealthIssue-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'details',
                'endDateTime',
                'lastModifiedDateTime',
                'startDateTime',
                'title',
                'classification',
                'feature',
                'featureGroup',
                'impactDescription',
                'isResolved',
                'origin',
                'posts',
                'service',
                'status',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceHealthIssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementIssuesServiceHealthIssueId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'serviceHealthIssue-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminServiceAnnouncementIssuesServiceHealthIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'serviceHealthIssue-id': Schema.String,
          body: MicrosoftGraphServiceHealthIssueSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceHealthIssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'serviceHealthIssue-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessages: t.procedure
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
                'details',
                'details desc',
                'endDateTime',
                'endDateTime desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'startDateTime',
                'startDateTime desc',
                'title',
                'title desc',
                'actionRequiredByDateTime',
                'actionRequiredByDateTime desc',
                'attachmentsArchive',
                'attachmentsArchive desc',
                'body',
                'body desc',
                'category',
                'category desc',
                'hasAttachments',
                'hasAttachments desc',
                'isMajorChange',
                'isMajorChange desc',
                'services',
                'services desc',
                'severity',
                'severity desc',
                'tags',
                'tags desc',
                'viewPoint',
                'viewPoint desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'details',
                'endDateTime',
                'lastModifiedDateTime',
                'startDateTime',
                'title',
                'actionRequiredByDateTime',
                'attachmentsArchive',
                'body',
                'category',
                'hasAttachments',
                'isMajorChange',
                'services',
                'severity',
                'tags',
                'viewPoint',
                'attachments',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'attachments'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceUpdateMessageCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessages: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphServiceUpdateMessageSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceUpdateMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesCount: t.procedure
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
  postAdminServiceAnnouncementMessagesMicrosoftGraphArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageIds: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphFavorite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageIds: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphMarkRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageIds: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphMarkUnread: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageIds: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphUnarchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageIds: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphUnfavorite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageIds: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'serviceUpdateMessage-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'details',
                'endDateTime',
                'lastModifiedDateTime',
                'startDateTime',
                'title',
                'actionRequiredByDateTime',
                'attachmentsArchive',
                'body',
                'category',
                'hasAttachments',
                'isMajorChange',
                'services',
                'severity',
                'tags',
                'viewPoint',
                'attachments',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'attachments'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceUpdateMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementMessagesServiceUpdateMessageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'serviceUpdateMessage-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminServiceAnnouncementMessagesServiceUpdateMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'serviceUpdateMessage-id': Schema.String,
          body: MicrosoftGraphServiceUpdateMessageSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceUpdateMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'serviceUpdateMessage-id': Schema.String,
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
                'content',
                'content desc',
                'contentType',
                'contentType desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'name',
                'name desc',
                'size',
                'size desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'content',
                'contentType',
                'lastModifiedDateTime',
                'name',
                'size',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphServiceAnnouncementAttachmentCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'serviceUpdateMessage-id': Schema.String,
          body: MicrosoftGraphServiceAnnouncementAttachmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceAnnouncementAttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'serviceUpdateMessage-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'serviceUpdateMessage-id': Schema.String,
            'serviceAnnouncementAttachment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'content',
                  'contentType',
                  'lastModifiedDateTime',
                  'name',
                  'size',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceAnnouncementAttachmentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'serviceUpdateMessage-id': Schema.String,
            'serviceAnnouncementAttachment-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'serviceUpdateMessage-id': Schema.String,
            'serviceAnnouncementAttachment-id': Schema.String,
            body: MicrosoftGraphServiceAnnouncementAttachmentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphServiceAnnouncementAttachmentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentIdContent:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'serviceUpdateMessage-id': Schema.String,
            'serviceAnnouncementAttachment-id': Schema.String,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentIdContent:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'serviceUpdateMessage-id': Schema.String,
            'serviceAnnouncementAttachment-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsArchive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'serviceUpdateMessage-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsArchive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'serviceUpdateMessage-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

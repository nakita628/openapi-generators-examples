import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.literal('serviceAnnouncement')),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'serviceAnnouncement'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAdminSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdmin: t.procedure
    .input(MicrosoftGraphAdminSchema)
    .output(MicrosoftGraphAdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncement: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['id', 'healthOverviews', 'issues', 'messages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'healthOverviews', 'issues', 'messages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphServiceAnnouncementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncement: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAdminServiceAnnouncement: t.procedure
    .input(MicrosoftGraphServiceAnnouncementSchema)
    .output(MicrosoftGraphServiceAnnouncementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviews: t.procedure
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
              v.picklist(['id', 'id desc', 'service', 'service desc', 'status', 'status desc']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'service', 'status', 'issues'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'issues'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphServiceHealthCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementHealthOverviews: t.procedure
    .input(MicrosoftGraphServiceHealthSchema)
    .output(MicrosoftGraphServiceHealthSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthId: t.procedure
    .input(
      v.object({
        'serviceHealth-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'service', 'status', 'issues'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'issues'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphServiceHealthSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementHealthOverviewsServiceHealthId: t.procedure
    .input(v.object({ 'serviceHealth-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminServiceAnnouncementHealthOverviewsServiceHealthId: t.procedure
    .input(v.object({ 'serviceHealth-id': v.string(), body: MicrosoftGraphServiceHealthSchema }))
    .output(MicrosoftGraphServiceHealthSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssues: t.procedure
    .input(
      v.object({
        'serviceHealth-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphServiceHealthIssueCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssues: t.procedure
    .input(
      v.object({ 'serviceHealth-id': v.string(), body: MicrosoftGraphServiceHealthIssueSchema }),
    )
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesCount: t.procedure
    .input(
      v.object({
        'serviceHealth-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId: t.procedure
    .input(
      v.object({
        'serviceHealth-id': v.string(),
        'serviceHealthIssue-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId:
    t.procedure
      .input(v.object({ 'serviceHealth-id': v.string(), 'serviceHealthIssue-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId: t.procedure
    .input(
      v.object({
        'serviceHealth-id': v.string(),
        'serviceHealthIssue-id': v.string(),
        body: MicrosoftGraphServiceHealthIssueSchema,
      }),
    )
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport:
    t.procedure
      .input(v.object({ 'serviceHealth-id': v.string(), 'serviceHealthIssue-id': v.string() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminServiceAnnouncementIssues: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphServiceHealthIssueCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementIssues: t.procedure
    .input(MicrosoftGraphServiceHealthIssueSchema)
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementIssuesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementIssuesServiceHealthIssueId: t.procedure
    .input(
      v.object({
        'serviceHealthIssue-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementIssuesServiceHealthIssueId: t.procedure
    .input(v.object({ 'serviceHealthIssue-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminServiceAnnouncementIssuesServiceHealthIssueId: t.procedure
    .input(
      v.object({
        'serviceHealthIssue-id': v.string(),
        body: MicrosoftGraphServiceHealthIssueSchema,
      }),
    )
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport: t.procedure
    .input(v.object({ 'serviceHealthIssue-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessages: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'attachments'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphServiceUpdateMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessages: t.procedure
    .input(MicrosoftGraphServiceUpdateMessageSchema)
    .output(MicrosoftGraphServiceUpdateMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphArchive: t.procedure
    .input(v.partial(v.object({ messageIds: v.array(v.nullable(v.string())) })))
    .output(v.object({ value: v.optional(v.nullable(v.boolean()), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphFavorite: t.procedure
    .input(v.partial(v.object({ messageIds: v.array(v.nullable(v.string())) })))
    .output(v.object({ value: v.optional(v.nullable(v.boolean()), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphMarkRead: t.procedure
    .input(v.partial(v.object({ messageIds: v.array(v.nullable(v.string())) })))
    .output(v.object({ value: v.optional(v.nullable(v.boolean()), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphMarkUnread: t.procedure
    .input(v.partial(v.object({ messageIds: v.array(v.nullable(v.string())) })))
    .output(v.object({ value: v.optional(v.nullable(v.boolean()), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphUnarchive: t.procedure
    .input(v.partial(v.object({ messageIds: v.array(v.nullable(v.string())) })))
    .output(v.object({ value: v.optional(v.nullable(v.boolean()), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphUnfavorite: t.procedure
    .input(v.partial(v.object({ messageIds: v.array(v.nullable(v.string())) })))
    .output(v.object({ value: v.optional(v.nullable(v.boolean()), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageId: t.procedure
    .input(
      v.object({
        'serviceUpdateMessage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'attachments'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphServiceUpdateMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementMessagesServiceUpdateMessageId: t.procedure
    .input(v.object({ 'serviceUpdateMessage-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminServiceAnnouncementMessagesServiceUpdateMessageId: t.procedure
    .input(
      v.object({
        'serviceUpdateMessage-id': v.string(),
        body: MicrosoftGraphServiceUpdateMessageSchema,
      }),
    )
    .output(MicrosoftGraphServiceUpdateMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments: t.procedure
    .input(
      v.object({
        'serviceUpdateMessage-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'content', 'contentType', 'lastModifiedDateTime', 'name', 'size']),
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
    .output(MicrosoftGraphServiceAnnouncementAttachmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments: t.procedure
    .input(
      v.object({
        'serviceUpdateMessage-id': v.string(),
        body: MicrosoftGraphServiceAnnouncementAttachmentSchema,
      }),
    )
    .output(MicrosoftGraphServiceAnnouncementAttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsCount: t.procedure
    .input(
      v.object({
        'serviceUpdateMessage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId:
    t.procedure
      .input(
        v.object({
          'serviceUpdateMessage-id': v.string(),
          'serviceAnnouncementAttachment-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'content',
                  'contentType',
                  'lastModifiedDateTime',
                  'name',
                  'size',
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
      .output(MicrosoftGraphServiceAnnouncementAttachmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId:
    t.procedure
      .input(
        v.object({
          'serviceUpdateMessage-id': v.string(),
          'serviceAnnouncementAttachment-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId:
    t.procedure
      .input(
        v.object({
          'serviceUpdateMessage-id': v.string(),
          'serviceAnnouncementAttachment-id': v.string(),
          body: MicrosoftGraphServiceAnnouncementAttachmentSchema,
        }),
      )
      .output(MicrosoftGraphServiceAnnouncementAttachmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentIdContent:
    t.procedure
      .input(
        v.object({
          'serviceUpdateMessage-id': v.string(),
          'serviceAnnouncementAttachment-id': v.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentIdContent:
    t.procedure
      .input(
        v.object({
          'serviceUpdateMessage-id': v.string(),
          'serviceAnnouncementAttachment-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsArchive: t.procedure
    .input(v.object({ 'serviceUpdateMessage-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsArchive: t.procedure
    .input(v.object({ 'serviceUpdateMessage-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $select: z
          .array(z.literal('serviceAnnouncement'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'serviceAnnouncement']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $select: z
          .array(z.enum(['id', 'healthOverviews', 'issues', 'messages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'healthOverviews', 'issues', 'messages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'service', 'service desc', 'status', 'status desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'service', 'status', 'issues']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'issues']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthId: t.procedure
    .input(
      z.object({
        'serviceHealth-id': z.string(),
        $select: z
          .array(z.enum(['id', 'service', 'status', 'issues']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'issues']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphServiceHealthSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementHealthOverviewsServiceHealthId: t.procedure
    .input(z.object({ 'serviceHealth-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminServiceAnnouncementHealthOverviewsServiceHealthId: t.procedure
    .input(z.object({ 'serviceHealth-id': z.string(), body: MicrosoftGraphServiceHealthSchema }))
    .output(MicrosoftGraphServiceHealthSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssues: t.procedure
    .input(
      z.object({
        'serviceHealth-id': z.string(),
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphServiceHealthIssueCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssues: t.procedure
    .input(
      z.object({ 'serviceHealth-id': z.string(), body: MicrosoftGraphServiceHealthIssueSchema }),
    )
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesCount: t.procedure
    .input(
      z.object({
        'serviceHealth-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId: t.procedure
    .input(
      z.object({
        'serviceHealth-id': z.string(),
        'serviceHealthIssue-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId:
    t.procedure
      .input(z.object({ 'serviceHealth-id': z.string(), 'serviceHealthIssue-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId: t.procedure
    .input(
      z.object({
        'serviceHealth-id': z.string(),
        'serviceHealthIssue-id': z.string(),
        body: MicrosoftGraphServiceHealthIssueSchema,
      }),
    )
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport:
    t.procedure
      .input(z.object({ 'serviceHealth-id': z.string(), 'serviceHealthIssue-id': z.string() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminServiceAnnouncementIssues: t.procedure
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementIssuesServiceHealthIssueId: t.procedure
    .input(
      z.object({
        'serviceHealthIssue-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementIssuesServiceHealthIssueId: t.procedure
    .input(z.object({ 'serviceHealthIssue-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminServiceAnnouncementIssuesServiceHealthIssueId: t.procedure
    .input(
      z.object({
        'serviceHealthIssue-id': z.string(),
        body: MicrosoftGraphServiceHealthIssueSchema,
      }),
    )
    .output(MicrosoftGraphServiceHealthIssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport: t.procedure
    .input(z.object({ 'serviceHealthIssue-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessages: t.procedure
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'attachments']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphArchive: t.procedure
    .input(z.object({ messageIds: z.array(z.string().nullable()).exactOptional() }))
    .output(z.object({ value: z.boolean().nullable().default(false).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphFavorite: t.procedure
    .input(z.object({ messageIds: z.array(z.string().nullable()).exactOptional() }))
    .output(z.object({ value: z.boolean().nullable().default(false).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphMarkRead: t.procedure
    .input(z.object({ messageIds: z.array(z.string().nullable()).exactOptional() }))
    .output(z.object({ value: z.boolean().nullable().default(false).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphMarkUnread: t.procedure
    .input(z.object({ messageIds: z.array(z.string().nullable()).exactOptional() }))
    .output(z.object({ value: z.boolean().nullable().default(false).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphUnarchive: t.procedure
    .input(z.object({ messageIds: z.array(z.string().nullable()).exactOptional() }))
    .output(z.object({ value: z.boolean().nullable().default(false).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesMicrosoftGraphUnfavorite: t.procedure
    .input(z.object({ messageIds: z.array(z.string().nullable()).exactOptional() }))
    .output(z.object({ value: z.boolean().nullable().default(false).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageId: t.procedure
    .input(
      z.object({
        'serviceUpdateMessage-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'attachments']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphServiceUpdateMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminServiceAnnouncementMessagesServiceUpdateMessageId: t.procedure
    .input(z.object({ 'serviceUpdateMessage-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminServiceAnnouncementMessagesServiceUpdateMessageId: t.procedure
    .input(
      z.object({
        'serviceUpdateMessage-id': z.string(),
        body: MicrosoftGraphServiceUpdateMessageSchema,
      }),
    )
    .output(MicrosoftGraphServiceUpdateMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments: t.procedure
    .input(
      z.object({
        'serviceUpdateMessage-id': z.string(),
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'content', 'contentType', 'lastModifiedDateTime', 'name', 'size']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphServiceAnnouncementAttachmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments: t.procedure
    .input(
      z.object({
        'serviceUpdateMessage-id': z.string(),
        body: MicrosoftGraphServiceAnnouncementAttachmentSchema,
      }),
    )
    .output(MicrosoftGraphServiceAnnouncementAttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsCount: t.procedure
    .input(
      z.object({
        'serviceUpdateMessage-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId:
    t.procedure
      .input(
        z.object({
          'serviceUpdateMessage-id': z.string(),
          'serviceAnnouncementAttachment-id': z.string(),
          $select: z
            .array(z.enum(['id', 'content', 'contentType', 'lastModifiedDateTime', 'name', 'size']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphServiceAnnouncementAttachmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId:
    t.procedure
      .input(
        z.object({
          'serviceUpdateMessage-id': z.string(),
          'serviceAnnouncementAttachment-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId:
    t.procedure
      .input(
        z.object({
          'serviceUpdateMessage-id': z.string(),
          'serviceAnnouncementAttachment-id': z.string(),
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
        z.object({
          'serviceUpdateMessage-id': z.string(),
          'serviceAnnouncementAttachment-id': z.string(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentIdContent:
    t.procedure
      .input(
        z.object({
          'serviceUpdateMessage-id': z.string(),
          'serviceAnnouncementAttachment-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsArchive: t.procedure
    .input(z.object({ 'serviceUpdateMessage-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsArchive: t.procedure
    .input(z.object({ 'serviceUpdateMessage-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssigneeSchema,
  CollectionTagSchema,
  CollectionsSortSchema,
  CommentsSortSchema,
  CreateCommentResponseSchema,
  CreateTicketResponseSchema,
  CreatedAtSchema,
  CreatedBySchema,
  DeleteCommentResponseSchema,
  DeleteTicketResponseSchema,
  GetCollectionResponseSchema,
  GetCollectionTagsResponseSchema,
  GetCollectionUserResponseSchema,
  GetCollectionUsersResponseSchema,
  GetCollectionsResponseSchema,
  GetCommentResponseSchema,
  GetCommentsResponseSchema,
  GetTicketResponseSchema,
  GetTicketsResponseSchema,
  IdSchema,
  IssuesFilterSchema,
  TicketsSortSchema,
  UpdateCommentResponseSchema,
  UpdateTicketResponseSchema,
  UpdatedAtSchema,
} from '../components'

const t = initTRPC.create()

export const issueTrackingRouter = t.router({
  getIssueTrackingCollections: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        sort: CollectionsSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCollectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionId: t.procedure
    .input(
      z.object({
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTags: t.procedure
    .input(
      z.object({
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCollectionTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTickets: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        sort: TicketsSortSchema.exactOptional(),
        filter: IssuesFilterSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueTrackingCollectionsCollectionIdTickets: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        assignees: z.array(AssigneeSchema).exactOptional(),
        completed_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'When the ticket was completed',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
            examples: ['I am facing issues with my internet connection'],
          })
          .exactOptional(),
        due_date: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Due date of the ticket', examples: ['2020-09-30T07:43:32.000Z'] })
          .exactOptional(),
        id: IdSchema,
        parent_id: z
          .string()
          .meta({ description: "The ticket's parent ID", examples: ['12345'] })
          .exactOptional(),
        priority: z
          .enum(['low', 'normal', 'high', 'urgent'])
          .meta({ description: 'Priority of the ticket', examples: ['high'] })
          .exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({
            description:
              'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
            examples: ['open'],
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({ description: 'Subject of the ticket', examples: ['Technical Support Request'] })
          .exactOptional(),
        tags: z.array(CollectionTagSchema).exactOptional(),
        type: z
          .string()
          .meta({ description: "The ticket's type", examples: ['Technical'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
      }),
    )
    .output(CreateTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTicketsTicketId: t.procedure
    .input(
      z.object({
        ticket_id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueTrackingCollectionsCollectionIdTicketsTicketId: t.procedure
    .input(
      z.object({
        ticket_id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
      }),
    )
    .output(DeleteTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIssueTrackingCollectionsCollectionIdTicketsTicketId: t.procedure
    .input(
      z.object({
        ticket_id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        assignees: z.array(AssigneeSchema).exactOptional(),
        completed_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'When the ticket was completed',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
            examples: ['I am facing issues with my internet connection'],
          })
          .exactOptional(),
        due_date: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Due date of the ticket', examples: ['2020-09-30T07:43:32.000Z'] })
          .exactOptional(),
        id: IdSchema,
        parent_id: z
          .string()
          .meta({ description: "The ticket's parent ID", examples: ['12345'] })
          .exactOptional(),
        priority: z
          .enum(['low', 'normal', 'high', 'urgent'])
          .meta({ description: 'Priority of the ticket', examples: ['high'] })
          .exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({
            description:
              'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
            examples: ['open'],
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({ description: 'Subject of the ticket', examples: ['Technical Support Request'] })
          .exactOptional(),
        tags: z.array(CollectionTagSchema).exactOptional(),
        type: z
          .string()
          .meta({ description: "The ticket's type", examples: ['Technical'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
      }),
    )
    .output(UpdateTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTicketsTicketIdComments: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        ticket_id: z.string(),
        sort: CommentsSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueTrackingCollectionsCollectionIdTicketsTicketIdComments: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        ticket_id: z.string(),
        body: z
          .string()
          .meta({
            description: 'Body of the comment',
            examples: ['What internet provider do you use?'],
          })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        id: IdSchema.exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
      }),
    )
    .output(CreateCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        ticket_id: z.string(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCommentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        ticket_id: z.string(),
      }),
    )
    .output(DeleteCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        ticket_id: z.string(),
        body: z
          .string()
          .meta({
            description: 'Body of the comment',
            examples: ['What internet provider do you use?'],
          })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
      }),
    )
    .output(UpdateCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdUsers: t.procedure
    .input(
      z.object({
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCollectionUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdUsersId: t.procedure
    .input(
      z.object({
        collection_id: z.string().meta({ examples: ['apideck-io'] }),
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetCollectionUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

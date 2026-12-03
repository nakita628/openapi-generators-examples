import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        sort: v.optional(CollectionsSortSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCollectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionId: t.procedure
    .input(
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTags: t.procedure
    .input(
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCollectionTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTickets: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        sort: v.optional(TicketsSortSchema),
        filter: v.optional(IssuesFilterSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetTicketsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueTrackingCollectionsCollectionIdTickets: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        assignees: v.optional(v.array(AssigneeSchema)),
        completed_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the ticket was completed'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
            ),
            v.metadata({ examples: ['I am facing issues with my internet connection'] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Due date of the ticket'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
          ),
        ),
        id: IdSchema,
        parent_id: v.optional(
          v.pipe(
            v.string(),
            v.description("The ticket's parent ID"),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.picklist(['low', 'normal', 'high', 'urgent']),
            v.description('Priority of the ticket'),
            v.metadata({ examples: ['high'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
            ),
            v.metadata({ examples: ['open'] }),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.string(),
            v.description('Subject of the ticket'),
            v.metadata({ examples: ['Technical Support Request'] }),
          ),
        ),
        tags: v.optional(v.array(CollectionTagSchema)),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description("The ticket's type"),
            v.metadata({ examples: ['Technical'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
      }),
    )
    .output(CreateTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTicketsTicketId: t.procedure
    .input(
      v.object({
        ticket_id: v.string(),
        raw: v.optional(v.boolean(), false),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueTrackingCollectionsCollectionIdTicketsTicketId: t.procedure
    .input(
      v.object({
        ticket_id: v.string(),
        raw: v.optional(v.boolean(), false),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
      }),
    )
    .output(DeleteTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIssueTrackingCollectionsCollectionIdTicketsTicketId: t.procedure
    .input(
      v.object({
        ticket_id: v.string(),
        raw: v.optional(v.boolean(), false),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        assignees: v.optional(v.array(AssigneeSchema)),
        completed_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the ticket was completed'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
            ),
            v.metadata({ examples: ['I am facing issues with my internet connection'] }),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Due date of the ticket'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
          ),
        ),
        id: IdSchema,
        parent_id: v.optional(
          v.pipe(
            v.string(),
            v.description("The ticket's parent ID"),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.picklist(['low', 'normal', 'high', 'urgent']),
            v.description('Priority of the ticket'),
            v.metadata({ examples: ['high'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
            ),
            v.metadata({ examples: ['open'] }),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.string(),
            v.description('Subject of the ticket'),
            v.metadata({ examples: ['Technical Support Request'] }),
          ),
        ),
        tags: v.optional(v.array(CollectionTagSchema)),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description("The ticket's type"),
            v.metadata({ examples: ['Technical'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
      }),
    )
    .output(UpdateTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTicketsTicketIdComments: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
        sort: v.optional(CommentsSortSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueTrackingCollectionsCollectionIdTicketsTicketIdComments: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description('Body of the comment'),
            v.metadata({ examples: ['What internet provider do you use?'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        id: v.optional(IdSchema),
        updated_at: v.optional(UpdatedAtSchema),
      }),
    )
    .output(CreateCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCommentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
      }),
    )
    .output(DeleteCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description('Body of the comment'),
            v.metadata({ examples: ['What internet provider do you use?'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        updated_at: v.optional(UpdatedAtSchema),
      }),
    )
    .output(UpdateCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdUsers: t.procedure
    .input(
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCollectionUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTrackingCollectionsCollectionIdUsersId: t.procedure
    .input(
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCollectionUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

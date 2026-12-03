import { os } from '@orpc/server'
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

export const getIssueTrackingCollections = os
  .route({
    method: 'GET',
    path: '/issue-tracking/collections',
    tags: ['Collections'],
    summary: 'List Collections',
    description: 'List Collections',
    successDescription: 'List Collections',
  })
  .input(
    z.object({
      raw: z.stringbool().default(false).exactOptional(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      sort: CollectionsSortSchema.exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetCollectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssueTrackingCollectionsCollectionId = os
  .route({
    method: 'GET',
    path: '/issue-tracking/collections/{collection_id}',
    tags: ['Collections'],
    summary: 'Get Collection',
    description: 'Get Collection',
    successDescription: 'Get a Collection',
  })
  .input(
    z.object({
      collection_id: z.string().meta({ examples: ['apideck-io'] }),
      raw: z.stringbool().default(false).exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssueTrackingCollectionsCollectionIdTags = os
  .route({
    method: 'GET',
    path: '/issue-tracking/collections/{collection_id}/tags',
    tags: ['Tags'],
    summary: 'List Tags',
    description: 'List Tags',
    successDescription: 'List Tags',
  })
  .input(
    z.object({
      collection_id: z.string().meta({ examples: ['apideck-io'] }),
      raw: z.stringbool().default(false).exactOptional(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetCollectionTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssueTrackingCollectionsCollectionIdTickets = os
  .route({
    method: 'GET',
    path: '/issue-tracking/collections/{collection_id}/tickets',
    tags: ['Tickets'],
    summary: 'List Tickets',
    description: 'List Tickets',
    successDescription: 'List Tickets',
  })
  .input(
    z.object({
      collection_id: z.string().meta({ examples: ['apideck-io'] }),
      raw: z.stringbool().default(false).exactOptional(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      sort: TicketsSortSchema.exactOptional(),
      filter: IssuesFilterSchema.exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetTicketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIssueTrackingCollectionsCollectionIdTickets = os
  .route({
    method: 'POST',
    path: '/issue-tracking/collections/{collection_id}/tickets',
    tags: ['Tickets'],
    summary: 'Create Ticket',
    description: 'Create Ticket',
    successStatus: 201,
    successDescription: 'Create a Ticket',
  })
  .input(
    z.object({
      collection_id: z.string().meta({ examples: ['apideck-io'] }),
      raw: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssueTrackingCollectionsCollectionIdTicketsTicketId = os
  .route({
    method: 'GET',
    path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}',
    tags: ['Tickets'],
    summary: 'Get Ticket',
    description: 'Get Ticket',
    successDescription: 'Get a Ticket',
  })
  .input(
    z.object({
      ticket_id: z.string(),
      collection_id: z.string().meta({ examples: ['apideck-io'] }),
      raw: z.stringbool().default(false).exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetTicketResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIssueTrackingCollectionsCollectionIdTicketsTicketId = os
  .route({
    method: 'DELETE',
    path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}',
    tags: ['Tickets'],
    summary: 'Delete Ticket',
    description: 'Delete Ticket',
    successDescription: 'Delete a Ticket',
  })
  .input(
    z.object({
      ticket_id: z.string(),
      collection_id: z.string().meta({ examples: ['apideck-io'] }),
      raw: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(DeleteTicketResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIssueTrackingCollectionsCollectionIdTicketsTicketId = os
  .route({
    method: 'PATCH',
    path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}',
    tags: ['Tickets'],
    summary: 'Update Ticket',
    description: 'Update Ticket',
    successDescription: 'Update a Ticket',
  })
  .input(
    z.object({
      ticket_id: z.string(),
      collection_id: z.string().meta({ examples: ['apideck-io'] }),
      raw: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssueTrackingCollectionsCollectionIdTicketsTicketIdComments = os
  .route({
    method: 'GET',
    path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments',
    tags: ['Comments'],
    summary: 'List Comments',
    description: 'List Comments',
    successDescription: 'List Comments',
  })
  .input(
    z.object({
      collection_id: z.string().meta({ examples: ['apideck-io'] }),
      ticket_id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      sort: CommentsSortSchema.exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetCommentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIssueTrackingCollectionsCollectionIdTicketsTicketIdComments = os
  .route({
    method: 'POST',
    path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments',
    tags: ['Comments'],
    summary: 'Create Comment',
    description: 'Create Comment',
    successStatus: 201,
    successDescription: 'Create a Comment',
  })
  .input(
    z.object({
      collection_id: z.string().meta({ examples: ['apideck-io'] }),
      ticket_id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId = os
  .route({
    method: 'GET',
    path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments/{id}',
    tags: ['Comments'],
    summary: 'Get Comment',
    description: 'Get Comment',
    successDescription: 'Get a Comment',
  })
  .input(
    z.object({
      id: z.string(),
      collection_id: z.string().meta({ examples: ['apideck-io'] }),
      ticket_id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetCommentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId = os
  .route({
    method: 'DELETE',
    path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments/{id}',
    tags: ['Comments'],
    summary: 'Delete Comment',
    description: 'Delete Comment',
    successDescription: 'Delete a Comment',
  })
  .input(
    z.object({
      id: z.string(),
      collection_id: z.string().meta({ examples: ['apideck-io'] }),
      ticket_id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(DeleteCommentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId = os
  .route({
    method: 'PATCH',
    path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments/{id}',
    tags: ['Comments'],
    summary: 'Update Comment',
    description: 'Update Comment',
    successDescription: 'Update a Comment',
  })
  .input(
    z.object({
      id: z.string(),
      collection_id: z.string().meta({ examples: ['apideck-io'] }),
      ticket_id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssueTrackingCollectionsCollectionIdUsers = os
  .route({
    method: 'GET',
    path: '/issue-tracking/collections/{collection_id}/users',
    tags: ['Users'],
    summary: 'List Users',
    description: 'List Users',
    successDescription: 'Users',
  })
  .input(
    z.object({
      collection_id: z.string().meta({ examples: ['apideck-io'] }),
      raw: z.stringbool().default(false).exactOptional(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetCollectionUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIssueTrackingCollectionsCollectionIdUsersId = os
  .route({
    method: 'GET',
    path: '/issue-tracking/collections/{collection_id}/users/{id}',
    tags: ['Users'],
    summary: 'Get user',
    description: 'Get user',
    successDescription: 'User',
  })
  .input(
    z.object({
      collection_id: z.string().meta({ examples: ['apideck-io'] }),
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetCollectionUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

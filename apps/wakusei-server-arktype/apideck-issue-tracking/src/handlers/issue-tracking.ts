import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'sort?': CollectionsSortSchema,
      'fields?': type('string | null'),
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
    type({
      collection_id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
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
    type({
      collection_id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'fields?': type('string | null'),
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
    type({
      collection_id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'sort?': TicketsSortSchema,
      'filter?': IssuesFilterSchema,
      'fields?': type('string | null'),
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
    type({
      collection_id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'assignees?': type(AssigneeSchema).array(),
      'completed_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the ticket was completed'),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'description?': type('string').describe(
        "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
      ),
      'due_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Due date of the ticket'),
      id: IdSchema,
      'parent_id?': type('string').describe("The ticket's parent ID"),
      'priority?': type("'low' | 'normal' | 'high' | 'urgent'").describe('Priority of the ticket'),
      'status?': type('string | null').describe(
        'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
      ),
      'subject?': type('string').describe('Subject of the ticket'),
      'tags?': type(CollectionTagSchema).array(),
      'type?': type('string').describe("The ticket's type"),
      'updated_at?': UpdatedAtSchema,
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
    type({
      ticket_id: type('string'),
      collection_id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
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
    type({
      ticket_id: type('string'),
      collection_id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      ticket_id: type('string'),
      collection_id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'assignees?': type(AssigneeSchema).array(),
      'completed_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the ticket was completed'),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'description?': type('string').describe(
        "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
      ),
      'due_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Due date of the ticket'),
      id: IdSchema,
      'parent_id?': type('string').describe("The ticket's parent ID"),
      'priority?': type("'low' | 'normal' | 'high' | 'urgent'").describe('Priority of the ticket'),
      'status?': type('string | null').describe(
        'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
      ),
      'subject?': type('string').describe('Subject of the ticket'),
      'tags?': type(CollectionTagSchema).array(),
      'type?': type('string').describe("The ticket's type"),
      'updated_at?': UpdatedAtSchema,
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
    type({
      collection_id: type('string'),
      ticket_id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'sort?': CommentsSortSchema,
      'fields?': type('string | null'),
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
    type({
      collection_id: type('string'),
      ticket_id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'body?': type('string').describe('Body of the comment'),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'id?': IdSchema,
      'updated_at?': UpdatedAtSchema,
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
    type({
      id: type('string'),
      collection_id: type('string'),
      ticket_id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'fields?': type('string | null'),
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
    type({
      id: type('string'),
      collection_id: type('string'),
      ticket_id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      id: type('string'),
      collection_id: type('string'),
      ticket_id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'body?': type('string').describe('Body of the comment'),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'updated_at?': UpdatedAtSchema,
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
    type({
      collection_id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'fields?': type('string | null'),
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
    type({
      collection_id: type('string'),
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetCollectionUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

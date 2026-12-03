import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getIssueTrackingCollections: oc
    .route({
      method: 'GET',
      path: '/issue-tracking/collections',
      tags: ['Collections'],
      summary: 'List Collections',
      description: 'List Collections',
      successDescription: 'List Collections',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        sort: v.optional(CollectionsSortSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCollectionsResponseSchema),
  getIssueTrackingCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/issue-tracking/collections/{collection_id}',
      tags: ['Collections'],
      summary: 'Get Collection',
      description: 'Get Collection',
      successDescription: 'Get a Collection',
    })
    .input(
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCollectionResponseSchema),
  getIssueTrackingCollectionsCollectionIdTags: oc
    .route({
      method: 'GET',
      path: '/issue-tracking/collections/{collection_id}/tags',
      tags: ['Tags'],
      summary: 'List Tags',
      description: 'List Tags',
      successDescription: 'List Tags',
    })
    .input(
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCollectionTagsResponseSchema),
  getIssueTrackingCollectionsCollectionIdTickets: oc
    .route({
      method: 'GET',
      path: '/issue-tracking/collections/{collection_id}/tickets',
      tags: ['Tickets'],
      summary: 'List Tickets',
      description: 'List Tickets',
      successDescription: 'List Tickets',
    })
    .input(
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        sort: v.optional(TicketsSortSchema),
        filter: v.optional(IssuesFilterSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetTicketsResponseSchema),
  postIssueTrackingCollectionsCollectionIdTickets: oc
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
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .output(CreateTicketResponseSchema),
  getIssueTrackingCollectionsCollectionIdTicketsTicketId: oc
    .route({
      method: 'GET',
      path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}',
      tags: ['Tickets'],
      summary: 'Get Ticket',
      description: 'Get Ticket',
      successDescription: 'Get a Ticket',
    })
    .input(
      v.object({
        ticket_id: v.string(),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetTicketResponseSchema),
  deleteIssueTrackingCollectionsCollectionIdTicketsTicketId: oc
    .route({
      method: 'DELETE',
      path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}',
      tags: ['Tickets'],
      summary: 'Delete Ticket',
      description: 'Delete Ticket',
      successDescription: 'Delete a Ticket',
    })
    .input(
      v.object({
        ticket_id: v.string(),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteTicketResponseSchema),
  patchIssueTrackingCollectionsCollectionIdTicketsTicketId: oc
    .route({
      method: 'PATCH',
      path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}',
      tags: ['Tickets'],
      summary: 'Update Ticket',
      description: 'Update Ticket',
      successDescription: 'Update a Ticket',
    })
    .input(
      v.object({
        ticket_id: v.string(),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .output(UpdateTicketResponseSchema),
  getIssueTrackingCollectionsCollectionIdTicketsTicketIdComments: oc
    .route({
      method: 'GET',
      path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments',
      tags: ['Comments'],
      summary: 'List Comments',
      description: 'List Comments',
      successDescription: 'List Comments',
    })
    .input(
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        sort: v.optional(CommentsSortSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCommentsResponseSchema),
  postIssueTrackingCollectionsCollectionIdTicketsTicketIdComments: oc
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
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .output(CreateCommentResponseSchema),
  getIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: oc
    .route({
      method: 'GET',
      path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments/{id}',
      tags: ['Comments'],
      summary: 'Get Comment',
      description: 'Get Comment',
      successDescription: 'Get a Comment',
    })
    .input(
      v.object({
        id: v.string(),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCommentResponseSchema),
  deleteIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: oc
    .route({
      method: 'DELETE',
      path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments/{id}',
      tags: ['Comments'],
      summary: 'Delete Comment',
      description: 'Delete Comment',
      successDescription: 'Delete a Comment',
    })
    .input(
      v.object({
        id: v.string(),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteCommentResponseSchema),
  patchIssueTrackingCollectionsCollectionIdTicketsTicketIdCommentsId: oc
    .route({
      method: 'PATCH',
      path: '/issue-tracking/collections/{collection_id}/tickets/{ticket_id}/comments/{id}',
      tags: ['Comments'],
      summary: 'Update Comment',
      description: 'Update Comment',
      successDescription: 'Update a Comment',
    })
    .input(
      v.object({
        id: v.string(),
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        ticket_id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .output(UpdateCommentResponseSchema),
  getIssueTrackingCollectionsCollectionIdUsers: oc
    .route({
      method: 'GET',
      path: '/issue-tracking/collections/{collection_id}/users',
      tags: ['Users'],
      summary: 'List Users',
      description: 'List Users',
      successDescription: 'Users',
    })
    .input(
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCollectionUsersResponseSchema),
  getIssueTrackingCollectionsCollectionIdUsersId: oc
    .route({
      method: 'GET',
      path: '/issue-tracking/collections/{collection_id}/users/{id}',
      tags: ['Users'],
      summary: 'Get user',
      description: 'Get user',
      successDescription: 'User',
    })
    .input(
      v.object({
        collection_id: v.pipe(v.string(), v.metadata({ examples: ['apideck-io'] })),
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCollectionUserResponseSchema),
}

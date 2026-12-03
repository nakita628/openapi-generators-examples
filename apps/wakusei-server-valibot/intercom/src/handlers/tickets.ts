import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConversationSchema,
  CreateTicketRequestSchema,
  JobsSchema,
  SearchRequestSchema,
  TagSchema,
  TicketDeletedSchema,
  TicketListSchema,
  TicketReplySchema,
  TicketSchema,
} from '../components'

export const postTicketsTicketIdReply = os
  .route({
    method: 'POST',
    path: '/tickets/{ticket_id}/reply',
    tags: ['Tickets'],
    summary: 'Reply to a ticket',
    description:
      'You can reply to a ticket with a message from an admin or on behalf of a contact, or with a note for admins.',
    successDescription: 'Admin Reply to send Quick Reply Options',
  })
  .input(
    v.object({
      ticket_id: v.pipe(
        v.string(),
        v.description(
          'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
        ),
        v.metadata({ examples: ['123'] }),
      ),
      skip_notifications: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Option to disable notifications when replying to a Ticket.'),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(TicketReplySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTicketsTicketIdTags = os
  .route({
    method: 'POST',
    path: '/tickets/{ticket_id}/tags',
    tags: ['Tags', 'Tickets'],
    summary: 'Add tag to a ticket',
    description:
      'You can tag a specific ticket. This will return a tag object for the tag that was added to the ticket.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      ticket_id: v.string(),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the tag which is given by Intercom'),
        v.metadata({ examples: ['7522907'] }),
      ),
      admin_id: v.pipe(
        v.string(),
        v.description('The unique identifier for the admin which is given by Intercom.'),
        v.metadata({ examples: ['780'] }),
      ),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTicketsTicketIdTagsTagId = os
  .route({
    method: 'DELETE',
    path: '/tickets/{ticket_id}/tags/{tag_id}',
    tags: ['Tags', 'Tickets'],
    summary: 'Remove tag from a ticket',
    description:
      'You can remove tag from a specific ticket. This will return a tag object for the tag that was removed from the ticket.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      ticket_id: v.string(),
      tag_id: v.string(),
      admin_id: v.pipe(
        v.string(),
        v.description('The unique identifier for the admin which is given by Intercom.'),
        v.metadata({ examples: ['123'] }),
      ),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTicketsTicketIdLinkedConversations = os
  .route({
    method: 'POST',
    path: '/tickets/{ticket_id}/linked_conversations',
    tags: ['Tickets'],
    summary: 'Link a conversation to a ticket',
    description:
      'Link a conversation to an existing tracker ticket. The conversation can be\na regular conversation or one that has been converted into a customer ticket.\n\nUse this when related conversations surface after a tracker ticket has\nalready been created. The ticket in the path must be a tracker ticket, and\n`conversation_id` in the body is the conversation (or customer ticket) to\nlink to it. This returns the linked conversation.\n\nA tracker ticket can have up to 2,500 linked conversations; once that\nlimit is reached, further requests return `linked_conversation_limit_exceeded`.\n\nRequires the `write_tickets` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      ticket_id: v.string(),
      conversation_id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
        ),
        v.metadata({ examples: ['204'] }),
      ),
    }),
  )
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTicketsTicketIdLinkedConversationsId = os
  .route({
    method: 'DELETE',
    path: '/tickets/{ticket_id}/linked_conversations/{id}',
    tags: ['Tickets'],
    summary: 'Unlink a conversation from a ticket',
    description:
      'Unlink a conversation (or converted customer ticket) from a tracker ticket\nit is currently linked to. The ticket in the path must be a tracker ticket.\nThis returns the conversation that was unlinked.\n\nRequires the `write_tickets` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(v.object({ ticket_id: v.string(), id: v.string() }))
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTickets = os
  .route({
    method: 'POST',
    path: '/tickets',
    tags: ['Tickets'],
    summary: 'Create a ticket',
    description: 'You can create a new ticket.',
    successDescription: 'Successful response',
  })
  .input(CreateTicketRequestSchema)
  .output(TicketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTicketsEnqueue = os
  .route({
    method: 'POST',
    path: '/tickets/enqueue',
    tags: ['Tickets'],
    summary: 'Enqueue create ticket',
    description:
      "Enqueues ticket creation for asynchronous processing, returning if the job was enqueued successfully to be processed. We attempt to perform a best-effort validation on inputs before tasks are enqueued. If the given parameters are incorrect, we won't enqueue the job.",
    successDescription: 'Successful response',
  })
  .input(CreateTicketRequestSchema)
  .output(JobsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTicketsTicketId = os
  .route({
    method: 'GET',
    path: '/tickets/{ticket_id}',
    tags: ['Tickets'],
    summary: 'Retrieve a ticket',
    description: 'You can fetch the details of a single ticket.',
    successDescription: 'Ticket found',
  })
  .input(v.object({ ticket_id: v.string() }))
  .output(TicketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTicketsTicketId = os
  .route({
    method: 'PUT',
    path: '/tickets/{ticket_id}',
    tags: ['Tickets'],
    summary: 'Update a ticket',
    description: 'You can update a ticket.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      ticket_id: v.string(),
      skip_notifications: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Option to disable notifications when a Ticket is updated.'),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(TicketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTicketsTicketId = os
  .route({
    method: 'DELETE',
    path: '/tickets/{ticket_id}',
    tags: ['Tickets'],
    summary: 'Delete a ticket',
    description:
      '{% admonition type="warning" name="Irreversible operation" %}\nDeleting a ticket is permanent and cannot be reversed.\n{% /admonition %}\n\nDeleting a ticket permanently removes it from the inbox. All sensitive data is deleted, including admin and user replies, ticket attributes, uploads, and related content. The ticket will still appear in reporting, though some data may be incomplete due to the deletion.\n',
    successDescription: 'successful',
  })
  .input(v.object({ ticket_id: v.string() }))
  .output(TicketDeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTicketsTicketIdChangeType = os
  .route({
    method: 'POST',
    path: '/tickets/{ticket_id}/change_type',
    tags: ['Tickets'],
    summary: 'Change ticket type',
    description:
      'You can change the type of a ticket. The new ticket type must be in the same category as the current type. Attributes matching by name and type are automatically transferred from the old type; values provided in ticket_attributes override transferred values.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      ticket_id: v.string(),
      ticket_type_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the new ticket type. Must be in the same category as the current type.',
        ),
        v.metadata({ examples: ['1234'] }),
      ),
      ticket_state_id: v.pipe(
        v.string(),
        v.description('The ID of the ticket state for the new ticket type.'),
        v.metadata({ examples: ['5678'] }),
      ),
      ticket_attributes: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'The attributes to set on the ticket for the new type. Attributes matching by name and type are transferred automatically from the old type; values provided here override the transferred values.',
          ),
          v.metadata({
            examples: [{ _default_title_: 'example', _default_description_: 'having a problem' }],
          }),
        ),
      ),
    }),
  )
  .output(TicketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTicketsSearch = os
  .route({
    method: 'POST',
    path: '/tickets/search',
    tags: ['Tickets'],
    summary: 'Search tickets',
    description:
      'You can search for multiple tickets by the value of their attributes in order to fetch exactly which ones you want.\n\nTo search for tickets, you send a `POST` request to `https://api.intercom.io/tickets/search`.\n\nThis will accept a query object in the body which will define your filters.\n{% admonition type="warning" name="Optimizing search queries" %}\n  Search queries can be complex, so optimizing them can help the performance of your search.\n  Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize\n  pagination to limit the number of results returned. The default is `20` results per page and maximum is `150`.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\n### Nesting & Limitations\n\nYou can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4).\nThere are some limitations to the amount of multiples there can be:\n- There\'s a limit of max 2 nested filters\n- There\'s a limit of max 15 filters for each AND or OR group\n\n### Accepted Fields\n\nMost keys listed as part of the Ticket model are searchable, whether writeable or not. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `"foobar"`).\nFields not in the table below, such as `source.body`, are rejected with a `400` error.\n\n| Field                                     | Type                                                                                     |\n| :---------------------------------------- | :--------------------------------------------------------------------------------------- |\n| id                                        | Integer                                                                                  |\n| created_at                                | Date (UNIX timestamp)                                                                    |\n| updated_at                                | Date (UNIX timestamp)                                                                    |\n| title                           | String                                                                                   |\n| description                     | String                                                                                   |\n| category                                  | String                                                                                   |\n| ticket_type_id                            | Integer                                                                                  |\n| contact_ids                               | String                                                                                   |\n| admin_assignee_id                         | Integer                                                                                  |\n| team_assignee_id                          | Integer                                                                                  |\n| open                                      | Boolean                                                                                  |\n| state                                     | String                                                                                   |\n| snoozed_until                             | Date (UNIX timestamp)                                                                    |\n| ticket_attribute.{id}                     | String or Boolean or Date (UNIX timestamp) or Float or Integer                           |\n\n{% admonition type="info" name="Searching by Category" %}\nWhen searching for tickets by the **`category`** field, specific terms must be used instead of the category names:\n* For **Customer** category tickets, use the term `request`.\n* For **Back-office** category tickets, use the term `task`.\n* For **Tracker** category tickets, use the term `tracker`.\n{% /admonition %}\n\n### Sorting\n\nYou can sort the results with a `sort` object, for example `{"field": "created_at", "order": "ascending"}`. `field` must be one of the fields in the table above, other than `ticket_attribute.{id}`, `title` and `description`. `order` is `ascending` or `descending`. Without `sort`, results are sorted by `updated_at`, newest first.\n\n### Accepted Operators\n\n{% admonition type="info" name="Searching based on `created_at`" %}\n  You may use the `<=` or `>=` operators to search by `created_at`.\n{% /admonition %}\n\nThe table below shows the operators you can use to define how you want to search for the value.  The operator should be put in as a string (`"="`). The operator has to be compatible with the field\'s type  (eg. you cannot search with `>` for a given string value as it\'s only compatible for integer\'s and dates).\n\n| Operator | Valid Types                    | Description                                                  |\n| :------- | :----------------------------- | :----------------------------------------------------------- |\n| =        | All                            | Equals                                                       |\n| !=       | All                            | Doesn\'t Equal                                                |\n| IN       | All                            | In  Shortcut for `OR` queries  Values most be in Array       |\n| NIN      | All                            | Not In  Shortcut for `OR !` queries  Values must be in Array |\n| >        | Integer  Date (UNIX Timestamp) | Greater (or equal) than                                      |\n| <       | Integer  Date (UNIX Timestamp) | Lower (or equal) than                                        |\n| ~        | String                         | Contains                                                     |\n| !~       | String                         | Doesn\'t Contain                                              |\n| ^        | String                         | Starts With                                                  |\n| $        | String                         | Ends With                                                    |\n',
    successDescription: 'successful',
  })
  .input(SearchRequestSchema)
  .output(TicketListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

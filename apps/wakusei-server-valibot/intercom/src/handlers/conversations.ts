import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConversationAttributeListSchema,
  ConversationAttributeSchema,
  ConversationDeletedSchema,
  ConversationListSchema,
  ConversationParticipantsResponseSchema,
  ConversationSchema,
  ConversationStreamTokenSchema,
  CreateConversationAttributeRequestSchema,
  CreateConversationRequestSchema,
  CreateConversationStreamTokenRequestSchema,
  CustomAttributesRequestSchema,
  CustomerRequestSchema,
  DeletedConversationListSchema,
  HandlingEventListSchema,
  HitlEventListSchema,
  MessageSchema,
  MultipleFilterSearchRequestSchema,
  RatedConversationSchema,
  RedactConversationRequestSchema,
  SideConversationListSchema,
  SingleFilterSearchRequestSchema,
  StartingAfterPagingSchema,
  TagSchema,
  TicketRequestCustomAttributesSchema,
  TicketSchema,
} from '../components'

export const postConversationsConversationIdTags = os
  .route({
    method: 'POST',
    path: '/conversations/{conversation_id}/tags',
    tags: ['Tags', 'Conversations'],
    summary: 'Add tag to a conversation',
    description:
      'You can tag a specific conversation. This will return a tag object for the tag that was added to the conversation.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      conversation_id: v.string(),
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

export const deleteConversationsConversationIdTagsTagId = os
  .route({
    method: 'DELETE',
    path: '/conversations/{conversation_id}/tags/{tag_id}',
    tags: ['Tags', 'Conversations'],
    summary: 'Remove tag from a conversation',
    description:
      'You can remove tag from a specific conversation. This will return a tag object for the tag that was removed from the conversation.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      conversation_id: v.string(),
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

export const getConversations = os
  .route({
    method: 'GET',
    path: '/conversations',
    tags: ['Conversations'],
    summary: 'List all conversations',
    description:
      'You can fetch a list of all conversations.\n\nYou can optionally request the result page size and the cursor to start after to fetch the result.\n{% admonition type="warning" name="Pagination" %}\n  You can use pagination to limit the number of results returned. The default is `20` results per page.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details on how to use the `starting_after` param.\n{% /admonition %}\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(150),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      starting_after: v.optional(v.string()),
      include_monitors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_scorecards: v.optional(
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
  .output(ConversationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversations = os
  .route({
    method: 'POST',
    path: '/conversations',
    tags: ['Conversations'],
    summary: 'Creates a conversation',
    description:
      'You can create a conversation that has been initiated by a contact (ie. user or lead).\nThe conversation can be an in-app message only.\n\n{% admonition type="info" name="Sending for visitors" %}\nYou can also send a message from a visitor by specifying their `id` value in the `from` field, along with a `type` field value of `lead`.\nThis visitor will be automatically converted to a contact with a lead role once the conversation is created.\n{% /admonition %}\n\nThis will return the Message model that has been created.\n\n',
    successDescription: 'conversation created',
  })
  .input(CreateConversationRequestSchema)
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversationId = os
  .route({
    method: 'GET',
    path: '/conversations/{conversation_id}',
    tags: ['Conversations'],
    summary: 'Retrieve a conversation',
    description:
      '\nYou can fetch the details of a single conversation.\n\nThis will return a single Conversation model with all its conversation parts.\n\n{% admonition type="warning" name="Hard limit of 500 parts" %}\nThe maximum number of conversation parts that can be returned via the API is 500. If you have more than that we will return the 500 most recent conversation parts.\n{% /admonition %}\n\nFor AI agent conversation metadata, please note that you need to have the agent enabled in your workspace, which is a [paid feature](https://www.intercom.com/help/en/articles/8205718-fin-resolutions#h_97f8c2e671).\n',
    successDescription: 'conversation found',
  })
  .input(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      display_as: v.optional(v.string()),
      include_translations: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_email_history: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      parts_created_after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      parts_created_before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      include_monitors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_scorecards: v.optional(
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
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationId = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}',
    tags: ['Conversations', 'Custom Object Instances'],
    summary: 'Update a conversation',
    description:
      '\nYou can update an existing conversation.\n\n{% admonition type="info" name="Replying and other actions" %}\nIf you want to reply to a coveration or take an action such as assign, unassign, open, close or snooze, take a look at the reply and manage endpoints.\n{% /admonition %}\n\n{% admonition type="info" %}\n  This endpoint handles both **conversation updates** and **custom object associations**.\n\n  See _`update a conversation with an association to a custom object instance`_ in the request/response examples to see the custom object association format.\n{% /admonition %}\n\n{% admonition type="danger" name="Breaking change: duplicate custom attribute names" %}\nThe `PUT /conversations/{id}` endpoint now returns a `400 INVALID_PARAMETER` error when the request includes `custom_attributes` and your workspace contains multiple non-archived conversation custom attributes with the same name. Previously, the update would silently apply to a non-deterministic attribute. To resolve, rename or archive the duplicate attribute in your workspace settings, then retry the request.\n{% /admonition %}\n\n',
    successDescription: 'update a conversation with an association to a custom object instance',
  })
  .input(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      display_as: v.optional(v.string()),
      read: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Mark a conversation as read within Intercom.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description('The title given to the conversation'),
          v.metadata({ examples: ['Conversation Title'] }),
        ),
      ),
      custom_attributes: v.optional(CustomAttributesRequestSchema),
      company_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The ID of the company that the conversation is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
          ),
          v.metadata({ examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'] }),
        ),
      ),
    }),
  )
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConversationId = os
  .route({
    method: 'DELETE',
    path: '/conversations/{conversation_id}',
    tags: ['Conversations'],
    summary: 'Delete a conversation',
    description:
      '{% admonition type="warning" name="Irreversible after the recovery window" %}\nWith `retain_metrics=false`, deleting a conversation is permanent and cannot be reversed. With the default `retain_metrics=true`, the conversation\'s data is retained for 7 days before being permanently deleted, and recovering it during that window isn\'t available through the API.\n{% /admonition %}\n\nYou can delete a single conversation. The behavior depends on the `retain_metrics` parameter:\n\n- **With `retain_metrics=true` (default)**: Deletes the conversation while retaining reporting data. The conversation will still appear in reporting, though some data may be incomplete due to the deletion.\n\n- **With `retain_metrics=false`**: Deletes the conversation and all associated reporting data. The conversation will be completely removed from both the inbox and all reporting.\n\n{% admonition type="info" name="Required scope for retain_metrics=false" %}\nUsing `retain_metrics=false` requires the `delete_conversations_and_metrics` OAuth scope.\n{% /admonition %}\n\nFor more info, see [this help center article](https://www.intercom.com/help/en/articles/13885146-deleting-a-conversation).\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      retain_metrics: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ConversationDeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsSearch = os
  .route({
    method: 'POST',
    path: '/conversations/search',
    tags: ['Conversations'],
    summary: 'Search conversations',
    description:
      'You can search for multiple conversations by the value of their attributes in order to fetch exactly which ones you want.\n\nTo search for conversations, you need to send a `POST` request to `https://api.intercom.io/conversations/search`.\n\nThis will accept a query object in the body which will define your filters in order to search for conversations.\n{% admonition type="warning" name="Optimizing search queries" %}\n  Search queries can be complex, so optimizing them can help the performance of your search.\n  Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize\n  pagination to limit the number of results returned. The default is `20` results per page and maximum is `150`.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\n### Nesting & Limitations\n\nYou can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4).\nThere are some limitations to the amount of multiple\'s there can be:\n- There\'s a limit of max 2 nested filters\n- There\'s a limit of max 15 filters for each AND or OR group\n\n### Accepted Fields\n\nMost keys listed in the conversation model are searchable, whether writeable or not. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `"foorbar"`).\nThe `source.body` field is unique as the search will not be performed against the entire value, but instead against every element of the value separately. For example, when searching for a conversation with a `"I need support"` body - the query should contain a `=` operator with the value `"support"` for such conversation to be returned. A query with a `=` operator and a `"need support"` value will not yield a result.\n\n| Field                                     | Type                                                                                                                                                   |\n| :---------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- |\n| id                                        | Integer                                                                                                                                                |\n| type                                      | String                                                                                                                                                 |\n| created_at                                | Date (UNIX timestamp)                                                                                                                                  |\n| updated_at                                | Date (UNIX timestamp)                                                                                                                                  |\n| source.type                               | String<br>Accepted fields are `conversation`, `email`, `facebook`, `instagram`, `phone_call`, `phone_switch`, `push`, `sms`, `twitter` and `whatsapp`. |\n| source.id                                 | Integer                                                                                                                                                |\n| source.delivered_as                       | String                                                                                                                                                 |\n| source.subject                            | String                                                                                                                                                 |\n| source.body                               | String                                                                                                                                                 |\n| source.author.id                          | String                                                                                                                                                 |\n| source.author.type                        | String                                                                                                                                                 |\n| source.author.name                        | String                                                                                                                                                 |\n| source.author.email                       | String                                                                                                                                                 |\n| source.url                                | String                                                                                                                                                 |\n| contact_ids                               | String                                                                                                                                                 |\n| teammate_ids                              | String                                                                                                                                                 |\n| admin_assignee_id                         | Integer                                                                                                                                                |\n| team_assignee_id                          | Integer                                                                                                                                                |\n| channel_initiated                         | String                                                                                                                                                 |\n| open                                      | Boolean                                                                                                                                                |\n| read                                      | Boolean                                                                                                                                                |\n| state                                     | String                                                                                                                                                 |\n| waiting_since                             | Date (UNIX timestamp)                                                                                                                                  |\n| snoozed_until                             | Date (UNIX timestamp)                                                                                                                                  |\n| tag_ids                                   | String                                                                                                                                                 |\n| priority                                  | String                                                                                                                                                 |\n| statistics.time_to_assignment             | Integer                                                                                                                                                |\n| statistics.time_to_admin_reply            | Integer                                                                                                                                                |\n| statistics.time_to_first_close            | Integer                                                                                                                                                |\n| statistics.time_to_last_close             | Integer                                                                                                                                                |\n| statistics.median_time_to_reply           | Integer                                                                                                                                                |\n| statistics.first_contact_reply_at         | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.first_assignment_at            | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.first_admin_reply_at           | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.first_close_at                 | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_assignment_at             | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_assignment_admin_reply_at | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_contact_reply_at          | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_admin_reply_at            | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_close_at                  | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_closed_by_id              | Integer                                                                                                                                                |\n| statistics.count_reopens                  | Integer                                                                                                                                                |\n| statistics.count_assignments              | Integer                                                                                                                                                |\n| statistics.count_conversation_parts       | Integer                                                                                                                                                |\n| conversation_rating.requested_at          | Date (UNIX timestamp)                                                                                                                                  |\n| conversation_rating.replied_at            | Date (UNIX timestamp)                                                                                                                                  |\n| conversation_rating.score                 | Integer                                                                                                                                                |\n| conversation_rating.remark                | String                                                                                                                                                 |\n| conversation_rating.contact_id            | String                                                                                                                                                 |\n| conversation_rating.admin_id              | String                                                                                                                                                 |\n| ai_agent_participated                     | Boolean                                                                                                                                                |\n| ai_agent.resolution_state                 | String                                                                                                                                                 |\n| ai_agent.last_answer_type                 | String                                                                                                                                                 |\n| ai_agent.rating                           | Integer                                                                                                                                                |\n| ai_agent.rating_remark                    | String                                                                                                                                                 |\n| ai_agent.source_type                      | String                                                                                                                                                 |\n| ai_agent.source_title                     | String                                                                                                                                                 |\n\n### Accepted Operators\n\nThe table below shows the operators you can use to define how you want to search for the value.  The operator should be put in as a string (`"="`). The operator has to be compatible with the field\'s type  (eg. you cannot search with `>` for a given string value as it\'s only compatible for integer\'s and dates).\n\n| Operator | Valid Types                    | Description                                                  |\n| :------- | :----------------------------- | :----------------------------------------------------------- |\n| =        | All                            | Equals                                                       |\n| !=       | All                            | Doesn\'t Equal                                                |\n| IN       | All                            | In  Shortcut for `OR` queries  Values most be in Array       |\n| NIN      | All                            | Not In  Shortcut for `OR !` queries  Values must be in Array |\n| >       | Integer  Date (UNIX Timestamp) | Greater than                                                 |\n| >=      | Integer  Date (UNIX Timestamp) | Greater than or equal to                                     |\n| <       | Integer  Date (UNIX Timestamp) | Lower than                                                   |\n| <=      | Integer  Date (UNIX Timestamp) | Lower than or equal to                                       |\n| ~        | String                         | Contains                                                     |\n| !~       | String                         | Doesn\'t Contain                                              |\n| ^        | String                         | Starts With                                                  |\n| $        | String                         | Ends With                                                    |\n### Sorting\n\nResults are sorted by `updated_at`, newest first. To sort differently, add a `sort` object to the request body with a `field` and an `order` of `ascending` or `descending`. `field` is required whenever `sort` is sent, and must be one of the fields in the table above, other than `type`, `state`, `source.subject`, `source.body`, `source.author.id`, `source.author.type`, `source.author.name`, `source.author.email`, `conversation_rating.remark`, `ai_agent.rating_remark` and `ai_agent.source_title`, which can\'t be sorted. A missing `field`, or one that isn\'t searchable, returns a `400` error with the code `invalid_field`.\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      include_monitors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_scorecards: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      query: v.union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
      pagination: v.optional(StartingAfterPagingSchema),
      sort: v.optional(
        v.pipe(
          v.object({
            field: v.pipe(
              v.string(),
              v.description(
                "The field to sort by, one of the searchable fields listed for the endpoint. Some fields can't be sorted; the endpoint's Sorting section says which. A missing `field`, or one that isn't searchable, returns a `400` error with the code `invalid_field`.",
              ),
              v.metadata({ examples: ['updated_at'] }),
            ),
            order: v.pipe(
              v.optional(v.picklist(['ascending', 'descending']), 'descending'),
              v.description('The sort order.'),
              v.metadata({ examples: ['descending'] }),
            ),
          }),
          v.description(
            "How to sort the results. Without it, the endpoint's default order is used.",
          ),
        ),
      ),
    }),
  )
  .output(ConversationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConversationIdReply = os
  .route({
    method: 'POST',
    path: '/conversations/{conversation_id}/reply',
    tags: ['Conversations'],
    summary: 'Reply to a conversation',
    description:
      'You can reply to a conversation with a message from an admin or on behalf of a contact, or with a note for admins.\n\n{% admonition type="warning" name="Bot replies to inbound email" %}\nBy default, bot or Operator replies to an inbound email conversation aren\'t sent to your customer. The reply is stored as an unnotifiable bot comment, and no `seen` receipt is generated until an email is actually delivered.\n\nTo send these replies as outbound emails, reach out to your accounts team to enable the email-reply feature flag for your workspace.\n{% /admonition %}\n\n{% admonition type="info" name="Managing a conversation" %}\nTo close, open, snooze or assign a conversation, use [Manage a conversation](/docs/references/rest-api/api.intercom.io/conversations/manageconversation).\n{% /admonition %}',
    successDescription: 'User last conversation reply',
  })
  .input(v.object({ conversation_id: v.string() }))
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConversationIdParts = os
  .route({
    method: 'POST',
    path: '/conversations/{conversation_id}/parts',
    tags: ['Conversations'],
    summary: 'Manage a conversation',
    description:
      'For managing conversations you can:\n- Close a conversation\n- Snooze a conversation to reopen on a future date\n- Open a conversation which is `snoozed` or `closed`\n- Assign a conversation to an admin and/or team.\n\n{% admonition type="info" name="Sending messages" %}\nTo send a comment, note or quick reply, use [Reply to a conversation](/docs/references/rest-api/api.intercom.io/conversations/replyconversation).\n{% /admonition %}\n',
    successDescription: 'Assign a conversation',
  })
  .input(v.object({ conversation_id: v.string() }))
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConversationIdCustomers = os
  .route({
    method: 'POST',
    path: '/conversations/{conversation_id}/customers',
    tags: ['Conversations'],
    summary: 'Attach a contact to a conversation',
    description:
      'You can add participants who are contacts to a conversation, on behalf of either another contact or an admin.\n\n{% admonition type="warning" name="Contacts without an email" %}\nIf you add a contact via the email parameter and there is no user/lead found on that workspace with he given email, then we will create a new contact with `role` set to `lead`.\n{% /admonition %}\n\n',
    successDescription: 'Attach a contact to a conversation',
  })
  .input(
    v.object({
      conversation_id: v.string(),
      admin_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `id` of the admin who is adding the new participant. Send this to act as an admin.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
      ),
      intercom_user_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The identifier, as given by Intercom, of the contact who is adding the new participant. Send this, `user_id` or `email` to act as a contact.',
          ),
          v.metadata({ examples: ['6329bd9ffe4e2e91dac76188'] }),
        ),
      ),
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The `external_id` you have defined for the contact who is adding the new participant.',
          ),
          v.metadata({ examples: ['2e91dac761886329bd9ffe4e'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('The email of the contact who is adding the new participant.'),
          v.metadata({ examples: ['winstonsmith@truth.org'] }),
        ),
      ),
      customer: CustomerRequestSchema,
    }),
  )
  .output(ConversationParticipantsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConversationIdCustomersContactId = os
  .route({
    method: 'DELETE',
    path: '/conversations/{conversation_id}/customers/{contact_id}',
    tags: ['Conversations'],
    summary: 'Detach a contact from a group conversation',
    description:
      'You can remove participants who are contacts from a group conversation, on behalf of an admin.\n\n{% admonition type="warning" name="Removing the last participant" %}\nYou cannot remove the last remaining contact from a conversation.\n{% /admonition %}\n\n',
    successDescription: 'Detach a contact from a group conversation',
  })
  .input(
    v.object({
      conversation_id: v.string(),
      contact_id: v.string(),
      admin_id: v.pipe(
        v.string(),
        v.description('The `id` of the admin who is performing the action.'),
        v.metadata({ examples: ['5017690'] }),
      ),
    }),
  )
  .output(ConversationParticipantsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsIdHandlingEvents = os
  .route({
    method: 'GET',
    path: '/conversations/{id}/handling_events',
    tags: ['Conversations'],
    summary: 'List handling events',
    description:
      'List all pause/resume events for a conversation. These events track when teammates paused or resumed handling a conversation.\n\nRequires the `read_conversations` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(v.object({ id: v.string() }))
  .output(HandlingEventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsIdHitlEvents = os
  .route({
    method: 'GET',
    path: '/conversations/{id}/hitl_events',
    tags: ['Conversations'],
    summary: 'List HITL events',
    description:
      'List the human-in-the-loop (HITL) events for a conversation. When Fin is unsure of an answer it can consult a teammate before replying, proposing a draft that the teammate approves, steers with free-text feedback, or takes over. Each consultation is returned as a series of events, oldest first, across every consultation on the conversation.\n\nRequires the `read_conversations` OAuth scope, and the caller must be able to access the conversation.\n\nEvents are only recorded once a consultation has ended, so a consultation still awaiting a teammate does not appear.\n\nWhich fields appear in `data` depends on `event_type`:\n\n| `event_type` | `data` fields |\n|---|---|\n| `fin_consultation_started` | `channel`, `rule_threshold_percent`, `confidence_percent`, `sharp_ask`, `ask_rationale`, `issue_summary`, `customer_question` |\n| `fin_draft_proposed` | `draft` |\n| `fin_teammate_input_received` | `round_index`, `teammate_input`, `reviewer_admin_id`, `regeneration_outcome` |\n| `fin_draft_revised` | `round_index`, `revised_draft`, `regeneration_outcome` |\n| `fin_consultation_finished` | `outcome`, `approved_draft_type`, `final_draft`, `sent_text`, `reviewer_admin_id`, `duration_seconds`, `rounds_count`, `payload_truncated` |\n\nA consultation always produces a `fin_consultation_started` and a `fin_consultation_finished` event. `fin_draft_proposed` appears when Fin proposed a draft. `fin_teammate_input_received` appears once per round of teammate feedback, and `fin_draft_revised` once per round where Fin produced a revised draft in response.\n\nNotes on interpreting the response:\n\n- `hitl_cycle_id` identifies the consultation, so it is the same on every event of one consultation. It is not unique per event. A conversation can hold several consultations — a consultation that replaces an outstanding one finishes with an `outcome` of `superseded`.\n- `conversation_part_id` links an event to a conversation part where one exists. It is `null` in ordinary cases: teammate feedback given through the inbox creates no conversation part, a revised draft has no part of its own, and a consultation that escalated or was superseded sent no reply.\n- `created_at` on `fin_draft_proposed` is approximate. It reports when the consultation started, which is when the draft was proposed.\n- `rule_id`, `rule_name` and `rule_threshold_percent` are recorded when the consultation begins and are not updated afterwards, so a rule that has since been renamed or retuned will not match its current settings. They are `null` for consultations not triggered by a rule.\n- `reviewer_admin_id` identifies the teammate involved in that event: on `fin_teammate_input_received` the teammate who gave the feedback, and on `fin_consultation_finished` the teammate who approved the draft or took over. On a consultation with several rounds these can be different teammates.\n- `rounds_count` counts every round of teammate feedback the consultation had. Only the ten most recent rounds are retained, so a heavily steered consultation returns fewer `fin_teammate_input_received` events than `rounds_count`.\n- Redacting a conversation removes this data. Depending on how it was redacted, the conversation either returns no events or returns events whose text fields are all `null`.\n',
    successDescription: 'Successful response',
  })
  .input(v.object({ id: v.string() }))
  .output(HitlEventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsIdSideConversations = os
  .route({
    method: 'GET',
    path: '/conversations/{id}/side_conversations',
    tags: ['Conversations'],
    summary: 'List side conversations',
    description:
      'List side conversations for a given conversation. Side conversations are internal threads created by teammates from within a conversation.\n\nEach side conversation includes its conversation parts (messages). Results are paginated.\n\nRequires the `read_conversations` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(50),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(SideConversationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConversationIdRating = os
  .route({
    method: 'POST',
    path: '/conversations/{conversation_id}/rating',
    tags: ['Conversations'],
    summary: 'Rate a conversation',
    description:
      "Record a contact's CSAT rating, and an optional remark, on the latest rating request Intercom sent for a conversation. The rating counts in your CSAT reports for the teammate, Fin or workflow that was rated.\n\nOnly the contact the request was sent to can answer. Pass their Intercom ID as `intercom_user_id`.\n\nSending the same rating and remark again returns the current rating without changing it, so it is safe to retry. A different `rating` replaces the earlier one while the rating request still accepts answers. A `remark` can be added to a rating that has none. Once a remark is set, the rating and the remark can no longer be changed.\n\nRequires the `write_conversations` permission.\n",
    successDescription: 'Rating recorded',
  })
  .input(
    v.object({
      conversation_id: v.string(),
      intercom_user_id: v.pipe(
        v.string(),
        v.description('The unique identifier for the contact the rating request was sent to.'),
        v.metadata({ examples: ['6541f0a2c3d4e5f607182930'] }),
      ),
      rating: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
        v.description('The rating, from 1 to 5.'),
        v.metadata({ examples: [4] }),
      ),
      remark: v.optional(
        v.pipe(
          v.string(),
          v.description('Free text from the contact to go with the rating.'),
          v.metadata({ examples: ['Fast and friendly'] }),
        ),
      ),
    }),
  )
  .output(RatedConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsRedact = os
  .route({
    method: 'POST',
    path: '/conversations/redact',
    tags: ['Conversations'],
    summary: 'Redact a conversation part',
    description:
      'You can redact a conversation part or the source message of a conversation (as seen in the source object).\n\n{% admonition type="info" name="Redacting parts and messages" %}\nIf you are redacting a conversation part, it must have a `body`. If you are redacting a source message, it must have been created by a contact. We will return a `conversation_part_not_redactable` error if these criteria are not met.\n{% /admonition %}\n\n',
    successDescription: 'Redact a conversation part',
  })
  .input(RedactConversationRequestSchema)
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsIdMerge = os
  .route({
    method: 'POST',
    path: '/conversations/{id}/merge',
    tags: ['Conversations'],
    summary: 'Merge a conversation',
    description:
      'Merge a secondary (source) conversation into a primary (target) conversation.\nThe secondary conversation is closed and linked to the primary, which\nbecomes the surviving thread. Returns the primary conversation on success.\n\nRequires `write_conversations` OAuth scope.\n',
    successDescription: 'Conversation merged',
  })
  .input(
    v.object({
      id: v.string(),
      merge_into_conversation_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the primary (target) conversation to merge into.'),
        v.metadata({ examples: [456] }),
      ),
    }),
  )
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConversationIdConvert = os
  .route({
    method: 'POST',
    path: '/conversations/{conversation_id}/convert',
    tags: ['Conversations'],
    summary: 'Convert a conversation to a ticket',
    description: 'You can convert a conversation to a ticket.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ticket_type_id: v.pipe(
        v.string(),
        v.description('The ID of the type of ticket you want to convert the conversation to'),
        v.metadata({ examples: ['1234'] }),
      ),
      ticket_state_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the ticket state associated with the ticket type.'),
        ),
      ),
      attributes: v.optional(TicketRequestCustomAttributesSchema),
    }),
  )
  .output(TicketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsDeleted = os
  .route({
    method: 'GET',
    path: '/conversations/deleted',
    tags: ['Conversations'],
    summary: 'List all deleted conversation IDs',
    description:
      'List all deleted conversation IDs.\n\n{% admonition type="warning" name="Pagination" %}\n  You can use pagination to limit the number of results returned. The default is `20` results per page. You can navigate to next pages using the `page` param.\n{% /admonition %}\n',
    successDescription: 'View all deleted conversation IDs',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 60 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(60),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      order: v.optional(v.string()),
    }),
  )
  .output(DeletedConversationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsStreamToken = os
  .route({
    method: 'POST',
    path: '/conversations/stream/token',
    tags: ['Conversations'],
    summary: 'Create a conversation stream token',
    description:
      "Realtime streaming of conversation events uses Server-Sent Events (SSE). It is an opt-in feature, enabled per workspace. Contact Intercom to turn it on.\n\nIssue a token that a contact's client uses to subscribe to a realtime stream of that contact's conversation events.\n\nTokens are short-lived, so call this endpoint again before `expires_at` to get a fresh one. Use the `revoke` link in the response to end every active token for the contact.\n\nRequires the `read_conversations` permission.\n",
    successDescription: 'Token issued',
  })
  .input(CreateConversationStreamTokenRequestSchema)
  .output(ConversationStreamTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsStreamToken = os
  .route({
    method: 'DELETE',
    path: '/conversations/stream/token',
    tags: ['Conversations'],
    summary: 'Revoke conversation stream tokens',
    description:
      'Realtime streaming of conversation events uses Server-Sent Events (SSE). It is an opt-in feature, enabled per workspace. Contact Intercom to turn it on.\n\nRevoke every active conversation stream token for a contact. Call this when the contact signs out or you suspect a token has been exposed.\n\nRequires the `read_conversations` permission.\n',
    successStatus: 204,
    successDescription: 'Tokens revoked',
  })
  .input(v.object({ external_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsAttributes = os
  .route({
    method: 'GET',
    path: '/conversations/attributes',
    tags: ['Conversations Attributes'],
    summary: 'List all conversation attributes',
    description: 'You can fetch a list of all conversation attributes for your workspace.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      include_archived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ConversationAttributeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsAttributes = os
  .route({
    method: 'POST',
    path: '/conversations/attributes',
    tags: ['Conversations Attributes'],
    summary: 'Create a conversation attribute',
    description: 'Create a new conversation attribute.',
    successDescription: 'Successful response',
  })
  .input(CreateConversationAttributeRequestSchema)
  .output(ConversationAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsAttributesId = os
  .route({
    method: 'GET',
    path: '/conversations/attributes/{id}',
    tags: ['Conversations Attributes'],
    summary: 'Get a conversation attribute',
    description: 'Retrieve a single conversation attribute by ID.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ConversationAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsAttributesId = os
  .route({
    method: 'PUT',
    path: '/conversations/attributes/{id}',
    tags: ['Conversations Attributes'],
    summary: 'Update a conversation attribute',
    description: 'Update an existing conversation attribute.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the attribute.'),
          v.metadata({ examples: ['api_test_renamed'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Readable description of the attribute.'),
          v.metadata({ examples: ['Updated via API'] }),
        ),
      ),
      multiline: v.optional(
        v.pipe(
          v.boolean(),
          v.description('(String data type only) Whether this string attribute is multiline.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      required: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this attribute is required.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      visible_to_team_ids: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Team IDs that can see this attribute. Empty array means all teams.'),
          v.metadata({ examples: [[]] }),
        ),
      ),
      reference: v.optional(
        v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['one', 'many']),
              v.description('The cardinality of the relationship: `one` or `many`.'),
            ),
            object_type_id: v.optional(
              v.pipe(v.string(), v.description('The ID of the related custom object type.')),
            ),
          }),
          v.description(
            '(Relationship data type only) Reference configuration for related objects.',
          ),
        ),
      ),
    }),
  )
  .output(ConversationAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsAttributesId = os
  .route({
    method: 'DELETE',
    path: '/conversations/attributes/{id}',
    tags: ['Conversations Attributes'],
    summary: 'Delete (archive) a conversation attribute',
    description:
      'Archive a conversation attribute (soft delete). The attribute is marked as archived but not permanently deleted.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ConversationAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsAttributesIdOptions = os
  .route({
    method: 'POST',
    path: '/conversations/attributes/{id}/options',
    tags: ['Conversations Attributes'],
    summary: 'Add an option to a list conversation attribute',
    description:
      'Add a new option to a list-type conversation attribute. Returns the full attribute with the updated options array.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      label: v.pipe(
        v.string(),
        v.description('The label for the new option.'),
        v.metadata({ examples: ['High'] }),
      ),
    }),
  )
  .output(ConversationAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsAttributesIdOptionsOptionId = os
  .route({
    method: 'PUT',
    path: '/conversations/attributes/{id}/options/{option_id}',
    tags: ['Conversations Attributes'],
    summary: 'Update an option on a list conversation attribute',
    description:
      'Update the label of a single option on a list-type conversation attribute. Returns the full attribute with the updated options array.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      option_id: v.string(),
      label: v.pipe(
        v.string(),
        v.description('The updated label for the option.'),
        v.metadata({ examples: ['Renamed'] }),
      ),
    }),
  )
  .output(ConversationAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsAttributesIdOptionsOptionId = os
  .route({
    method: 'DELETE',
    path: '/conversations/attributes/{id}/options/{option_id}',
    tags: ['Conversations Attributes'],
    summary: 'Archive an option on a list conversation attribute',
    description:
      'Archive a single option on a list-type conversation attribute (soft delete). The option remains in the response with `archived: true`. Returns the full attribute with the updated options array.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      option_id: v.string(),
    }),
  )
  .output(ConversationAttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

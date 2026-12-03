import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BatchResponsePublicActorSchema,
  CollectionResponsePublicMessageForwardPagingSchema,
  CollectionResponsePublicThreadForwardPagingSchema,
  CollectionResponseWithTotalPublicChannelAccountSchema,
  CollectionResponseWithTotalPublicChannelSchema,
  CollectionResponseWithTotalPublicInboxSchema,
  PublicActorSchema,
  PublicChannelAccountSchema,
  PublicChannelSchema,
  PublicInboxSchema,
  PublicMessageContentSchema,
  PublicMessageSchema,
  PublicThreadSchema,
} from './components'

export const contract = {
  postConversationsConversations202609ActorsBatchRead: oc
    .route({
      method: 'POST',
      path: '/conversations/conversations/2026-09/actors/batch/read',
      tags: ['Actors'],
      summary: 'Batch read actors',
      description:
        'Retrieve information about multiple actors in a batch operation. This endpoint is useful for obtaining details on various actors in a single request, streamlining data retrieval processes.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        inputs: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings that are required for the batch operation. Each item in the array is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponsePublicActorSchema),
  getConversationsConversations202609ActorsActorId: oc
    .route({
      method: 'GET',
      path: '/conversations/conversations/2026-09/actors/{actorId}',
      tags: ['Actors'],
      summary: 'Retrieve actor',
      description:
        'Retrieve information about a specific actor in the conversations system using their unique actor ID. This endpoint is useful for obtaining details about a particular actor, which could be an agent, bot, or other entity involved in conversations.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        actorId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(PublicActorSchema),
  getConversationsConversations202609ChannelAccounts: oc
    .route({
      method: 'GET',
      path: '/conversations/conversations/2026-09/channel-accounts',
      tags: ['Channel accounts'],
      summary: 'List channel accounts',
      description:
        "Retrieve a list of channel accounts associated with your HubSpot account. This endpoint allows you to filter results by channel ID, inbox ID, and other criteria. It's useful for managing and reviewing the channel accounts linked to your conversations.",
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        channelId: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.metadata({ examples: [null] }),
                ),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        defaultPageLength: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        inboxId: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.metadata({ examples: [null] }),
                ),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponseWithTotalPublicChannelAccountSchema),
  getConversationsConversations202609ChannelAccountsChannelAccountId: oc
    .route({
      method: 'GET',
      path: '/conversations/conversations/2026-09/channel-accounts/{channelAccountId}',
      tags: ['Channel accounts'],
      summary: 'Retrieve Channel Account',
      description:
        'Retrieve details of a specific channel account in your HubSpot account using the unique channelAccountId. This endpoint is useful for accessing information about a particular channel account, including its archived status.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        channelAccountId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PublicChannelAccountSchema),
  getConversationsConversations202609Channels: oc
    .route({
      method: 'GET',
      path: '/conversations/conversations/2026-09/channels',
      tags: ['Channels'],
      summary: 'List channels',
      description:
        'Retrieve a list of channels in your HubSpot account. This endpoint supports pagination and sorting, allowing you to manage large sets of data effectively. Use this endpoint to get an overview of all available channels.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        defaultPageLength: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponseWithTotalPublicChannelSchema),
  getConversationsConversations202609ChannelsChannelId: oc
    .route({
      method: 'GET',
      path: '/conversations/conversations/2026-09/channels/{channelId}',
      tags: ['Channels'],
      summary: 'Retrieve channel',
      description:
        "Retrieve details of a specific channel in your HubSpot account using the channel's unique identifier. This endpoint is useful for accessing channel-specific information, which can be used for managing or analyzing communication channels.",
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        channelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicChannelSchema),
  getConversationsConversations202609Inboxes: oc
    .route({
      method: 'GET',
      path: '/conversations/conversations/2026-09/inboxes',
      tags: ['Inboxes'],
      summary: 'List Inboxes',
      description:
        'Retrieve a list of inboxes in your HubSpot account. This endpoint allows you to paginate through results and sort them as needed. It can also filter to include only archived inboxes.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        defaultPageLength: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponseWithTotalPublicInboxSchema),
  getConversationsConversations202609InboxesInboxId: oc
    .route({
      method: 'GET',
      path: '/conversations/conversations/2026-09/inboxes/{inboxId}',
      tags: ['Inboxes'],
      summary: 'Retrieve inbox',
      description:
        'Retrieve details of a specific inbox within your HubSpot account using its unique identifier. This endpoint allows you to access information about the inbox, including whether it is archived. It is useful for managing and organizing conversations within different inboxes.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        inboxId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PublicInboxSchema),
  getConversationsConversations202609Threads: oc
    .route({
      method: 'GET',
      path: '/conversations/conversations/2026-09/threads',
      tags: ['Threads'],
      summary: 'List threads',
      description:
        'Retrieve a list of conversation threads from the specified inboxes. This endpoint allows filtering by associated contact or ticket, thread status, and other parameters. It supports pagination and sorting to help manage large sets of data effectively.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        associatedContactId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        associatedTicketId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        association: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.literal('TICKET'), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        inboxId: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.metadata({ examples: [null] }),
                ),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        latestMessageTimestampAfter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        threadStatus: v.optional(
          v.pipe(v.picklist(['CLOSED', 'OPEN']), v.metadata({ examples: [null] })),
        ),
      }),
    )
    .output(CollectionResponsePublicThreadForwardPagingSchema),
  getConversationsConversations202609ThreadsThreadId: oc
    .route({
      method: 'GET',
      path: '/conversations/conversations/2026-09/threads/{threadId}',
      tags: ['Threads'],
      summary: 'Retrieve thread',
      description:
        'Retrieve details of a specific conversation thread using its unique identifier. This endpoint allows you to access information about the thread, including its properties and associations. It is useful for fetching thread details for further processing or display.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        threadId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        association: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.literal('TICKET'), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(PublicThreadSchema),
  deleteConversationsConversations202609ThreadsThreadId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/conversations/2026-09/threads/{threadId}',
      tags: ['Threads'],
      summary: 'Delete thread',
      description:
        'Delete a specific conversation thread in your HubSpot account. This operation removes the thread identified by the threadId from the system. Use this endpoint to manage and clean up conversation threads that are no longer needed.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        threadId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
  patchConversationsConversations202609ThreadsThreadId: oc
    .route({
      method: 'PATCH',
      path: '/conversations/conversations/2026-09/threads/{threadId}',
      tags: ['Threads'],
      summary: 'Update thread',
      description:
        'Update the details of a specific conversation thread in your HubSpot account. This endpoint allows you to modify the status or other attributes of the thread identified by the threadId. It is useful for managing the state of conversation threads, such as marking them as open or closed.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        threadId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['CLOSED', 'OPEN']),
            v.description(
              "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PublicThreadSchema),
  putConversationsConversations202609ThreadsThreadIdAssignee: oc
    .route({
      method: 'PUT',
      path: '/conversations/conversations/2026-09/threads/{threadId}/assignee',
      tags: ['Threads'],
      summary: 'Update assignee',
      description:
        'Assign a specific actor to a conversation thread in your HubSpot account. This endpoint allows you to update the assignee for a given thread, which can be useful for managing workload distribution among team members.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        threadId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        actorId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the actor to be assigned to the thread. It is a required string property.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicThreadSchema),
  deleteConversationsConversations202609ThreadsThreadIdAssignee: oc
    .route({
      method: 'DELETE',
      path: '/conversations/conversations/2026-09/threads/{threadId}/assignee',
      tags: ['Threads'],
      summary: 'Delete assignee',
      description:
        'Remove the assignee from a specific conversation thread in your HubSpot account. This operation is useful when you want to unassign a thread from a user, making it available for reassignment or indicating that it no longer requires a specific assignee.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        threadId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
  getConversationsConversations202609ThreadsThreadIdMessages: oc
    .route({
      method: 'GET',
      path: '/conversations/conversations/2026-09/threads/{threadId}/messages',
      tags: ['Messages'],
      summary: 'Retrieve messages',
      description:
        'Retrieve messages from a specific conversation thread in your HubSpot account. This endpoint allows you to access all messages associated with a given thread, which can be useful for reviewing conversation history or analyzing communication patterns.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        threadId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponsePublicMessageForwardPagingSchema),
  postConversationsConversations202609ThreadsThreadIdMessages: oc
    .route({
      method: 'POST',
      path: '/conversations/conversations/2026-09/threads/{threadId}/messages',
      tags: ['Messages'],
      summary: 'Create message',
      description:
        'Create a new message within a specific thread in your HubSpot account. This endpoint allows you to add messages to existing conversation threads, which can be useful for continuing discussions or providing additional information. Ensure that the threadId is correctly specified to target the appropriate thread.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        threadId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicMessageSchema),
  getConversationsConversations202609ThreadsThreadIdMessagesMessageId: oc
    .route({
      method: 'GET',
      path: '/conversations/conversations/2026-09/threads/{threadId}/messages/{messageId}',
      tags: ['Messages'],
      summary: 'Retrieve message',
      description:
        'Retrieve a specific message from a conversation thread in your HubSpot account. This endpoint allows you to access the details of a message identified by its messageId within a thread identified by threadId. You can specify certain properties to include in the response.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        messageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        threadId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(PublicMessageSchema),
  getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContent: oc
    .route({
      method: 'GET',
      path: '/conversations/conversations/2026-09/threads/{threadId}/messages/{messageId}/original-content',
      tags: ['Messages'],
      summary: 'Retrieve original content',
      description:
        'Retrieve the original content of a specific message within a thread. This endpoint is useful for accessing the unaltered text or rich text content of a message, which can be important for auditing or reviewing the initial communication in a conversation.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        messageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        threadId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        property: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(PublicMessageContentSchema),
}

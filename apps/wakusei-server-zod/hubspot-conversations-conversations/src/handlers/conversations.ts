import { os } from '@orpc/server'
import * as z from 'zod'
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
} from '../components'

export const postConversationsConversations202609ActorsBatchRead = os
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
    z.object({
      property: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      inputs: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of strings that are required for the batch operation. Each item in the array is a string.',
          examples: [null],
        }),
    }),
  )
  .output(BatchResponsePublicActorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversations202609ActorsActorId = os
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
    z.object({
      actorId: z.string().meta({ examples: [null] }),
      property: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(PublicActorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversations202609ChannelAccounts = os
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
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      archived: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      channelId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ examples: [null] }),
          ),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      defaultPageLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      inboxId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ examples: [null] }),
          ),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponseWithTotalPublicChannelAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversations202609ChannelAccountsChannelAccountId = os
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
    z.object({
      channelAccountId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      archived: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(PublicChannelAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversations202609Channels = os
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
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      defaultPageLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponseWithTotalPublicChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversations202609ChannelsChannelId = os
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
    z.object({
      channelId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
    }),
  )
  .output(PublicChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversations202609Inboxes = os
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
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      archived: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      defaultPageLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponseWithTotalPublicInboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversations202609InboxesInboxId = os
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
    z.object({
      inboxId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      archived: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(PublicInboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversations202609Threads = os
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
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      archived: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      associatedContactId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      associatedTicketId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      association: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('TICKET').meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      inboxId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ examples: [null] }),
          ),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      latestMessageTimestampAfter: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      property: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      threadStatus: z
        .enum(['CLOSED', 'OPEN'])
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponsePublicThreadForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversations202609ThreadsThreadId = os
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
    z.object({
      threadId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      archived: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      association: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('TICKET').meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      property: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(PublicThreadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConversations202609ThreadsThreadId = os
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
    z.object({
      threadId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConversationsConversations202609ThreadsThreadId = os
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
    z.object({
      threadId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      archived: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      status: z
        .enum(['CLOSED', 'OPEN'])
        .meta({
          description:
            "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
          examples: [null],
        })
        .exactOptional(),
    }),
  )
  .output(PublicThreadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversations202609ThreadsThreadIdAssignee = os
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
    z.object({
      threadId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      actorId: z
        .string()
        .meta({
          description:
            'The unique identifier of the actor to be assigned to the thread. It is a required string property.',
          examples: [null],
        }),
    }),
  )
  .output(PublicThreadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConversations202609ThreadsThreadIdAssignee = os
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
    z.object({
      threadId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversations202609ThreadsThreadIdMessages = os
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
    z.object({
      threadId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      archived: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      property: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponsePublicMessageForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConversations202609ThreadsThreadIdMessages = os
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
    z.object({
      threadId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  )
  .output(PublicMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversations202609ThreadsThreadIdMessagesMessageId = os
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
    z.object({
      messageId: z.string().meta({ examples: [null] }),
      threadId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      property: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(PublicMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContent = os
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
    z.object({
      messageId: z.string().meta({ examples: [null] }),
      threadId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      property: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(PublicMessageContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

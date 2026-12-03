import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ActionSchema,
  ChannelSchema,
  ConversationIdSchema,
  ConversationPropertiesSchema,
  DisplayNameSchema,
  EventBodySchema,
  EventIdSchema,
  EventMethodSchema,
  EventRetrievedSchema,
  EventTypeSchema,
  EventUrlSchema,
  FormatSchema,
  HrefConversationSchema,
  HrefEventSchema,
  HrefMemberSchema,
  ImageUrlSchema,
  InitiatorSchema,
  KnockerIdSchema,
  LinksConversationSchema,
  LinksConversationsListSchema,
  MediaSchema,
  MemberActionSchema,
  MemberIdInvitingSchema,
  MemberIdSchema,
  MemberStateSchema,
  NameConversationSchema,
  NameUserSchema,
  PageSizeSchema,
  RecordIndexSchema,
  SplitSchema,
  TimestampResConversationSchema,
  TimestampResEventSchema,
  TimestampResMemberSchema,
  UserIdSchema,
} from '../components'

export const getConversations = os
  .route({
    method: 'GET',
    path: '/conversations',
    tags: ['conversation'],
    summary: 'List conversations',
    description:
      'This endpoint is **DEPRECATED**. Please use [/v0.2/conversations](/api/conversation.v2#get-conversations).\n\nList all conversations associated with your application. This endpoint required an admin JWT. To find all conversations for the currently logged in user, see [GET /users/:id/conversations](#getuserConversations)',
    deprecated: true,
    successDescription: 'List Conversations Response Payload Object.',
  })
  .input(
    v.object({
      date_start: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2018-01-01 10:00:00'] }))),
      date_end: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2018-01-01 12:00:00'] }))),
      page_size: v.optional(PageSizeSchema),
      record_index: v.optional(RecordIndexSchema),
      order: v.optional(v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC']), 'asc')),
    }),
  )
  .output(
    v.object({
      _embedded: v.pipe(
        v.object({
          conversations: v.array(
            v.pipe(
              v.looseObject({
                _links: v.optional(
                  v.partial(
                    v.object({ self: v.partial(v.object({ href: HrefConversationSchema })) }),
                  ),
                ),
                name: NameConversationSchema,
                uuid: ConversationIdSchema,
              }),
              v.check((input) => ['href'].every((key) => key in input)),
            ),
          ),
        }),
        v.description(
          'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
        ),
      ),
      _links: LinksConversationsListSchema,
      count: v.pipe(
        v.number(),
        v.description('The total number of records returned by your request.'),
        v.metadata({ examples: ['100'] }),
      ),
      page_size: PageSizeSchema,
      record_index: RecordIndexSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversations = os
  .route({
    method: 'POST',
    path: '/conversations',
    tags: ['conversation'],
    summary: 'Create a conversation',
    successDescription: 'Create / Update Conversation Response Payload Object',
  })
  .input(
    v.partial(
      v.object({
        display_name: DisplayNameSchema,
        image_url: ImageUrlSchema,
        name: NameConversationSchema,
        properties: ConversationPropertiesSchema,
      }),
    ),
  )
  .output(v.object({ href: HrefConversationSchema, id: ConversationIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversationId = os
  .route({
    method: 'GET',
    path: '/conversations/{conversation_id}',
    tags: ['conversation'],
    summary: 'Retrieve a conversation',
    successDescription: 'Retrieve a conversation',
  })
  .input(v.object({ conversation_id: v.string() }))
  .output(
    v.pipe(
      v.object({
        _links: v.optional(LinksConversationSchema),
        api_key: v.optional(v.pipe(v.string(), v.description('The API key for your account'))),
        display_name: v.optional(DisplayNameSchema),
        members: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  channel: ChannelSchema,
                  initiator: InitiatorSchema,
                  member_id: MemberIdSchema,
                  name: NameUserSchema,
                  state: MemberStateSchema,
                  timestamp: TimestampResMemberSchema,
                  user_id: UserIdSchema,
                }),
              ),
            ),
            v.description('Users associated to this conversation as members'),
          ),
        ),
        name: v.optional(NameConversationSchema),
        numbers: v.optional(v.partial(v.object({}))),
        properties: v.optional(
          v.partial(v.object({ video: v.pipe(v.boolean(), v.metadata({ examples: [false] })) })),
        ),
        sequence_number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The last Event ID in this conversation. This ID can be used to [retrieve a specific event](#getEvent)',
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        timestamp: v.optional(TimestampResConversationSchema),
        uuid: ConversationIdSchema,
      }),
      v.description('Conversation Object'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationId = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}',
    tags: ['conversation'],
    summary: 'Update a conversation',
    successDescription: 'Create / Update Conversation Response Payload Object',
  })
  .input(
    v.object({
      conversation_id: v.string(),
      display_name: v.optional(DisplayNameSchema),
      image_url: v.optional(ImageUrlSchema),
      name: v.optional(NameConversationSchema),
      properties: v.optional(ConversationPropertiesSchema),
    }),
  )
  .output(v.object({ href: HrefConversationSchema, id: ConversationIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConversationId = os
  .route({
    method: 'DELETE',
    path: '/conversations/{conversation_id}',
    tags: ['conversation'],
    summary: 'Delete a conversation',
    successDescription: 'Success response with empty JSON',
  })
  .input(v.object({ conversation_id: v.string() }))
  .output(v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversationIdEvents = os
  .route({
    method: 'GET',
    path: '/conversations/{conversation_id}/events',
    tags: ['event'],
    summary: 'List events',
    description:
      'This endpoint is **DEPRECATED**. Please use [/v0.2/events](/api/conversation.v2#get-events).',
    deprecated: true,
    successDescription: 'Retrieve Events Response Payload Object',
  })
  .input(v.object({ conversation_id: v.string() }))
  .output(v.array(EventRetrievedSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConversationIdEvents = os
  .route({
    method: 'POST',
    path: '/conversations/{conversation_id}/events',
    tags: ['event'],
    summary: 'Create an event',
    successStatus: 201,
    successDescription: 'Create New Event Response Payload Object',
  })
  .input(
    v.object({
      conversation_id: v.string(),
      body: v.optional(EventBodySchema),
      from: MemberIdSchema,
      to: v.optional(MemberIdSchema),
      type: EventTypeSchema,
    }),
  )
  .output(
    v.pipe(
      v.partial(
        v.object({ href: HrefEventSchema, id: EventIdSchema, timestamp: TimestampResEventSchema }),
      ),
      v.description('Create New Event Response Payload Object'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversationIdEventsEventId = os
  .route({
    method: 'GET',
    path: '/conversations/{conversation_id}/events/{event_id}',
    tags: ['event'],
    summary: 'Retrieve an event',
    successDescription: 'Retrieve an event Content Payload',
  })
  .input(v.object({ conversation_id: v.string(), event_id: v.string() }))
  .output(EventRetrievedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConversationIdEventsEventId = os
  .route({
    method: 'DELETE',
    path: '/conversations/{conversation_id}/events/{event_id}',
    tags: ['event'],
    summary: 'Delete an event',
    successDescription: 'Success response with empty JSON',
  })
  .input(v.object({ conversation_id: v.string(), event_id: v.string() }))
  .output(v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversationIdMembers = os
  .route({
    method: 'GET',
    path: '/conversations/{conversation_id}/members',
    tags: ['member'],
    summary: 'List members',
    description:
      'This endpoint is **DEPRECATED**. Please use [/v0.2/members](/api/conversation.v2#get-members).',
    deprecated: true,
    successDescription: 'Members List Object',
  })
  .input(v.object({ conversation_id: v.string() }))
  .output(
    v.array(
      v.object({
        name: NameUserSchema,
        state: MemberStateSchema,
        user_id: UserIdSchema,
        user_name: NameUserSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConversationIdMembers = os
  .route({
    method: 'POST',
    path: '/conversations/{conversation_id}/members',
    tags: ['member'],
    summary: 'Create a member',
    successStatus: 201,
    successDescription: 'Create or invite Member in invite state ',
  })
  .input(
    v.object({
      conversation_id: v.string(),
      action: v.optional(MemberActionSchema),
      channel: ChannelSchema,
      knocking_id: v.optional(KnockerIdSchema),
      media: v.optional(MediaSchema),
      member_id: v.optional(MemberIdSchema),
      member_id_inviting: v.optional(MemberIdInvitingSchema),
      user_id: UserIdSchema,
    }),
  )
  .output(
    v.partial(
      v.object({
        channel: ChannelSchema,
        href: HrefMemberSchema,
        id: MemberIdSchema,
        initiator: InitiatorSchema,
        state: MemberStateSchema,
        timestamp: TimestampResMemberSchema,
        user_id: UserIdSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversationIdMembersMemberId = os
  .route({
    method: 'GET',
    path: '/conversations/{conversation_id}/members/{member_id}',
    tags: ['member'],
    summary: 'Retrieve a member',
    successDescription: 'Retrieve member payload',
  })
  .input(v.object({ conversation_id: v.string(), member_id: v.string() }))
  .output(v.partial(v.object({ href: HrefMemberSchema, id: MemberIdSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdMembersMemberId = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/members/{member_id}',
    tags: ['member'],
    summary: 'Update a member',
    successDescription: 'Member retrieved',
  })
  .input(
    v.object({
      conversation_id: v.string(),
      member_id: v.string(),
      action: v.optional(MemberActionSchema),
      channel: v.optional(ChannelSchema),
    }),
  )
  .output(v.partial(v.object({ href: HrefMemberSchema, id: MemberIdSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConversationIdMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/conversations/{conversation_id}/members/{member_id}',
    tags: ['member'],
    summary: 'Delete a member',
    successDescription: 'Success response with empty JSON',
  })
  .input(v.object({ conversation_id: v.string(), member_id: v.string() }))
  .output(v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdRecord = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/record',
    tags: ['conversation'],
    summary: 'Record a conversation',
    successStatus: 204,
  })
  .input(
    v.object({
      conversation_id: v.string(),
      action: ActionSchema,
      event_method: v.optional(EventMethodSchema),
      event_url: v.optional(EventUrlSchema),
      format: v.optional(FormatSchema),
      split: v.optional(SplitSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

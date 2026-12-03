import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'date_start?': type('string'),
      'date_end?': type('string'),
      'page_size?': PageSizeSchema,
      'record_index?': RecordIndexSchema,
      'order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
    }),
  )
  .output(
    type({
      _embedded: type({
        conversations: type(
          type({
            '_links?': type({ 'self?': type({ 'href?': HrefConversationSchema }) }),
            name: NameConversationSchema,
            uuid: ConversationIdSchema,
            href: 'unknown',
          }),
        ).array(),
      }).describe(
        'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
      ),
      _links: LinksConversationsListSchema,
      count: type('number').describe('The total number of records returned by your request.'),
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
    type({
      'display_name?': DisplayNameSchema,
      'image_url?': ImageUrlSchema,
      'name?': NameConversationSchema,
      'properties?': ConversationPropertiesSchema,
    }),
  )
  .output(type({ href: HrefConversationSchema, id: ConversationIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversationId = os
  .route({
    method: 'GET',
    path: '/conversations/{conversation_id}',
    tags: ['conversation'],
    summary: 'Retrieve a conversation',
    successDescription: 'Retrieve a conversation',
  })
  .input(type({ conversation_id: type('string') }))
  .output(
    type({
      '_links?': LinksConversationSchema,
      'api_key?': type('string').describe('The API key for your account'),
      'display_name?': DisplayNameSchema,
      'members?': type(
        type({
          'channel?': ChannelSchema,
          'initiator?': InitiatorSchema,
          'member_id?': MemberIdSchema,
          'name?': NameUserSchema,
          'state?': MemberStateSchema,
          'timestamp?': TimestampResMemberSchema,
          'user_id?': UserIdSchema,
        }),
      )
        .array()
        .describe('Users associated to this conversation as members'),
      'name?': NameConversationSchema,
      'numbers?': type({}),
      'properties?': type({ 'video?': 'boolean' }),
      'sequence_number?': type('string').describe(
        'The last Event ID in this conversation. This ID can be used to [retrieve a specific event](#getEvent)',
      ),
      'timestamp?': TimestampResConversationSchema,
      uuid: ConversationIdSchema,
    }).describe('Conversation Object'),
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
    type({
      conversation_id: type('string'),
      'display_name?': DisplayNameSchema,
      'image_url?': ImageUrlSchema,
      'name?': NameConversationSchema,
      'properties?': ConversationPropertiesSchema,
    }),
  )
  .output(type({ href: HrefConversationSchema, id: ConversationIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConversationId = os
  .route({
    method: 'DELETE',
    path: '/conversations/{conversation_id}',
    tags: ['conversation'],
    summary: 'Delete a conversation',
    successDescription: 'Success response with empty JSON',
  })
  .input(type({ conversation_id: type('string') }))
  .output(type({}).describe('Empty JSON payload'))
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
  .input(type({ conversation_id: type('string') }))
  .output(type(EventRetrievedSchema).array())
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
    type({
      conversation_id: type('string'),
      'body?': EventBodySchema,
      from: MemberIdSchema,
      'to?': MemberIdSchema,
      type: EventTypeSchema,
    }),
  )
  .output(
    type({
      'href?': HrefEventSchema,
      'id?': EventIdSchema,
      'timestamp?': TimestampResEventSchema,
    }).describe('Create New Event Response Payload Object'),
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
  .input(type({ conversation_id: type('string'), event_id: type('string') }))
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
  .input(type({ conversation_id: type('string'), event_id: type('string') }))
  .output(type({}).describe('Empty JSON payload'))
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
  .input(type({ conversation_id: type('string') }))
  .output(
    type(
      type({
        name: NameUserSchema,
        state: MemberStateSchema,
        user_id: UserIdSchema,
        user_name: NameUserSchema,
      }),
    ).array(),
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
    type({
      conversation_id: type('string'),
      'action?': MemberActionSchema,
      channel: ChannelSchema,
      'knocking_id?': KnockerIdSchema,
      'media?': MediaSchema,
      'member_id?': MemberIdSchema,
      'member_id_inviting?': MemberIdInvitingSchema,
      user_id: UserIdSchema,
    }),
  )
  .output(
    type({
      'channel?': ChannelSchema,
      'href?': HrefMemberSchema,
      'id?': MemberIdSchema,
      'initiator?': InitiatorSchema,
      'state?': MemberStateSchema,
      'timestamp?': TimestampResMemberSchema,
      'user_id?': UserIdSchema,
    }),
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
  .input(type({ conversation_id: type('string'), member_id: type('string') }))
  .output(type({ 'href?': HrefMemberSchema, 'id?': MemberIdSchema }))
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
    type({
      conversation_id: type('string'),
      member_id: type('string'),
      'action?': MemberActionSchema,
      'channel?': ChannelSchema,
    }),
  )
  .output(type({ 'href?': HrefMemberSchema, 'id?': MemberIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConversationIdMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/conversations/{conversation_id}/members/{member_id}',
    tags: ['member'],
    summary: 'Delete a member',
    successDescription: 'Success response with empty JSON',
  })
  .input(type({ conversation_id: type('string'), member_id: type('string') }))
  .output(type({}).describe('Empty JSON payload'))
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
    type({
      conversation_id: type('string'),
      action: ActionSchema,
      'event_method?': EventMethodSchema,
      'event_url?': EventUrlSchema,
      'format?': FormatSchema,
      'split?': SplitSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

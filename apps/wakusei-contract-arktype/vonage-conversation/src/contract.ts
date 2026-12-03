import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ActionSchema,
  ChannelSchema,
  ChannelTypeSchema,
  ConversationIdSchema,
  ConversationPropertiesSchema,
  DisplayNameSchema,
  DisplayNameUserSchema,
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
  HrefSchema,
  HrefUserSchema,
  ImageUrlSchema,
  InitiatorSchema,
  KnockerIdSchema,
  LegIdSchema,
  LegStateSchema,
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
  TimestampLegEndTimeSchema,
  TimestampLegStartTimeSchema,
  TimestampResConversationSchema,
  TimestampResEventSchema,
  TimestampResMemberSchema,
  TimestampSchema,
  UserIdSchema,
} from './components'

export const contract = {
  getConversations: oc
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
    ),
  postConversations: oc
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
    .output(type({ href: HrefConversationSchema, id: ConversationIdSchema })),
  getConversationsConversationId: oc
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
    ),
  putConversationsConversationId: oc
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
    .output(type({ href: HrefConversationSchema, id: ConversationIdSchema })),
  deleteConversationsConversationId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{conversation_id}',
      tags: ['conversation'],
      summary: 'Delete a conversation',
      successDescription: 'Success response with empty JSON',
    })
    .input(type({ conversation_id: type('string') }))
    .output(type({}).describe('Empty JSON payload')),
  getConversationsConversationIdEvents: oc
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
    .output(type(EventRetrievedSchema).array()),
  postConversationsConversationIdEvents: oc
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
    ),
  getConversationsConversationIdEventsEventId: oc
    .route({
      method: 'GET',
      path: '/conversations/{conversation_id}/events/{event_id}',
      tags: ['event'],
      summary: 'Retrieve an event',
      successDescription: 'Retrieve an event Content Payload',
    })
    .input(type({ conversation_id: type('string'), event_id: type('string') }))
    .output(EventRetrievedSchema),
  deleteConversationsConversationIdEventsEventId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{conversation_id}/events/{event_id}',
      tags: ['event'],
      summary: 'Delete an event',
      successDescription: 'Success response with empty JSON',
    })
    .input(type({ conversation_id: type('string'), event_id: type('string') }))
    .output(type({}).describe('Empty JSON payload')),
  getConversationsConversationIdMembers: oc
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
    ),
  postConversationsConversationIdMembers: oc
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
    ),
  getConversationsConversationIdMembersMemberId: oc
    .route({
      method: 'GET',
      path: '/conversations/{conversation_id}/members/{member_id}',
      tags: ['member'],
      summary: 'Retrieve a member',
      successDescription: 'Retrieve member payload',
    })
    .input(type({ conversation_id: type('string'), member_id: type('string') }))
    .output(type({ 'href?': HrefMemberSchema, 'id?': MemberIdSchema })),
  putConversationsConversationIdMembersMemberId: oc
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
    .output(type({ 'href?': HrefMemberSchema, 'id?': MemberIdSchema })),
  deleteConversationsConversationIdMembersMemberId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{conversation_id}/members/{member_id}',
      tags: ['member'],
      summary: 'Delete a member',
      successDescription: 'Success response with empty JSON',
    })
    .input(type({ conversation_id: type('string'), member_id: type('string') }))
    .output(type({}).describe('Empty JSON payload')),
  putConversationsConversationIdRecord: oc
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
    ),
  getLegs: oc
    .route({
      method: 'GET',
      path: '/legs',
      tags: ['leg'],
      summary: 'List legs',
      successDescription: 'List Legs Successfully',
    })
    .output(
      type({
        _embedded: type({
          legs: type(
            type({
              '_embedded?': type({}),
              '_links?': type({}),
              'conversation_uuid?': ConversationIdSchema,
              'from?': type({}),
              'start_end?': TimestampLegEndTimeSchema,
              'start_time?': TimestampLegStartTimeSchema,
              'state?': LegStateSchema,
              'to?': type({}),
              'type?': ChannelTypeSchema,
              uuid: LegIdSchema,
              name: 'unknown',
              href: 'unknown',
            }),
          ).array(),
        }).describe(
          'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
        ),
        _links: type({ self: type({ 'href?': 'string' }) }),
        count: type('number').describe('The total number of records returned by your request.'),
        page_size: PageSizeSchema,
        record_index: RecordIndexSchema,
      }).describe('List Legs Response Payload Object'),
    ),
  deleteLegsLegId: oc
    .route({
      method: 'DELETE',
      path: '/legs/{leg_id}',
      tags: ['leg'],
      summary: 'Delete a leg',
      successDescription: 'Success response with empty JSON',
    })
    .input(type({ leg_id: type('string') }))
    .output(type({}).describe('Empty JSON payload')),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['user'],
      summary: 'List users',
      description:
        'This endpoint is **DEPRECATED**. Please use [/v0.2/users](/api/conversation.v2#get-users).',
      deprecated: true,
      successDescription: 'List of users',
    })
    .output(
      type(type({ 'href?': HrefUserSchema, 'id?': UserIdSchema, 'name?': NameUserSchema })).array(),
    ),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['user'],
      summary: 'Create a user',
      description: 'Note: Users must be created with an admin JWT.',
      successDescription: 'Create a user response',
    })
    .input(
      type({
        'display_name?': DisplayNameUserSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameUserSchema,
      }).describe('Create a Member in invite state '),
    )
    .output(type({ 'href?': HrefUserSchema, 'id?': UserIdSchema })),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}',
      tags: ['user'],
      summary: 'Retrieve a user',
      successDescription: 'Retrieve a user',
    })
    .input(type({ user_id: type('string') }))
    .output(type({ 'href?': 'string', 'id?': UserIdSchema, 'name?': NameUserSchema })),
  putUsersUserId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}',
      tags: ['user'],
      summary: 'Update a user',
      successDescription: 'Retrieve a user',
    })
    .input(
      type({
        user_id: type('string'),
        'channels?': ChannelSchema,
        'display_name?': DisplayNameUserSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameUserSchema,
      }),
    )
    .output(type({ 'href?': HrefUserSchema, 'id?': UserIdSchema })),
  deleteUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}',
      tags: ['user'],
      summary: 'Delete a user',
      successDescription: 'Success response with empty JSON',
    })
    .input(type({ user_id: type('string') }))
    .output(type({}).describe('Empty JSON payload')),
  getUsersUserIdConversations: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/conversations',
      tags: ['user'],
      summary: 'List user conversations',
      successDescription: 'List user conversations',
    })
    .input(type({ user_id: type('string') }))
    .output(
      type(
        type({
          'display_name?': DisplayNameSchema,
          'href?': HrefSchema,
          'id?': ConversationIdSchema,
          'image_url?': ImageUrlSchema,
          'member_id?': MemberIdSchema,
          'name?': NameConversationSchema,
          'sequence_number?': type('number.integer').describe(
            "the id of the last event of the conversation (event's id is an incremental number",
          ),
          'state?': MemberStateSchema,
          'timestamp?': type({ 'created?': TimestampSchema }),
        }),
      ).array(),
    ),
}

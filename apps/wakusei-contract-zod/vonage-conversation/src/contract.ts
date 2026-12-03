import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        date_start: z
          .string()
          .meta({ examples: ['2018-01-01 10:00:00'] })
          .exactOptional(),
        date_end: z
          .string()
          .meta({ examples: ['2018-01-01 12:00:00'] })
          .exactOptional(),
        page_size: PageSizeSchema.exactOptional(),
        record_index: RecordIndexSchema.exactOptional(),
        order: z.enum(['asc', 'desc', 'ASC', 'DESC']).default('asc').exactOptional(),
      }),
    )
    .output(
      z.object({
        _embedded: z
          .object({
            conversations: z.array(
              z
                .looseObject({
                  _links: z
                    .object({
                      self: z
                        .object({ href: HrefConversationSchema.exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  name: NameConversationSchema,
                  uuid: ConversationIdSchema,
                })
                .refine((val) => ['href'].every((key) => key in val)),
            ),
          })
          .meta({
            description:
              'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
          }),
        _links: LinksConversationsListSchema,
        count: z
          .number()
          .meta({
            description: 'The total number of records returned by your request.',
            examples: ['100'],
          }),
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
      z.object({
        display_name: DisplayNameSchema.exactOptional(),
        image_url: ImageUrlSchema.exactOptional(),
        name: NameConversationSchema.exactOptional(),
        properties: ConversationPropertiesSchema.exactOptional(),
      }),
    )
    .output(z.object({ href: HrefConversationSchema, id: ConversationIdSchema })),
  getConversationsConversationId: oc
    .route({
      method: 'GET',
      path: '/conversations/{conversation_id}',
      tags: ['conversation'],
      summary: 'Retrieve a conversation',
      successDescription: 'Retrieve a conversation',
    })
    .input(z.object({ conversation_id: z.string() }))
    .output(
      z
        .object({
          _links: LinksConversationSchema.exactOptional(),
          api_key: z.string().meta({ description: 'The API key for your account' }).exactOptional(),
          display_name: DisplayNameSchema.exactOptional(),
          members: z
            .array(
              z.object({
                channel: ChannelSchema.exactOptional(),
                initiator: InitiatorSchema.exactOptional(),
                member_id: MemberIdSchema.exactOptional(),
                name: NameUserSchema.exactOptional(),
                state: MemberStateSchema.exactOptional(),
                timestamp: TimestampResMemberSchema.exactOptional(),
                user_id: UserIdSchema.exactOptional(),
              }),
            )
            .meta({ description: 'Users associated to this conversation as members' })
            .exactOptional(),
          name: NameConversationSchema.exactOptional(),
          numbers: z.object({}).exactOptional(),
          properties: z
            .object({
              video: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
            })
            .exactOptional(),
          sequence_number: z
            .string()
            .meta({
              description:
                'The last Event ID in this conversation. This ID can be used to [retrieve a specific event](#getEvent)',
              examples: ['1'],
            })
            .exactOptional(),
          timestamp: TimestampResConversationSchema.exactOptional(),
          uuid: ConversationIdSchema,
        })
        .meta({ description: 'Conversation Object' }),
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
      z.object({
        conversation_id: z.string(),
        display_name: DisplayNameSchema.exactOptional(),
        image_url: ImageUrlSchema.exactOptional(),
        name: NameConversationSchema.exactOptional(),
        properties: ConversationPropertiesSchema.exactOptional(),
      }),
    )
    .output(z.object({ href: HrefConversationSchema, id: ConversationIdSchema })),
  deleteConversationsConversationId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{conversation_id}',
      tags: ['conversation'],
      summary: 'Delete a conversation',
      successDescription: 'Success response with empty JSON',
    })
    .input(z.object({ conversation_id: z.string() }))
    .output(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] })),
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
    .input(z.object({ conversation_id: z.string() }))
    .output(z.array(EventRetrievedSchema)),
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
      z.object({
        conversation_id: z.string(),
        body: EventBodySchema.exactOptional(),
        from: MemberIdSchema,
        to: MemberIdSchema.exactOptional(),
        type: EventTypeSchema,
      }),
    )
    .output(
      z
        .object({
          href: HrefEventSchema.exactOptional(),
          id: EventIdSchema.exactOptional(),
          timestamp: TimestampResEventSchema.exactOptional(),
        })
        .meta({ description: 'Create New Event Response Payload Object' }),
    ),
  getConversationsConversationIdEventsEventId: oc
    .route({
      method: 'GET',
      path: '/conversations/{conversation_id}/events/{event_id}',
      tags: ['event'],
      summary: 'Retrieve an event',
      successDescription: 'Retrieve an event Content Payload',
    })
    .input(z.object({ conversation_id: z.string(), event_id: z.string() }))
    .output(EventRetrievedSchema),
  deleteConversationsConversationIdEventsEventId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{conversation_id}/events/{event_id}',
      tags: ['event'],
      summary: 'Delete an event',
      successDescription: 'Success response with empty JSON',
    })
    .input(z.object({ conversation_id: z.string(), event_id: z.string() }))
    .output(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] })),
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
    .input(z.object({ conversation_id: z.string() }))
    .output(
      z.array(
        z.object({
          name: NameUserSchema,
          state: MemberStateSchema,
          user_id: UserIdSchema,
          user_name: NameUserSchema,
        }),
      ),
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
      z.object({
        conversation_id: z.string(),
        action: MemberActionSchema.exactOptional(),
        channel: ChannelSchema,
        knocking_id: KnockerIdSchema.exactOptional(),
        media: MediaSchema.exactOptional(),
        member_id: MemberIdSchema.exactOptional(),
        member_id_inviting: MemberIdInvitingSchema.exactOptional(),
        user_id: UserIdSchema,
      }),
    )
    .output(
      z.object({
        channel: ChannelSchema.exactOptional(),
        href: HrefMemberSchema.exactOptional(),
        id: MemberIdSchema.exactOptional(),
        initiator: InitiatorSchema.exactOptional(),
        state: MemberStateSchema.exactOptional(),
        timestamp: TimestampResMemberSchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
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
    .input(z.object({ conversation_id: z.string(), member_id: z.string() }))
    .output(
      z.object({ href: HrefMemberSchema.exactOptional(), id: MemberIdSchema.exactOptional() }),
    ),
  putConversationsConversationIdMembersMemberId: oc
    .route({
      method: 'PUT',
      path: '/conversations/{conversation_id}/members/{member_id}',
      tags: ['member'],
      summary: 'Update a member',
      successDescription: 'Member retrieved',
    })
    .input(
      z.object({
        conversation_id: z.string(),
        member_id: z.string(),
        action: MemberActionSchema.exactOptional(),
        channel: ChannelSchema.exactOptional(),
      }),
    )
    .output(
      z.object({ href: HrefMemberSchema.exactOptional(), id: MemberIdSchema.exactOptional() }),
    ),
  deleteConversationsConversationIdMembersMemberId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{conversation_id}/members/{member_id}',
      tags: ['member'],
      summary: 'Delete a member',
      successDescription: 'Success response with empty JSON',
    })
    .input(z.object({ conversation_id: z.string(), member_id: z.string() }))
    .output(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] })),
  putConversationsConversationIdRecord: oc
    .route({
      method: 'PUT',
      path: '/conversations/{conversation_id}/record',
      tags: ['conversation'],
      summary: 'Record a conversation',
      successStatus: 204,
    })
    .input(
      z.object({
        conversation_id: z.string(),
        action: ActionSchema,
        event_method: EventMethodSchema.exactOptional(),
        event_url: EventUrlSchema.exactOptional(),
        format: FormatSchema.exactOptional(),
        split: SplitSchema.exactOptional(),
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
      z
        .object({
          _embedded: z
            .object({
              legs: z.array(
                z
                  .looseObject({
                    _embedded: z.object({}).exactOptional(),
                    _links: z.object({}).exactOptional(),
                    conversation_uuid: ConversationIdSchema.exactOptional(),
                    from: z.object({}).exactOptional(),
                    start_end: TimestampLegEndTimeSchema.exactOptional(),
                    start_time: TimestampLegStartTimeSchema.exactOptional(),
                    state: LegStateSchema.exactOptional(),
                    to: z.object({}).exactOptional(),
                    type: ChannelTypeSchema.exactOptional(),
                    uuid: LegIdSchema,
                  })
                  .refine((val) => ['name', 'href'].every((key) => key in val)),
              ),
            })
            .meta({
              description:
                'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
            }),
          _links: z.object({ self: z.object({ href: z.string().exactOptional() }) }),
          count: z
            .number()
            .meta({
              description: 'The total number of records returned by your request.',
              examples: ['100'],
            }),
          page_size: PageSizeSchema,
          record_index: RecordIndexSchema,
        })
        .meta({
          description: 'List Legs Response Payload Object',
          examples: [
            {
              _embedded: {
                legs: [
                  {
                    _links: {
                      self: {
                        href: 'https://api.nexmo.com/v0.1/legs/2a71f8a1-b6f1-42b3-9eef-c69729e17513',
                      },
                    },
                    conversation_uuid: 'CON-511d076b-9d39-498c-baa7-b7a4bfbd6e32',
                    end_time: '',
                    from: { type: 'app' },
                    rtc: {
                      session_id: 'SES-84ebef0d-321a-47e6-8446-f4fcc5ca74b9',
                      state: 'terminated',
                    },
                    start_time: '',
                    status: 'completed',
                    to: { type: 'app' },
                    type: 'app',
                    uuid: '2a71f8a1-b6f1-42b3-9eef-c69729e17513',
                  },
                ],
              },
              _links: { self: { href: 'https://api.nexmo.com/v0.1/legs' } },
              count: 1,
              page_size: 10,
              record_index: 0,
            },
          ],
        }),
    ),
  deleteLegsLegId: oc
    .route({
      method: 'DELETE',
      path: '/legs/{leg_id}',
      tags: ['leg'],
      summary: 'Delete a leg',
      successDescription: 'Success response with empty JSON',
    })
    .input(z.object({ leg_id: z.string() }))
    .output(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] })),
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
      z.array(
        z.object({
          href: HrefUserSchema.exactOptional(),
          id: UserIdSchema.exactOptional(),
          name: NameUserSchema.exactOptional(),
        }),
      ),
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
      z
        .object({
          display_name: DisplayNameUserSchema.exactOptional(),
          image_url: ImageUrlSchema.exactOptional(),
          name: NameUserSchema.exactOptional(),
        })
        .meta({ description: 'Create a Member in invite state ' }),
    )
    .output(z.object({ href: HrefUserSchema.exactOptional(), id: UserIdSchema.exactOptional() })),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}',
      tags: ['user'],
      summary: 'Retrieve a user',
      successDescription: 'Retrieve a user',
    })
    .input(z.object({ user_id: z.string() }))
    .output(
      z.object({
        href: z
          .string()
          .meta({
            examples: ['https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391'],
          })
          .exactOptional(),
        id: UserIdSchema.exactOptional(),
        name: NameUserSchema.exactOptional(),
      }),
    ),
  putUsersUserId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}',
      tags: ['user'],
      summary: 'Update a user',
      successDescription: 'Retrieve a user',
    })
    .input(
      z.object({
        user_id: z.string(),
        channels: ChannelSchema.exactOptional(),
        display_name: DisplayNameUserSchema.exactOptional(),
        image_url: ImageUrlSchema.exactOptional(),
        name: NameUserSchema.exactOptional(),
      }),
    )
    .output(z.object({ href: HrefUserSchema.exactOptional(), id: UserIdSchema.exactOptional() })),
  deleteUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}',
      tags: ['user'],
      summary: 'Delete a user',
      successDescription: 'Success response with empty JSON',
    })
    .input(z.object({ user_id: z.string() }))
    .output(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] })),
  getUsersUserIdConversations: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/conversations',
      tags: ['user'],
      summary: 'List user conversations',
      successDescription: 'List user conversations',
    })
    .input(z.object({ user_id: z.string() }))
    .output(
      z.array(
        z.object({
          display_name: DisplayNameSchema.exactOptional(),
          href: HrefSchema.exactOptional(),
          id: ConversationIdSchema.exactOptional(),
          image_url: ImageUrlSchema.exactOptional(),
          member_id: MemberIdSchema.exactOptional(),
          name: NameConversationSchema.exactOptional(),
          sequence_number: z
            .int()
            .meta({
              description:
                "the id of the last event of the conversation (event's id is an incremental number",
              examples: ['123'],
            })
            .exactOptional(),
          state: MemberStateSchema.exactOptional(),
          timestamp: z.object({ created: TimestampSchema.exactOptional() }).exactOptional(),
        }),
      ),
    ),
}

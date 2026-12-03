import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        date_start: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-01-01 10:00:00'] })),
        ),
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
      v.partial(
        v.object({
          display_name: DisplayNameSchema,
          image_url: ImageUrlSchema,
          name: NameConversationSchema,
          properties: ConversationPropertiesSchema,
        }),
      ),
    )
    .output(v.object({ href: HrefConversationSchema, id: ConversationIdSchema })),
  getConversationsConversationId: oc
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
      v.object({
        conversation_id: v.string(),
        display_name: v.optional(DisplayNameSchema),
        image_url: v.optional(ImageUrlSchema),
        name: v.optional(NameConversationSchema),
        properties: v.optional(ConversationPropertiesSchema),
      }),
    )
    .output(v.object({ href: HrefConversationSchema, id: ConversationIdSchema })),
  deleteConversationsConversationId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{conversation_id}',
      tags: ['conversation'],
      summary: 'Delete a conversation',
      successDescription: 'Success response with empty JSON',
    })
    .input(v.object({ conversation_id: v.string() }))
    .output(
      v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })),
    ),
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
    .input(v.object({ conversation_id: v.string() }))
    .output(v.array(EventRetrievedSchema)),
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
          v.object({
            href: HrefEventSchema,
            id: EventIdSchema,
            timestamp: TimestampResEventSchema,
          }),
        ),
        v.description('Create New Event Response Payload Object'),
      ),
    ),
  getConversationsConversationIdEventsEventId: oc
    .route({
      method: 'GET',
      path: '/conversations/{conversation_id}/events/{event_id}',
      tags: ['event'],
      summary: 'Retrieve an event',
      successDescription: 'Retrieve an event Content Payload',
    })
    .input(v.object({ conversation_id: v.string(), event_id: v.string() }))
    .output(EventRetrievedSchema),
  deleteConversationsConversationIdEventsEventId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{conversation_id}/events/{event_id}',
      tags: ['event'],
      summary: 'Delete an event',
      successDescription: 'Success response with empty JSON',
    })
    .input(v.object({ conversation_id: v.string(), event_id: v.string() }))
    .output(
      v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })),
    ),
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
    ),
  getConversationsConversationIdMembersMemberId: oc
    .route({
      method: 'GET',
      path: '/conversations/{conversation_id}/members/{member_id}',
      tags: ['member'],
      summary: 'Retrieve a member',
      successDescription: 'Retrieve member payload',
    })
    .input(v.object({ conversation_id: v.string(), member_id: v.string() }))
    .output(v.partial(v.object({ href: HrefMemberSchema, id: MemberIdSchema }))),
  putConversationsConversationIdMembersMemberId: oc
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
    .output(v.partial(v.object({ href: HrefMemberSchema, id: MemberIdSchema }))),
  deleteConversationsConversationIdMembersMemberId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{conversation_id}/members/{member_id}',
      tags: ['member'],
      summary: 'Delete a member',
      successDescription: 'Success response with empty JSON',
    })
    .input(v.object({ conversation_id: v.string(), member_id: v.string() }))
    .output(
      v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })),
    ),
  putConversationsConversationIdRecord: oc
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
      v.pipe(
        v.object({
          _embedded: v.pipe(
            v.object({
              legs: v.array(
                v.pipe(
                  v.looseObject({
                    _embedded: v.optional(v.object({})),
                    _links: v.optional(v.object({})),
                    conversation_uuid: v.optional(ConversationIdSchema),
                    from: v.optional(v.object({})),
                    start_end: v.optional(TimestampLegEndTimeSchema),
                    start_time: v.optional(TimestampLegStartTimeSchema),
                    state: v.optional(LegStateSchema),
                    to: v.optional(v.object({})),
                    type: v.optional(ChannelTypeSchema),
                    uuid: LegIdSchema,
                  }),
                  v.check((input) => ['name', 'href'].every((key) => key in input)),
                ),
              ),
            }),
            v.description(
              'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
            ),
          ),
          _links: v.object({ self: v.partial(v.object({ href: v.string() })) }),
          count: v.pipe(
            v.number(),
            v.description('The total number of records returned by your request.'),
            v.metadata({ examples: ['100'] }),
          ),
          page_size: PageSizeSchema,
          record_index: RecordIndexSchema,
        }),
        v.description('List Legs Response Payload Object'),
        v.metadata({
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
    ),
  deleteLegsLegId: oc
    .route({
      method: 'DELETE',
      path: '/legs/{leg_id}',
      tags: ['leg'],
      summary: 'Delete a leg',
      successDescription: 'Success response with empty JSON',
    })
    .input(v.object({ leg_id: v.string() }))
    .output(
      v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })),
    ),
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
      v.array(
        v.partial(v.object({ href: HrefUserSchema, id: UserIdSchema, name: NameUserSchema })),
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
      v.pipe(
        v.partial(
          v.object({
            display_name: DisplayNameUserSchema,
            image_url: ImageUrlSchema,
            name: NameUserSchema,
          }),
        ),
        v.description('Create a Member in invite state '),
      ),
    )
    .output(v.partial(v.object({ href: HrefUserSchema, id: UserIdSchema }))),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}',
      tags: ['user'],
      summary: 'Retrieve a user',
      successDescription: 'Retrieve a user',
    })
    .input(v.object({ user_id: v.string() }))
    .output(
      v.partial(
        v.object({
          href: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391',
              ],
            }),
          ),
          id: UserIdSchema,
          name: NameUserSchema,
        }),
      ),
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
      v.object({
        user_id: v.string(),
        channels: v.optional(ChannelSchema),
        display_name: v.optional(DisplayNameUserSchema),
        image_url: v.optional(ImageUrlSchema),
        name: v.optional(NameUserSchema),
      }),
    )
    .output(v.partial(v.object({ href: HrefUserSchema, id: UserIdSchema }))),
  deleteUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}',
      tags: ['user'],
      summary: 'Delete a user',
      successDescription: 'Success response with empty JSON',
    })
    .input(v.object({ user_id: v.string() }))
    .output(
      v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })),
    ),
  getUsersUserIdConversations: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/conversations',
      tags: ['user'],
      summary: 'List user conversations',
      successDescription: 'List user conversations',
    })
    .input(v.object({ user_id: v.string() }))
    .output(
      v.array(
        v.partial(
          v.object({
            display_name: DisplayNameSchema,
            href: HrefSchema,
            id: ConversationIdSchema,
            image_url: ImageUrlSchema,
            member_id: MemberIdSchema,
            name: NameConversationSchema,
            sequence_number: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "the id of the last event of the conversation (event's id is an incremental number",
              ),
              v.metadata({ examples: ['123'] }),
            ),
            state: MemberStateSchema,
            timestamp: v.partial(v.object({ created: TimestampSchema })),
          }),
        ),
      ),
    ),
}

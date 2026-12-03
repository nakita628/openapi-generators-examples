import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      display_name: DisplayNameSchema.exactOptional(),
      image_url: ImageUrlSchema.exactOptional(),
      name: NameConversationSchema.exactOptional(),
      properties: ConversationPropertiesSchema.exactOptional(),
    }),
  )
  .output(z.object({ href: HrefConversationSchema, id: ConversationIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversationId = os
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
    z.object({
      conversation_id: z.string(),
      display_name: DisplayNameSchema.exactOptional(),
      image_url: ImageUrlSchema.exactOptional(),
      name: NameConversationSchema.exactOptional(),
      properties: ConversationPropertiesSchema.exactOptional(),
    }),
  )
  .output(z.object({ href: HrefConversationSchema, id: ConversationIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConversationId = os
  .route({
    method: 'DELETE',
    path: '/conversations/{conversation_id}',
    tags: ['conversation'],
    summary: 'Delete a conversation',
    successDescription: 'Success response with empty JSON',
  })
  .input(z.object({ conversation_id: z.string() }))
  .output(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }))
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
  .input(z.object({ conversation_id: z.string() }))
  .output(z.array(EventRetrievedSchema))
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
  .input(z.object({ conversation_id: z.string(), event_id: z.string() }))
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
  .input(z.object({ conversation_id: z.string(), event_id: z.string() }))
  .output(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }))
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
  .input(z.object({ conversation_id: z.string(), member_id: z.string() }))
  .output(z.object({ href: HrefMemberSchema.exactOptional(), id: MemberIdSchema.exactOptional() }))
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
    z.object({
      conversation_id: z.string(),
      member_id: z.string(),
      action: MemberActionSchema.exactOptional(),
      channel: ChannelSchema.exactOptional(),
    }),
  )
  .output(z.object({ href: HrefMemberSchema.exactOptional(), id: MemberIdSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConversationIdMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/conversations/{conversation_id}/members/{member_id}',
    tags: ['member'],
    summary: 'Delete a member',
    successDescription: 'Success response with empty JSON',
  })
  .input(z.object({ conversation_id: z.string(), member_id: z.string() }))
  .output(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }))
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
    z.object({
      conversation_id: z.string(),
      action: ActionSchema,
      event_method: EventMethodSchema.exactOptional(),
      event_url: EventUrlSchema.exactOptional(),
      format: FormatSchema.exactOptional(),
      split: SplitSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ChannelSchema,
  ConversationIdSchema,
  DisplayNameSchema,
  DisplayNameUserSchema,
  HrefSchema,
  HrefUserSchema,
  ImageUrlSchema,
  MemberIdSchema,
  MemberStateSchema,
  NameConversationSchema,
  NameUserSchema,
  TimestampSchema,
  UserIdSchema,
} from '../components'

export const getUsers = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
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
  .output(z.object({ href: HrefUserSchema.exactOptional(), id: UserIdSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserId = os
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
  .output(z.object({ href: HrefUserSchema.exactOptional(), id: UserIdSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}',
    tags: ['user'],
    summary: 'Delete a user',
    successDescription: 'Success response with empty JSON',
  })
  .input(z.object({ user_id: z.string() }))
  .output(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdConversations = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

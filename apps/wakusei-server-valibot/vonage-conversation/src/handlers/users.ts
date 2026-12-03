import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.array(v.partial(v.object({ href: HrefUserSchema, id: UserIdSchema, name: NameUserSchema }))),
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
  .output(v.partial(v.object({ href: HrefUserSchema, id: UserIdSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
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
            examples: ['https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391'],
          }),
        ),
        id: UserIdSchema,
        name: NameUserSchema,
      }),
    ),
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
    v.object({
      user_id: v.string(),
      channels: v.optional(ChannelSchema),
      display_name: v.optional(DisplayNameUserSchema),
      image_url: v.optional(ImageUrlSchema),
      name: v.optional(NameUserSchema),
    }),
  )
  .output(v.partial(v.object({ href: HrefUserSchema, id: UserIdSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}',
    tags: ['user'],
    summary: 'Delete a user',
    successDescription: 'Success response with empty JSON',
  })
  .input(v.object({ user_id: v.string() }))
  .output(v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdConversations = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

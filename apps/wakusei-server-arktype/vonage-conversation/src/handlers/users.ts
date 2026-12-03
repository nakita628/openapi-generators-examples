import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(type({ 'href?': HrefUserSchema, 'id?': UserIdSchema, 'name?': NameUserSchema })).array(),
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
    type({
      'display_name?': DisplayNameUserSchema,
      'image_url?': ImageUrlSchema,
      'name?': NameUserSchema,
    }).describe('Create a Member in invite state '),
  )
  .output(type({ 'href?': HrefUserSchema, 'id?': UserIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}',
    tags: ['user'],
    summary: 'Retrieve a user',
    successDescription: 'Retrieve a user',
  })
  .input(type({ user_id: type('string') }))
  .output(type({ 'href?': 'string', 'id?': UserIdSchema, 'name?': NameUserSchema }))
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
    type({
      user_id: type('string'),
      'channels?': ChannelSchema,
      'display_name?': DisplayNameUserSchema,
      'image_url?': ImageUrlSchema,
      'name?': NameUserSchema,
    }),
  )
  .output(type({ 'href?': HrefUserSchema, 'id?': UserIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}',
    tags: ['user'],
    summary: 'Delete a user',
    successDescription: 'Success response with empty JSON',
  })
  .input(type({ user_id: type('string') }))
  .output(type({}).describe('Empty JSON payload'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdConversations = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

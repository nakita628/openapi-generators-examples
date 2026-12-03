import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ChannelSchema,
  DataChangeUsernameSchema,
  DataSendFriendRequestSchema,
  DataUserProfileSchema,
  FieldsUserSchema,
  FlagResponseSchema,
  IdSchema,
  MutualResponseSchema,
  UserProfileSchema,
  UserSchema,
  UserStatusSchema,
} from '../components'

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/users/@me',
    tags: ['User Information'],
    summary: 'Fetch Self',
    description: 'Retrieve your user information.',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersTarget = os
  .route({
    method: 'GET',
    path: '/users/{target}',
    tags: ['User Information'],
    summary: 'Fetch User',
    description: "Retrieve a user's information.",
  })
  .input(z.object({ target: IdSchema }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersTarget = os
  .route({
    method: 'PATCH',
    path: '/users/{target}',
    tags: ['User Information'],
    summary: 'Edit User',
    description: 'Edit currently authenticated user.',
  })
  .input(
    z.object({
      target: IdSchema,
      display_name: z
        .string()
        .regex(/^[^\u200B\n\r]+$/)
        .min(2)
        .max(32)
        .nullable()
        .meta({ description: 'New display name' })
        .exactOptional(),
      pronouns: z
        .string()
        .min(1)
        .max(24)
        .nullable()
        .meta({ description: 'New pronouns' })
        .exactOptional(),
      avatar: z
        .string()
        .min(1)
        .max(128)
        .nullable()
        .meta({ description: 'Attachment Id for avatar' })
        .exactOptional(),
      status: UserStatusSchema.nullable().meta({ description: 'New user status' }).exactOptional(),
      profile: DataUserProfileSchema.nullable()
        .meta({ description: 'New user profile data\n\nThis is applied as a partial.' })
        .exactOptional(),
      badges: z.int32().nullable().meta({ description: 'Bitfield of user badges' }).exactOptional(),
      flags: z.int32().nullable().meta({ description: 'Enum of user flags' }).exactOptional(),
      remove: z
        .array(FieldsUserSchema)
        .default([])
        .meta({ description: 'Fields to remove from user object' })
        .exactOptional(),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersTargetFlags = os
  .route({
    method: 'GET',
    path: '/users/{target}/flags',
    tags: ['User Information'],
    summary: 'Fetch User Flags',
    description: "Retrieve a user's flags.",
  })
  .input(z.object({ target: IdSchema }))
  .output(FlagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersMeUsername = os
  .route({
    method: 'PATCH',
    path: '/users/@me/username',
    tags: ['User Information'],
    summary: 'Change Username',
    description: 'Change your username.',
  })
  .input(DataChangeUsernameSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersTargetDefaultAvatar = os
  .route({
    method: 'GET',
    path: '/users/{target}/default_avatar',
    tags: ['User Information'],
    summary: 'Fetch Default Avatar',
    description: 'This returns a default avatar based on the given id.',
    successDescription: 'Default Avatar Picture',
  })
  .input(z.object({ target: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersTargetProfile = os
  .route({
    method: 'GET',
    path: '/users/{target}/profile',
    tags: ['User Information'],
    summary: 'Fetch User Profile',
    description:
      "Retrieve a user's profile data.\n\nWill fail if you do not have permission to access the other user's profile.",
  })
  .input(z.object({ target: IdSchema }))
  .output(UserProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersDms = os
  .route({
    method: 'GET',
    path: '/users/dms',
    tags: ['Direct Messaging'],
    summary: 'Fetch Direct Message Channels',
    description: 'This fetches your direct messages, including any DM and group DM conversations.',
  })
  .output(z.array(ChannelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersTargetDm = os
  .route({
    method: 'GET',
    path: '/users/{target}/dm',
    tags: ['Direct Messaging'],
    summary: 'Open Direct Message',
    description:
      'Open a DM with another user.\n\nIf the target is oneself, a saved messages channel is returned.',
  })
  .input(z.object({ target: IdSchema }))
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersTargetMutual = os
  .route({
    method: 'GET',
    path: '/users/{target}/mutual',
    tags: ['Relationships'],
    summary: 'Fetch Mutual Friends, Servers, Groups and DMs',
    description: 'Retrieve a list of mutual friends, servers, groups and DMs with another user.',
  })
  .input(z.object({ target: IdSchema }))
  .output(MutualResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersTargetFriend = os
  .route({
    method: 'PUT',
    path: '/users/{target}/friend',
    tags: ['Relationships'],
    summary: 'Accept Friend Request',
    description: "Accept another user's friend request.",
  })
  .input(z.object({ target: IdSchema }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersTargetFriend = os
  .route({
    method: 'DELETE',
    path: '/users/{target}/friend',
    tags: ['Relationships'],
    summary: 'Deny Friend Request / Remove Friend',
    description: "Denies another user's friend request or removes an existing friend.",
  })
  .input(z.object({ target: IdSchema }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersTargetBlock = os
  .route({
    method: 'PUT',
    path: '/users/{target}/block',
    tags: ['Relationships'],
    summary: 'Block User',
    description: 'Block another user by their id.',
  })
  .input(z.object({ target: IdSchema }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersTargetBlock = os
  .route({
    method: 'DELETE',
    path: '/users/{target}/block',
    tags: ['Relationships'],
    summary: 'Unblock User',
    description: 'Unblock another user by their id.',
  })
  .input(z.object({ target: IdSchema }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersFriend = os
  .route({
    method: 'POST',
    path: '/users/friend',
    tags: ['Relationships'],
    summary: 'Send Friend Request',
    description: 'Send a friend request to another user.',
  })
  .input(DataSendFriendRequestSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

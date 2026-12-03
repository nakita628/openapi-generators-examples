import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeactivateUserResponseSchema,
  DeactivateUsersRequestSchema,
  DeactivateUsersResponseSchema,
  DeleteUserResponseSchema,
  DeleteUsersRequestSchema,
  DeleteUsersResponseSchema,
  ExportUserResponseSchema,
  QueryUsersRequestSchema,
  ReactivateUserResponseSchema,
  ReactivateUsersRequestSchema,
  ReactivateUsersResponseSchema,
  ResponseSchema,
  RestoreUsersRequestSchema,
  UpdateUserPartialRequestSchema,
  UpdateUsersRequestSchema,
  UpdateUsersResponseSchema,
  UserCustomEventRequestSchema,
  UsersResponseSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'Query users',
    description: 'Find and filter users',
    successDescription: 'Successful response',
  })
  .input(z.object({ payload: QueryUsersRequestSchema.exactOptional() }))
  .output(UsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['Users'],
    summary: 'Upsert users',
    description: 'Update or create users in bulk',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(UpdateUsersRequestSchema)
  .output(UpdateUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsers = os
  .route({
    method: 'PATCH',
    path: '/users',
    tags: ['Users'],
    summary: 'Partially update user',
    description: 'Updates certain fields of the user',
    successDescription: 'Successful response',
  })
  .input(UpdateUserPartialRequestSchema)
  .output(UpdateUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersDeactivate = os
  .route({
    method: 'POST',
    path: '/users/deactivate',
    tags: ['Users', 'GDPR', 'Moderation'],
    summary: 'Deactivate users',
    description: 'Deactivate users in batches',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(DeactivateUsersRequestSchema)
  .output(DeactivateUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersDelete = os
  .route({
    method: 'POST',
    path: '/users/delete',
    tags: ['Users', 'GDPR', 'Moderation'],
    summary: 'Delete Users',
    description: 'Deletes users and optionally all their belongings asynchronously.',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(DeleteUsersRequestSchema)
  .output(DeleteUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersReactivate = os
  .route({
    method: 'POST',
    path: '/users/reactivate',
    tags: ['Users', 'GDPR', 'Moderation'],
    summary: 'Reactivate users',
    description: 'Reactivate users in batches',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(ReactivateUsersRequestSchema)
  .output(ReactivateUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersRestore = os
  .route({
    method: 'POST',
    path: '/users/restore',
    tags: ['Users'],
    summary: 'Restore users',
    description: 'Restore soft deleted users',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(RestoreUsersRequestSchema)
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}',
    tags: ['Users', 'GDPR', 'Moderation'],
    summary: 'Delete user',
    description:
      "Deletes user and optionally all their belongings. The Endpoint is deprecated, please use 'Delete Users' endpoint instead",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      user_id: z.string().meta({ description: 'ID of user to delete' }),
      mark_messages_deleted: z
        .stringbool()
        .meta({ description: 'Delete user messages' })
        .exactOptional(),
      hard_delete: z
        .stringbool()
        .meta({ description: 'Delete all user data (messages, reactions, etc.)' })
        .exactOptional(),
      delete_conversation_channels: z
        .stringbool()
        .meta({ description: 'Delete all one-to-one channels of the user' })
        .exactOptional(),
    }),
  )
  .output(DeleteUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdDeactivate = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/deactivate',
    tags: ['Users', 'GDPR', 'Moderation'],
    summary: 'Deactivate user',
    description: 'Deactivates user with possibility to activate it back',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      user_id: z.string(),
      created_by_id: z
        .string()
        .meta({ description: 'ID of the user who deactivated the user' })
        .exactOptional(),
      mark_messages_deleted: z
        .boolean()
        .meta({ description: 'Makes messages appear to be deleted' })
        .exactOptional(),
    }),
  )
  .output(DeactivateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdEvent = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/event',
    tags: ['Events'],
    summary: 'Send user event',
    description: 'Sends a custom event to a user',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      user_id: z.string().meta({ writeOnly: true }),
      event: UserCustomEventRequestSchema,
    }),
  )
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdExport = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/export',
    tags: ['Users'],
    summary: 'Export user',
    description:
      "Exports the user's profile, reactions and messages. Raises an error if a user has more than 10k messages or reactions",
    successDescription: 'Successful response',
  })
  .input(z.object({ user_id: z.string() }))
  .output(ExportUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdReactivate = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/reactivate',
    tags: ['Users', 'GDPR', 'Moderation'],
    summary: 'Reactivate user',
    description: "Activates user who's been deactivated previously",
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      user_id: z.string(),
      created_by_id: z
        .string()
        .meta({ description: "ID of the user who's reactivating the user" })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Set this field to put new name for the user' })
        .exactOptional(),
      restore_messages: z
        .boolean()
        .meta({ description: 'Restore previously deleted messages' })
        .exactOptional(),
    }),
  )
  .output(ReactivateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

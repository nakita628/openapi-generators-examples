import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ChangePasswordModelPostSchema,
  UserModelGetSchema,
  UserModelPostSchema,
  UserRoleModelPatchSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['users'],
    summary: 'Get all users',
    description: 'Return the list of users\n\n**Permission required:** edit_users',
    successDescription: 'Success',
  })
  .output(z.array(UserModelGetSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['users'],
    summary: 'Create user',
    description:
      'Create a new user with the provided attributes and roles\n\n**Permission required:** edit_users',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(UserModelPostSchema)
  .output(UserModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/users/me',
    tags: ['users'],
    summary: 'Return info on the current user',
    description: 'Return user info of the authenticated used making the call',
    successDescription: 'Success',
  })
  .output(UserModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeChangePassword = os
  .route({
    method: 'POST',
    path: '/users/me/change_password',
    tags: ['users'],
    summary: 'Change the current user password',
    description: 'Update the current authenticated user password',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(ChangePasswordModelPostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}',
    tags: ['users'],
    summary: 'Get user',
    description: 'Return user attribute\n\n**Permission required:** edit_users',
    successDescription: 'Success',
  })
  .input(z.object({ user_id: z.string() }))
  .output(UserModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}',
    tags: ['users'],
    summary: 'Delete a user',
    description:
      'Delete the given user.\n\n**WARNING** This will completely remove the user, this is not recoverable',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ user_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/users/{user_id}',
    tags: ['users'],
    summary: 'Update user',
    description:
      'Update the given user with the provided attributes\n\n**Permission required:** edit_users',
    successDescription: 'Success',
  })
  .input(
    z.object({
      user_id: z.string(),
      roles: z
        .array(UserRoleModelPatchSchema)
        .meta({ description: 'the user roles' })
        .exactOptional(),
      username: z.string().meta({ description: 'the user username' }).exactOptional(),
    }),
  )
  .output(UserModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

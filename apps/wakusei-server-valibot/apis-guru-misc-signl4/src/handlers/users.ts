import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  UserDutyInfoSchema,
  UserImageSchema,
  UserInfoSchema,
  UserSetupProgressSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'Get all Users',
    description:
      'Returns a list of user objects with details such as their email address and duty information. Only users who\r\nare part of your team will be returned.',
    successDescription: 'User could be successfully identified.',
  })
  .output(v.array(UserInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{userId}',
    tags: ['Users'],
    summary: 'Get User by Id',
    description:
      'Returns a user object with details such as his email address and duty information.',
    successDescription: 'User could be successfully identified.',
  })
  .input(v.object({ userId: v.string() }))
  .output(UserInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdChangePassword = os
  .route({
    method: 'PUT',
    path: '/users/{userId}/changePassword',
    tags: ['Users'],
    summary: 'Updates the password of a user',
    successDescription: 'Success',
  })
  .input(
    v.object({
      userId: v.string(),
      currentPassword: v.optional(v.nullable(v.string())),
      newPassword: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdCheckPermissions = os
  .route({
    method: 'POST',
    path: '/users/{userId}/checkPermissions',
    tags: ['Users'],
    summary: 'Checks if a user has the provided permission.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      userId: v.string(),
      teamId: v.optional(v.string()),
      items: v.optional(v.nullable(v.array(v.string()))),
    }),
  )
  .output(UserImageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdDutyStatus = os
  .route({
    method: 'GET',
    path: '/users/{userId}/dutyStatus',
    tags: ['Users'],
    summary: 'Get duty status by user Id',
    description: 'Returns a object with duty information.',
    successDescription: 'Duty successfully loaded.',
  })
  .input(v.object({ userId: v.string() }))
  .output(UserDutyInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdImage = os
  .route({
    method: 'GET',
    path: '/users/{userId}/image',
    tags: ['Users'],
    successDescription: 'Success',
  })
  .input(
    v.object({
      userId: v.string(),
      height: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      width: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(UserImageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdImage = os
  .route({
    method: 'POST',
    path: '/users/{userId}/image',
    tags: ['Users'],
    summary: 'Uploaded a profile image for a specified user.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdProfile = os
  .route({
    method: 'PUT',
    path: '/users/{userId}/profile',
    tags: ['Users'],
    summary: 'Updates user profile of an user',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.string(), name: v.optional(v.nullable(v.string())) }))
  .output(UserInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdPunchIn = os
  .route({
    method: 'POST',
    path: '/users/{userId}/punchIn',
    tags: ['Users'],
    summary: 'Punch User in',
    description: 'The specified user will be punched in to duty.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.string() }))
  .output(UserDutyInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdPunchInAsManager = os
  .route({
    method: 'POST',
    path: '/users/{userId}/punchInAsManager',
    tags: ['Users'],
    summary: 'Punch User in as Manager',
    description: 'The specified user will be punched in to duty as a manager.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.string() }))
  .output(UserDutyInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdPunchOut = os
  .route({
    method: 'POST',
    path: '/users/{userId}/punchOut',
    tags: ['Users'],
    summary: 'Punch User out',
    description: 'The specified user will be punched out from duty.',
    successDescription: 'The user was punched out successfully.',
  })
  .input(v.object({ userId: v.string() }))
  .output(UserDutyInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdSetupProgress = os
  .route({
    method: 'GET',
    path: '/users/{userId}/setupProgress',
    tags: ['Users'],
    summary: 'Gets setup progress of a specific user.',
    successDescription: 'Success',
  })
  .input(v.object({ userId: v.string() }))
  .output(UserSetupProgressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

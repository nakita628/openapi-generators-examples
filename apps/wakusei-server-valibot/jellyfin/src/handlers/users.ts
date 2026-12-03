import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AuthenticateUserByNameSchema,
  AuthenticationResultSchema,
  CreateUserByNameSchema,
  ForgotPasswordDtoSchema,
  ForgotPasswordPinDtoSchema,
  ForgotPasswordResultSchema,
  PinRedeemResultSchema,
  QuickConnectDtoSchema,
  UserDtoSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/Users',
    tags: ['User'],
    summary: 'Gets a list of users.',
    successDescription: 'Users returned.',
  })
  .input(
    v.object({
      isHidden: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isDisabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(UserDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/Users',
    tags: ['User'],
    summary: 'Updates a user.',
    successStatus: 204,
    successDescription: 'User updated.',
  })
  .input(
    v.object({
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/Users/{userId}',
    tags: ['User'],
    summary: 'Gets a user by Id.',
    successDescription: 'User returned.',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(UserDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/Users/{userId}',
    tags: ['User'],
    summary: 'Deletes a user.',
    successStatus: 204,
    successDescription: 'User deleted.',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdPolicy = os
  .route({
    method: 'POST',
    path: '/Users/{userId}/Policy',
    tags: ['User'],
    summary: 'Updates a user policy.',
    successStatus: 204,
    successDescription: 'User policy updated.',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersAuthenticateByName = os
  .route({
    method: 'POST',
    path: '/Users/AuthenticateByName',
    tags: ['Authentication'],
    summary: 'Authenticates a user by name.',
    successDescription: 'User authenticated.',
  })
  .input(
    v.pipe(
      AuthenticateUserByNameSchema,
      v.description('The authenticate user by name request body.'),
    ),
  )
  .output(AuthenticationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersAuthenticateWithQuickConnect = os
  .route({
    method: 'POST',
    path: '/Users/AuthenticateWithQuickConnect',
    tags: ['Authentication'],
    summary: 'Authenticates a user with quick connect.',
    successDescription: 'User authenticated.',
  })
  .input(v.pipe(QuickConnectDtoSchema, v.description('The quick connect request body.')))
  .output(AuthenticationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersConfiguration = os
  .route({
    method: 'POST',
    path: '/Users/Configuration',
    tags: ['User'],
    summary: 'Updates a user configuration.',
    successStatus: 204,
    successDescription: 'User configuration updated.',
  })
  .input(
    v.object({
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersForgotPassword = os
  .route({
    method: 'POST',
    path: '/Users/ForgotPassword',
    tags: ['Authentication'],
    summary: 'Initiates the forgot password process for a local user.',
    successDescription: 'Password reset process started.',
  })
  .input(v.pipe(ForgotPasswordDtoSchema, v.description('Forgot Password request body DTO.')))
  .output(ForgotPasswordResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersForgotPasswordPin = os
  .route({
    method: 'POST',
    path: '/Users/ForgotPassword/Pin',
    tags: ['Authentication'],
    summary: 'Redeems a forgot password pin.',
    successDescription: 'Pin reset process started.',
  })
  .input(
    v.pipe(
      ForgotPasswordPinDtoSchema,
      v.description('Forgot Password Pin enter request body DTO.'),
    ),
  )
  .output(PinRedeemResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/Users/Me',
    tags: ['User'],
    summary: 'Gets the user based on auth token.',
    successDescription: 'User returned.',
  })
  .output(UserDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersNew = os
  .route({
    method: 'POST',
    path: '/Users/New',
    tags: ['User'],
    summary: 'Creates a user.',
    successDescription: 'User created.',
  })
  .input(v.pipe(CreateUserByNameSchema, v.description('The create user by name request body.')))
  .output(UserDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersPassword = os
  .route({
    method: 'POST',
    path: '/Users/Password',
    tags: ['User'],
    summary: "Updates a user's password.",
    successStatus: 204,
    successDescription: 'Password successfully reset.',
  })
  .input(
    v.object({
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersPublic = os
  .route({
    method: 'GET',
    path: '/Users/Public',
    tags: ['User'],
    summary: 'Gets a list of publicly visible users for display on a login screen.',
    successDescription: 'Public users returned.',
  })
  .output(v.array(UserDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

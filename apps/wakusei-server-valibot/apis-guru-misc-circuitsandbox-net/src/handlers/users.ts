import { os } from '@orpc/server'
import * as v from 'valibot'
import { LabelSchema, PresenceSchema, UserSchema } from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'Search for users',
    description: 'Search for users based on an email address or username\nOauthScopes: READ_USER',
    successDescription: 'The users which match the search criteria',
  })
  .input(v.object({ name: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .output(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersLabels = os
  .route({
    method: 'GET',
    path: '/users/labels',
    tags: ['Users'],
    summary: 'Returns all user labels',
    description:
      'Returns all labels of the user that were defined either explicit or implicit via assignment to conversations.\nOauthScopes: READ_USER_PROFILE, ORGANIZE_CONVERSATIONS',
    successDescription: 'List of labels',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersLabels = os
  .route({
    method: 'POST',
    path: '/users/labels',
    tags: ['Conversations'],
    summary: 'Add a user label',
    description:
      'Add a label to the list of user labels\nOauthScopes: WRITE_USER_PROFILE, ORGANIZE_CONVERSATIONS',
    successDescription: 'The label was successfully added',
  })
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersLabelsLabelId = os
  .route({
    method: 'DELETE',
    path: '/users/labels/{labelId}',
    tags: ['Conversations'],
    summary: 'Remove a user label',
    description:
      'Remove a label from the list of user labels\nOauthScopes: WRITE_USER_PROFILE, ORGANIZE_CONVERSATIONS',
    successDescription: 'The label was successfully removed',
  })
  .input(v.object({ labelId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersList = os
  .route({
    method: 'GET',
    path: '/users/list',
    tags: ['Users'],
    summary: 'Search multiple users.',
    description: 'Search multiple users given by id or email address.\nOauthScopes: READ_USER',
    successDescription: 'At least one user was found and returned in a list',
  })
  .input(
    v.object({
      name: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
      ),
      returnFullUserInfo: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      secondaryLookup: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersPresence = os
  .route({
    method: 'GET',
    path: '/users/presence',
    tags: ['Users'],
    summary: 'Gets the presence status',
    description:
      'Gets the presence status of the users whose IDs or email addresses are given.\nOauthScopes: READ_USER',
    successDescription: 'The presence states',
  })
  .input(
    v.object({
      userIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.maxCodePoints(6500))),
      ),
    }),
  )
  .output(v.array(PresenceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersPresence = os
  .route({
    method: 'PUT',
    path: '/users/presence',
    tags: ['Users'],
    summary: 'Updates the presence status',
    description:
      'Updates the presence status of the authenticated user.\nOauthScopes: WRITE_USER_PROFILE, MANAGE_PRESENCE',
    successDescription: 'The presence states',
  })
  .output(PresenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersProfile = os
  .route({
    method: 'GET',
    path: '/users/profile',
    tags: ['Users'],
    summary: "Gets the authenticated user's profile information",
    description:
      "Gets the authenticated user's profile information.\nOauthScopes: READ_USER_PROFILE",
    successDescription: "Gets the authenticated user's profile information",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersProfile = os
  .route({
    method: 'PUT',
    path: '/users/profile',
    tags: ['Conversations'],
    summary: 'Updates the user profile',
    description:
      'Updates the user profile of the authenticated user\nOauthScopes: WRITE_USER_PROFILE',
    successDescription: 'The modified user object.',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersSupportinfo = os
  .route({
    method: 'GET',
    path: '/users/supportinfo',
    tags: ['Users'],
    summary: 'Gets the support information',
    description:
      'Gets the support information for the tenant of the requesting user\nOauthScopes: READ_USER_PROFILE',
    successDescription: 'The operation was successful, the support information returned',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersEmailAddressGetUserByEmail = os
  .route({
    method: 'GET',
    path: '/users/{emailAddress}/getUserByEmail',
    tags: ['Users'],
    summary: 'Get user by email',
    description: 'Get user by first or secondary email address\nOauthScopes: READ_USER_PROFILE',
    successDescription: 'User successfully retrieved',
  })
  .input(
    v.object({
      emailAddress: v.pipe(v.string(), v.maxCodePoints(2048)),
      secondaryLookup: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({
    method: 'GET',
    path: '/users/{id}',
    tags: ['Users'],
    summary: "Gets the user's profile information",
    description:
      'Gets the profile information of the user with the given ID.\nOauthScopes: READ_USER',
    successDescription: 'The operation was successful, the user profile is returned',
  })
  .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdPresence = os
  .route({
    method: 'GET',
    path: '/users/{id}/presence',
    tags: ['Users'],
    summary: 'Gets the presence status',
    description:
      'Gets the presence status of the users whose ID or email address is given.\nOauthScopes: READ_USER',
    successDescription: 'The presence state',
  })
  .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
  .output(PresenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

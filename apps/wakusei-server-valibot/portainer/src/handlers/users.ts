import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  PortainerAPIKeySchema,
  PortainerHelmUserRepositorySchema,
  PortainerTeamMembershipSchema,
  PortainerUserSchema,
  UsersAccessTokenResponseSchema,
  UsersAdminInitPayloadSchema,
  UsersEffectiveAccessEntrySchema,
  UsersHelmUserRepositoryResponseSchema,
  UsersThemePayloadSchema,
  UsersUserCreatePayloadSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['users'],
    summary: 'List users',
    description:
      'List Portainer users.\nNon-administrator users will only be able to list other non-administrator user accounts.\nUser passwords are filtered out, and should never be accessible.\n**Access policy**: restricted',
    successDescription: 'Success',
  })
  .input(
    v.object({
      environmentId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(PortainerUserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['users'],
    summary: 'Create a new user',
    description:
      'Create a new Portainer user.\nOnly administrators can create users.\n**Access policy**: restricted',
    successDescription: 'Success',
  })
  .input(UsersUserCreatePayloadSchema)
  .output(PortainerUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({
    method: 'GET',
    path: '/users/{id}',
    tags: ['users'],
    summary: 'Inspect a user',
    description:
      'Retrieve details about a user.\nUser passwords are filtered out, and should never be accessible.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PortainerUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersId = os
  .route({
    method: 'PUT',
    path: '/users/{id}',
    tags: ['users'],
    summary: 'Update a user',
    description:
      'Update user details. A regular user account can only update his details.\nA regular user account cannot change their username or role.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      NewPassword: v.pipe(v.string(), v.metadata({ examples: ['asfj2emv'] })),
      Password: v.pipe(v.string(), v.metadata({ examples: ['cg9Wgky3'] })),
      Role: v.pipe(
        v.union([v.literal(1), v.literal(2)]),
        v.description('User role (1 for administrator account and 2 for regular account)'),
        v.metadata({ examples: [2] }),
      ),
      Theme: v.optional(UsersThemePayloadSchema),
      UseCache: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      Username: v.pipe(v.string(), v.metadata({ examples: ['bob'] })),
    }),
  )
  .output(PortainerUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}',
    tags: ['users'],
    summary: 'Remove a user',
    description: 'Remove a user.\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdEffectiveAccess = os
  .route({
    method: 'GET',
    path: '/users/{id}/effective-access',
    tags: ['users'],
    summary: "Inspect a user's effective access on every environment",
    description:
      'Returns the resolved role for each environment the user can access,\nfollowing the policy precedence used by the access viewer\n(user-endpoint, user-group, team-endpoint, team-group).\nEnvironments where the user has no role are omitted.\n**Access policy**: restricted',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsersEffectiveAccessEntrySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdHelmRepositories = os
  .route({
    method: 'GET',
    path: '/users/{id}/helm/repositories',
    tags: ['helm'],
    summary: 'List a users helm repositories',
    description: 'Inspect a user helm repositories.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(UsersHelmUserRepositoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdHelmRepositories = os
  .route({
    method: 'POST',
    path: '/users/{id}/helm/repositories',
    tags: ['helm'],
    summary: 'Create a user helm repository',
    description: 'Create a user helm repository.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      url: v.optional(v.string()),
    }),
  )
  .output(PortainerHelmUserRepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdHelmRepositoriesRepositoryID = os
  .route({
    method: 'DELETE',
    path: '/users/{id}/helm/repositories/{repositoryID}',
    tags: ['helm'],
    summary: 'Delete a users helm repositoryies',
    description: '**Access policy**: authenticated',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      repositoryID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdMemberships = os
  .route({
    method: 'GET',
    path: '/users/{id}/memberships',
    tags: ['users'],
    summary: 'Inspect a user memberships',
    description: 'Inspect a user memberships.\n**Access policy**: restricted',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PortainerTeamMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdPasswd = os
  .route({
    method: 'PUT',
    path: '/users/{id}/passwd',
    tags: ['users'],
    summary: 'Update password for a user',
    description: 'Update password for the specified user.\n**Access policy**: authenticated',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      NewPassword: v.pipe(
        v.string(),
        v.description('New Password'),
        v.metadata({ examples: ['new_passwd'] }),
      ),
      Password: v.pipe(
        v.string(),
        v.description('Current Password'),
        v.metadata({ examples: ['passwd'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdTokens = os
  .route({
    method: 'GET',
    path: '/users/{id}/tokens',
    tags: ['users'],
    summary: 'Get all API keys for a user',
    description:
      'Gets all API keys for a user.\nOnly the calling user or admin can retrieve api-keys.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(PortainerAPIKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdTokens = os
  .route({
    method: 'POST',
    path: '/users/{id}/tokens',
    tags: ['users'],
    summary: 'Generate an API key for a user',
    description:
      'Generates an API key for a user.\nOnly the calling user can generate a token for themselves.\nPassword is required only for internal authentication.\n**Access policy**: restricted',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      description: v.pipe(v.string(), v.metadata({ examples: ['github-api-key'] })),
      password: v.pipe(v.string(), v.metadata({ examples: ['password'] })),
    }),
  )
  .output(UsersAccessTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdTokensKeyID = os
  .route({
    method: 'DELETE',
    path: '/users/{id}/tokens/{keyID}',
    tags: ['users'],
    summary: 'Remove an api-key associated to a user',
    description:
      'Remove an api-key associated to a user..\nOnly the calling user or admin can remove api-key.\n**Access policy**: authenticated',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      keyID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersAdminCheck = os
  .route({
    method: 'GET',
    path: '/users/admin/check',
    tags: ['users'],
    summary: 'Check administrator account existence',
    description:
      'Check if an administrator account exists in the database.\n**Access policy**: public',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersAdminInit = os
  .route({
    method: 'POST',
    path: '/users/admin/init',
    tags: ['users'],
    summary: 'Initialize administrator account',
    description:
      "Initialize the 'admin' user account.\n**Access policy**: public (requires the X-Setup-Token header on an uninitialized instance unless --no-setup-token is set)",
    successDescription: 'Success',
  })
  .input(UsersAdminInitPayloadSchema)
  .output(PortainerUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/users/me',
    tags: ['users'],
    summary: 'Inspect the current user user',
    description:
      'Retrieve details about the current  user.\nUser passwords are filtered out, and should never be accessible.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .output(PortainerUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

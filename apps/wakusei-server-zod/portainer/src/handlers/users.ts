import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      environmentId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PortainerUserSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      NewPassword: z.string().meta({ examples: ['asfj2emv'] }),
      Password: z.string().meta({ examples: ['cg9Wgky3'] }),
      Role: z
        .union([z.literal(1), z.literal(2)])
        .meta({
          description: 'User role (1 for administrator account and 2 for regular account)',
          examples: [2],
        }),
      Theme: UsersThemePayloadSchema.exactOptional(),
      UseCache: z.boolean().meta({ examples: [true] }),
      Username: z.string().meta({ examples: ['bob'] }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsersEffectiveAccessEntrySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      url: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repositoryID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      NewPassword: z.string().meta({ description: 'New Password', examples: ['new_passwd'] }),
      Password: z.string().meta({ description: 'Current Password', examples: ['passwd'] }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(PortainerAPIKeySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      description: z.string().meta({ examples: ['github-api-key'] }),
      password: z.string().meta({ examples: ['password'] }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      keyID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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

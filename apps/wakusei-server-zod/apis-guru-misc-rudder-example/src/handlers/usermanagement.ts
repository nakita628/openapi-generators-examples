import { os } from '@orpc/server'
import * as z from 'zod'
import { UsersSchema } from '../components'

export const postUsermanagement = os
  .route({
    method: 'POST',
    path: '/usermanagement',
    tags: ['🧩 User Management'],
    summary: 'Add user',
    description: 'Add a new user',
    successDescription: 'Updated',
  })
  .input(UsersSchema)
  .output(
    z.object({
      action: z.literal('addUser').meta({ description: 'The id of the action' }),
      data: z.object({
        addedUser: z.object({
          password: z
            .string()
            .meta({
              description:
                'this password will be hashed for you if the `isPreHashed` is set on false',
              examples: ['passwdWillBeStoredHashed'],
            })
            .exactOptional(),
          role: z
            .array(z.string().meta({ examples: ['user'] }))
            .meta({ description: "defined user's permissions" })
            .exactOptional(),
          username: z
            .string()
            .meta({ examples: ['John Doe'] })
            .exactOptional(),
        }),
      }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsermanagementRoles = os
  .route({
    method: 'GET',
    path: '/usermanagement/roles',
    tags: ['🧩 User Management'],
    summary: 'List all roles',
    description: 'Get all available roles and their rights',
    successDescription: 'Roles information',
  })
  .output(
    z.object({
      action: z.literal('getRole').meta({ description: 'The id of the action' }),
      data: z.array(
        z.object({
          id: z
            .enum(['inventory', 'compliance', 'administrator', 'etc'])
            .meta({ description: 'Name of the role' }),
          rights: z
            .array(z.enum(['node_read', 'userAccount_all']))
            .meta({ description: "Role's rights" }),
        }),
      ),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsermanagementUpdateUsername = os
  .route({
    method: 'POST',
    path: '/usermanagement/update/{username}',
    tags: ['🧩 User Management'],
    summary: "Update user's infos",
    description:
      'Rename, change password (pre-hashed or not) and change permission of an user. If a parameter is empty, it will be ignored.',
    successDescription: 'Updated',
  })
  .input(
    z.object({
      username: z.string().meta({ examples: ['JaneDoe'] }),
      isPreHahed: z
        .union([z.literal(false), z.literal(true)])
        .meta({
          description:
            'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
        })
        .exactOptional(),
      password: z
        .string()
        .meta({
          description: 'this password will be hashed for you if the `isPreHashed` is set on false',
          examples: ['passwdWillBeStoredHashed'],
        })
        .exactOptional(),
      role: z
        .array(z.string().meta({ examples: ['user'] }))
        .meta({ description: "Defined user's permissions" })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      action: z.literal('updateUser').meta({ description: 'The id of the action' }),
      data: z.object({
        updatedUser: z.object({
          password: z.string().meta({ description: 'New password given', examples: ['Titi'] }),
          role: z
            .array(z.string().meta({ examples: ['user'] }))
            .meta({ description: "defined user's permissions" }),
          username: z.string().meta({ description: 'New Username', examples: ['Titi'] }),
        }),
      }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsermanagementUsers = os
  .route({
    method: 'GET',
    path: '/usermanagement/users',
    tags: ['🧩 User Management'],
    summary: 'List all users',
    description: 'Get the list of all present users and their permissions',
    successDescription: 'Users information',
  })
  .output(
    z.object({
      action: z.literal('getUserInfo').meta({ description: 'The id of the action' }),
      data: z.object({
        digest: z.enum(['BCRYPT', 'SHA512', 'SHA256', 'SHA1', 'MD5']),
        users: z.array(UsersSchema),
      }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsermanagementUsersReload = os
  .route({
    method: 'GET',
    path: '/usermanagement/users/reload',
    tags: ['🧩 User Management'],
    summary: 'Reload user',
    description: 'Reload the users from the file system, in the configuration file',
    successDescription: 'Reload information',
  })
  .output(
    z.object({
      action: z.literal('reloadUserConf').meta({ description: 'The id of the action' }),
      data: z.object({ reload: z.object({ status: z.string().meta({ examples: ['Done'] }) }) }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsermanagementUsername = os
  .route({
    method: 'DELETE',
    path: '/usermanagement/{username}',
    tags: ['🧩 User Management'],
    summary: 'Delete an user',
    description: 'Delete the user and his permissions',
    successDescription: 'Deleted user',
  })
  .input(z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) }))
  .output(
    z.object({
      action: z.literal('deleteUser').meta({ description: 'The id of the action' }),
      data: z.object({
        deletedUser: z.object({
          username: z
            .string()
            .meta({ description: 'Username of the deleted user', examples: ['Toto'] }),
        }),
      }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      action: type("'addUser'").describe('The id of the action'),
      data: type({
        addedUser: type({
          'password?': type('string').describe(
            'this password will be hashed for you if the `isPreHashed` is set on false',
          ),
          'role?': type('string[]').describe("defined user's permissions"),
          'username?': 'string',
        }),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'getRole'").describe('The id of the action'),
      data: type(
        type({
          id: type("'inventory' | 'compliance' | 'administrator' | 'etc'").describe(
            'Name of the role',
          ),
          rights: type("'node_read' | 'userAccount_all'").array().describe("Role's rights"),
        }),
      ).array(),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      username: type('string'),
      'isPreHahed?': type('false | true').describe(
        'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
      ),
      'password?': type('string').describe(
        'this password will be hashed for you if the `isPreHashed` is set on false',
      ),
      'role?': type('string[]').describe("Defined user's permissions"),
    }),
  )
  .output(
    type({
      action: type("'updateUser'").describe('The id of the action'),
      data: type({
        updatedUser: type({
          password: type('string').describe('New password given'),
          role: type('string[]').describe("defined user's permissions"),
          username: type('string').describe('New Username'),
        }),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'getUserInfo'").describe('The id of the action'),
      data: type({
        digest: "'BCRYPT' | 'SHA512' | 'SHA256' | 'SHA1' | 'MD5'",
        users: type(UsersSchema).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'reloadUserConf'").describe('The id of the action'),
      data: type({ reload: type({ status: 'string' }) }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ username: type('string') }))
  .output(
    type({
      action: type("'deleteUser'").describe('The id of the action'),
      data: type({
        deletedUser: type({ username: type('string').describe('Username of the deleted user') }),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

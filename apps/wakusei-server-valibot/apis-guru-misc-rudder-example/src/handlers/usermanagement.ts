import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      action: v.pipe(v.literal('addUser'), v.description('The id of the action')),
      data: v.object({
        addedUser: v.partial(
          v.object({
            password: v.pipe(
              v.string(),
              v.description(
                'this password will be hashed for you if the `isPreHashed` is set on false',
              ),
              v.metadata({ examples: ['passwdWillBeStoredHashed'] }),
            ),
            role: v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
              v.description("defined user's permissions"),
            ),
            username: v.pipe(v.string(), v.metadata({ examples: ['John Doe'] })),
          }),
        ),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('getRole'), v.description('The id of the action')),
      data: v.array(
        v.object({
          id: v.pipe(
            v.picklist(['inventory', 'compliance', 'administrator', 'etc']),
            v.description('Name of the role'),
          ),
          rights: v.pipe(
            v.array(v.picklist(['node_read', 'userAccount_all'])),
            v.description("Role's rights"),
          ),
        }),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })),
      isPreHahed: v.optional(
        v.pipe(
          v.union([v.literal(false), v.literal(true)]),
          v.description(
            'If you want to provide hashed password set this property to `true` otherwise we will hash the plain password and store the hash',
          ),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'this password will be hashed for you if the `isPreHashed` is set on false',
          ),
          v.metadata({ examples: ['passwdWillBeStoredHashed'] }),
        ),
      ),
      role: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
          v.description("Defined user's permissions"),
        ),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('updateUser'), v.description('The id of the action')),
      data: v.object({
        updatedUser: v.object({
          password: v.pipe(
            v.string(),
            v.description('New password given'),
            v.metadata({ examples: ['Titi'] }),
          ),
          role: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
            v.description("defined user's permissions"),
          ),
          username: v.pipe(
            v.string(),
            v.description('New Username'),
            v.metadata({ examples: ['Titi'] }),
          ),
        }),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('getUserInfo'), v.description('The id of the action')),
      data: v.object({
        digest: v.picklist(['BCRYPT', 'SHA512', 'SHA256', 'SHA1', 'MD5']),
        users: v.array(UsersSchema),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('reloadUserConf'), v.description('The id of the action')),
      data: v.object({
        reload: v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['Done'] })) }),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
  .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }))
  .output(
    v.object({
      action: v.pipe(v.literal('deleteUser'), v.description('The id of the action')),
      data: v.object({
        deletedUser: v.object({
          username: v.pipe(
            v.string(),
            v.description('Username of the deleted user'),
            v.metadata({ examples: ['Toto'] }),
          ),
        }),
      }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

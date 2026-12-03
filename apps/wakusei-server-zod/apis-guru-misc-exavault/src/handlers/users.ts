import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  UserCollectionResponseSchema,
  UserPermissionsSchema,
  UserResponseSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'Get a list of users',
    description:
      'Get a list of the users in your account. There are three main types of searches you can do with this method:\n\n1. Search for a user by username. If you provide the `username` parameter in your call, then only the user who exactly matches that username will be in the list of matches. Any other parameters are ignored.\n1. Search for a user by individual filter fields (`nickname`,`email`,`role`,`status`,`homeDir`). Users in the list will be ones who match all of the filters you choose to search by. For example, you could look for users with the "admin" `role` AND `email` addresses ending in "*@acme.com". \n1. Search for a user by search string. If you provide the `search` parameter, users whose nickname OR email OR role OR homeDir match value your provide.\n\n**Notes:**\n\n- You must be an [admin-level user](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to use this.\n- The homeDir is the full path to the user\'s home directory, not a resource ID or hash.',
    successDescription: 'Successful Operation',
  })
  .input(
    z.object({
      username: z.string().exactOptional(),
      homeResource: z.string().exactOptional(),
      nickname: z.string().exactOptional(),
      email: z
        .string()
        .meta({ examples: ['*@example.co'] })
        .exactOptional(),
      role: z
        .string()
        .meta({ examples: ['use'] })
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: z
        .string()
        .meta({ examples: ['homeDir,-modified'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      include: z.string().exactOptional(),
    }),
  )
  .output(UserCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['Users'],
    summary: 'Create a user',
    description:
      'Adds a new user to the account. The user may be configured as an admin or standard user, and (if a standard user) may be assigned a restricted [home directory](/docs/account/04-users/00-introduction#setting-the-user-s-home-directory) and restricted [permissions](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions). \n\n**Notes:**\n\n- You must be an [admin-level user](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to use this.',
    successStatus: 201,
    successDescription: 'Successful Operation',
  })
  .input(
    z.object({
      email: z
        .email()
        .meta({ description: 'Email address for the user', examples: ['testuser@example.com'] }),
      expiration: z
        .string()
        .meta({
          description: 'Optional timestamp when the user should expire, formatted in date-time.',
          examples: ['2011-03-21 00:18:56'],
        })
        .exactOptional(),
      homeResource: z
        .string()
        .meta({
          description:
            "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user is created. \n\nUsers with the `role` **admin** should have their homeResource set to '/'",
          examples: ['/'],
        }),
      locked: z
        .boolean()
        .meta({ description: 'If true, the user will not be able to log in', examples: [true] })
        .exactOptional(),
      nickname: z
        .string()
        .meta({
          description: "An optional nickname (e.g. 'David from Sales').",
          examples: ['testnickname'],
        })
        .exactOptional(),
      onboarding: z
        .boolean()
        .meta({
          description:
            'Set this to **true** to enable extra help popups in the web file manager for this user.',
          examples: [true],
        })
        .exactOptional(),
      password: z.string().meta({ description: 'Password for the user' }),
      permissions: z
        .object({
          changePassword: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          delete: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          deleteFormData: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          download: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          list: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          modify: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          notification: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          share: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          upload: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          viewFormData: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        })
        .meta({
          description:
            'An object containing name/value pairs for each permission. Any permission that is not passed will be set to `false` by default. Note that users will be unable to see any files in the account unless you include `list` permission.\nWhen creating a user with the `role` **admin**, you should set all of the permissions to `true`',
        }),
      role: z
        .enum(['user', 'admin'])
        .meta({
          description: 'The type of user to create, either **user** or **admin**.',
          examples: ['user'],
        }),
      timeZone: z
        .string()
        .meta({
          description:
            "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
          examples: ['America/Los_Angeles'],
        }),
      username: z
        .string()
        .meta({
          description:
            'Username of the user to create. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
          examples: ['testuser'],
        }),
      welcomeEmail: z
        .boolean()
        .meta({
          description:
            'If **true**, send this new user a welcome email upon creation. The content of the welcome email can be configured with the [PATCH /accounts](#operation/updateAccount) method.',
          examples: [true],
        })
        .exactOptional(),
    }),
  )
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({
    method: 'GET',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Get info for a user',
    description:
      'Get the details for a specific user. You can use the `include` parameter to also get the details of related records, such as the account or the home directory.\n\n**Notes:**\n\n- You must have [admin or master](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) access to use this.',
    successDescription: 'Successful Operation',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [2224] }),
      include: z
        .string()
        .meta({ examples: ['homeResource,ownerAccount'] })
        .exactOptional(),
    }),
  )
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Delete a user',
    description:
      "Delete a user from the account. Deleting a user does **NOT** delete any files from the account; it merely removes a user's access. Aternatively, locking a user via the [PATCH /users/{id}](#operation/updateUser) will keep the user in your account, but make it unable to log in. \n\nResources and shares owned by the deleted user will be owned by the master user after the deletion.\n\n**Notes:**\n \n- You must have [admin-level access](/docs/account/04-users/01-admin-users) to delete a user.\n- The primary owner of the account cannot be deleted.\n",
    successDescription: 'Successful Operation',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [2224] }),
    }),
  )
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersId = os
  .route({
    method: 'PATCH',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Update a user',
    description:
      'Updates the settings for the user. Note that the unique key for this API call is our internal ID, and _not_ the username, as the username can be changed.\n\nIn the request body, you should only send the parameters for values that you wish to change for the user.\n\n**Notes:**\n\n- You must have [admin or master](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) access to edit other users. If you have user-level access, you can only update your own user settings.\n- You cannot edit a master user with this method.',
    successDescription: 'Successful Operation',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [2224] }),
      email: z
        .email()
        .meta({ description: 'Email address for the user', examples: ['testuser@example.com'] })
        .exactOptional(),
      expiration: z
        .string()
        .meta({
          description: 'Optional timestamp when the user should expire.',
          examples: ['2011-03-21 00:18:56'],
        })
        .exactOptional(),
      homeResource: z
        .string()
        .meta({
          description:
            "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user logs in.\n\nThis setting is ignored for users with the `role` **admin**.",
          examples: ['/'],
        })
        .exactOptional(),
      locked: z
        .boolean()
        .meta({
          description: 'If true, the user will be prevented from logging in',
          examples: [true],
        })
        .exactOptional(),
      nickname: z
        .string()
        .meta({
          description: "An optional nickname (e.g. 'David from Sales').",
          examples: ['testnickname'],
        })
        .exactOptional(),
      onboarding: z
        .boolean()
        .meta({
          description:
            'Set this to **true** to enable extra help popups in the web file manager for this user.',
          examples: [true],
        })
        .exactOptional(),
      password: z.string().meta({ description: 'New password for the user' }).exactOptional(),
      permissions: UserPermissionsSchema.exactOptional(),
      role: z
        .enum(['user', 'admin'])
        .meta({
          description:
            'The type of user (**admin** or **user**). Note that admin users cannot have a `homeResource` other than \'/\', and will have full permissions, but you must provide at least "download,upload,list,delete" in the `permissions` parameter.',
          examples: ['user'],
        })
        .exactOptional(),
      timeZone: z
        .string()
        .meta({
          description:
            "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
          examples: ['America/Los_Angeles'],
        })
        .exactOptional(),
      username: z
        .string()
        .meta({
          description:
            'New username for the user. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
          examples: ['testuser'],
        })
        .exactOptional(),
    }),
  )
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

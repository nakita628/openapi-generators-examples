import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      username: v.optional(v.string()),
      homeResource: v.optional(v.string()),
      nickname: v.optional(v.string()),
      email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['*@example.co'] }))),
      role: v.optional(v.pipe(v.string(), v.metadata({ examples: ['use'] }))),
      status: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      offset: v.optional(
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
      sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['homeDir,-modified'] }))),
      limit: v.optional(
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
      include: v.optional(v.string()),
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
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Email address for the user'),
        v.metadata({ examples: ['testuser@example.com'] }),
      ),
      expiration: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional timestamp when the user should expire, formatted in date-time.'),
          v.metadata({ examples: ['2011-03-21 00:18:56'] }),
        ),
      ),
      homeResource: v.pipe(
        v.string(),
        v.description(
          "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user is created. \n\nUsers with the `role` **admin** should have their homeResource set to '/'",
        ),
        v.metadata({ examples: ['/'] }),
      ),
      locked: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If true, the user will not be able to log in'),
          v.metadata({ examples: [true] }),
        ),
      ),
      nickname: v.optional(
        v.pipe(
          v.string(),
          v.description("An optional nickname (e.g. 'David from Sales')."),
          v.metadata({ examples: ['testnickname'] }),
        ),
      ),
      onboarding: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Set this to **true** to enable extra help popups in the web file manager for this user.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      password: v.pipe(v.string(), v.description('Password for the user')),
      permissions: v.pipe(
        v.partial(
          v.object({
            changePassword: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            delete: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            deleteFormData: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            download: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            list: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            modify: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            notification: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            share: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            upload: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            viewFormData: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          }),
        ),
        v.description(
          'An object containing name/value pairs for each permission. Any permission that is not passed will be set to `false` by default. Note that users will be unable to see any files in the account unless you include `list` permission.\nWhen creating a user with the `role` **admin**, you should set all of the permissions to `true`',
        ),
      ),
      role: v.pipe(
        v.picklist(['user', 'admin']),
        v.description('The type of user to create, either **user** or **admin**.'),
        v.metadata({ examples: ['user'] }),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
        ),
        v.metadata({ examples: ['America/Los_Angeles'] }),
      ),
      username: v.pipe(
        v.string(),
        v.description(
          'Username of the user to create. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
        ),
        v.metadata({ examples: ['testuser'] }),
      ),
      welcomeEmail: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If **true**, send this new user a welcome email upon creation. The content of the welcome email can be configured with the [PATCH /accounts](#operation/updateAccount) method.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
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
    v.object({
      id: v.pipe(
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
        v.metadata({ examples: [2224] }),
      ),
      include: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['homeResource,ownerAccount'] })),
      ),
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
    v.object({
      id: v.pipe(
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
        v.metadata({ examples: [2224] }),
      ),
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
    v.object({
      id: v.pipe(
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
        v.metadata({ examples: [2224] }),
      ),
      email: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address for the user'),
          v.metadata({ examples: ['testuser@example.com'] }),
        ),
      ),
      expiration: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional timestamp when the user should expire.'),
          v.metadata({ examples: ['2011-03-21 00:18:56'] }),
        ),
      ),
      homeResource: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user logs in.\n\nThis setting is ignored for users with the `role` **admin**.",
          ),
          v.metadata({ examples: ['/'] }),
        ),
      ),
      locked: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If true, the user will be prevented from logging in'),
          v.metadata({ examples: [true] }),
        ),
      ),
      nickname: v.optional(
        v.pipe(
          v.string(),
          v.description("An optional nickname (e.g. 'David from Sales')."),
          v.metadata({ examples: ['testnickname'] }),
        ),
      ),
      onboarding: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Set this to **true** to enable extra help popups in the web file manager for this user.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      password: v.optional(v.pipe(v.string(), v.description('New password for the user'))),
      permissions: v.optional(UserPermissionsSchema),
      role: v.optional(
        v.pipe(
          v.picklist(['user', 'admin']),
          v.description(
            'The type of user (**admin** or **user**). Note that admin users cannot have a `homeResource` other than \'/\', and will have full permissions, but you must provide at least "download,upload,list,delete" in the `permissions` parameter.',
          ),
          v.metadata({ examples: ['user'] }),
        ),
      ),
      timeZone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
          ),
          v.metadata({ examples: ['America/Los_Angeles'] }),
        ),
      ),
      username: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'New username for the user. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
          ),
          v.metadata({ examples: ['testuser'] }),
        ),
      ),
    }),
  )
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

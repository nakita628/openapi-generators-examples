import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EmailAliasSchema,
  EmailAliasesSchema,
  FolderFullSchema,
  GroupMembershipsSchema,
  SessionTerminationMessageSchema,
  TrackingCodeSchema,
  UserAvatarSchema,
  UserFullSchema,
  UsersSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'List enterprise users',
    description:
      'Returns a list of all users for the Enterprise along with their `user_id`,\n`public_name`, and `login`.\n\nThe application and the authenticated user need to\nhave the permission to look up users in the entire\nenterprise.',
    successDescription: 'Returns all of the users in the enterprise.',
  })
  .input(
    v.object({
      filter_term: v.optional(v.string()),
      user_type: v.optional(v.picklist(['all', 'managed', 'external'])),
      external_app_user_id: v.optional(v.string()),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
      usemarker: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      marker: v.optional(v.string()),
    }),
  )
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['Users'],
    summary: 'Create user',
    description:
      'Creates a new managed user in an enterprise. This endpoint\nis only available to users and applications with the right\nadmin permissions.',
    successStatus: 201,
    successDescription: 'Returns a user object for the newly created user.',
  })
  .input(
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description('The name of the user.'),
        v.metadata({ examples: ['Aaron Levie'] }),
      ),
      login: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The email address the user uses to log in\n\nRequired, unless `is_platform_access_only`\nis set to `true`.',
          ),
          v.metadata({ examples: ['boss@box.com'] }),
        ),
      ),
      is_platform_access_only: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Specifies that the user is an app user.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      role: v.optional(
        v.pipe(
          v.picklist(['coadmin', 'user']),
          v.description('The user’s enterprise role.'),
          v.metadata({ examples: ['user'] }),
        ),
      ),
      language: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
          ),
          v.metadata({ examples: ['en'] }),
        ),
      ),
      is_sync_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the user can use Box Sync.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      job_title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The user’s job title.'),
          v.metadata({ examples: ['CEO'] }),
        ),
      ),
      phone: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The user’s phone number.'),
          v.metadata({ examples: ['6509241374'] }),
        ),
      ),
      address: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The user’s address.'),
          v.metadata({ examples: ['900 Jefferson Ave, Redwood City, CA 94063'] }),
        ),
      ),
      space_amount: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
          ),
          v.metadata({ examples: [11345156112] }),
        ),
      ),
      tracking_codes: v.optional(
        v.pipe(
          v.array(TrackingCodeSchema),
          v.description(
            'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
          ),
        ),
      ),
      can_see_managed_users: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the user can see other enterprise users in their\ncontact list.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      timezone: v.optional(
        v.pipe(
          v.string(),
          v.description("The user's timezone."),
          v.metadata({ examples: ['Africa/Bujumbura'] }),
        ),
      ),
      is_external_collab_restricted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_exempt_from_device_limits: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether to exempt the user from enterprise device limits.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_exempt_from_login_verification: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the user must use two-factor authentication.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload']),
          v.description("The user's account status."),
          v.metadata({ examples: ['active'] }),
        ),
      ),
      external_app_user_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.',
          ),
          v.metadata({ examples: ['my-user-1234'] }),
        ),
      ),
    }),
  )
  .output(UserFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/users/me',
    tags: ['Users'],
    summary: 'Get current user',
    description:
      'Retrieves information about the user who is currently authenticated.\n\nIn the case of a client-side authenticated OAuth 2.0 application\nthis will be the user who authorized the app.\n\nIn the case of a JWT, server-side authenticated application\nthis will be the service account that belongs to the application\nby default.\n\nUse the `As-User` header to change who this API call is made on behalf of.',
    successDescription: 'Returns a single user object.',
  })
  .input(
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(UserFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersTerminateSessions = os
  .route({
    method: 'POST',
    path: '/users/terminate_sessions',
    tags: ['Session termination'],
    summary: 'Create jobs to terminate users session',
    description:
      "Validates the roles and permissions of the user,\nand creates asynchronous jobs\nto terminate the user's sessions.\nReturns the status for the POST request.",
    successStatus: 202,
    successDescription: 'Returns a message about the request status.',
  })
  .input(
    v.object({
      user_ids: v.pipe(
        v.array(v.string()),
        v.description('A list of user IDs.'),
        v.metadata({ examples: [['123456', '456789']] }),
      ),
      user_logins: v.pipe(
        v.array(v.string()),
        v.description('A list of user logins.'),
        v.metadata({ examples: [['user@sample.com', 'user2@sample.com']] }),
      ),
    }),
  )
  .output(SessionTerminationMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{user_id}',
    tags: ['Users'],
    summary: 'Get user',
    description:
      'Retrieves information about a user in the enterprise.\n\nThe application and the authenticated user need to\nhave the permission to look up users in the entire\nenterprise.\n\nThis endpoint also returns a limited set of information\nfor external users who are collaborated on content\nowned by the enterprise for authenticated users with the\nright scopes. In this case, disallowed fields will return\nnull instead.',
    successDescription:
      'Returns a single user object.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields using the [fields](#parameter-fields)\nparameter.',
  })
  .input(
    v.object({
      user_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(UserFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserId = os
  .route({
    method: 'PUT',
    path: '/users/{user_id}',
    tags: ['Users'],
    summary: 'Update user',
    description:
      'Updates a managed or app user in an enterprise. This endpoint\nis only available to users and applications with the right\nadmin permissions.',
    successDescription: 'Returns the updated user object.',
  })
  .input(
    v.object({
      user_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      enterprise: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Set this to `null` to roll the user out of the enterprise\nand make them a free user.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      notify: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the user should receive an email when they\nare rolled out of an enterprise.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('The name of the user.'),
          v.metadata({ examples: ['Aaron Levie'] }),
        ),
      ),
      login: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The email address the user uses to log in\n\nNote: If the target user's email is not confirmed, then the\nprimary login address cannot be changed.",
          ),
          v.metadata({ examples: ['somename@box.com'] }),
        ),
      ),
      role: v.optional(
        v.pipe(
          v.picklist(['coadmin', 'user']),
          v.description('The user’s enterprise role.'),
          v.metadata({ examples: ['user'] }),
        ),
      ),
      language: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
          ),
          v.metadata({ examples: ['en'] }),
        ),
      ),
      is_sync_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the user can use Box Sync.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      job_title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The user’s job title.'),
          v.metadata({ examples: ['CEO'] }),
        ),
      ),
      phone: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The user’s phone number.'),
          v.metadata({ examples: ['6509241374'] }),
        ),
      ),
      address: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The user’s address.'),
          v.metadata({ examples: ['900 Jefferson Ave, Redwood City, CA 94063'] }),
        ),
      ),
      tracking_codes: v.optional(
        v.pipe(
          v.array(TrackingCodeSchema),
          v.description(
            'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
          ),
        ),
      ),
      can_see_managed_users: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the user can see other enterprise users in their\ncontact list.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      timezone: v.optional(
        v.pipe(
          v.string(),
          v.description("The user's timezone."),
          v.metadata({ examples: ['Africa/Bujumbura'] }),
        ),
      ),
      is_external_collab_restricted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_exempt_from_device_limits: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether to exempt the user from enterprise device limits.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_exempt_from_login_verification: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the user must use two-factor authentication.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_password_reset_required: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the user is required to reset their password.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      is_collaborated_content_available_when_owner_inactive: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether collaborators can access content owned by the user when\nthe user is inactive. This setting preserves existing\ncollaborator access and does not grant new permissions.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload']),
          v.description("The user's account status."),
          v.metadata({ examples: ['active'] }),
        ),
      ),
      space_amount: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
          ),
          v.metadata({ examples: [11345156112] }),
        ),
      ),
      notification_email: v.optional(
        v.pipe(
          v.nullable(
            v.partial(
              v.object({
                email: v.pipe(
                  v.string(),
                  v.description('The email address to send the notifications to.'),
                  v.metadata({ examples: ['notifications@example.com'] }),
                ),
              }),
            ),
          ),
          v.description(
            "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.\n\nSet this value to `null` to remove the notification email.",
          ),
        ),
      ),
      external_app_user_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.\n\nNote: In order to update this field, you need to request a token\nusing the application that created the app user.',
          ),
          v.metadata({ examples: ['my-user-1234'] }),
        ),
      ),
    }),
  )
  .output(UserFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}',
    tags: ['Users'],
    summary: 'Delete user',
    description:
      "Deletes a user. By default, this operation fails if the user\nstill owns any content. \nTo proceed, move their owned content first, or use the `force` parameter to delete\nthe user and their files.\n\nIf the enterprise has a retention policy, including a retired one, or a\nlegal hold that is not fully released, you can't delete a user who owns\ncontent, even with `force`. Transfer the user's content first by using the\n[Transfer owned folders](https://developer.box.com/reference/put-users-id-folders-0)\nendpoint.",
    successStatus: 204,
    successDescription: 'Removes the user and returns an empty response.',
  })
  .input(
    v.object({
      user_id: v.string(),
      notify: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdAvatar = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/avatar',
    tags: ['User avatars'],
    summary: 'Get user avatar',
    description: "Retrieves an image of a the user's avatar.",
    successDescription:
      'When an avatar can be found for the user the\nimage data will be returned in the body of the\nresponse.',
  })
  .input(v.object({ user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdAvatar = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/avatar',
    tags: ['User avatars'],
    summary: 'Add or update user avatar',
    description: 'Adds or updates a user avatar.',
    successDescription:
      '`ok`: Returns the `pic_urls` object with URLs to existing\nuser avatars that were updated.',
  })
  .input(v.object({ user_id: v.string() }))
  .output(UserAvatarSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdAvatar = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}/avatar',
    tags: ['User avatars'],
    summary: 'Delete user avatar',
    description: 'Removes an existing user avatar.\nYou cannot reverse this operation.',
    successStatus: 204,
    successDescription: '`no_content`: Removes the avatar and returns an empty response.',
  })
  .input(v.object({ user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdFolders0 = os
  .route({
    method: 'PUT',
    path: '/users/{user_id}/folders/0',
    tags: ['Transfer folders'],
    summary: 'Transfer owned folders',
    description:
      "Move all of the items (files, folders and workflows) owned by a user into\nanother user's account.\n\nOnly the root folder (`0`) can be transferred.\n\nFolders can only be moved across users by users with administrative\npermissions.\n\nAll existing shared links and folder-level collaborations are transferred\nduring the operation. Please note that while collaborations at the individual\nfile-level are transferred during the operation, the collaborations are\ndeleted when the original user is deleted.\n\nIf the user has a large number of items across all folders, the call will\nbe run asynchronously. If the operation is not completed within 10 minutes,\nthe user will receive a 200 OK response, and the operation will continue running.\n\nIf the destination path has a metadata cascade policy attached to any of\nthe parent folders, a metadata cascade operation will be kicked off\nasynchronously.\n\nThere is currently no way to check for when this operation is finished.\n\nThe destination folder's name will be in the format `{User}'s Files and\nFolders`, where `{User}` is the display name of the user.\n\nTo make this API call your application will need to have the \"Read and write\nall files and folders stored in Box\" scope enabled.\n\nPlease make sure the destination user has access to `Relay` or `Relay Lite`,\nand has access to the files and folders involved in the workflows being\ntransferred.\n\nAdmins will receive an email when the operation is completed.",
    successDescription: 'Returns the information for the newly created\ndestination folder.',
  })
  .input(
    v.object({
      user_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      notify: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      owned_by: v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of the user who the folder will be\ntransferred to.'),
            v.metadata({ examples: ['1232234'] }),
          ),
        }),
        v.description('The user who the folder will be transferred to.'),
      ),
    }),
  )
  .output(FolderFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdEmailAliases = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/email_aliases',
    tags: ['Email aliases'],
    summary: "List user's email aliases",
    description:
      'Retrieves all email aliases for a user. The collection\ndoes not include the primary login for the user.',
    successDescription: 'Returns a collection of email aliases.',
  })
  .input(v.object({ user_id: v.string() }))
  .output(EmailAliasesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdEmailAliases = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/email_aliases',
    tags: ['Email aliases'],
    summary: 'Create email alias',
    description: 'Adds a new email alias to a user account..',
    successStatus: 201,
    successDescription: 'Returns the newly created email alias object.',
  })
  .input(
    v.object({
      user_id: v.string(),
      email: v.pipe(
        v.string(),
        v.description(
          'The email address to add to the account as an alias.\n\nNote: The domain of the email alias needs to be registered\n to your enterprise.\nSee the [domain verification guide](\n  https://support.box.com/hc/en-us/articles/4408619650579-Domain-Verification\n  ) for steps to add a new domain.',
        ),
        v.metadata({ examples: ['alias@example.com'] }),
      ),
    }),
  )
  .output(EmailAliasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdEmailAliasesEmailAliasId = os
  .route({
    method: 'DELETE',
    path: '/users/{user_id}/email_aliases/{email_alias_id}',
    tags: ['Email aliases'],
    summary: 'Remove email alias',
    description: 'Removes an email alias from a user.',
    successStatus: 204,
    successDescription: 'Removes the alias and returns an empty response.',
  })
  .input(v.object({ user_id: v.string(), email_alias_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdMemberships = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/memberships',
    tags: ['Group memberships'],
    summary: "List user's groups",
    description:
      'Retrieves all the groups for a user. Only members of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
    successDescription:
      'Returns a collection of membership objects. If there are no\nmemberships, an empty collection will be returned.',
  })
  .input(
    v.object({
      user_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
    }),
  )
  .output(GroupMembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

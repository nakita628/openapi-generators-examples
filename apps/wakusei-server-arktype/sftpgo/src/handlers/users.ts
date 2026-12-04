import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApiResponseSchema,
  FilesystemConfigSchema,
  GroupMappingSchema,
  PermissionSchema,
  UserFiltersSchema,
  UserSchema,
  VirtualFolderSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['users'],
    summary: 'Get users',
    description:
      'Returns an array with one or more users. For security reasons hashed passwords are omitted in the response',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': type("'ASC' | 'DESC'"),
    }),
  )
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['users'],
    summary: 'Add user',
    description:
      'Adds a new user.Recovery codes and TOTP configuration cannot be set using this API: each user must use the specific APIs',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      ),
      'status?': type('0 | 1').describe(
        'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
      ),
      'username?': type('string').describe('username is unique'),
      'email?': type('string.email'),
      'description?': type('string').describe(
        'optional description, for example the user full name',
      ),
      'expiration_date?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration',
        ),
      'password?': type('string').describe(
        'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
      ),
      'public_keys?': type('string[]').describe('Public keys in OpenSSH format.'),
      'has_password?': type('boolean').describe('Indicates whether the password is set'),
      'home_dir?': type('string').describe(
        'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
      ),
      'virtual_folders?': type(VirtualFolderSchema)
        .array()
        .describe('mapping between virtual SFTPGo paths and virtual folders'),
      'uid?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
      ).describe(
        'if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows',
      ),
      'gid?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
      ).describe(
        'if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows',
      ),
      'max_sessions?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
      ),
      'quota_size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        ),
      'quota_files?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
      ),
      'permissions?': type({})
        .narrow((data) => Object.keys(data).length >= 1)
        .narrow((data) =>
          Object.values(data).every((value) =>
            type(type(PermissionSchema).array()).and(type('unknown[] >= 1')).allows(value),
          ),
        )
        .describe(
          'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
        ),
      'used_quota_size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'used_quota_files?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'last_quota_update?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Last quota update as unix timestamp in milliseconds'),
      'upload_bandwidth?': type('number.integer').describe(
        'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
      ),
      'download_bandwidth?': type('number.integer').describe(
        'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
      ),
      'upload_data_transfer?': type('number.integer').describe(
        'Maximum data transfer allowed for uploads as MB. 0 means no limit',
      ),
      'download_data_transfer?': type('number.integer').describe(
        'Maximum data transfer allowed for downloads as MB. 0 means no limit',
      ),
      'total_data_transfer?': type('number.integer').describe(
        'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
      ),
      'used_upload_data_transfer?': type('number.integer').describe(
        'Uploaded size, as bytes, since the last reset',
      ),
      'used_download_data_transfer?': type('number.integer').describe(
        'Downloaded size, as bytes, since the last reset',
      ),
      'created_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0',
        ),
      'updated_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('last update time as unix timestamp in milliseconds'),
      'last_login?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
        ),
      'first_download?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('first download time as unix timestamp in milliseconds'),
      'first_upload?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('first upload time as unix timestamp in milliseconds'),
      'last_password_change?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('last password change time as unix timestamp in milliseconds'),
      'filters?': UserFiltersSchema,
      'filesystem?': FilesystemConfigSchema,
      'additional_info?': type('string').describe('Free form text field for external systems'),
      'groups?': type(GroupMappingSchema).array(),
      'oidc_custom_fields?': type({}).describe(
        'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
      ),
      'role?': type('string'),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsername = os
  .route({
    method: 'GET',
    path: '/users/{username}',
    tags: ['users'],
    summary: 'Find users by username',
    description:
      'Returns the user with the given username if it exists. For security reasons the hashed password is omitted in the response',
    successDescription: 'successful operation',
  })
  .input(
    type({
      username: type('string'),
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUsername = os
  .route({
    method: 'PUT',
    path: '/users/{username}',
    tags: ['users'],
    summary: 'Update user',
    description:
      'Updates an existing user and optionally disconnects it, if connected, to apply the new settings. The current password will be preserved if the password field is omitted in the request body. Recovery codes and TOTP configuration cannot be set/updated using this API: each user must use the specific APIs',
    successDescription: 'successful operation',
  })
  .input(
    type({
      username: type('string'),
      'disconnect?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'id?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      ),
      'status?': type('0 | 1').describe(
        'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
      ),
      'email?': type('string.email'),
      'description?': type('string').describe(
        'optional description, for example the user full name',
      ),
      'expiration_date?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration',
        ),
      'password?': type('string').describe(
        'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
      ),
      'public_keys?': type('string[]').describe('Public keys in OpenSSH format.'),
      'has_password?': type('boolean').describe('Indicates whether the password is set'),
      'home_dir?': type('string').describe(
        'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
      ),
      'virtual_folders?': type(VirtualFolderSchema)
        .array()
        .describe('mapping between virtual SFTPGo paths and virtual folders'),
      'uid?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
      ).describe(
        'if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows',
      ),
      'gid?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
      ).describe(
        'if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows',
      ),
      'max_sessions?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
      ),
      'quota_size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        ),
      'quota_files?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
      ),
      'permissions?': type({})
        .narrow((data) => Object.keys(data).length >= 1)
        .narrow((data) =>
          Object.values(data).every((value) =>
            type(type(PermissionSchema).array()).and(type('unknown[] >= 1')).allows(value),
          ),
        )
        .describe(
          'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
        ),
      'used_quota_size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'used_quota_files?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'last_quota_update?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Last quota update as unix timestamp in milliseconds'),
      'upload_bandwidth?': type('number.integer').describe(
        'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
      ),
      'download_bandwidth?': type('number.integer').describe(
        'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
      ),
      'upload_data_transfer?': type('number.integer').describe(
        'Maximum data transfer allowed for uploads as MB. 0 means no limit',
      ),
      'download_data_transfer?': type('number.integer').describe(
        'Maximum data transfer allowed for downloads as MB. 0 means no limit',
      ),
      'total_data_transfer?': type('number.integer').describe(
        'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
      ),
      'used_upload_data_transfer?': type('number.integer').describe(
        'Uploaded size, as bytes, since the last reset',
      ),
      'used_download_data_transfer?': type('number.integer').describe(
        'Downloaded size, as bytes, since the last reset',
      ),
      'created_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0',
        ),
      'updated_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('last update time as unix timestamp in milliseconds'),
      'last_login?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
        ),
      'first_download?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('first download time as unix timestamp in milliseconds'),
      'first_upload?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('first upload time as unix timestamp in milliseconds'),
      'last_password_change?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('last password change time as unix timestamp in milliseconds'),
      'filters?': UserFiltersSchema,
      'filesystem?': FilesystemConfigSchema,
      'additional_info?': type('string').describe('Free form text field for external systems'),
      'groups?': type(GroupMappingSchema).array(),
      'oidc_custom_fields?': type({}).describe(
        'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
      ),
      'role?': type('string'),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUsername = os
  .route({
    method: 'DELETE',
    path: '/users/{username}',
    tags: ['users'],
    summary: 'Delete user',
    description: 'Deletes an existing user',
    successDescription: 'successful operation',
  })
  .input(type({ username: type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUsername2faDisable = os
  .route({
    method: 'PUT',
    path: '/users/{username}/2fa/disable',
    tags: ['users'],
    summary: 'Disable second factor authentication',
    description:
      'Disables second factor authentication for the given user. This API must be used if the user loses access to their second factor auth device and has no recovery codes',
    successDescription: 'successful operation',
  })
  .input(type({ username: type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUsernameForgotPassword = os
  .route({
    method: 'POST',
    path: '/users/{username}/forgot-password',
    tags: ['users'],
    summary: 'Send a password reset code by email',
    description:
      'You must configure an SMTP server. SFTPGo will send a code via email to reset the password if the specified user exists, has a valid email address and does not have the "reset-password-disabled" restriction. Requests that do not meet these conditions are silently ignored (a success response will be returned) to avoid disclosing existing users',
    successDescription: 'successful operation',
  })
  .input(type({ username: type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUsernameResetPassword = os
  .route({
    method: 'POST',
    path: '/users/{username}/reset-password',
    tags: ['users'],
    summary: 'Reset the password',
    description: 'Set a new password using the code received via email',
    successDescription: 'successful operation',
  })
  .input(type({ username: type('string'), 'code?': type('string'), 'password?': type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

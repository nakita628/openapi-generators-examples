import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      order: z
        .enum(['ASC', 'DESC'])
        .meta({ examples: ['ASC'] })
        .exactOptional(),
    }),
  )
  .output(z.array(UserSchema))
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
    z.object({
      confidential_data: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id: z.int32().min(1).exactOptional(),
      status: z
        .union([z.literal(0), z.literal(1)])
        .meta({
          description:
            'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
        })
        .exactOptional(),
      username: z.string().meta({ description: 'username is unique' }).exactOptional(),
      email: z.email().exactOptional(),
      description: z
        .string()
        .meta({ description: 'optional description, for example the user full name' })
        .exactOptional(),
      expiration_date: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration',
        })
        .exactOptional(),
      password: z
        .string()
        .meta({
          description:
            'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
        })
        .exactOptional(),
      public_keys: z
        .array(
          z
            .string()
            .meta({
              examples: [
                'ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host',
              ],
            }),
        )
        .meta({ description: 'Public keys in OpenSSH format.' })
        .exactOptional(),
      has_password: z
        .boolean()
        .meta({ description: 'Indicates whether the password is set' })
        .exactOptional(),
      home_dir: z
        .string()
        .meta({
          description:
            'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
        })
        .exactOptional(),
      virtual_folders: z
        .array(VirtualFolderSchema)
        .meta({ description: 'mapping between virtual SFTPGo paths and virtual folders' })
        .exactOptional(),
      uid: z
        .int32()
        .min(0)
        .max(2147483647)
        .meta({
          description:
            'if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows',
        })
        .exactOptional(),
      gid: z
        .int32()
        .min(0)
        .max(2147483647)
        .meta({
          description:
            'if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows',
        })
        .exactOptional(),
      max_sessions: z
        .int32()
        .meta({
          description:
            'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
        })
        .exactOptional(),
      quota_size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        })
        .exactOptional(),
      quota_files: z
        .int32()
        .meta({
          description:
            'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        })
        .exactOptional(),
      permissions: z
        .looseObject({})
        .refine((val) => Object.keys(val).length >= 1)
        .refine((val) =>
          Object.values(val).every(
            (value) => z.array(PermissionSchema).min(1).safeParse(value).success,
          ),
        )
        .meta({
          description:
            'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
          examples: [{ '/': ['*'], '/somedir': ['list', 'download'] }],
        })
        .exactOptional(),
      used_quota_size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      used_quota_files: z.int32().exactOptional(),
      last_quota_update: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Last quota update as unix timestamp in milliseconds' })
        .exactOptional(),
      upload_bandwidth: z
        .int()
        .meta({ description: 'Maximum upload bandwidth in KB/s per upload, 0 means unlimited' })
        .exactOptional(),
      download_bandwidth: z
        .int()
        .meta({ description: 'Maximum download bandwidth in KB/s per upload, 0 means unlimited' })
        .exactOptional(),
      upload_data_transfer: z
        .int()
        .meta({ description: 'Maximum data transfer allowed for uploads as MB. 0 means no limit' })
        .exactOptional(),
      download_data_transfer: z
        .int()
        .meta({
          description: 'Maximum data transfer allowed for downloads as MB. 0 means no limit',
        })
        .exactOptional(),
      total_data_transfer: z
        .int()
        .meta({
          description:
            'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
        })
        .exactOptional(),
      used_upload_data_transfer: z
        .int()
        .meta({ description: 'Uploaded size, as bytes, since the last reset' })
        .exactOptional(),
      used_download_data_transfer: z
        .int()
        .meta({ description: 'Downloaded size, as bytes, since the last reset' })
        .exactOptional(),
      created_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0',
        })
        .exactOptional(),
      updated_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'last update time as unix timestamp in milliseconds' })
        .exactOptional(),
      last_login: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
        })
        .exactOptional(),
      first_download: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'first download time as unix timestamp in milliseconds' })
        .exactOptional(),
      first_upload: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'first upload time as unix timestamp in milliseconds' })
        .exactOptional(),
      last_password_change: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'last password change time as unix timestamp in milliseconds' })
        .exactOptional(),
      filters: UserFiltersSchema.exactOptional(),
      filesystem: FilesystemConfigSchema.exactOptional(),
      additional_info: z
        .string()
        .meta({ description: 'Free form text field for external systems' })
        .exactOptional(),
      groups: z.array(GroupMappingSchema).exactOptional(),
      oidc_custom_fields: z
        .looseObject({})
        .meta({
          description:
            'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
        })
        .exactOptional(),
      role: z.string().exactOptional(),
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
    z.object({
      username: z.string(),
      confidential_data: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      username: z.string(),
      disconnect: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .exactOptional(),
      id: z.int32().min(1).exactOptional(),
      status: z
        .union([z.literal(0), z.literal(1)])
        .meta({
          description:
            'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
        })
        .exactOptional(),
      email: z.email().exactOptional(),
      description: z
        .string()
        .meta({ description: 'optional description, for example the user full name' })
        .exactOptional(),
      expiration_date: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration',
        })
        .exactOptional(),
      password: z
        .string()
        .meta({
          description:
            'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
        })
        .exactOptional(),
      public_keys: z
        .array(
          z
            .string()
            .meta({
              examples: [
                'ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host',
              ],
            }),
        )
        .meta({ description: 'Public keys in OpenSSH format.' })
        .exactOptional(),
      has_password: z
        .boolean()
        .meta({ description: 'Indicates whether the password is set' })
        .exactOptional(),
      home_dir: z
        .string()
        .meta({
          description:
            'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
        })
        .exactOptional(),
      virtual_folders: z
        .array(VirtualFolderSchema)
        .meta({ description: 'mapping between virtual SFTPGo paths and virtual folders' })
        .exactOptional(),
      uid: z
        .int32()
        .min(0)
        .max(2147483647)
        .meta({
          description:
            'if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows',
        })
        .exactOptional(),
      gid: z
        .int32()
        .min(0)
        .max(2147483647)
        .meta({
          description:
            'if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows',
        })
        .exactOptional(),
      max_sessions: z
        .int32()
        .meta({
          description:
            'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
        })
        .exactOptional(),
      quota_size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        })
        .exactOptional(),
      quota_files: z
        .int32()
        .meta({
          description:
            'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        })
        .exactOptional(),
      permissions: z
        .looseObject({})
        .refine((val) => Object.keys(val).length >= 1)
        .refine((val) =>
          Object.values(val).every(
            (value) => z.array(PermissionSchema).min(1).safeParse(value).success,
          ),
        )
        .meta({
          description:
            'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
          examples: [{ '/': ['*'], '/somedir': ['list', 'download'] }],
        })
        .exactOptional(),
      used_quota_size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      used_quota_files: z.int32().exactOptional(),
      last_quota_update: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Last quota update as unix timestamp in milliseconds' })
        .exactOptional(),
      upload_bandwidth: z
        .int()
        .meta({ description: 'Maximum upload bandwidth in KB/s per upload, 0 means unlimited' })
        .exactOptional(),
      download_bandwidth: z
        .int()
        .meta({ description: 'Maximum download bandwidth in KB/s per upload, 0 means unlimited' })
        .exactOptional(),
      upload_data_transfer: z
        .int()
        .meta({ description: 'Maximum data transfer allowed for uploads as MB. 0 means no limit' })
        .exactOptional(),
      download_data_transfer: z
        .int()
        .meta({
          description: 'Maximum data transfer allowed for downloads as MB. 0 means no limit',
        })
        .exactOptional(),
      total_data_transfer: z
        .int()
        .meta({
          description:
            'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
        })
        .exactOptional(),
      used_upload_data_transfer: z
        .int()
        .meta({ description: 'Uploaded size, as bytes, since the last reset' })
        .exactOptional(),
      used_download_data_transfer: z
        .int()
        .meta({ description: 'Downloaded size, as bytes, since the last reset' })
        .exactOptional(),
      created_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0',
        })
        .exactOptional(),
      updated_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'last update time as unix timestamp in milliseconds' })
        .exactOptional(),
      last_login: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
        })
        .exactOptional(),
      first_download: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'first download time as unix timestamp in milliseconds' })
        .exactOptional(),
      first_upload: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'first upload time as unix timestamp in milliseconds' })
        .exactOptional(),
      last_password_change: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'last password change time as unix timestamp in milliseconds' })
        .exactOptional(),
      filters: UserFiltersSchema.exactOptional(),
      filesystem: FilesystemConfigSchema.exactOptional(),
      additional_info: z
        .string()
        .meta({ description: 'Free form text field for external systems' })
        .exactOptional(),
      groups: z.array(GroupMappingSchema).exactOptional(),
      oidc_custom_fields: z
        .looseObject({})
        .meta({
          description:
            'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
        })
        .exactOptional(),
      role: z.string().exactOptional(),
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
  .input(z.object({ username: z.string() }))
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
  .input(z.object({ username: z.string() }))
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
  .input(z.object({ username: z.string() }))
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
  .input(
    z.object({
      username: z.string(),
      code: z.string().exactOptional(),
      password: z.string().exactOptional(),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
    }),
  )
  .output(v.array(UserSchema))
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
    v.object({
      confidential_data: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
          ),
        ),
      ),
      username: v.optional(v.pipe(v.string(), v.description('username is unique'))),
      email: v.optional(v.pipe(v.string(), v.email())),
      description: v.optional(
        v.pipe(v.string(), v.description('optional description, for example the user full name')),
      ),
      expiration_date: v.optional(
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
            'expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration',
          ),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
          ),
        ),
      ),
      public_keys: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host',
                ],
              }),
            ),
          ),
          v.description('Public keys in OpenSSH format.'),
        ),
      ),
      has_password: v.optional(
        v.pipe(v.boolean(), v.description('Indicates whether the password is set')),
      ),
      home_dir: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
          ),
        ),
      ),
      virtual_folders: v.optional(
        v.pipe(
          v.array(VirtualFolderSchema),
          v.description('mapping between virtual SFTPGo paths and virtual folders'),
        ),
      ),
      uid: v.optional(
        v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          v.description(
            'if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows',
          ),
        ),
      ),
      gid: v.optional(
        v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          v.description(
            'if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows',
          ),
        ),
      ),
      max_sessions: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
          ),
        ),
      ),
      quota_size: v.optional(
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
            'Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
          ),
        ),
      ),
      quota_files: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
          ),
        ),
      ),
      permissions: v.optional(
        v.pipe(
          v.pipe(
            v.partial(v.looseObject({})),
            v.check((input) => Object.keys(input).length >= 1),
            v.check((input) =>
              Object.values(input).every(
                (value) =>
                  v.safeParse(v.pipe(v.array(PermissionSchema), v.minLength(1)), value).success,
              ),
            ),
          ),
          v.description(
            'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
          ),
          v.metadata({ examples: [{ '/': ['*'], '/somedir': ['list', 'download'] }] }),
        ),
      ),
      used_quota_size: v.optional(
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
      ),
      used_quota_files: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      last_quota_update: v.optional(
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
          v.description('Last quota update as unix timestamp in milliseconds'),
        ),
      ),
      upload_bandwidth: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum upload bandwidth in KB/s per upload, 0 means unlimited'),
        ),
      ),
      download_bandwidth: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum download bandwidth in KB/s per upload, 0 means unlimited'),
        ),
      ),
      upload_data_transfer: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum data transfer allowed for uploads as MB. 0 means no limit'),
        ),
      ),
      download_data_transfer: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum data transfer allowed for downloads as MB. 0 means no limit'),
        ),
      ),
      total_data_transfer: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
          ),
        ),
      ),
      used_upload_data_transfer: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Uploaded size, as bytes, since the last reset'),
        ),
      ),
      used_download_data_transfer: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Downloaded size, as bytes, since the last reset'),
        ),
      ),
      created_at: v.optional(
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
            'creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0',
          ),
        ),
      ),
      updated_at: v.optional(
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
          v.description('last update time as unix timestamp in milliseconds'),
        ),
      ),
      last_login: v.optional(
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
            'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
          ),
        ),
      ),
      first_download: v.optional(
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
          v.description('first download time as unix timestamp in milliseconds'),
        ),
      ),
      first_upload: v.optional(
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
          v.description('first upload time as unix timestamp in milliseconds'),
        ),
      ),
      last_password_change: v.optional(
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
          v.description('last password change time as unix timestamp in milliseconds'),
        ),
      ),
      filters: v.optional(UserFiltersSchema),
      filesystem: v.optional(FilesystemConfigSchema),
      additional_info: v.optional(
        v.pipe(v.string(), v.description('Free form text field for external systems')),
      ),
      groups: v.optional(v.array(GroupMappingSchema)),
      oidc_custom_fields: v.optional(
        v.pipe(
          v.looseObject({}),
          v.description(
            'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
          ),
        ),
      ),
      role: v.optional(v.string()),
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
    v.object({
      username: v.string(),
      confidential_data: v.optional(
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
    v.object({
      username: v.string(),
      disconnect: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
          ),
        ),
      ),
      email: v.optional(v.pipe(v.string(), v.email())),
      description: v.optional(
        v.pipe(v.string(), v.description('optional description, for example the user full name')),
      ),
      expiration_date: v.optional(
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
            'expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration',
          ),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
          ),
        ),
      ),
      public_keys: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host',
                ],
              }),
            ),
          ),
          v.description('Public keys in OpenSSH format.'),
        ),
      ),
      has_password: v.optional(
        v.pipe(v.boolean(), v.description('Indicates whether the password is set')),
      ),
      home_dir: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
          ),
        ),
      ),
      virtual_folders: v.optional(
        v.pipe(
          v.array(VirtualFolderSchema),
          v.description('mapping between virtual SFTPGo paths and virtual folders'),
        ),
      ),
      uid: v.optional(
        v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          v.description(
            'if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows',
          ),
        ),
      ),
      gid: v.optional(
        v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          v.description(
            'if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows',
          ),
        ),
      ),
      max_sessions: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
          ),
        ),
      ),
      quota_size: v.optional(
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
            'Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
          ),
        ),
      ),
      quota_files: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
          ),
        ),
      ),
      permissions: v.optional(
        v.pipe(
          v.pipe(
            v.partial(v.looseObject({})),
            v.check((input) => Object.keys(input).length >= 1),
            v.check((input) =>
              Object.values(input).every(
                (value) =>
                  v.safeParse(v.pipe(v.array(PermissionSchema), v.minLength(1)), value).success,
              ),
            ),
          ),
          v.description(
            'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
          ),
          v.metadata({ examples: [{ '/': ['*'], '/somedir': ['list', 'download'] }] }),
        ),
      ),
      used_quota_size: v.optional(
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
      ),
      used_quota_files: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      last_quota_update: v.optional(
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
          v.description('Last quota update as unix timestamp in milliseconds'),
        ),
      ),
      upload_bandwidth: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum upload bandwidth in KB/s per upload, 0 means unlimited'),
        ),
      ),
      download_bandwidth: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum download bandwidth in KB/s per upload, 0 means unlimited'),
        ),
      ),
      upload_data_transfer: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum data transfer allowed for uploads as MB. 0 means no limit'),
        ),
      ),
      download_data_transfer: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum data transfer allowed for downloads as MB. 0 means no limit'),
        ),
      ),
      total_data_transfer: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
          ),
        ),
      ),
      used_upload_data_transfer: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Uploaded size, as bytes, since the last reset'),
        ),
      ),
      used_download_data_transfer: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Downloaded size, as bytes, since the last reset'),
        ),
      ),
      created_at: v.optional(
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
            'creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0',
          ),
        ),
      ),
      updated_at: v.optional(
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
          v.description('last update time as unix timestamp in milliseconds'),
        ),
      ),
      last_login: v.optional(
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
            'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
          ),
        ),
      ),
      first_download: v.optional(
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
          v.description('first download time as unix timestamp in milliseconds'),
        ),
      ),
      first_upload: v.optional(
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
          v.description('first upload time as unix timestamp in milliseconds'),
        ),
      ),
      last_password_change: v.optional(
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
          v.description('last password change time as unix timestamp in milliseconds'),
        ),
      ),
      filters: v.optional(UserFiltersSchema),
      filesystem: v.optional(FilesystemConfigSchema),
      additional_info: v.optional(
        v.pipe(v.string(), v.description('Free form text field for external systems')),
      ),
      groups: v.optional(v.array(GroupMappingSchema)),
      oidc_custom_fields: v.optional(
        v.pipe(
          v.looseObject({}),
          v.description(
            'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
          ),
        ),
      ),
      role: v.optional(v.string()),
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
  .input(v.object({ username: v.string() }))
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
  .input(v.object({ username: v.string() }))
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
  .input(v.object({ username: v.string() }))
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
    v.object({
      username: v.string(),
      code: v.optional(v.string()),
      password: v.optional(v.string()),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

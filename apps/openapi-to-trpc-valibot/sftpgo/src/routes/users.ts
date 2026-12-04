import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      v.partial(
        v.object({
          confidential_data: v.pipe(v.number(), v.integer()),
          id: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          status: v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description(
              'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
            ),
          ),
          username: v.pipe(v.string(), v.description('username is unique')),
          email: v.pipe(v.string(), v.email()),
          description: v.pipe(
            v.string(),
            v.description('optional description, for example the user full name'),
          ),
          expiration_date: v.pipe(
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
          password: v.pipe(
            v.string(),
            v.description(
              'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
            ),
          ),
          public_keys: v.pipe(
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
          has_password: v.pipe(v.boolean(), v.description('Indicates whether the password is set')),
          home_dir: v.pipe(
            v.string(),
            v.description(
              'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
            ),
          ),
          virtual_folders: v.pipe(
            v.array(VirtualFolderSchema),
            v.description('mapping between virtual SFTPGo paths and virtual folders'),
          ),
          uid: v.pipe(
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
          gid: v.pipe(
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
          max_sessions: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
            ),
          ),
          quota_size: v.pipe(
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
          quota_files: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
            ),
          ),
          permissions: v.pipe(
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
          used_quota_size: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          used_quota_files: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          last_quota_update: v.pipe(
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
          upload_bandwidth: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum upload bandwidth in KB/s per upload, 0 means unlimited'),
          ),
          download_bandwidth: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum download bandwidth in KB/s per upload, 0 means unlimited'),
          ),
          upload_data_transfer: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum data transfer allowed for uploads as MB. 0 means no limit'),
          ),
          download_data_transfer: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum data transfer allowed for downloads as MB. 0 means no limit'),
          ),
          total_data_transfer: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
            ),
          ),
          used_upload_data_transfer: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Uploaded size, as bytes, since the last reset'),
          ),
          used_download_data_transfer: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Downloaded size, as bytes, since the last reset'),
          ),
          created_at: v.pipe(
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
          updated_at: v.pipe(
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
          last_login: v.pipe(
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
          first_download: v.pipe(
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
          first_upload: v.pipe(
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
          last_password_change: v.pipe(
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
          filters: UserFiltersSchema,
          filesystem: FilesystemConfigSchema,
          additional_info: v.pipe(
            v.string(),
            v.description('Free form text field for external systems'),
          ),
          groups: v.array(GroupMappingSchema),
          oidc_custom_fields: v.pipe(
            v.looseObject({}),
            v.description(
              'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
            ),
          ),
          role: v.string(),
        }),
      ),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        confidential_data: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        disconnect: v.optional(v.union([v.literal(0), v.literal(1)])),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUsername2faDisable: t.procedure
    .input(v.object({ username: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUsernameForgotPassword: t.procedure
    .input(v.object({ username: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUsernameResetPassword: t.procedure
    .input(
      v.object({
        username: v.string(),
        code: v.optional(v.string()),
        password: v.optional(v.string()),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

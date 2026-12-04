import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      z.object({
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(500).default(100).exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      z.object({
        confidential_data: z.int().exactOptional(),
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
          .meta({
            description: 'Maximum data transfer allowed for uploads as MB. 0 means no limit',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsername: t.procedure
    .input(z.object({ username: z.string(), confidential_data: z.int().exactOptional() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        disconnect: z.union([z.literal(0), z.literal(1)]).exactOptional(),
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
          .meta({
            description: 'Maximum data transfer allowed for uploads as MB. 0 means no limit',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUsername2faDisable: t.procedure
    .input(z.object({ username: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUsernameForgotPassword: t.procedure
    .input(z.object({ username: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUsernameResetPassword: t.procedure
    .input(
      z.object({
        username: z.string(),
        code: z.string().exactOptional(),
        password: z.string().exactOptional(),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

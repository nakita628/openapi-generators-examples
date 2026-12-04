import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  APIKeySchema,
  APIKeyScopeSchema,
  AdminFiltersSchema,
  AdminGroupMappingSchema,
  AdminPermissionsSchema,
  AdminProfileSchema,
  AdminSchema,
  AdminTOTPConfigSchema,
  ApiResponseSchema,
  BackupDataSchema,
  BaseEventActionOptionsSchema,
  BaseEventActionSchema,
  BaseVirtualFolderSchema,
  ConnectionStatusSchema,
  DefenderEntrySchema,
  DirEntrySchema,
  DumpDataScopesSchema,
  EventActionSchema,
  EventActionTypesSchema,
  EventProtocolsSchema,
  EventRuleSchema,
  FilesystemConfigSchema,
  FolderQuotaScanSchema,
  FsEventActionSchema,
  FsEventSchema,
  FsEventStatusSchema,
  FsProvidersSchema,
  GroupMappingSchema,
  GroupSchema,
  GroupUserSettingsSchema,
  IPListEntrySchema,
  IPListModeSchema,
  IPListTypeSchema,
  LogEventSchema,
  LogEventTypeSchema,
  PermissionSchema,
  ProviderEventActionSchema,
  ProviderEventObjectTypeSchema,
  ProviderEventSchema,
  PwdChangeSchema,
  QuotaScanSchema,
  RecoveryCodeSchema,
  RetentionCheckSchema,
  RoleSchema,
  ServicesStatusSchema,
  ShareSchema,
  ShareScopeSchema,
  TOTPConfigSchema,
  TokenSchema,
  UserFiltersSchema,
  UserProfileSchema,
  UserSchema,
  UserTOTPConfigSchema,
  VersionInfoSchema,
  VirtualFolderSchema,
} from './components'

export const contract = {
  getHealthz: oc.route({
    method: 'GET',
    path: '/healthz',
    tags: ['healthcheck'],
    summary: 'health check',
    description:
      'This endpoint can be used to check if the application is running and responding to requests',
    successDescription: 'successful operation',
  }),
  getSharesId: oc
    .route({
      method: 'GET',
      path: '/shares/{id}',
      tags: ['public shares'],
      summary: 'Download shared files and folders as a single zip file',
      description:
        'A zip file, containing the shared files and folders, will be generated on the fly and returned as response body. Only folders and regular files will be included in the zip. The share must be defined with the read scope and the associated user must have list and download permissions',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string(), compress: z.stringbool().default(true).exactOptional() })),
  postSharesId: oc
    .route({
      method: 'POST',
      path: '/shares/{id}',
      tags: ['public shares'],
      summary: 'Upload one or more files to the shared path',
      description:
        'The share must be defined with the write scope and the associated user must have the upload permission',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string() }))
    .output(ApiResponseSchema),
  getSharesIdFiles: oc
    .route({
      method: 'GET',
      path: '/shares/{id}/files',
      tags: ['public shares'],
      summary: 'Download a single file',
      description:
        'Returns the file contents as response body. The share must have exactly one path defined and it must be a directory for this to work',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string(), path: z.string() })),
  getSharesIdDirs: oc
    .route({
      method: 'GET',
      path: '/shares/{id}/dirs',
      tags: ['public shares'],
      summary: 'Read directory contents',
      description:
        'Returns the contents of the specified directory for the specified share. The share must have exactly one path defined and it must be a directory for this to work',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string(), path: z.string().exactOptional() }))
    .output(z.array(DirEntrySchema)),
  postSharesIdFileName: oc
    .route({
      method: 'POST',
      path: '/shares/{id}/{fileName}',
      tags: ['public shares'],
      summary: 'Upload a single file to the shared path',
      description:
        'The share must be defined with the write scope and the associated user must have the upload/overwrite permissions',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string(), fileName: z.string() }))
    .output(ApiResponseSchema),
  getToken: oc
    .route({
      method: 'GET',
      path: '/token',
      tags: ['token'],
      summary: 'Get a new admin access token',
      description: 'Returns an access token and its expiration',
      successDescription: 'successful operation',
    })
    .output(TokenSchema),
  getLogout: oc
    .route({
      method: 'GET',
      path: '/logout',
      tags: ['token'],
      summary: 'Invalidate an admin access token',
      description: 'Allows to invalidate an admin token before its expiration',
      successDescription: 'successful operation',
    })
    .output(ApiResponseSchema),
  getUserToken: oc
    .route({
      method: 'GET',
      path: '/user/token',
      tags: ['token'],
      summary: 'Get a new user access token',
      description: 'Returns an access token and its expiration',
      successDescription: 'successful operation',
    })
    .output(TokenSchema),
  getUserLogout: oc
    .route({
      method: 'GET',
      path: '/user/logout',
      tags: ['token'],
      summary: 'Invalidate a user access token',
      description: 'Allows to invalidate a client token before its expiration',
      successDescription: 'successful operation',
    })
    .output(ApiResponseSchema),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/version',
      tags: ['maintenance'],
      summary: 'Get version details',
      description:
        'Returns version details such as the version number, build date, commit hash and enabled features',
      successDescription: 'successful operation',
    })
    .output(VersionInfoSchema),
  putAdminChangepwd: oc
    .route({
      method: 'PUT',
      path: '/admin/changepwd',
      tags: ['admins'],
      summary: 'Change admin password',
      description: 'Changes the password for the logged in admin',
      successDescription: 'successful operation',
    })
    .input(PwdChangeSchema)
    .output(ApiResponseSchema),
  getAdminProfile: oc
    .route({
      method: 'GET',
      path: '/admin/profile',
      tags: ['admins'],
      summary: 'Get admin profile',
      description: 'Returns the profile for the logged in admin',
      successDescription: 'successful operation',
    })
    .output(AdminProfileSchema),
  putAdminProfile: oc
    .route({
      method: 'PUT',
      path: '/admin/profile',
      tags: ['admins'],
      summary: 'Update admin profile',
      description: 'Allows to update the profile for the logged in admin',
      successDescription: 'successful operation',
    })
    .input(AdminProfileSchema)
    .output(ApiResponseSchema),
  getAdmin2faRecoverycodes: oc
    .route({
      method: 'GET',
      path: '/admin/2fa/recoverycodes',
      tags: ['admins'],
      summary: 'Get recovery codes',
      description:
        'Returns the recovery codes for the logged in admin. Recovery codes can be used if the admin loses access to their second factor auth device. Recovery codes are returned unencrypted',
      successDescription: 'successful operation',
    })
    .output(z.array(RecoveryCodeSchema)),
  postAdmin2faRecoverycodes: oc
    .route({
      method: 'POST',
      path: '/admin/2fa/recoverycodes',
      tags: ['admins'],
      summary: 'Generate recovery codes',
      description:
        'Generates new recovery codes for the logged in admin. Generating new recovery codes you automatically invalidate old ones',
      successDescription: 'successful operation',
    })
    .output(z.array(z.string())),
  getAdminTotpConfigs: oc
    .route({
      method: 'GET',
      path: '/admin/totp/configs',
      tags: ['admins'],
      summary: 'Get available TOTP configuration',
      description: 'Returns the available TOTP configurations for the logged in admin',
      successDescription: 'successful operation',
    })
    .output(z.array(TOTPConfigSchema)),
  postAdminTotpGenerate: oc
    .route({
      method: 'POST',
      path: '/admin/totp/generate',
      tags: ['admins'],
      summary: 'Generate a new TOTP secret',
      description:
        'Generates a new TOTP secret, including the QR code as png, using the specified configuration for the logged in admin',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        config_name: z
          .string()
          .meta({ description: 'name of the configuration to use to generate the secret' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        config_name: z.string().exactOptional(),
        issuer: z.string().exactOptional(),
        secret: z.string().exactOptional(),
        url: z.string().exactOptional(),
        qr_code: z.string().meta({ description: 'QR code png encoded as BASE64' }).exactOptional(),
      }),
    ),
  postAdminTotpValidate: oc
    .route({
      method: 'POST',
      path: '/admin/totp/validate',
      tags: ['admins'],
      summary: 'Validate a one time authentication code',
      description:
        'Checks if the given authentication code can be validated using the specified secret and config name',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        config_name: z
          .string()
          .meta({ description: 'name of the configuration to use to validate the passcode' })
          .exactOptional(),
        passcode: z.string().meta({ description: 'passcode to validate' }).exactOptional(),
        secret: z
          .string()
          .meta({ description: 'secret to use to validate the passcode' })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  postAdminTotpSave: oc
    .route({
      method: 'POST',
      path: '/admin/totp/save',
      tags: ['admins'],
      summary: 'Save a TOTP config',
      description: 'Saves the specified TOTP config for the logged in admin',
      successDescription: 'successful operation',
    })
    .input(AdminTOTPConfigSchema)
    .output(ApiResponseSchema),
  getConnections: oc
    .route({
      method: 'GET',
      path: '/connections',
      tags: ['connections'],
      summary: 'Get connections details',
      description:
        'Returns the active users and info about their current uploads/downloads. An authenticated SSH connection with no open SFTP, SCP or SSH command session is listed with protocol `SSH` and no command',
      successDescription: 'successful operation',
    })
    .output(z.array(ConnectionStatusSchema)),
  deleteConnectionsConnectionID: oc
    .route({
      method: 'DELETE',
      path: '/connections/{connectionID}',
      tags: ['connections'],
      summary: 'Close connection',
      description: 'Terminates an active connection',
      successDescription: 'successful operation',
    })
    .input(z.object({ connectionID: z.string() }))
    .output(ApiResponseSchema),
  getIplistsType: oc
    .route({
      method: 'GET',
      path: '/iplists/{type}',
      tags: ['IP Lists'],
      summary: 'Get IP list entries',
      description: 'Returns an array with one or more IP list entry',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        type: IPListTypeSchema,
        filter: z.string().exactOptional(),
        from: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.array(IPListEntrySchema)),
  postIplistsType: oc
    .route({
      method: 'POST',
      path: '/iplists/{type}',
      tags: ['IP Lists'],
      summary: 'Add a new IP list entry',
      description: 'Add an IP address or a CIDR network to a supported list',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        type: IPListTypeSchema,
        ipornet: z
          .string()
          .meta({
            description:
              'IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`',
          })
          .exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        mode: IPListModeSchema.exactOptional(),
        protocols: z
          .int()
          .meta({
            description:
              'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
          })
          .exactOptional(),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'creation time as unix timestamp in milliseconds' })
          .exactOptional(),
        updated_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'last update time as unix timestamp in millisecond' })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  getIplistsTypeIpornet: oc
    .route({
      method: 'GET',
      path: '/iplists/{type}/{ipornet}',
      tags: ['IP Lists'],
      summary: 'Find entry by ipornet',
      description: 'Returns the entry with the given ipornet if it exists.',
      successDescription: 'successful operation',
    })
    .input(z.object({ type: IPListTypeSchema, ipornet: z.string() }))
    .output(IPListEntrySchema),
  putIplistsTypeIpornet: oc
    .route({
      method: 'PUT',
      path: '/iplists/{type}/{ipornet}',
      tags: ['IP Lists'],
      summary: 'Update IP list entry',
      description: 'Updates an existing IP list entry',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        type: IPListTypeSchema,
        ipornet: z.string(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        mode: IPListModeSchema.exactOptional(),
        protocols: z
          .int()
          .meta({
            description:
              'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
          })
          .exactOptional(),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'creation time as unix timestamp in milliseconds' })
          .exactOptional(),
        updated_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'last update time as unix timestamp in millisecond' })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  deleteIplistsTypeIpornet: oc
    .route({
      method: 'DELETE',
      path: '/iplists/{type}/{ipornet}',
      tags: ['IP Lists'],
      summary: 'Delete IP list entry',
      description: 'Deletes an existing IP list entry',
      successDescription: 'successful operation',
    })
    .input(z.object({ type: IPListTypeSchema, ipornet: z.string() }))
    .output(ApiResponseSchema),
  getDefenderHosts: oc
    .route({
      method: 'GET',
      path: '/defender/hosts',
      tags: ['defender'],
      summary: 'Get hosts',
      description: 'Returns hosts that are banned or for which some violations have been detected',
      successDescription: 'successful operation',
    })
    .output(z.array(DefenderEntrySchema)),
  getDefenderHostsId: oc
    .route({
      method: 'GET',
      path: '/defender/hosts/{id}',
      tags: ['defender'],
      summary: 'Get host by id',
      description: 'Returns the host with the given id, if it exists',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string() }))
    .output(DefenderEntrySchema),
  deleteDefenderHostsId: oc
    .route({
      method: 'DELETE',
      path: '/defender/hosts/{id}',
      tags: ['defender'],
      summary: 'Removes a host from the defender lists',
      description: 'Unbans the specified host or clears its violations',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string() }))
    .output(ApiResponseSchema),
  getRetentionUsersChecks: oc
    .route({
      method: 'GET',
      path: '/retention/users/checks',
      tags: ['data retention'],
      summary: 'Get retention checks',
      description: 'Returns the active retention checks',
      successDescription: 'successful operation',
    })
    .output(z.array(RetentionCheckSchema)),
  getQuotasUsersScans: oc
    .route({
      method: 'GET',
      path: '/quotas/users/scans',
      tags: ['quota'],
      summary: 'Get active user quota scans',
      description: 'Returns the active user quota scans',
      successDescription: 'successful operation',
    })
    .output(z.array(QuotaScanSchema)),
  postQuotasUsersUsernameScan: oc
    .route({
      method: 'POST',
      path: '/quotas/users/{username}/scan',
      tags: ['quota'],
      summary: 'Start a user quota scan',
      description:
        'Starts a new quota scan for the given user. A quota scan updates the number of files and their total size for the specified user and the virtual folders, if any, included in his quota',
      successStatus: 202,
      successDescription: 'successful operation',
    })
    .input(z.object({ username: z.string() }))
    .output(ApiResponseSchema),
  putQuotasUsersUsernameUsage: oc
    .route({
      method: 'PUT',
      path: '/quotas/users/{username}/usage',
      tags: ['quota'],
      summary: 'Update disk quota usage limits',
      description: 'Sets the current used quota limits for the given user',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        username: z.string(),
        mode: z
          .enum(['add', 'reset'])
          .meta({
            description:
              'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
            examples: ['reset'],
          })
          .exactOptional(),
        used_quota_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        used_quota_files: z.int32().exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  putQuotasUsersUsernameTransferUsage: oc
    .route({
      method: 'PUT',
      path: '/quotas/users/{username}/transfer-usage',
      tags: ['quota'],
      summary: 'Update transfer quota usage limits',
      description: 'Sets the current used transfer quota limits for the given user',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        username: z.string(),
        mode: z
          .enum(['add', 'reset'])
          .meta({
            description:
              'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
            examples: ['reset'],
          })
          .exactOptional(),
        used_upload_data_transfer: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The value must be specified as bytes' })
          .exactOptional(),
        used_download_data_transfer: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The value must be specified as bytes' })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  getQuotasFoldersScans: oc
    .route({
      method: 'GET',
      path: '/quotas/folders/scans',
      tags: ['quota'],
      summary: 'Get active folder quota scans',
      description: 'Returns the active folder quota scans',
      successDescription: 'successful operation',
    })
    .output(z.array(FolderQuotaScanSchema)),
  postQuotasFoldersNameScan: oc
    .route({
      method: 'POST',
      path: '/quotas/folders/{name}/scan',
      tags: ['quota'],
      summary: 'Start a folder quota scan',
      description:
        'Starts a new quota scan for the given folder. A quota scan update the number of files and their total size for the specified folder',
      successStatus: 202,
      successDescription: 'successful operation',
    })
    .input(z.object({ name: z.string() }))
    .output(ApiResponseSchema),
  putQuotasFoldersNameUsage: oc
    .route({
      method: 'PUT',
      path: '/quotas/folders/{name}/usage',
      tags: ['quota'],
      summary: 'Update folder quota usage limits',
      description: 'Sets the current used quota limits for the given folder',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        name: z.string(),
        mode: z
          .enum(['add', 'reset'])
          .meta({
            description:
              'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
            examples: ['reset'],
          })
          .exactOptional(),
        used_quota_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        used_quota_files: z.int32().exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  getFolders: oc
    .route({
      method: 'GET',
      path: '/folders',
      tags: ['folders'],
      summary: 'Get folders',
      description: 'Returns an array with one or more folders',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.array(BaseVirtualFolderSchema)),
  postFolders: oc
    .route({
      method: 'POST',
      path: '/folders',
      tags: ['folders'],
      summary: 'Add folder',
      description: 'Adds a new folder. A quota scan is required to update the used files/size',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        confidential_data: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id: z.int32().min(1).exactOptional(),
        name: z
          .string()
          .meta({ description: 'unique name for this virtual folder' })
          .exactOptional(),
        mapped_path: z
          .string()
          .meta({ description: 'absolute filesystem path to use as virtual folder' })
          .exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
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
        users: z
          .array(z.string())
          .meta({ description: 'list of usernames associated with this virtual folder' })
          .exactOptional(),
        filesystem: FilesystemConfigSchema.exactOptional(),
      }),
    )
    .output(BaseVirtualFolderSchema),
  getFoldersName: oc
    .route({
      method: 'GET',
      path: '/folders/{name}',
      tags: ['folders'],
      summary: 'Find folders by name',
      description: 'Returns the folder with the given name if it exists.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        name: z.string(),
        confidential_data: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(BaseVirtualFolderSchema),
  putFoldersName: oc
    .route({
      method: 'PUT',
      path: '/folders/{name}',
      tags: ['folders'],
      summary: 'Update folder',
      description: 'Updates an existing folder',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        name: z.string(),
        id: z.int32().min(1).exactOptional(),
        mapped_path: z
          .string()
          .meta({ description: 'absolute filesystem path to use as virtual folder' })
          .exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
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
        users: z
          .array(z.string())
          .meta({ description: 'list of usernames associated with this virtual folder' })
          .exactOptional(),
        filesystem: FilesystemConfigSchema.exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  deleteFoldersName: oc
    .route({
      method: 'DELETE',
      path: '/folders/{name}',
      tags: ['folders'],
      summary: 'Delete folder',
      description:
        'Deletes an existing folder. A folder referenced by users or groups cannot be deleted, remove the references first',
      successDescription: 'successful operation',
    })
    .input(z.object({ name: z.string() }))
    .output(ApiResponseSchema),
  getGroups: oc
    .route({
      method: 'GET',
      path: '/groups',
      tags: ['groups'],
      summary: 'Get groups',
      description: 'Returns an array with one or more groups',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.array(GroupSchema)),
  postGroups: oc
    .route({
      method: 'POST',
      path: '/groups',
      tags: ['groups'],
      summary: 'Add group',
      description: 'Adds a new group',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        confidential_data: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id: z.int32().min(1).exactOptional(),
        name: z.string().meta({ description: 'name is unique' }).exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'creation time as unix timestamp in milliseconds' })
          .exactOptional(),
        updated_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'last update time as unix timestamp in milliseconds' })
          .exactOptional(),
        user_settings: GroupUserSettingsSchema.exactOptional(),
        virtual_folders: z
          .array(VirtualFolderSchema)
          .meta({ description: 'mapping between virtual SFTPGo paths and folders' })
          .exactOptional(),
        users: z
          .array(z.string())
          .meta({ description: 'list of usernames associated with this group' })
          .exactOptional(),
        admins: z
          .array(z.string())
          .meta({ description: 'list of admins usernames associated with this group' })
          .exactOptional(),
      }),
    )
    .output(GroupSchema),
  getGroupsName: oc
    .route({
      method: 'GET',
      path: '/groups/{name}',
      tags: ['groups'],
      summary: 'Find groups by name',
      description: 'Returns the group with the given name if it exists.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        name: z.string(),
        confidential_data: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(GroupSchema),
  putGroupsName: oc
    .route({
      method: 'PUT',
      path: '/groups/{name}',
      tags: ['groups'],
      summary: 'Update group',
      description: 'Updates an existing group',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        name: z.string(),
        id: z.int32().min(1).exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'creation time as unix timestamp in milliseconds' })
          .exactOptional(),
        updated_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'last update time as unix timestamp in milliseconds' })
          .exactOptional(),
        user_settings: GroupUserSettingsSchema.exactOptional(),
        virtual_folders: z
          .array(VirtualFolderSchema)
          .meta({ description: 'mapping between virtual SFTPGo paths and folders' })
          .exactOptional(),
        users: z
          .array(z.string())
          .meta({ description: 'list of usernames associated with this group' })
          .exactOptional(),
        admins: z
          .array(z.string())
          .meta({ description: 'list of admins usernames associated with this group' })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  deleteGroupsName: oc
    .route({
      method: 'DELETE',
      path: '/groups/{name}',
      tags: ['groups'],
      summary: 'Delete group',
      description:
        'Deletes an existing group. A group referenced by users or admins cannot be deleted, remove the references first',
      successDescription: 'successful operation',
    })
    .input(z.object({ name: z.string() }))
    .output(ApiResponseSchema),
  getRoles: oc
    .route({
      method: 'GET',
      path: '/roles',
      tags: ['roles'],
      summary: 'Get roles',
      description: 'Returns an array with one or more roles',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.array(RoleSchema)),
  postRoles: oc
    .route({
      method: 'POST',
      path: '/roles',
      tags: ['roles'],
      summary: 'Add role',
      description: 'Adds a new role',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(RoleSchema)
    .output(RoleSchema),
  getRolesName: oc
    .route({
      method: 'GET',
      path: '/roles/{name}',
      tags: ['roles'],
      summary: 'Find roles by name',
      description: 'Returns the role with the given name if it exists.',
      successDescription: 'successful operation',
    })
    .input(z.object({ name: z.string() }))
    .output(RoleSchema),
  putRolesName: oc
    .route({
      method: 'PUT',
      path: '/roles/{name}',
      tags: ['roles'],
      summary: 'Update role',
      description: 'Updates an existing role',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        name: z.string(),
        id: z.int32().min(1).exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'creation time as unix timestamp in milliseconds' })
          .exactOptional(),
        updated_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'last update time as unix timestamp in milliseconds' })
          .exactOptional(),
        users: z
          .array(z.string())
          .meta({ description: 'list of usernames associated with this group' })
          .exactOptional(),
        admins: z
          .array(z.string())
          .meta({ description: 'list of admins usernames associated with this group' })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  deleteRolesName: oc
    .route({
      method: 'DELETE',
      path: '/roles/{name}',
      tags: ['roles'],
      summary: 'Delete role',
      description:
        'Deletes an existing role. A role referenced by users or admins cannot be deleted, remove the references first',
      successDescription: 'successful operation',
    })
    .input(z.object({ name: z.string() }))
    .output(ApiResponseSchema),
  getEventactions: oc
    .route({
      method: 'GET',
      path: '/eventactions',
      tags: ['event manager'],
      summary: 'Get event actions',
      description: 'Returns an array with one or more event actions',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.array(BaseEventActionSchema)),
  postEventactions: oc
    .route({
      method: 'POST',
      path: '/eventactions',
      tags: ['event manager'],
      summary: 'Add event action',
      description: 'Adds a new event actions',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        confidential_data: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id: z.int32().min(1).exactOptional(),
        name: z.string().meta({ description: 'unique name' }).exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        type: EventActionTypesSchema.exactOptional(),
        options: BaseEventActionOptionsSchema.exactOptional(),
        rules: z
          .array(z.string())
          .meta({ description: 'list of event rules names associated with this action' })
          .exactOptional(),
      }),
    )
    .output(BaseEventActionSchema),
  getEventactionsName: oc
    .route({
      method: 'GET',
      path: '/eventactions/{name}',
      tags: ['event manager'],
      summary: 'Find event actions by name',
      description: 'Returns the event action with the given name if it exists.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        name: z.string(),
        confidential_data: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(BaseEventActionSchema),
  putEventactionsName: oc
    .route({
      method: 'PUT',
      path: '/eventactions/{name}',
      tags: ['event manager'],
      summary: 'Update event action',
      description: 'Updates an existing event action',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        name: z.string(),
        id: z.int32().min(1).exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        type: EventActionTypesSchema.exactOptional(),
        options: BaseEventActionOptionsSchema.exactOptional(),
        rules: z
          .array(z.string())
          .meta({ description: 'list of event rules names associated with this action' })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  deleteEventactionsName: oc
    .route({
      method: 'DELETE',
      path: '/eventactions/{name}',
      tags: ['event manager'],
      summary: 'Delete event action',
      description: 'Deletes an existing event action',
      successDescription: 'successful operation',
    })
    .input(z.object({ name: z.string() }))
    .output(ApiResponseSchema),
  getEventrules: oc
    .route({
      method: 'GET',
      path: '/eventrules',
      tags: ['event manager'],
      summary: 'Get event rules',
      description: 'Returns an array with one or more event rules',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.array(EventRuleSchema)),
  postEventrules: oc
    .route({
      method: 'POST',
      path: '/eventrules',
      tags: ['event manager'],
      summary: 'Add event rule',
      description: 'Adds a new event rule',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        confidential_data: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(EventRuleSchema),
  getEventrulesName: oc
    .route({
      method: 'GET',
      path: '/eventrules/{name}',
      tags: ['event manager'],
      summary: 'Find event rules by name',
      description: 'Returns the event rule with the given name if it exists.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        name: z.string(),
        confidential_data: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(EventRuleSchema),
  putEventrulesName: oc
    .route({
      method: 'PUT',
      path: '/eventrules/{name}',
      tags: ['event manager'],
      summary: 'Update event rule',
      description: 'Updates an existing event rule',
      successDescription: 'successful operation',
    })
    .input(z.object({ name: z.string() }))
    .output(ApiResponseSchema),
  deleteEventrulesName: oc
    .route({
      method: 'DELETE',
      path: '/eventrules/{name}',
      tags: ['event manager'],
      summary: 'Delete event rule',
      description: 'Deletes an existing event rule',
      successDescription: 'successful operation',
    })
    .input(z.object({ name: z.string() }))
    .output(ApiResponseSchema),
  postEventrulesRunName: oc
    .route({
      method: 'POST',
      path: '/eventrules/run/{name}',
      tags: ['event manager'],
      summary: 'Run an on-demand event rule',
      description:
        "The rule's actions will run in background. SFTPGo will not monitor any concurrency and such. If you want to be notified at the end of the execution please add an appropriate action",
      successStatus: 202,
      successDescription: 'successful operation',
    })
    .input(z.object({ name: z.string() }))
    .output(ApiResponseSchema),
  getEventsFs: oc
    .route({
      method: 'GET',
      path: '/events/fs',
      tags: ['events'],
      summary: 'Get filesystem events',
      description:
        'Returns an array with one or more filesystem events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        end_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        actions: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(FsEventActionSchema),
            ),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        ssh_cmd: z.string().exactOptional(),
        fs_provider: FsProvidersSchema.exactOptional(),
        bucket: z.string().exactOptional(),
        endpoint: z.string().exactOptional(),
        protocols: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(EventProtocolsSchema),
            ),
          )
          .exactOptional(),
        statuses: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(FsEventStatusSchema),
            ),
          )
          .exactOptional(),
        instance_ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        from_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        csv_export: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['DESC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(FsEventSchema)),
  getEventsProvider: oc
    .route({
      method: 'GET',
      path: '/events/provider',
      tags: ['events'],
      summary: 'Get provider events',
      description:
        'Returns an array with one or more provider events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        end_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        actions: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ProviderEventActionSchema),
            ),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        object_name: z.string().exactOptional(),
        object_types: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ProviderEventObjectTypeSchema),
            ),
          )
          .exactOptional(),
        instance_ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        from_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        csv_export: z.stringbool().default(false).exactOptional(),
        omit_object_data: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['DESC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(ProviderEventSchema)),
  getEventsLogs: oc
    .route({
      method: 'GET',
      path: '/events/logs',
      tags: ['events'],
      summary: 'Get log events',
      description:
        'Returns an array with one or more log events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        end_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        events: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(LogEventTypeSchema),
            ),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        protocols: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(EventProtocolsSchema),
            ),
          )
          .exactOptional(),
        instance_ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        from_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        csv_export: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['DESC'] })
          .exactOptional(),
      }),
    )
    .output(z.array(LogEventSchema)),
  getApikeys: oc
    .route({
      method: 'GET',
      path: '/apikeys',
      tags: ['API keys'],
      summary: 'Get API keys',
      description:
        'Returns an array with one or more API keys. For security reasons hashed keys are omitted in the response',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.array(APIKeySchema)),
  postApikeys: oc
    .route({
      method: 'POST',
      path: '/apikeys',
      tags: ['API keys'],
      summary: 'Add API key',
      description: 'Adds a new API key',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(APIKeySchema)
    .output(
      z.object({
        mesage: z
          .string()
          .meta({
            examples: [
              'API key created. This is the only time the API key is visible, please save it.',
            ],
          })
          .exactOptional(),
        key: z.string().meta({ description: 'generated API key' }).exactOptional(),
      }),
    ),
  getApikeysId: oc
    .route({
      method: 'GET',
      path: '/apikeys/{id}',
      tags: ['API keys'],
      summary: 'Find API key by id',
      description:
        'Returns the API key with the given id, if it exists. For security reasons the hashed key is omitted in the response',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string() }))
    .output(APIKeySchema),
  putApikeysId: oc
    .route({
      method: 'PUT',
      path: '/apikeys/{id}',
      tags: ['API keys'],
      summary: 'Update API key',
      description:
        'Updates an existing API key. You cannot update the key itself, the creation date and the last use',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        name: z.string().meta({ description: 'User friendly key name' }).exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys',
          })
          .exactOptional(),
        scope: APIKeyScopeSchema.exactOptional(),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'creation time as unix timestamp in milliseconds' })
          .exactOptional(),
        updated_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'last update time as unix timestamp in milliseconds' })
          .exactOptional(),
        last_use_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
          })
          .exactOptional(),
        expires_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'expiration time as unix timestamp in milliseconds' })
          .exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        user: z
          .string()
          .meta({
            description:
              'username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user',
          })
          .exactOptional(),
        admin: z
          .string()
          .meta({
            description:
              'admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin',
          })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  deleteApikeysId: oc
    .route({
      method: 'DELETE',
      path: '/apikeys/{id}',
      tags: ['API keys'],
      summary: 'Delete API key',
      description: 'Deletes an existing API key',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string() }))
    .output(ApiResponseSchema),
  getAdmins: oc
    .route({
      method: 'GET',
      path: '/admins',
      tags: ['admins'],
      summary: 'Get admins',
      description:
        'Returns an array with one or more admins. For security reasons hashed passwords are omitted in the response',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.array(AdminSchema)),
  postAdmins: oc
    .route({
      method: 'POST',
      path: '/admins',
      tags: ['admins'],
      summary: 'Add admin',
      description:
        'Adds a new admin. Recovery codes and TOTP configuration cannot be set using this API: each admin must use the specific APIs',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(AdminSchema)
    .output(AdminSchema),
  getAdminsUsername: oc
    .route({
      method: 'GET',
      path: '/admins/{username}',
      tags: ['admins'],
      summary: 'Find admins by username',
      description:
        'Returns the admin with the given username, if it exists. For security reasons the hashed password is omitted in the response',
      successDescription: 'successful operation',
    })
    .input(z.object({ username: z.string() }))
    .output(AdminSchema),
  putAdminsUsername: oc
    .route({
      method: 'PUT',
      path: '/admins/{username}',
      tags: ['admins'],
      summary: 'Update admin',
      description:
        'Updates an existing admin. Recovery codes and TOTP configuration cannot be set/updated using this API: each admin must use the specific APIs. You are not allowed to update the admin impersonated using an API key',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        username: z.string(),
        id: z.int32().min(1).exactOptional(),
        status: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'optional description, for example the admin full name' })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'Admin password. For security reasons this field is omitted when you search/get admins',
          })
          .exactOptional(),
        email: z.email().exactOptional(),
        permissions: z.array(AdminPermissionsSchema).exactOptional(),
        filters: AdminFiltersSchema.exactOptional(),
        additional_info: z.string().meta({ description: 'Free form text field' }).exactOptional(),
        groups: z
          .array(AdminGroupMappingSchema)
          .meta({
            description:
              'Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.',
          })
          .exactOptional(),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0',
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
        role: z
          .string()
          .meta({
            description:
              'If set the admin can only administer users with the same role. Role admins cannot have the "*" permission',
          })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  deleteAdminsUsername: oc
    .route({
      method: 'DELETE',
      path: '/admins/{username}',
      tags: ['admins'],
      summary: 'Delete admin',
      description: 'Deletes an existing admin',
      successDescription: 'successful operation',
    })
    .input(z.object({ username: z.string() }))
    .output(ApiResponseSchema),
  putAdminsUsername2faDisable: oc
    .route({
      method: 'PUT',
      path: '/admins/{username}/2fa/disable',
      tags: ['admins'],
      summary: 'Disable second factor authentication',
      description:
        'Disables second factor authentication for the given admin. This API must be used if the admin loses access to their second factor auth device and has no recovery codes',
      successDescription: 'successful operation',
    })
    .input(z.object({ username: z.string() }))
    .output(ApiResponseSchema),
  postAdminsUsernameForgotPassword: oc
    .route({
      method: 'POST',
      path: '/admins/{username}/forgot-password',
      tags: ['admins'],
      summary: 'Send a password reset code by email',
      description:
        'You must set up an SMTP server. SFTPGo will send a code via email to reset the password if the specified admin exists and has a valid email address. Requests that do not meet these conditions are silently ignored (a success response will be returned) to avoid disclosing existing admins',
      successDescription: 'successful operation',
    })
    .input(z.object({ username: z.string() }))
    .output(ApiResponseSchema),
  postAdminsUsernameResetPassword: oc
    .route({
      method: 'POST',
      path: '/admins/{username}/reset-password',
      tags: ['admins'],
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
    .output(ApiResponseSchema),
  getUsers: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.array(UserSchema)),
  postUsers: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(UserSchema),
  getUsersUsername: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(UserSchema),
  putUsersUsername: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(ApiResponseSchema),
  deleteUsersUsername: oc
    .route({
      method: 'DELETE',
      path: '/users/{username}',
      tags: ['users'],
      summary: 'Delete user',
      description: 'Deletes an existing user',
      successDescription: 'successful operation',
    })
    .input(z.object({ username: z.string() }))
    .output(ApiResponseSchema),
  putUsersUsername2faDisable: oc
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
    .output(ApiResponseSchema),
  postUsersUsernameForgotPassword: oc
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
    .output(ApiResponseSchema),
  postUsersUsernameResetPassword: oc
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
    .output(ApiResponseSchema),
  getStatus: oc
    .route({
      method: 'GET',
      path: '/status',
      tags: ['maintenance'],
      summary: 'Get status',
      description: 'Retrieves the status of the active services',
      successDescription: 'successful operation',
    })
    .output(ServicesStatusSchema),
  getDumpdata: oc
    .route({
      method: 'GET',
      path: '/dumpdata',
      tags: ['maintenance'],
      summary: 'Dump data',
      description:
        'Backups data as data provider independent JSON. The backup can be saved in a local file on the server, to avoid exposing sensitive data over the network, or returned as response body. The output of dumpdata can be used as input for loaddata',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        'output-file': z.string().exactOptional(),
        'output-data': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        indent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        scopes: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(DumpDataScopesSchema),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.xor([ApiResponseSchema, BackupDataSchema])),
  getLoaddata: oc
    .route({
      method: 'GET',
      path: '/loaddata',
      tags: ['maintenance'],
      summary: 'Load data from path',
      description:
        'Restores SFTPGo data from a JSON backup file on the server. Objects will be restored one by one and the restore is stopped if a object cannot be added or updated, so it could happen a partial restore',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        'scan-quota': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2)]),
          )
          .exactOptional(),
        mode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2)]),
          )
          .exactOptional(),
        'input-file': z.string(),
      }),
    )
    .output(ApiResponseSchema),
  postLoaddata: oc
    .route({
      method: 'POST',
      path: '/loaddata',
      tags: ['maintenance'],
      summary: 'Load data',
      description:
        'Restores SFTPGo data from a JSON backup. Objects will be restored one by one and the restore is stopped if a object cannot be added or updated, so it could happen a partial restore',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        'scan-quota': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2)]),
          )
          .exactOptional(),
        mode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2)]),
          )
          .exactOptional(),
        users: z.array(UserSchema).exactOptional(),
        folders: z.array(BaseVirtualFolderSchema).exactOptional(),
        groups: z.array(GroupSchema).exactOptional(),
        admins: z.array(AdminSchema).exactOptional(),
        api_keys: z.array(APIKeySchema).exactOptional(),
        shares: z.array(ShareSchema).exactOptional(),
        event_actions: z.array(EventActionSchema).exactOptional(),
        event_rules: z.array(EventRuleSchema).exactOptional(),
        roles: z.array(RoleSchema).exactOptional(),
        version: z.int().exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  putUserChangepwd: oc
    .route({
      method: 'PUT',
      path: '/user/changepwd',
      tags: ['user APIs'],
      summary: 'Change user password',
      description: 'Changes the password for the logged in user',
      successDescription: 'successful operation',
    })
    .input(PwdChangeSchema)
    .output(ApiResponseSchema),
  getUserProfile: oc
    .route({
      method: 'GET',
      path: '/user/profile',
      tags: ['user APIs'],
      summary: 'Get user profile',
      description: 'Returns the profile for the logged in user',
      successDescription: 'successful operation',
    })
    .output(UserProfileSchema),
  putUserProfile: oc
    .route({
      method: 'PUT',
      path: '/user/profile',
      tags: ['user APIs'],
      summary: 'Update user profile',
      description: 'Allows to update the profile for the logged in user',
      successDescription: 'successful operation',
    })
    .input(UserProfileSchema)
    .output(ApiResponseSchema),
  getUser2faRecoverycodes: oc
    .route({
      method: 'GET',
      path: '/user/2fa/recoverycodes',
      tags: ['user APIs'],
      summary: 'Get recovery codes',
      description:
        'Returns the recovery codes for the logged in user. Recovery codes can be used if the user loses access to their second factor auth device. Recovery codes are returned unencrypted',
      successDescription: 'successful operation',
    })
    .output(z.array(RecoveryCodeSchema)),
  postUser2faRecoverycodes: oc
    .route({
      method: 'POST',
      path: '/user/2fa/recoverycodes',
      tags: ['user APIs'],
      summary: 'Generate recovery codes',
      description:
        'Generates new recovery codes for the logged in user. Generating new recovery codes you automatically invalidate old ones',
      successDescription: 'successful operation',
    })
    .output(z.array(z.string())),
  getUserTotpConfigs: oc
    .route({
      method: 'GET',
      path: '/user/totp/configs',
      tags: ['user APIs'],
      summary: 'Get available TOTP configuration',
      description: 'Returns the available TOTP configurations for the logged in user',
      successDescription: 'successful operation',
    })
    .output(z.array(TOTPConfigSchema)),
  postUserTotpGenerate: oc
    .route({
      method: 'POST',
      path: '/user/totp/generate',
      tags: ['user APIs'],
      summary: 'Generate a new TOTP secret',
      description:
        'Generates a new TOTP secret, including the QR code as png, using the specified configuration for the logged in user',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        config_name: z
          .string()
          .meta({ description: 'name of the configuration to use to generate the secret' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        config_name: z.string().exactOptional(),
        issuer: z.string().exactOptional(),
        secret: z.string().exactOptional(),
        qr_code: z.string().meta({ description: 'QR code png encoded as BASE64' }).exactOptional(),
      }),
    ),
  postUserTotpValidate: oc
    .route({
      method: 'POST',
      path: '/user/totp/validate',
      tags: ['user APIs'],
      summary: 'Validate a one time authentication code',
      description:
        'Checks if the given authentication code can be validated using the specified secret and config name',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        config_name: z
          .string()
          .meta({ description: 'name of the configuration to use to validate the passcode' })
          .exactOptional(),
        passcode: z.string().meta({ description: 'passcode to validate' }).exactOptional(),
        secret: z
          .string()
          .meta({ description: 'secret to use to validate the passcode' })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  postUserTotpSave: oc
    .route({
      method: 'POST',
      path: '/user/totp/save',
      tags: ['user APIs'],
      summary: 'Save a TOTP config',
      description: 'Saves the specified TOTP config for the logged in user',
      successDescription: 'successful operation',
    })
    .input(UserTOTPConfigSchema)
    .output(ApiResponseSchema),
  getUserShares: oc
    .route({
      method: 'GET',
      path: '/user/shares',
      tags: ['user APIs'],
      summary: 'List user shares',
      description: 'Returns the share for the logged in user',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.array(ShareSchema)),
  postUserShares: oc
    .route({
      method: 'POST',
      path: '/user/shares',
      tags: ['user APIs'],
      summary: 'Add a share',
      description: 'Adds a new share. The share id will be auto-generated',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(ShareSchema)
    .output(ApiResponseSchema),
  getUserSharesId: oc
    .route({
      method: 'GET',
      path: '/user/shares/{id}',
      tags: ['user APIs'],
      summary: 'Get share by id',
      description: 'Returns a share by id for the logged in user',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string() }))
    .output(ShareSchema),
  putUserSharesId: oc
    .route({
      method: 'PUT',
      path: '/user/shares/{id}',
      tags: ['user APIs'],
      summary: 'Update share',
      description: 'Updates an existing share belonging to the logged in user',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        name: z.string().exactOptional(),
        description: z.string().meta({ description: 'optional description' }).exactOptional(),
        scope: ShareScopeSchema.exactOptional(),
        paths: z
          .array(z.string())
          .meta({
            description:
              'paths to files or directories, for share scope write this array must contain exactly one directory. Paths will not be validated on save so you can also create them after creating the share',
            examples: [['/dir1', '/dir2/file.txt', '/dir3/subdir']],
          })
          .exactOptional(),
        username: z.string().exactOptional(),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'creation time as unix timestamp in milliseconds' })
          .exactOptional(),
        updated_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'last update time as unix timestamp in milliseconds' })
          .exactOptional(),
        last_use_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'last use time as unix timestamp in milliseconds' })
          .exactOptional(),
        expires_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'optional share expiration, as unix timestamp in milliseconds. 0 means no expiration',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'optional password to protect the share. The special value "[**redacted**]" means that a password has been set, you can use this value if you want to preserve the current password when you update a share',
          })
          .exactOptional(),
        max_tokens: z
          .int()
          .meta({ description: 'maximum allowed access tokens. 0 means no limit' })
          .exactOptional(),
        used_tokens: z.int().exactOptional(),
        allow_from: z
          .array(z.string())
          .meta({
            description:
              'Limit the share availability to these IP/Mask. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32". An empty list means no restrictions',
            examples: [['192.0.2.0/24', '2001:db8::/32']],
          })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  deleteUserSharesId: oc
    .route({
      method: 'DELETE',
      path: '/user/shares/{id}',
      tags: ['user APIs'],
      summary: 'Delete share',
      description: 'Deletes an existing share belonging to the logged in user',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string() }))
    .output(ApiResponseSchema),
  postUserFileActionsCopy: oc
    .route({
      method: 'POST',
      path: '/user/file-actions/copy',
      tags: ['user APIs'],
      summary: 'Copy a file or a directory',
      successDescription: 'successful operation',
    })
    .input(z.object({ path: z.string(), target: z.string() }))
    .output(ApiResponseSchema),
  postUserFileActionsMove: oc
    .route({
      method: 'POST',
      path: '/user/file-actions/move',
      tags: ['user APIs'],
      summary: 'Move (rename) a file or a directory',
      successDescription: 'successful operation',
    })
    .input(z.object({ path: z.string(), target: z.string() }))
    .output(ApiResponseSchema),
  getUserDirs: oc
    .route({
      method: 'GET',
      path: '/user/dirs',
      tags: ['user APIs'],
      summary: 'Read directory contents',
      description: 'Returns the contents of the specified directory for the logged in user',
      successDescription: 'successful operation',
    })
    .input(z.object({ path: z.string().exactOptional() }))
    .output(z.array(DirEntrySchema)),
  postUserDirs: oc
    .route({
      method: 'POST',
      path: '/user/dirs',
      tags: ['user APIs'],
      summary: 'Create a directory',
      description: 'Create a directory for the logged in user',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(z.object({ path: z.string(), mkdir_parents: z.stringbool().exactOptional() }))
    .output(ApiResponseSchema),
  deleteUserDirs: oc
    .route({
      method: 'DELETE',
      path: '/user/dirs',
      tags: ['user APIs'],
      summary: 'Delete a directory',
      description: 'Delete a directory and any children it contains for the logged in user',
      successDescription: 'successful operation',
    })
    .input(z.object({ path: z.string() }))
    .output(ApiResponseSchema),
  patchUserDirs: oc
    .route({
      method: 'PATCH',
      path: '/user/dirs',
      tags: ['user APIs'],
      summary: 'Rename a directory. Deprecated, use "file-actions/move"',
      description:
        'Rename a directory for the logged in user. The rename is allowed for empty directory or for non empty local directories, with no virtual folders inside',
      deprecated: true,
      successDescription: 'successful operation',
    })
    .input(z.object({ path: z.string(), target: z.string() }))
    .output(ApiResponseSchema),
  getUserFiles: oc
    .route({
      method: 'GET',
      path: '/user/files',
      tags: ['user APIs'],
      summary: 'Download a single file',
      description: 'Returns the file contents as response body',
      successDescription: 'successful operation',
    })
    .input(z.object({ path: z.string() })),
  postUserFiles: oc
    .route({
      method: 'POST',
      path: '/user/files',
      tags: ['user APIs'],
      summary: 'Upload files',
      description: 'Upload one or more files for the logged in user',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      z.object({ path: z.string().exactOptional(), mkdir_parents: z.stringbool().exactOptional() }),
    )
    .output(ApiResponseSchema),
  deleteUserFiles: oc
    .route({
      method: 'DELETE',
      path: '/user/files',
      tags: ['user APIs'],
      summary: 'Delete a file',
      description: 'Delete a file for the logged in user.',
      successDescription: 'successful operation',
    })
    .input(z.object({ path: z.string() }))
    .output(ApiResponseSchema),
  patchUserFiles: oc
    .route({
      method: 'PATCH',
      path: '/user/files',
      tags: ['user APIs'],
      summary: 'Rename a file',
      description: 'Rename a file for the logged in user. Deprecated, use "file-actions/move"',
      deprecated: true,
      successDescription: 'successful operation',
    })
    .input(z.object({ path: z.string(), target: z.string() }))
    .output(ApiResponseSchema),
  postUserFilesUpload: oc
    .route({
      method: 'POST',
      path: '/user/files/upload',
      tags: ['user APIs'],
      summary: 'Upload a single file',
      description:
        'Upload a single file for the logged in user to an existing directory. This API does not use multipart/form-data and so no temporary files are created server side but only a single file can be uploaded as POST body',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(z.object({ path: z.string(), mkdir_parents: z.stringbool().exactOptional() }))
    .output(ApiResponseSchema),
  patchUserFilesMetadata: oc
    .route({
      method: 'PATCH',
      path: '/user/files/metadata',
      tags: ['user APIs'],
      summary: 'Set metadata for a file/directory',
      description: 'Set supported metadata attributes for the specified file or directory',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        path: z.string(),
        modification_time: z
          .int()
          .meta({ description: 'File modification time as unix timestamp in milliseconds' })
          .exactOptional(),
      }),
    )
    .output(ApiResponseSchema),
  postUserStreamzip: oc
    .route({
      method: 'POST',
      path: '/user/streamzip',
      tags: ['user APIs'],
      summary: 'Download multiple files and folders as a single zip file',
      description:
        'A zip file, containing the specified files and folders, will be generated on the fly and returned as response body. Only folders and regular files will be included in the zip',
      successDescription: 'successful operation',
    })
    .input(z.array(z.string().meta({ description: 'Absolute file or folder path' }))),
}

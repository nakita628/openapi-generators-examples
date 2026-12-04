import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApiResponseSchema,
  DirEntrySchema,
  PwdChangeSchema,
  RecoveryCodeSchema,
  ShareSchema,
  ShareScopeSchema,
  TOTPConfigSchema,
  TokenSchema,
  UserProfileSchema,
  UserTOTPConfigSchema,
} from '../components'

export const getUserToken = os
  .route({
    method: 'GET',
    path: '/user/token',
    tags: ['token'],
    summary: 'Get a new user access token',
    description: 'Returns an access token and its expiration',
    successDescription: 'successful operation',
  })
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserLogout = os
  .route({
    method: 'GET',
    path: '/user/logout',
    tags: ['token'],
    summary: 'Invalidate a user access token',
    description: 'Allows to invalidate a client token before its expiration',
    successDescription: 'successful operation',
  })
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserChangepwd = os
  .route({
    method: 'PUT',
    path: '/user/changepwd',
    tags: ['user APIs'],
    summary: 'Change user password',
    description: 'Changes the password for the logged in user',
    successDescription: 'successful operation',
  })
  .input(PwdChangeSchema)
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserProfile = os
  .route({
    method: 'GET',
    path: '/user/profile',
    tags: ['user APIs'],
    summary: 'Get user profile',
    description: 'Returns the profile for the logged in user',
    successDescription: 'successful operation',
  })
  .output(UserProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserProfile = os
  .route({
    method: 'PUT',
    path: '/user/profile',
    tags: ['user APIs'],
    summary: 'Update user profile',
    description: 'Allows to update the profile for the logged in user',
    successDescription: 'successful operation',
  })
  .input(UserProfileSchema)
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUser2faRecoverycodes = os
  .route({
    method: 'GET',
    path: '/user/2fa/recoverycodes',
    tags: ['user APIs'],
    summary: 'Get recovery codes',
    description:
      'Returns the recovery codes for the logged in user. Recovery codes can be used if the user loses access to their second factor auth device. Recovery codes are returned unencrypted',
    successDescription: 'successful operation',
  })
  .output(v.array(RecoveryCodeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUser2faRecoverycodes = os
  .route({
    method: 'POST',
    path: '/user/2fa/recoverycodes',
    tags: ['user APIs'],
    summary: 'Generate recovery codes',
    description:
      'Generates new recovery codes for the logged in user. Generating new recovery codes you automatically invalidate old ones',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserTotpConfigs = os
  .route({
    method: 'GET',
    path: '/user/totp/configs',
    tags: ['user APIs'],
    summary: 'Get available TOTP configuration',
    description: 'Returns the available TOTP configurations for the logged in user',
    successDescription: 'successful operation',
  })
  .output(v.array(TOTPConfigSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserTotpGenerate = os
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
    v.partial(
      v.object({
        config_name: v.pipe(
          v.string(),
          v.description('name of the configuration to use to generate the secret'),
        ),
      }),
    ),
  )
  .output(
    v.partial(
      v.object({
        config_name: v.string(),
        issuer: v.string(),
        secret: v.string(),
        qr_code: v.pipe(v.string(), v.description('QR code png encoded as BASE64')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserTotpValidate = os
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
    v.partial(
      v.object({
        config_name: v.pipe(
          v.string(),
          v.description('name of the configuration to use to validate the passcode'),
        ),
        passcode: v.pipe(v.string(), v.description('passcode to validate')),
        secret: v.pipe(v.string(), v.description('secret to use to validate the passcode')),
      }),
    ),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserTotpSave = os
  .route({
    method: 'POST',
    path: '/user/totp/save',
    tags: ['user APIs'],
    summary: 'Save a TOTP config',
    description: 'Saves the specified TOTP config for the logged in user',
    successDescription: 'successful operation',
  })
  .input(UserTOTPConfigSchema)
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserShares = os
  .route({
    method: 'GET',
    path: '/user/shares',
    tags: ['user APIs'],
    summary: 'List user shares',
    description: 'Returns the share for the logged in user',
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
  .output(v.array(ShareSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserShares = os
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
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserSharesId = os
  .route({
    method: 'GET',
    path: '/user/shares/{id}',
    tags: ['user APIs'],
    summary: 'Get share by id',
    description: 'Returns a share by id for the logged in user',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.string() }))
  .output(ShareSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserSharesId = os
  .route({
    method: 'PUT',
    path: '/user/shares/{id}',
    tags: ['user APIs'],
    summary: 'Update share',
    description: 'Updates an existing share belonging to the logged in user',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      name: v.optional(v.string()),
      description: v.optional(v.pipe(v.string(), v.description('optional description'))),
      scope: v.optional(ShareScopeSchema),
      paths: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'paths to files or directories, for share scope write this array must contain exactly one directory. Paths will not be validated on save so you can also create them after creating the share',
          ),
          v.metadata({ examples: [['/dir1', '/dir2/file.txt', '/dir3/subdir']] }),
        ),
      ),
      username: v.optional(v.string()),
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
          v.description('creation time as unix timestamp in milliseconds'),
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
      last_use_at: v.optional(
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
          v.description('last use time as unix timestamp in milliseconds'),
        ),
      ),
      expires_at: v.optional(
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
            'optional share expiration, as unix timestamp in milliseconds. 0 means no expiration',
          ),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'optional password to protect the share. The special value "[**redacted**]" means that a password has been set, you can use this value if you want to preserve the current password when you update a share',
          ),
        ),
      ),
      max_tokens: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('maximum allowed access tokens. 0 means no limit'),
        ),
      ),
      used_tokens: v.optional(v.pipe(v.number(), v.integer())),
      allow_from: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Limit the share availability to these IP/Mask. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32". An empty list means no restrictions',
          ),
          v.metadata({ examples: [['192.0.2.0/24', '2001:db8::/32']] }),
        ),
      ),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserSharesId = os
  .route({
    method: 'DELETE',
    path: '/user/shares/{id}',
    tags: ['user APIs'],
    summary: 'Delete share',
    description: 'Deletes an existing share belonging to the logged in user',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserFileActionsCopy = os
  .route({
    method: 'POST',
    path: '/user/file-actions/copy',
    tags: ['user APIs'],
    summary: 'Copy a file or a directory',
    successDescription: 'successful operation',
  })
  .input(v.object({ path: v.string(), target: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserFileActionsMove = os
  .route({
    method: 'POST',
    path: '/user/file-actions/move',
    tags: ['user APIs'],
    summary: 'Move (rename) a file or a directory',
    successDescription: 'successful operation',
  })
  .input(v.object({ path: v.string(), target: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserDirs = os
  .route({
    method: 'GET',
    path: '/user/dirs',
    tags: ['user APIs'],
    summary: 'Read directory contents',
    description: 'Returns the contents of the specified directory for the logged in user',
    successDescription: 'successful operation',
  })
  .input(v.object({ path: v.optional(v.string()) }))
  .output(v.array(DirEntrySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserDirs = os
  .route({
    method: 'POST',
    path: '/user/dirs',
    tags: ['user APIs'],
    summary: 'Create a directory',
    description: 'Create a directory for the logged in user',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      path: v.string(),
      mkdir_parents: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserDirs = os
  .route({
    method: 'DELETE',
    path: '/user/dirs',
    tags: ['user APIs'],
    summary: 'Delete a directory',
    description: 'Delete a directory and any children it contains for the logged in user',
    successDescription: 'successful operation',
  })
  .input(v.object({ path: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserDirs = os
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
  .input(v.object({ path: v.string(), target: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserFiles = os
  .route({
    method: 'GET',
    path: '/user/files',
    tags: ['user APIs'],
    summary: 'Download a single file',
    description: 'Returns the file contents as response body',
    successDescription: 'successful operation',
  })
  .input(v.object({ path: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserFiles = os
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
    v.object({
      path: v.optional(v.string()),
      mkdir_parents: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserFiles = os
  .route({
    method: 'DELETE',
    path: '/user/files',
    tags: ['user APIs'],
    summary: 'Delete a file',
    description: 'Delete a file for the logged in user.',
    successDescription: 'successful operation',
  })
  .input(v.object({ path: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserFiles = os
  .route({
    method: 'PATCH',
    path: '/user/files',
    tags: ['user APIs'],
    summary: 'Rename a file',
    description: 'Rename a file for the logged in user. Deprecated, use "file-actions/move"',
    deprecated: true,
    successDescription: 'successful operation',
  })
  .input(v.object({ path: v.string(), target: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserFilesUpload = os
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
  .input(
    v.object({
      path: v.string(),
      mkdir_parents: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserFilesMetadata = os
  .route({
    method: 'PATCH',
    path: '/user/files/metadata',
    tags: ['user APIs'],
    summary: 'Set metadata for a file/directory',
    description: 'Set supported metadata attributes for the specified file or directory',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      path: v.string(),
      modification_time: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('File modification time as unix timestamp in milliseconds'),
        ),
      ),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserStreamzip = os
  .route({
    method: 'POST',
    path: '/user/streamzip',
    tags: ['user APIs'],
    summary: 'Download multiple files and folders as a single zip file',
    description:
      'A zip file, containing the specified files and folders, will be generated on the fly and returned as response body. Only folders and regular files will be included in the zip',
    successDescription: 'successful operation',
  })
  .input(v.array(v.pipe(v.string(), v.description('Absolute file or folder path'))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

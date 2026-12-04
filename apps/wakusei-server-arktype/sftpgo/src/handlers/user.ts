import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(RecoveryCodeSchema).array())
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
  .output(type('string[]'))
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
  .output(type(TOTPConfigSchema).array())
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
    type({
      'config_name?': type('string').describe(
        'name of the configuration to use to generate the secret',
      ),
    }),
  )
  .output(
    type({
      'config_name?': 'string',
      'issuer?': 'string',
      'secret?': 'string',
      'qr_code?': type('string').describe('QR code png encoded as BASE64'),
    }),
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
    type({
      'config_name?': type('string').describe(
        'name of the configuration to use to validate the passcode',
      ),
      'passcode?': type('string').describe('passcode to validate'),
      'secret?': type('string').describe('secret to use to validate the passcode'),
    }),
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
  .output(type(ShareSchema).array())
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'name?': type('string'),
      'description?': type('string').describe('optional description'),
      'scope?': ShareScopeSchema,
      'paths?': type('string[]').describe(
        'paths to files or directories, for share scope write this array must contain exactly one directory. Paths will not be validated on save so you can also create them after creating the share',
      ),
      'username?': type('string'),
      'created_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('creation time as unix timestamp in milliseconds'),
      'updated_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('last update time as unix timestamp in milliseconds'),
      'last_use_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('last use time as unix timestamp in milliseconds'),
      'expires_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'optional share expiration, as unix timestamp in milliseconds. 0 means no expiration',
        ),
      'password?': type('string').describe(
        'optional password to protect the share. The special value "[**redacted**]" means that a password has been set, you can use this value if you want to preserve the current password when you update a share',
      ),
      'max_tokens?': type('number.integer').describe(
        'maximum allowed access tokens. 0 means no limit',
      ),
      'used_tokens?': type('number.integer'),
      'allow_from?': type('string[]').describe(
        'Limit the share availability to these IP/Mask. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32". An empty list means no restrictions',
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
  .input(type({ id: type('string') }))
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
  .input(type({ path: type('string'), target: type('string') }))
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
  .input(type({ path: type('string'), target: type('string') }))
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
  .input(type({ 'path?': type('string') }))
  .output(type(DirEntrySchema).array())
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
    type({
      path: type('string'),
      'mkdir_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ path: type('string') }))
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
  .input(type({ path: type('string'), target: type('string') }))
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
  .input(type({ path: type('string') }))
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
    type({
      'path?': type('string'),
      'mkdir_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ path: type('string') }))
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
  .input(type({ path: type('string'), target: type('string') }))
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
    type({
      path: type('string'),
      'mkdir_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      path: type('string'),
      'modification_time?': type('number.integer').describe(
        'File modification time as unix timestamp in milliseconds',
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
  .input(type(type('string').describe('Absolute file or folder path')).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

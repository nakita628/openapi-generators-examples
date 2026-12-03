import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AdminGetConfigAdminSchema,
  AdminGetConfigPublicSchema,
  AdminUpdateConfigRequestSchema,
  ShareFolderLinksMapSchema,
  ShareLinksMapSchema,
  SimpleSuccessSchema,
} from '../components'

export const getApiAdminAclGetGrantsPhp = os
  .route({
    method: 'GET',
    path: '/api/admin/acl/getGrants.php',
    tags: ['Admin'],
    summary: 'Get ACL grants for a user',
    description: 'Returns explicit and inherited folder grants for a user.',
    successDescription: 'Grants map',
  })
  .input(type({ user: type('string'), 'sourceId?': type('string') }))
  .output(type({ 'grants?': type({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminAclSaveGrantsPhp = os
  .route({
    method: 'POST',
    path: '/api/admin/acl/saveGrants.php',
    tags: ['Admin'],
    summary: 'Save ACL grants',
    description: 'Saves per-folder ACL grants for one user or a batch of users.',
    successDescription: 'Save result (model-defined JSON)',
  })
  .input(
    type(
      type({
        user: 'string',
        'sourceId?': 'string',
        grants: type({}).describe('Map of folder -> capabilities'),
      }),
    ).or(
      type({
        'sourceId?': 'string',
        changes: type(type({ user: 'string', grants: type({}) })).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminAddUserPhp = os
  .route({
    method: 'POST',
    path: '/api/admin/addUser.php',
    tags: ['Users'],
    summary: 'Add a new user',
    description:
      'Adds a new user to the system. In setup mode (setup=1 with no users), auth/CSRF is not required and the new user is automatically made admin.',
    successDescription: 'User added successfully',
  })
  .input(
    type({
      'setup?': type('string'),
      username: type('string'),
      password: type('string'),
      'isAdmin?': type('boolean'),
    }),
  )
  .output(type({ 'success?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminChangeUserPasswordPhp = os
  .route({
    method: 'POST',
    path: '/api/admin/changeUserPassword.php',
    tags: ['Admin'],
    summary: 'Admin reset user password',
    description: "Resets a user's password (admin only).",
    successDescription: 'Password updated',
  })
  .input(type({ username: 'string', newPassword: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminClamavTestPhp = os
  .route({
    method: 'POST',
    path: '/api/admin/clamavTest.php',
    tags: ['Admin'],
    summary: 'Run ClamAV connectivity test',
    description: 'Runs a test scan of a temporary file and returns engine info.',
    successDescription: 'Test result',
  })
  .output(
    type({
      'success?': 'boolean',
      'command?': 'string',
      'engine?': 'string | null',
      'details?': 'string',
      'error?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminDiskUsageDeleteSnapshotPhp = os
  .route({
    method: 'POST',
    path: '/api/admin/diskUsageDeleteSnapshot.php',
    tags: ['Admin'],
    summary: 'Delete disk usage snapshot',
    description: 'Deletes the cached disk usage snapshot file.',
    successDescription: 'Snapshot deleted',
  })
  .input(type({ 'sourceId?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminDiskUsageSummaryPhp = os
  .route({
    method: 'GET',
    path: '/api/admin/diskUsageSummary.php',
    tags: ['Admin'],
    summary: 'Get disk usage snapshot summary',
    description: 'Returns snapshot summary and optional scan log tail.',
    successDescription: 'Summary payload',
  })
  .input(
    type({
      'topFolders?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'topFiles?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'sourceId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminDiskUsageTriggerScanPhp = os
  .route({
    method: 'POST',
    path: '/api/admin/diskUsageTriggerScan.php',
    tags: ['Admin'],
    summary: 'Trigger disk usage scan',
    description: 'Starts a background disk usage scan to build a new snapshot.',
    successDescription: 'Scan started',
  })
  .input(type({ 'sourceId?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminDownloadProBundlePhp = os
  .route({
    method: 'POST',
    path: '/api/admin/downloadProBundle.php',
    tags: ['Admin'],
    summary: 'Download and install latest Pro bundle',
    description: 'Downloads the latest FileRise Pro bundle from filerise.net and installs it.',
    successDescription: 'Install result',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminGetConfigPhp = os
  .route({
    method: 'GET',
    path: '/api/admin/getConfig.php',
    tags: ['Admin'],
    summary: 'Get UI configuration',
    description:
      'Returns a public subset for everyone; authenticated admins receive additional loginOptions fields.',
    successDescription: 'Configuration loaded',
  })
  .output(type(AdminGetConfigPublicSchema).or(AdminGetConfigAdminSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminGetUsersPhp = os
  .route({
    method: 'GET',
    path: '/api/admin/getUsers.php',
    tags: ['Users'],
    summary: 'Retrieve a list of users',
    description: 'Returns a JSON array of users. Only available to authenticated admin users.',
    successDescription: 'Successful response with an array of users',
  })
  .output(type(type({ 'username?': 'string', 'role?': 'string' })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminInstallProBundlePhp = os
  .route({
    method: 'POST',
    path: '/api/admin/installProBundle.php',
    tags: ['Admin'],
    summary: 'Install Pro bundle',
    description: 'Uploads and installs a FileRise Pro bundle zip.',
    successDescription: 'Install result',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminOidcDebugInfoPhp = os
  .route({
    method: 'GET',
    path: '/api/admin/oidcDebugInfo.php',
    tags: ['Admin'],
    summary: 'Get OIDC debug info',
    description: 'Returns OIDC diagnostics for admins.',
    successDescription: 'Debug info',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminOidcTestPhp = os
  .route({
    method: 'POST',
    path: '/api/admin/oidcTest.php',
    tags: ['Admin'],
    summary: 'Test OIDC discovery',
    description: 'Fetches the discovery document for a provider URL.',
    successDescription: 'Discovery result',
  })
  .input(type({ 'providerUrl?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminReadMetadataPhp = os
  .route({
    method: 'GET',
    path: '/api/admin/readMetadata.php',
    tags: ['Admin'],
    summary: 'Read share metadata JSON',
    description: 'Admin-only: returns the cleaned metadata for file or folder share links.',
  })
  .input(type({ file: type("'share_links.json' | 'share_folder_links.json'") }))
  .output(type(ShareLinksMapSchema).or(ShareFolderLinksMapSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAdminRemoveUserPhp = os
  .route({
    method: 'DELETE',
    path: '/api/admin/removeUser.php',
    tags: ['Users'],
    summary: 'Remove a user',
    description:
      'Removes the specified user from the system. Cannot remove the currently logged-in user. Accepts DELETE or POST.',
    successDescription: 'User removed successfully',
  })
  .input(type({ username: 'string' }))
  .output(type({ 'success?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminResumableCleanupPhp = os
  .route({
    method: 'POST',
    path: '/api/admin/resumableCleanup.php',
    tags: ['Admin'],
    summary: 'Run resumable upload cleanup sweep',
    description: 'Deletes expired resumable upload temp folders using the configured TTL.',
    successDescription: 'Cleanup results',
  })
  .input(
    type({
      'all?': type('boolean').describe('Sweep all sources when supported'),
      'purgeAll?': type('boolean').describe('Remove all resumable temp folders, ignoring TTL'),
      'sourceId?': type('string').describe('Optional source id to sweep'),
    }),
  )
  .output(
    type({
      'success?': 'boolean',
      'checked?': 'number.integer',
      'removed?': 'number.integer',
      'remaining?': 'number.integer',
      'sources?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminSetEncryptionKeyPhp = os
  .route({
    method: 'POST',
    path: '/api/admin/setEncryptionKey.php',
    tags: ['Admin'],
    summary: 'Configure encryption master key',
    description: 'Generates or clears the encryption master key file.',
    successDescription: 'Operation result',
  })
  .input(type({ action: "'generate' | 'clear'", 'force?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAdminSetLicensePhp = os
  .route({
    method: 'POST',
    path: '/api/admin/setLicense.php',
    tags: ['Admin'],
    summary: 'Set Pro license key',
    description: 'Stores the FileRise Pro license key.',
    successDescription: 'License stored',
  })
  .input(type({ license: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAdminUpdateConfigPhp = os
  .route({
    method: 'PUT',
    path: '/api/admin/updateConfig.php',
    tags: ['Admin'],
    summary: 'Update admin configuration',
    description:
      'Merges the provided settings into the on-disk configuration and persists them. Requires an authenticated admin session and a valid CSRF token. When OIDC is enabled (disableOIDCLogin=false), `providerUrl`, `redirectUri`, and `clientId` are required and must be HTTPS (HTTP allowed only for localhost).',
    successDescription: 'Configuration updated',
  })
  .input(AdminUpdateConfigRequestSchema)
  .output(SimpleSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAdminUpdateUserPermissionsPhp = os
  .route({
    method: 'PUT',
    path: '/api/admin/updateUserPermissions.php',
    tags: ['Users'],
    summary: 'Update user permissions',
    description:
      'Updates permissions for users. Only available to authenticated admin users. Accepts PUT or POST.',
    successDescription: 'User permissions updated successfully',
  })
  .input(
    type({
      permissions: type(
        type({
          'username?': 'string',
          'folderOnly?': 'boolean',
          'readOnly?': 'boolean',
          'disableUpload?': 'boolean',
        }),
      ).array(),
    }),
  )
  .output(type({ 'success?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminVirusLogPhp = os
  .route({
    method: 'GET',
    path: '/api/admin/virusLog.php',
    tags: ['Admin'],
    summary: 'Fetch virus detections log',
    description: 'Returns virus detections as JSON or CSV (Pro only).',
    successDescription: 'Log entries or CSV',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'format?': type("'json' | 'csv'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthAuthPhp = os
  .route({
    method: 'POST',
    path: '/api/auth/auth.php',
    tags: ['Auth'],
    summary: 'Authenticate user',
    description:
      'Handles user authentication via OIDC or form-based credentials. For OIDC flows, processes callbacks; otherwise, performs standard authentication with optional TOTP verification.',
    successDescription: 'Login successful; returns user info and status',
  })
  .input(
    type({
      username: 'string',
      password: 'string',
      'remember_me?': 'boolean',
      'totp_code?': 'string',
    }),
  )
  .output(
    type({
      'status?': 'string',
      'success?': 'string',
      'username?': 'string',
      'isAdmin?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAuthCheckAuthPhp = os
  .route({
    method: 'GET',
    path: '/api/auth/checkAuth.php',
    tags: ['Auth'],
    summary: 'Check authentication status',
    successDescription: 'Authenticated status or setup flag',
  })
  .output(
    type(
      type({
        'authenticated?': 'boolean',
        'isAdmin?': 'boolean',
        'totp_enabled?': 'boolean',
        'username?': 'string',
        'folderOnly?': 'boolean',
      }),
    ).or(type({ 'setup?': 'boolean' })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAuthLoginBasicPhp = os
  .route({
    method: 'GET',
    path: '/api/auth/login_basic.php',
    tags: ['Auth'],
    summary: 'Authenticate using HTTP Basic Authentication',
    description:
      'Performs HTTP Basic authentication. If credentials are missing, sends a 401 response prompting for Basic auth. On valid credentials, optionally handles TOTP verification and finalizes session login.',
    successDescription: 'Login successful; redirects to index.html',
  })
  .output(type({ 'success?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAuthLogoutPhp = os
  .route({
    method: 'POST',
    path: '/api/auth/logout.php',
    tags: ['Auth'],
    summary: 'Logout user',
    description:
      'Clears the session, removes persistent login tokens, and redirects the user to the login page.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAuthTokenPhp = os
  .route({
    method: 'GET',
    path: '/api/auth/token.php',
    tags: ['Auth'],
    summary: 'Retrieve CSRF token and share URL',
    description: 'Returns the current CSRF token along with the configured share URL.',
    successDescription: 'CSRF token and share URL',
  })
  .output(type({ 'csrf_token?': 'string', 'share_url?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFileCopyFilesPhp = os
  .route({
    method: 'POST',
    path: '/api/file/copyFiles.php',
    tags: ['Files'],
    summary: 'Copy files between folders',
    description:
      'Requires read access on source and write access on destination. Enforces folder scope and ownership.',
    successDescription: 'Copy result (model-defined)',
  })
  .input(type({ source: 'string', destination: 'string', files: 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFileCreateFilePhp = os
  .route({
    method: 'POST',
    path: '/api/file/createFile.php',
    tags: ['Files'],
    summary: 'Create an empty file',
    description: 'Requires write access on the target folder. Enforces folder-only scope.',
    successDescription: 'Creation result (model-defined)',
  })
  .input(type({ folder: 'string', name: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFileCreateShareLinkPhp = os
  .route({
    method: 'POST',
    path: '/api/file/createShareLink.php',
    tags: ['Shares'],
    summary: 'Create a share link for a file',
    description:
      'Requires share permission on the folder. Non-admins must own the file unless bypassOwnership.',
    successDescription: 'Share link created',
  })
  .input(
    type({
      folder: 'string',
      file: 'string',
      'expirationValue?': 'number.integer',
      'expirationUnit?': "'seconds' | 'minutes' | 'hours' | 'days'",
      'password?': 'string',
    }),
  )
  .output(type({ 'token?': 'string', 'url?': 'string', 'expires?': 'number.integer' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFileDeleteFilesPhp = os
  .route({
    method: 'POST',
    path: '/api/file/deleteFiles.php',
    tags: ['Files'],
    summary: 'Delete files to Trash',
    description: 'Requires write access on the folder and (for non-admins) ownership of the files.',
    successDescription: 'Delete result (model-defined)',
  })
  .input(type({ folder: 'string', files: 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFileDeleteShareLinkPhp = os
  .route({
    method: 'POST',
    path: '/api/file/deleteShareLink.php',
    tags: ['Shares'],
    summary: 'Delete a share link by token',
    description:
      'Deletes a share token. Requires an authenticated admin session and a valid CSRF token.',
    successDescription: 'Deletion result (success or not found)',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFileDeleteTrashFilesPhp = os
  .route({
    method: 'POST',
    path: '/api/file/deleteTrashFiles.php',
    tags: ['Trash'],
    summary: 'Permanently delete Trash items (admin only)',
    successDescription: 'Deletion result (model-defined)',
  })
  .input(type(type({ deleteAll: 'boolean' })).or(type({ files: 'string[]' })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFileDownloadPhp = os
  .route({
    method: 'GET',
    path: '/api/file/download.php',
    tags: ['Files'],
    summary: 'Download a file',
    description:
      'Requires view access (or own-only with ownership). Streams the file with appropriate Content-Type.',
    successDescription: 'Binary file',
  })
  .input(type({ folder: type('string'), file: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFileDownloadZipPhp = os
  .route({
    method: 'POST',
    path: '/api/file/downloadZip.php',
    tags: ['Files'],
    summary: 'Queue an archive download',
    description:
      'Queues a background archive build. Requires view access (or own-only with ownership). May be gated by account flag.',
    successDescription: 'Archive job queued',
  })
  .input(
    type({
      folder: 'string',
      files: 'string[]',
      'format?': type("'zip' | '7z'").describe('Archive format'),
    }),
  )
  .output(
    type({
      'ok?': 'boolean',
      'token?': 'string',
      'statusUrl?': 'string',
      'downloadUrl?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFileDownloadZipFilePhp = os
  .route({
    method: 'GET',
    path: '/api/file/downloadZipFile.php',
    tags: ['Files'],
    summary: 'Download a finished archive by token',
    description: 'Streams the archive once; token is one-shot.',
    successDescription: 'Archive stream',
  })
  .input(type({ k: type('string'), 'name?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFileExtractZipPhp = os
  .route({
    method: 'POST',
    path: '/api/file/extractZip.php',
    tags: ['Files'],
    summary: 'Extract archive file(s) into a folder',
    description:
      'Supports ZIP/7Z and RAR extraction via server tools. Requires write access on the target folder.',
    successDescription: 'Extraction result (model-defined)',
  })
  .input(type({ folder: 'string', files: 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFileGetFileListPhp = os
  .route({
    method: 'GET',
    path: '/api/file/getFileList.php',
    tags: ['Files'],
    summary: 'List files in a folder',
    description: 'Requires view access (full) or read_own (own-only results).',
    successDescription: 'Listing result (model-defined JSON)',
  })
  .input(type({ folder: type('string'), 'sourceId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFileGetFileTagPhp = os
  .route({
    method: 'GET',
    path: '/api/file/getFileTag.php',
    tags: ['Tags'],
    summary: 'Get global file tags',
    description: 'Returns tag metadata for the authenticated session.',
    successDescription: 'Tags map (model-defined JSON)',
  })
  .input(type({ 'sourceId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFileGetShareLinksPhp = os
  .route({
    method: 'GET',
    path: '/api/file/getShareLinks.php',
    tags: ['Shares'],
    summary: 'Get (raw) share links file',
    description: 'Returns the full share links JSON. Requires an authenticated admin session.',
    successDescription: 'Share links (model-defined JSON)',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFileGetTrashItemsPhp = os
  .route({
    method: 'GET',
    path: '/api/file/getTrashItems.php',
    tags: ['Trash'],
    summary: 'List items in Trash (admin only)',
    successDescription: 'Trash contents (model-defined JSON)',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFileMoveFilesPhp = os
  .route({
    method: 'POST',
    path: '/api/file/moveFiles.php',
    tags: ['Files'],
    successDescription: 'Moved',
  })
  .input(type({ source: 'string', destination: 'string', files: 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiFileRenameFilePhp = os
  .route({
    method: 'PUT',
    path: '/api/file/renameFile.php',
    tags: ['Files'],
    summary: 'Rename a file',
    description: 'Requires write access; non-admins must own the file.',
    successDescription: 'Rename result (model-defined)',
  })
  .input(type({ folder: 'string', oldName: 'string', newName: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFileRestoreFilesPhp = os
  .route({
    method: 'POST',
    path: '/api/file/restoreFiles.php',
    tags: ['Trash'],
    summary: 'Restore files from Trash (admin only)',
    successDescription: 'Restore result (model-defined)',
  })
  .input(type({ files: 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiFileSaveFilePhp = os
  .route({
    method: 'PUT',
    path: '/api/file/saveFile.php',
    tags: ['Files'],
    summary: 'Create or overwrite a file’s content',
    description:
      'Requires write access. Overwrite enforces ownership for non-admins. Certain executable extensions are denied.',
    successDescription: 'Save result (model-defined)',
  })
  .input(type({ folder: 'string', fileName: 'string', content: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFileSaveFileTagPhp = os
  .route({
    method: 'POST',
    path: '/api/file/saveFileTag.php',
    tags: ['Tags'],
    summary: 'Save tags for a file (or delete one)',
    description: 'Requires write access and (for non-admins) ownership when modifying.',
    successDescription: 'Save result (model-defined)',
  })
  .input(
    type({
      folder: 'string',
      file: 'string',
      'sourceId?': 'string',
      'tags?': type(type({ 'name?': 'string', 'color?': 'string' })).array(),
      'deleteGlobal?': 'boolean',
      'tagToDelete?': 'string | null',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFileSharePhp = os
  .route({
    method: 'GET',
    path: '/api/file/share.php',
    tags: ['Shares'],
    summary: 'Download a shared file',
    description:
      'Returns a shared file stream. If a password is required, an HTML prompt is returned.',
    successDescription: 'File stream or password prompt',
  })
  .input(
    type({
      token: type('string'),
      'pass?': type('string'),
      'view?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'inline?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFileSnippetPhp = os
  .route({
    method: 'GET',
    path: '/api/file/snippet.php',
    tags: ['Files'],
    summary: 'Get a small text snippet from a file for hover previews',
    description:
      'Returns a short UTF-8 text snippet from supported file types (txt, md, csv, code, DOCX, XLSX, PPTX, etc.) for use in quick previews.',
    successDescription: 'Snippet JSON',
  })
  .input(type({ 'folder?': type('string'), file: type('string') }))
  .output(type({ 'snippet?': 'string', 'truncated?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFileThumbnailPhp = os
  .route({
    method: 'GET',
    path: '/api/file/thumbnail.php',
    tags: ['Files'],
    summary: 'Get a video thumbnail image',
    description: 'Returns a cached JPEG thumbnail for supported video files.',
    successDescription: 'Thumbnail image',
  })
  .input(type({ folder: type('string'), file: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFileZipStatusPhp = os
  .route({
    method: 'GET',
    path: '/api/file/zipStatus.php',
    tags: ['Files'],
    summary: 'Check status of a background archive build',
    description: "Returns status for the authenticated user's token.",
    successDescription: 'Status payload',
  })
  .input(type({ k: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFolderCapabilitiesPhp = os
  .route({
    method: 'GET',
    path: '/api/folder/capabilities.php',
    tags: ['Folders'],
    summary: 'Get folder capabilities',
    description: 'Returns effective permissions and capability flags for a folder.',
    successDescription: 'Capabilities payload',
  })
  .input(type({ 'folder?': type('string'), 'sourceId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFolderCreateFolderPhp = os
  .route({
    method: 'POST',
    path: '/api/folder/createFolder.php',
    tags: ['Folders'],
    summary: 'Create a new folder',
    description:
      'Requires authentication, CSRF token, and write access to the parent folder. Seeds ACL owner.',
    successDescription: 'Creation result (model-defined JSON)',
  })
  .input(
    type({
      folderName: 'string',
      'parent?': type('string | null').describe('Parent folder (default root)'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFolderCreateShareFolderLinkPhp = os
  .route({
    method: 'POST',
    path: '/api/folder/createShareFolderLink.php',
    tags: ['Shared Folders'],
    summary: 'Create a share link for a folder',
    description:
      'Requires authentication, CSRF token, and share permission. Non-admins must own the folder (unless bypass) and cannot share root.',
    successDescription: 'Share folder link created',
  })
  .input(
    type({
      folder: 'string',
      'expirationValue?': 'number.integer',
      'expirationUnit?': "'seconds' | 'minutes' | 'hours' | 'days'",
      'password?': 'string',
      'allowUpload?': '0 | 1',
      'allowSubfolders?': '0 | 1',
    }),
  )
  .output(type({ 'token?': 'string', 'link?': 'string', 'expires?': 'number.integer' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFolderDeleteFolderPhp = os
  .route({
    method: 'POST',
    path: '/api/folder/deleteFolder.php',
    tags: ['Folders'],
    summary: 'Delete a folder',
    description:
      'Requires authentication, CSRF token, write scope, and (for non-admins) folder ownership.',
    successDescription: 'Deletion result (model-defined JSON)',
  })
  .input(type({ folder: 'string', 'sourceId?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFolderDeleteShareFolderLinkPhp = os
  .route({
    method: 'POST',
    path: '/api/folder/deleteShareFolderLink.php',
    tags: ['Shared Folders', 'Admin'],
    summary: 'Delete a shared-folder link by token (admin only)',
    description: 'Requires authentication, CSRF token, and admin privileges.',
    successDescription: 'Deleted',
  })
  .input(type({ token: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFolderDownloadSharedFilePhp = os
  .route({
    method: 'GET',
    path: '/api/folder/downloadSharedFile.php',
    tags: ['Shared Folders'],
    summary: 'Download a file from a shared folder (by token)',
    description: 'Public endpoint; validates token and file name, then streams the file.',
    successDescription: 'Binary file',
  })
  .input(
    type({
      token: type('string'),
      'pass?': type('string'),
      'file?': type('string'),
      'path?': type('string'),
      'inline?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFolderDownloadSharedFolderPhp = os
  .route({
    method: 'GET',
    path: '/api/folder/downloadSharedFolder.php',
    tags: ['Shared Folders'],
    summary: 'Download a shared folder as a ZIP',
    description: 'Public endpoint; validates token/path and streams a ZIP archive.',
    successDescription: 'ZIP archive',
  })
  .input(type({ token: type('string'), 'pass?': type('string'), 'path?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFolderEncryptionJobStartPhp = os
  .route({
    method: 'POST',
    path: '/api/folder/encryptionJobStart.php',
    tags: ['Folders'],
    summary: 'Start folder encryption/decryption job',
    description: 'Queues an encryption or decryption job for a folder.',
    successDescription: 'Job started',
  })
  .input(
    type({
      folder: 'string',
      mode: "'encrypt' | 'decrypt'",
      'totalFiles?': 'number.integer',
      'totalBytes?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFolderEncryptionJobStatusPhp = os
  .route({
    method: 'GET',
    path: '/api/folder/encryptionJobStatus.php',
    tags: ['Folders'],
    summary: 'Get folder encryption job status',
    successDescription: 'Job status',
  })
  .input(type({ jobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFolderEncryptionJobTickPhp = os
  .route({
    method: 'POST',
    path: '/api/folder/encryptionJobTick.php',
    tags: ['Folders'],
    summary: 'Process encryption job tick',
    description: 'Processes a small batch for an active encryption/decryption job.',
    successDescription: 'Tick result',
  })
  .input(type({ jobId: 'string', 'maxFiles?': 'number.integer' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFolderEncryptionPlanPhp = os
  .route({
    method: 'GET',
    path: '/api/folder/encryptionPlan.php',
    tags: ['Folders'],
    summary: 'Plan folder encryption/decryption',
    description: 'Scans a folder to estimate file/byte counts for encryption jobs.',
    successDescription: 'Plan result',
  })
  .input(type({ 'folder?': type('string'), 'mode?': type("'encrypt' | 'decrypt'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFolderGetFolderColorsPhp = os
  .route({
    method: 'GET',
    path: '/api/folder/getFolderColors.php',
    tags: ['Folders'],
    summary: 'Get folder color map',
    successDescription: 'Folder color map',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFolderGetFolderEncryptionPhp = os
  .route({
    method: 'GET',
    path: '/api/folder/getFolderEncryption.php',
    tags: ['Folders'],
    summary: 'Get folder encryption capabilities',
    successDescription: 'Encryption capability payload',
  })
  .input(type({ 'folder?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFolderGetFolderListPhp = os
  .route({
    method: 'GET',
    path: '/api/folder/getFolderList.php',
    tags: ['Folders'],
    summary: 'List folders (optionally under a parent)',
    description:
      'Requires authentication. Non-admins see folders for which they have full view or own-only access.',
    successDescription: 'List of folders',
  })
  .input(type({ 'folder?': type('string'), 'sourceId?': type('string') }))
  .output(
    type(
      type({ 'folder?': 'string', 'fileCount?': 'number.integer', 'metadataFile?': 'string' }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFolderGetShareFolderLinksPhp = os
  .route({
    method: 'GET',
    path: '/api/folder/getShareFolderLinks.php',
    tags: ['Shared Folders', 'Admin'],
    summary: 'List active shared-folder links (admin only)',
    description: 'Returns all non-expired shared-folder links. Admin-only.',
    successDescription: 'Active share-folder links (model-defined JSON)',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFolderIsEmptyPhp = os
  .route({
    method: 'GET',
    path: '/api/folder/isEmpty.php',
    tags: ['Folders'],
    summary: 'Check if folder is empty',
    description: 'ACL-aware check used for folder tree icons.',
    successDescription: 'Stats payload',
  })
  .input(
    type({
      'folder?': type('string'),
      'sourceId?': type('string'),
      'deep?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'depth?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFolderListChildrenPhp = os
  .route({
    method: 'GET',
    path: '/api/folder/listChildren.php',
    tags: ['Folders'],
    summary: 'List folder children',
    description: 'Returns a paged list of child folders for tree navigation.',
    successDescription: 'Child list payload',
  })
  .input(
    type({
      'folder?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2000'),
      'cursor?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFolderMoveFolderPhp = os
  .route({
    method: 'POST',
    path: '/api/folder/moveFolder.php',
    tags: ['Folders'],
    summary: 'Move or copy a folder',
    description: 'Moves (default) or copies a folder into a destination folder.',
    successDescription: 'Move result (model-defined JSON)',
  })
  .input(
    type({
      source: 'string',
      destination: 'string',
      'mode?': 'string',
      'sourceId?': 'string',
      'destSourceId?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFolderRenameFolderPhp = os
  .route({
    method: 'POST',
    path: '/api/folder/renameFolder.php',
    tags: ['Folders'],
    summary: 'Rename or move a folder',
    description:
      'Requires authentication, CSRF token, scope checks on old and new paths, and (for non-admins) ownership of the source folder.',
    successDescription: 'Rename result (model-defined JSON)',
  })
  .input(type({ oldFolder: 'string', newFolder: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFolderSaveFolderColorPhp = os
  .route({
    method: 'POST',
    path: '/api/folder/saveFolderColor.php',
    tags: ['Folders'],
    summary: 'Save folder color',
    description: 'Sets or clears a custom folder color.',
    successDescription: 'Save result',
  })
  .input(
    type({ folder: 'string', 'color?': type('string | null').describe('Empty string clears') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFolderSetFolderEncryptionPhp = os
  .route({
    method: 'POST',
    path: '/api/folder/setFolderEncryption.php',
    tags: ['Folders'],
    summary: 'Set folder encryption state',
    description: 'Enables or disables folder encryption (v1 compatibility).',
    successDescription: 'Update result',
  })
  .input(type({ folder: 'string', encrypted: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFolderShareFolderPhp = os
  .route({
    method: 'GET',
    path: '/api/folder/shareFolder.php',
    tags: ['Shared Folders'],
    summary: 'Open a shared folder by token (HTML UI)',
    description:
      'If the share is password-protected and no password is supplied, an HTML password form is returned. Otherwise renders an HTML listing with optional upload form.',
    successDescription: 'HTML page (password form or folder listing)',
  })
  .input(
    type({
      token: type('string'),
      'pass?': type('string'),
      'path?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFolderUploadToSharedFolderPhp = os
  .route({
    method: 'POST',
    path: '/api/folder/uploadToSharedFolder.php',
    tags: ['Shared Folders'],
    summary: 'Upload a file into a shared folder (by token)',
    description:
      'Public form-upload endpoint. Only allowed when the share link has uploads enabled. On success responds with a redirect to the share page.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMediaGetProgressPhp = os
  .route({
    method: 'GET',
    path: '/api/media/getProgress.php',
    tags: ['Media'],
    summary: 'Get media playback progress',
    successDescription: 'Progress state',
  })
  .input(type({ folder: type('string'), file: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMediaGetViewedMapPhp = os
  .route({
    method: 'GET',
    path: '/api/media/getViewedMap.php',
    tags: ['Media'],
    summary: 'Get viewed media map',
    successDescription: 'Viewed map',
  })
  .input(type({ 'folder?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMediaUpdateProgressPhp = os
  .route({
    method: 'POST',
    path: '/api/media/updateProgress.php',
    tags: ['Media'],
    summary: 'Update media playback progress',
    successDescription: 'Update result',
  })
  .input(
    type({
      folder: 'string',
      file: 'string',
      'seconds?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      'duration?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      ).or('null'),
      'completed?': 'boolean | null',
      'clear?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOnlyofficeCallbackPhp = os
  .route({
    method: 'POST',
    path: '/api/onlyoffice/callback.php',
    tags: ['ONLYOFFICE'],
    summary: 'ONLYOFFICE save callback',
    successDescription: 'OK / error JSON',
  })
  .input(type({ 'sourceId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOnlyofficeConfigPhp = os
  .route({
    method: 'GET',
    path: '/api/onlyoffice/config.php',
    tags: ['ONLYOFFICE'],
    summary: 'Get editor config for a file (signed URLs, callback)',
    successDescription: 'Editor config',
  })
  .input(type({ 'folder?': type('string'), 'file?': type('string'), 'sourceId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOnlyofficeSignedDownloadPhp = os
  .route({
    method: 'GET',
    path: '/api/onlyoffice/signed-download.php',
    tags: ['ONLYOFFICE'],
    summary: 'Serve a signed file blob to ONLYOFFICE',
    successDescription: 'File stream',
  })
  .input(type({ tok: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOnlyofficeStatusPhp = os
  .route({
    method: 'GET',
    path: '/api/onlyoffice/status.php',
    tags: ['ONLYOFFICE'],
    summary: 'ONLYOFFICE availability & supported extensions',
    successDescription: 'Status JSON',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProAuditExportCsvPhp = os
  .route({
    method: 'GET',
    path: '/api/pro/audit/exportCsv.php',
    tags: ['Pro'],
    summary: 'Export audit log as CSV',
    description: 'Exports audit log entries as CSV.',
    successDescription: 'CSV stream',
  })
  .input(
    type({
      'folder?': type('string'),
      'user?': type('string'),
      'action?': type('string'),
      'source?': type('string'),
      'storage?': type('string'),
      'from?': type('string'),
      'to?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 5000'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProAuditListPhp = os
  .route({
    method: 'GET',
    path: '/api/pro/audit/list.php',
    tags: ['Pro'],
    summary: 'List audit log entries',
    description: 'Returns audit log entries for admins, or for a specific folder when non-admin.',
    successDescription: 'Audit list payload',
  })
  .input(
    type({
      'folder?': type('string'),
      'user?': type('string'),
      'action?': type('string'),
      'source?': type('string'),
      'storage?': type('string'),
      'from?': type('string'),
      'to?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProDiskUsageChildrenPhp = os
  .route({
    method: 'GET',
    path: '/api/pro/diskUsageChildren.php',
    tags: ['Pro'],
    summary: 'Get disk usage children',
    description: 'Returns per-folder usage children for the storage explorer (Pro).',
    successDescription: 'Children payload',
  })
  .input(type({ 'folder?': type('string'), 'sourceId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProDiskUsageDeleteFilePermanentPhp = os
  .route({
    method: 'POST',
    path: '/api/pro/diskUsageDeleteFilePermanent.php',
    tags: ['Pro'],
    summary: 'Permanently delete a file',
    description: 'Deletes a single file from storage explorer (Pro, admin).',
    successDescription: 'Delete result',
  })
  .input(type({ 'folder?': 'string', name: 'string', 'sourceId?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProDiskUsageDeleteFolderRecursivePhp = os
  .route({
    method: 'POST',
    path: '/api/pro/diskUsageDeleteFolderRecursive.php',
    tags: ['Pro'],
    summary: 'Permanently delete a folder',
    description: 'Recursively deletes a folder from storage explorer (Pro, admin).',
    successDescription: 'Delete result',
  })
  .input(type({ folder: 'string', 'sourceId?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProDiskUsageTopFilesPhp = os
  .route({
    method: 'GET',
    path: '/api/pro/diskUsageTopFiles.php',
    tags: ['Pro'],
    summary: 'Get top files by size',
    description: 'Returns the largest files across the instance (Pro).',
    successDescription: 'Top files payload',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'sourceId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProGroupsListPhp = os
  .route({
    method: 'GET',
    path: '/api/pro/groups/list.php',
    tags: ['Pro'],
    summary: 'List Pro groups',
    description: 'Returns user groups defined in FileRise Pro.',
    successDescription: 'Groups payload',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProGroupsSavePhp = os
  .route({
    method: 'POST',
    path: '/api/pro/groups/save.php',
    tags: ['Pro'],
    summary: 'Save Pro groups',
    description: 'Saves group definitions in FileRise Pro.',
    successDescription: 'Save result',
  })
  .input(type({ groups: type({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProPortalsGetPhp = os
  .route({
    method: 'GET',
    path: '/api/pro/portals/get.php',
    tags: ['Pro'],
    summary: 'Get portal by slug',
    description: 'Returns portal metadata (public).',
    successDescription: 'Portal payload',
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProPortalsListPhp = os
  .route({
    method: 'GET',
    path: '/api/pro/portals/list.php',
    tags: ['Pro'],
    summary: 'List portals',
    description: 'Returns all portals (admin only, Pro).',
    successDescription: 'Portals payload',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProPortalsPublicMetaPhp = os
  .route({
    method: 'GET',
    path: '/api/pro/portals/publicMeta.php',
    tags: ['Pro'],
    summary: 'Get public portal metadata',
    description: 'Returns the public metadata needed for the portal login page.',
    successDescription: 'Public portal payload',
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProPortalsSavePhp = os
  .route({
    method: 'POST',
    path: '/api/pro/portals/save.php',
    tags: ['Pro'],
    summary: 'Save portals',
    description: 'Saves portal definitions (admin only, Pro).',
    successDescription: 'Save result',
  })
  .input(type({ portals: type({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProPortalsSubmissionsPhp = os
  .route({
    method: 'GET',
    path: '/api/pro/portals/submissions.php',
    tags: ['Pro'],
    summary: 'List portal submissions',
    description: 'Returns submissions for a portal (admin only, Pro).',
    successDescription: 'Submissions payload',
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProPortalsSubmitFormPhp = os
  .route({
    method: 'POST',
    path: '/api/pro/portals/submitForm.php',
    tags: ['Pro'],
    summary: 'Submit portal form',
    description: 'Submits a portal form payload (requires auth, Pro).',
    successDescription: 'Submission saved',
  })
  .input(
    type({
      slug: 'string',
      form: type({
        'name?': 'string',
        'email?': 'string',
        'reference?': 'string',
        'notes?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProPortalsUploadLogoPhp = os
  .route({
    method: 'POST',
    path: '/api/pro/portals/uploadLogo.php',
    tags: ['Pro'],
    summary: 'Upload portal logo',
    description: 'Uploads a portal logo image (admin only, Pro).',
    successDescription: 'Upload result',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProSearchQueryPhp = os
  .route({
    method: 'GET',
    path: '/api/pro/search/query.php',
    tags: ['Pro'],
    summary: 'Search files (Pro)',
    description: 'Searches across folders using the Pro search index.',
    successDescription: 'Search results',
  })
  .input(
    type({
      'q?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'sourceId?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProUploadBrandLogoPhp = os
  .route({
    method: 'POST',
    path: '/api/pro/uploadBrandLogo.php',
    tags: ['Pro'],
    summary: 'Upload branding logo',
    description: 'Uploads a branding logo image (admin only, Pro).',
    successDescription: 'Upload result',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProfileChangePasswordPhp = os
  .route({
    method: 'POST',
    path: '/api/profile/changePassword.php',
    tags: ['Users'],
    summary: 'Change user password',
    description:
      'Allows an authenticated user to change their password by verifying the old password and updating to a new one.',
    successDescription: 'Password updated successfully',
  })
  .input(type({ oldPassword: 'string', newPassword: 'string', confirmPassword: 'string' }))
  .output(type({ 'success?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProfileGetCurrentUserPhp = os
  .route({
    method: 'GET',
    path: '/api/profile/getCurrentUser.php',
    tags: ['Users'],
    successDescription: 'Current user',
  })
  .output(
    type({
      username: 'string',
      isAdmin: 'boolean',
      totp_enabled: 'boolean',
      profile_picture: 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProfileGetUserPermissionsPhp = os
  .route({
    method: 'GET',
    path: '/api/profile/getUserPermissions.php',
    tags: ['Users'],
    summary: 'Retrieve user permissions',
    description:
      'Returns the permissions for the current user, or all permissions if the user is an admin.',
    successDescription: 'Successful response with user permissions',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiProfileTotpDisablePhp = os
  .route({
    method: 'PUT',
    path: '/api/profile/totp_disable.php',
    tags: ['TOTP'],
    summary: 'Disable TOTP for the authenticated user',
    description:
      'Clears the TOTP secret from the users file for the current user. Accepts PUT or POST.',
    successDescription: 'TOTP disabled successfully',
  })
  .output(type({ 'success?': 'boolean', 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProfileTotpRecoverPhp = os
  .route({
    method: 'POST',
    path: '/api/profile/totp_recover.php',
    tags: ['TOTP'],
    summary: 'Recover TOTP',
    description: 'Verifies a recovery code to disable TOTP and finalize login.',
    successDescription: 'Recovery successful',
  })
  .input(type({ recovery_code: 'string' }))
  .output(type({ 'status?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProfileTotpSaveCodePhp = os
  .route({
    method: 'POST',
    path: '/api/profile/totp_saveCode.php',
    tags: ['TOTP'],
    summary: 'Generate and save a new TOTP recovery code',
    description:
      'Generates a new TOTP recovery code for the authenticated user, stores its hash, and returns the plain text recovery code.',
    successDescription: 'Recovery code generated successfully',
  })
  .output(type({ 'status?': 'string', 'recoveryCode?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProfileTotpSetupPhp = os
  .route({
    method: 'GET',
    path: '/api/profile/totp_setup.php',
    tags: ['TOTP'],
    summary: 'Set up TOTP and generate a QR code',
    description:
      'Generates (or retrieves) the TOTP secret for the user and builds a QR code image for scanning.',
    successDescription: 'QR code image for TOTP setup',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProfileTotpVerifyPhp = os
  .route({
    method: 'POST',
    path: '/api/profile/totp_verify.php',
    tags: ['TOTP'],
    summary: 'Verify TOTP code',
    description:
      'Verifies a TOTP code and completes login for pending users or validates TOTP for setup verification.',
    successDescription: 'TOTP successfully verified',
  })
  .input(type({ totp_code: 'string' }))
  .output(type({ 'status?': 'string', 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiProfileUpdateUserPanelPhp = os
  .route({
    method: 'PUT',
    path: '/api/profile/updateUserPanel.php',
    tags: ['Users'],
    summary: 'Update user panel settings',
    description:
      'Updates user panel settings. Accessible to authenticated users. Accepts PUT or POST.',
    successDescription: 'User panel updated successfully',
  })
  .input(type({ totp_enabled: 'boolean' }))
  .output(type({ 'success?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProfileUploadPicturePhp = os
  .route({
    method: 'POST',
    path: '/api/profile/uploadPicture.php',
    tags: ['Users'],
    summary: "Upload or replace the current user's profile picture",
    description:
      'Accepts a single image file (JPEG, PNG, or GIF) up to 2&nbsp;MB. Requires a valid session cookie and CSRF token.',
    successDescription: 'Profile picture updated.',
  })
  .output(type({ success: 'boolean', url: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPublicSiteConfigPhp = os
  .route({
    method: 'GET',
    path: '/api/public/siteConfig.php',
    tags: ['Config'],
    summary: 'Get public site configuration',
    description: 'Returns the public site configuration used by the frontend.',
    successDescription: 'Site config payload',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUploadCheckExistingPhp = os
  .route({
    method: 'POST',
    path: '/api/upload/checkExisting.php',
    tags: ['Uploads'],
    summary: 'Check for existing files before upload',
    description: 'Checks whether the provided relative paths already exist in the target folder.',
    successDescription: 'Existing files',
  })
  .input(
    type({
      folder: 'string',
      'sourceId?': 'string',
      files: type(
        type({
          path: 'string',
          'size?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      ).array(),
    }),
  )
  .output(
    type({
      'existing?': type(
        type({
          'path?': 'string',
          'size?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
          'sameSize?': 'boolean | null',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUploadRemoveChunksPhp = os
  .route({
    method: 'POST',
    path: '/api/upload/removeChunks.php',
    tags: ['Uploads'],
    summary: 'Remove temporary chunk directory',
    description:
      'Deletes the temporary directory used for a chunked upload. Requires a valid CSRF token in the form field.',
    successDescription: 'Removal result',
  })
  .output(type({ 'success?': 'boolean', 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUploadUploadPhp = os
  .route({
    method: 'POST',
    path: '/api/upload/upload.php',
    tags: ['Uploads'],
    summary: 'Upload a file (supports chunked + full uploads)',
    description:
      'Requires a session (cookie) and a CSRF token (header preferred; falls back to form field). Checks user/account flags and folder-level WRITE ACL, then delegates to the model. Returns JSON for chunked uploads; full uploads may redirect after success.',
    successDescription: 'JSON result (success, chunk status, or CSRF refresh).',
  })
  .output(
    type(
      type(type({ 'success?': 'string', 'newFilename?': 'string' })).or(
        type({ 'status?': 'string' }),
      ),
    ).or(type({ 'csrf_expired?': 'boolean', 'csrf_token?': 'string' })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

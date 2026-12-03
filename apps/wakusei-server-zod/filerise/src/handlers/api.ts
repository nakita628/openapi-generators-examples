import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ user: z.string(), sourceId: z.string().exactOptional() }))
  .output(z.object({ grants: z.object({}).exactOptional() }))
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
    z.xor([
      z.object({
        user: z.string().meta({ examples: ['johndoe'] }),
        sourceId: z
          .string()
          .meta({ examples: ['local'] })
          .exactOptional(),
        grants: z.object({}).meta({ description: 'Map of folder -> capabilities' }),
      }),
      z.object({
        sourceId: z
          .string()
          .meta({ examples: ['local'] })
          .exactOptional(),
        changes: z.array(
          z.object({ user: z.string().meta({ examples: ['johndoe'] }), grants: z.object({}) }),
        ),
      }),
    ]),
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
    z.object({
      setup: z.string().exactOptional(),
      username: z.string().meta({ examples: ['johndoe'] }),
      password: z.string().meta({ examples: ['securepassword'] }),
      isAdmin: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      success: z
        .string()
        .meta({ examples: ['User added successfully'] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      username: z.string().meta({ examples: ['johndoe'] }),
      newPassword: z.string().meta({ examples: ['newpass123'] }),
    }),
  )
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
    z.object({
      success: z.boolean().exactOptional(),
      command: z.string().exactOptional(),
      engine: z.string().nullable().exactOptional(),
      details: z.string().exactOptional(),
      error: z.string().exactOptional(),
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
  .input(
    z.object({
      sourceId: z
        .string()
        .meta({ examples: ['local'] })
        .exactOptional(),
    }),
  )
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
    z.object({
      topFolders: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      topFiles: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      sourceId: z.string().exactOptional(),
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
  .input(
    z.object({
      sourceId: z
        .string()
        .meta({ examples: ['local'] })
        .exactOptional(),
    }),
  )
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
  .output(z.xor([AdminGetConfigPublicSchema, AdminGetConfigAdminSchema]))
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
  .output(
    z.array(
      z.object({
        username: z
          .string()
          .meta({ examples: ['johndoe'] })
          .exactOptional(),
        role: z
          .string()
          .meta({ examples: ['admin'] })
          .exactOptional(),
      }),
    ),
  )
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
  .input(
    z.object({
      providerUrl: z
        .string()
        .meta({ examples: ['https://issuer.example.com'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAdminReadMetadataPhp = os
  .route({
    method: 'GET',
    path: '/api/admin/readMetadata.php',
    tags: ['Admin'],
    summary: 'Read share metadata JSON',
    description: 'Admin-only: returns the cleaned metadata for file or folder share links.',
  })
  .input(z.object({ file: z.enum(['share_links.json', 'share_folder_links.json']) }))
  .output(z.xor([ShareLinksMapSchema, ShareFolderLinksMapSchema]))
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
  .input(z.object({ username: z.string().meta({ examples: ['johndoe'] }) }))
  .output(
    z.object({
      success: z
        .string()
        .meta({ examples: ['User removed successfully'] })
        .exactOptional(),
    }),
  )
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
    z.object({
      all: z
        .boolean()
        .meta({ description: 'Sweep all sources when supported', examples: [true] })
        .exactOptional(),
      purgeAll: z
        .boolean()
        .meta({ description: 'Remove all resumable temp folders, ignoring TTL', examples: [true] })
        .exactOptional(),
      sourceId: z
        .string()
        .meta({ description: 'Optional source id to sweep', examples: ['local'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      checked: z
        .int()
        .meta({ examples: [12] })
        .exactOptional(),
      removed: z
        .int()
        .meta({ examples: [3] })
        .exactOptional(),
      remaining: z
        .int()
        .meta({ examples: [2] })
        .exactOptional(),
      sources: z
        .int()
        .meta({ examples: [1] })
        .exactOptional(),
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
  .input(
    z.object({
      action: z.enum(['generate', 'clear']),
      force: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ license: z.string().meta({ examples: ['FRPRO-XXXX-XXXX'] }) }))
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
    z.object({
      permissions: z.array(
        z.object({
          username: z
            .string()
            .meta({ examples: ['johndoe'] })
            .exactOptional(),
          folderOnly: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          readOnly: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
          disableUpload: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
        }),
      ),
    }),
  )
  .output(
    z.object({
      success: z
        .string()
        .meta({ examples: ['User permissions updated successfully.'] })
        .exactOptional(),
    }),
  )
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      format: z.enum(['json', 'csv']).exactOptional(),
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
    z.object({
      username: z.string().meta({ examples: ['johndoe'] }),
      password: z.string().meta({ examples: ['secretpassword'] }),
      remember_me: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      totp_code: z
        .string()
        .meta({ examples: ['123456'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      success: z
        .string()
        .meta({ examples: ['Login successful'] })
        .exactOptional(),
      username: z
        .string()
        .meta({ examples: ['johndoe'] })
        .exactOptional(),
      isAdmin: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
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
    z.xor([
      z.object({
        authenticated: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        isAdmin: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        totp_enabled: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['johndoe'] })
          .exactOptional(),
        folderOnly: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
      z.object({
        setup: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ]),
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
  .output(
    z.object({
      success: z
        .string()
        .meta({ examples: ['Login successful'] })
        .exactOptional(),
    }),
  )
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
  .output(
    z.object({
      csrf_token: z
        .string()
        .meta({ examples: ['0123456789abcdef...'] })
        .exactOptional(),
      share_url: z
        .string()
        .meta({ examples: ['https://yourdomain.com/share.php'] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      source: z.string().meta({ examples: ['root'] }),
      destination: z.string().meta({ examples: ['userA/projects'] }),
      files: z.array(z.string()).meta({ examples: [['report.pdf', 'notes.txt']] }),
    }),
  )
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
  .input(
    z.object({
      folder: z.string().meta({ examples: ['root'] }),
      name: z.string().meta({ examples: ['new.txt'] }),
    }),
  )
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
    z.object({
      folder: z.string().meta({ examples: ['root'] }),
      file: z.string().meta({ examples: ['invoice.pdf'] }),
      expirationValue: z
        .int()
        .meta({ examples: [60] })
        .exactOptional(),
      expirationUnit: z
        .enum(['seconds', 'minutes', 'hours', 'days'])
        .meta({ examples: ['minutes'] })
        .exactOptional(),
      password: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      token: z
        .string()
        .meta({ examples: ['abc123'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/api/file/share.php?token=abc123'] })
        .exactOptional(),
      expires: z
        .int()
        .meta({ examples: [1700000000] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      folder: z.string().meta({ examples: ['root'] }),
      files: z.array(z.string()).meta({ examples: [['old.docx', 'draft.md']] }),
    }),
  )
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
  .input(
    z.xor([
      z.object({ deleteAll: z.boolean().meta({ examples: [true] }) }),
      z.object({ files: z.array(z.string()).meta({ examples: [['trash/abc', 'trash/def']] }) }),
    ]),
  )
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
  .input(z.object({ folder: z.string(), file: z.string() }))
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
    z.object({
      folder: z.string().meta({ examples: ['root'] }),
      files: z.array(z.string()).meta({ examples: [['a.jpg', 'b.png']] }),
      format: z
        .enum(['zip', '7z'])
        .meta({ description: 'Archive format', examples: ['zip'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ok: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      token: z.string().exactOptional(),
      statusUrl: z.string().exactOptional(),
      downloadUrl: z.string().exactOptional(),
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
  .input(z.object({ k: z.string(), name: z.string().exactOptional() }))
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
  .input(
    z.object({
      folder: z.string().meta({ examples: ['root'] }),
      files: z.array(z.string()).meta({ examples: [['archive.zip', 'archive.7z']] }),
    }),
  )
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
  .input(z.object({ folder: z.string(), sourceId: z.string().exactOptional() }))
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
  .input(z.object({ sourceId: z.string().exactOptional() }))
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
  .input(
    z.object({
      source: z.string().meta({ examples: ['inbox'] }),
      destination: z.string().meta({ examples: ['archive'] }),
      files: z.array(z.string()),
    }),
  )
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
  .input(
    z.object({
      folder: z.string().meta({ examples: ['root'] }),
      oldName: z.string().meta({ examples: ['old.pdf'] }),
      newName: z.string().meta({ examples: ['new.pdf'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFileRestoreFilesPhp = os
  .route({
    method: 'POST',
    path: '/api/file/restoreFiles.php',
    tags: ['Trash'],
    summary: 'Restore files from Trash (admin only)',
    successDescription: 'Restore result (model-defined)',
  })
  .input(z.object({ files: z.array(z.string()).meta({ examples: [['trash/12345.json']] }) }))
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
  .input(
    z.object({
      folder: z.string().meta({ examples: ['root'] }),
      fileName: z.string().meta({ examples: ['readme.txt'] }),
      content: z.string().meta({ examples: ['Hello world'] }),
    }),
  )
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
    z.object({
      folder: z.string().meta({ examples: ['root'] }),
      file: z.string().meta({ examples: ['doc.md'] }),
      sourceId: z
        .string()
        .meta({ examples: ['local'] })
        .exactOptional(),
      tags: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ examples: ['work'] })
              .exactOptional(),
            color: z
              .string()
              .meta({ examples: ['#ff0000'] })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [
            [
              { name: 'work', color: '#ff0000' },
              { name: 'urgent', color: '#00ff00' },
            ],
          ],
        })
        .exactOptional(),
      deleteGlobal: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      tagToDelete: z
        .string()
        .nullable()
        .meta({ examples: [null] })
        .exactOptional(),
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
    z.object({
      token: z.string(),
      pass: z.string().exactOptional(),
      view: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .exactOptional(),
      inline: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .exactOptional(),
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
  .input(z.object({ folder: z.string().exactOptional(), file: z.string() }))
  .output(z.object({ snippet: z.string().exactOptional(), truncated: z.boolean().exactOptional() }))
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
  .input(z.object({ folder: z.string(), file: z.string() }))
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
  .input(z.object({ k: z.string() }))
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
  .input(z.object({ folder: z.string().exactOptional(), sourceId: z.string().exactOptional() }))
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
    z.object({
      folderName: z.string().meta({ examples: ['reports'] }),
      parent: z
        .string()
        .nullable()
        .meta({ description: 'Parent folder (default root)', examples: ['root'] })
        .exactOptional(),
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
    z.object({
      folder: z.string().meta({ examples: ['team/reports'] }),
      expirationValue: z
        .int()
        .meta({ examples: [60] })
        .exactOptional(),
      expirationUnit: z
        .enum(['seconds', 'minutes', 'hours', 'days'])
        .meta({ examples: ['minutes'] })
        .exactOptional(),
      password: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      allowUpload: z
        .union([z.literal(0), z.literal(1)])
        .meta({ examples: [0] })
        .exactOptional(),
      allowSubfolders: z
        .union([z.literal(0), z.literal(1)])
        .meta({ examples: [0] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      token: z
        .string()
        .meta({ examples: ['sf_abc123'] })
        .exactOptional(),
      link: z
        .string()
        .meta({ examples: ['/api/folder/shareFolder.php?token=sf_abc123'] })
        .exactOptional(),
      expires: z
        .int()
        .meta({ examples: [1700000000] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      folder: z.string().meta({ examples: ['userA/reports'] }),
      sourceId: z
        .string()
        .meta({ examples: ['local'] })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ token: z.string().meta({ examples: ['sf_abc123'] }) }))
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
    z.object({
      token: z.string(),
      pass: z.string().exactOptional(),
      file: z.string().exactOptional(),
      path: z.string().exactOptional(),
      inline: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .exactOptional(),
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
  .input(
    z.object({
      token: z.string(),
      pass: z.string().exactOptional(),
      path: z.string().exactOptional(),
    }),
  )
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
    z.object({
      folder: z.string().meta({ examples: ['team/reports'] }),
      mode: z.enum(['encrypt', 'decrypt']),
      totalFiles: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
      totalBytes: z
        .int()
        .meta({ examples: [0] })
        .exactOptional(),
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
  .input(z.object({ jobId: z.string() }))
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
  .input(
    z.object({
      jobId: z.string().meta({ examples: ['a1b2c3d4e5f6'] }),
      maxFiles: z
        .int()
        .meta({ examples: [2] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      folder: z.string().exactOptional(),
      mode: z.enum(['encrypt', 'decrypt']).exactOptional(),
    }),
  )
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
  .input(z.object({ folder: z.string().exactOptional() }))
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
  .input(z.object({ folder: z.string().exactOptional(), sourceId: z.string().exactOptional() }))
  .output(
    z.array(
      z.object({
        folder: z
          .string()
          .meta({ examples: ['team/reports'] })
          .exactOptional(),
        fileCount: z
          .int()
          .meta({ examples: [12] })
          .exactOptional(),
        metadataFile: z
          .string()
          .meta({ examples: ['/path/to/meta.json'] })
          .exactOptional(),
      }),
    ),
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
    z.object({
      folder: z.string().exactOptional(),
      sourceId: z.string().exactOptional(),
      deep: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      depth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      folder: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2000),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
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
    z.object({
      source: z.string().meta({ examples: ['team/q1'] }),
      destination: z.string().meta({ examples: ['archive'] }),
      mode: z
        .string()
        .meta({ examples: ['move'] })
        .exactOptional(),
      sourceId: z
        .string()
        .meta({ examples: ['local'] })
        .exactOptional(),
      destSourceId: z
        .string()
        .meta({ examples: ['s3-main'] })
        .exactOptional(),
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
  .input(
    z.object({
      oldFolder: z.string().meta({ examples: ['team/q1'] }),
      newFolder: z.string().meta({ examples: ['team/quarter-1'] }),
    }),
  )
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
    z.object({
      folder: z.string().meta({ examples: ['team/reports'] }),
      color: z
        .string()
        .nullable()
        .meta({ description: 'Empty string clears', examples: ['#ff9900'] })
        .exactOptional(),
    }),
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
  .input(
    z.object({
      folder: z.string().meta({ examples: ['team/reports'] }),
      encrypted: z.boolean().meta({ examples: [true] }),
    }),
  )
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
    z.object({
      token: z.string(),
      pass: z.string().exactOptional(),
      path: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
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
  .input(z.object({ folder: z.string(), file: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMediaGetViewedMapPhp = os
  .route({
    method: 'GET',
    path: '/api/media/getViewedMap.php',
    tags: ['Media'],
    summary: 'Get viewed media map',
    successDescription: 'Viewed map',
  })
  .input(z.object({ folder: z.string().exactOptional() }))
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
    z.object({
      folder: z.string().meta({ examples: ['root'] }),
      file: z.string().meta({ examples: ['video.mp4'] }),
      seconds: z
        .float32()
        .meta({ examples: [42.5] })
        .exactOptional(),
      duration: z
        .float32()
        .nullable()
        .meta({ examples: [3600] })
        .exactOptional(),
      completed: z.boolean().nullable().exactOptional(),
      clear: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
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
  .input(z.object({ sourceId: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOnlyofficeConfigPhp = os
  .route({
    method: 'GET',
    path: '/api/onlyoffice/config.php',
    tags: ['ONLYOFFICE'],
    summary: 'Get editor config for a file (signed URLs, callback)',
    successDescription: 'Editor config',
  })
  .input(
    z.object({
      folder: z.string().exactOptional(),
      file: z.string().exactOptional(),
      sourceId: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOnlyofficeSignedDownloadPhp = os
  .route({
    method: 'GET',
    path: '/api/onlyoffice/signed-download.php',
    tags: ['ONLYOFFICE'],
    summary: 'Serve a signed file blob to ONLYOFFICE',
    successDescription: 'File stream',
  })
  .input(z.object({ tok: z.string() }))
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
    z.object({
      folder: z.string().exactOptional(),
      user: z.string().exactOptional(),
      action: z.string().exactOptional(),
      source: z.string().exactOptional(),
      storage: z.string().exactOptional(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(5000),
        )
        .exactOptional(),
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
    z.object({
      folder: z.string().exactOptional(),
      user: z.string().exactOptional(),
      action: z.string().exactOptional(),
      source: z.string().exactOptional(),
      storage: z.string().exactOptional(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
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
  .input(z.object({ folder: z.string().exactOptional(), sourceId: z.string().exactOptional() }))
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
  .input(
    z.object({
      folder: z
        .string()
        .meta({ examples: ['root'] })
        .exactOptional(),
      name: z.string().meta({ examples: ['large.zip'] }),
      sourceId: z
        .string()
        .meta({ examples: ['local'] })
        .exactOptional(),
    }),
  )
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
  .input(
    z.object({
      folder: z.string().meta({ examples: ['team/archive'] }),
      sourceId: z
        .string()
        .meta({ examples: ['local'] })
        .exactOptional(),
    }),
  )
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      sourceId: z.string().exactOptional(),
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
  .input(z.object({ groups: z.object({}) }))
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
  .input(z.object({ slug: z.string() }))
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
  .input(z.object({ slug: z.string() }))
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
  .input(z.object({ portals: z.object({}) }))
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
  .input(z.object({ slug: z.string() }))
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
    z.object({
      slug: z.string().meta({ examples: ['client-portal'] }),
      form: z.object({
        name: z
          .string()
          .meta({ examples: ['Jane Doe'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['jane@example.com'] })
          .exactOptional(),
        reference: z
          .string()
          .meta({ examples: ['PO-123'] })
          .exactOptional(),
        notes: z
          .string()
          .meta({ examples: ['Please review'] })
          .exactOptional(),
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
    z.object({
      q: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      sourceId: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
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
  .input(
    z.object({
      oldPassword: z.string().meta({ examples: ['oldpass123'] }),
      newPassword: z.string().meta({ examples: ['newpass456'] }),
      confirmPassword: z.string().meta({ examples: ['newpass456'] }),
    }),
  )
  .output(
    z.object({
      success: z
        .string()
        .meta({ examples: ['Password updated successfully.'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProfileGetCurrentUserPhp = os
  .route({
    method: 'GET',
    path: '/api/profile/getCurrentUser.php',
    tags: ['Users'],
    successDescription: 'Current user',
  })
  .output(
    z.object({
      username: z.string().meta({ examples: ['ryan'] }),
      isAdmin: z.boolean(),
      totp_enabled: z.boolean(),
      profile_picture: z.string().meta({ examples: ['/api/public/profilePic.php?file=ryan.png'] }),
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
  .output(z.object({}))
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
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['TOTP disabled successfully.'] })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ recovery_code: z.string().meta({ examples: ['ABC123DEF456'] }) }))
  .output(
    z.object({
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
    }),
  )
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
  .output(
    z.object({
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      recoveryCode: z
        .string()
        .meta({ examples: ['ABC123DEF456'] })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ totp_code: z.string().meta({ examples: ['123456'] }) }))
  .output(
    z.object({
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Login successful'] })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ totp_enabled: z.boolean().meta({ examples: [false] }) }))
  .output(
    z.object({
      success: z
        .string()
        .meta({ examples: ['User panel updated: TOTP disabled'] })
        .exactOptional(),
    }),
  )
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
  .output(
    z.object({
      success: z.boolean().meta({ examples: [true] }),
      url: z
        .string()
        .meta({ examples: ['/api/public/profilePic.php?file=alice_9f3c2e1a8bcd.png'] }),
    }),
  )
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
    z.object({
      folder: z.string().meta({ examples: ['root'] }),
      sourceId: z
        .string()
        .meta({ examples: ['local'] })
        .exactOptional(),
      files: z.array(
        z.object({
          path: z.string().meta({ examples: ['team/reports/report.pdf'] }),
          size: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ examples: [123456] })
            .exactOptional(),
        }),
      ),
    }),
  )
  .output(
    z.object({
      existing: z
        .array(
          z.object({
            path: z.string().exactOptional(),
            size: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .nullable()
              .exactOptional(),
            sameSize: z.boolean().nullable().exactOptional(),
          }),
        )
        .exactOptional(),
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
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Temporary folder removed.'] })
        .exactOptional(),
    }),
  )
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
    z.xor([
      z.object({
        success: z
          .string()
          .meta({ examples: ['File uploaded successfully'] })
          .exactOptional(),
        newFilename: z
          .string()
          .meta({ examples: ['5f2d7c123a_example.png'] })
          .exactOptional(),
      }),
      z.object({
        status: z
          .string()
          .meta({ examples: ['chunk uploaded'] })
          .exactOptional(),
      }),
      z.object({
        csrf_expired: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        csrf_token: z
          .string()
          .meta({ examples: ['b1c2...f9'] })
          .exactOptional(),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

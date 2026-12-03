import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ user: v.string(), sourceId: v.optional(v.string()) }))
  .output(v.partial(v.object({ grants: v.object({}) })))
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
    v.union([
      v.object({
        user: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
        grants: v.pipe(v.object({}), v.description('Map of folder -> capabilities')),
      }),
      v.object({
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
        changes: v.array(
          v.object({
            user: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
            grants: v.object({}),
          }),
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
    v.object({
      setup: v.optional(v.string()),
      username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
      password: v.pipe(v.string(), v.metadata({ examples: ['securepassword'] })),
      isAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
    }),
  )
  .output(
    v.partial(
      v.object({
        success: v.pipe(v.string(), v.metadata({ examples: ['User added successfully'] })),
      }),
    ),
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
    v.object({
      username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
      newPassword: v.pipe(v.string(), v.metadata({ examples: ['newpass123'] })),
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
    v.partial(
      v.object({
        success: v.boolean(),
        command: v.string(),
        engine: v.nullable(v.string()),
        details: v.string(),
        error: v.string(),
      }),
    ),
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
  .input(v.partial(v.object({ sourceId: v.pipe(v.string(), v.metadata({ examples: ['local'] })) })))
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
    v.object({
      topFolders: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      topFiles: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      sourceId: v.optional(v.string()),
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
  .input(v.partial(v.object({ sourceId: v.pipe(v.string(), v.metadata({ examples: ['local'] })) })))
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
  .output(v.union([AdminGetConfigPublicSchema, AdminGetConfigAdminSchema]))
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
    v.array(
      v.partial(
        v.object({
          username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
          role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })),
        }),
      ),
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
    v.partial(
      v.object({
        providerUrl: v.pipe(v.string(), v.metadata({ examples: ['https://issuer.example.com'] })),
      }),
    ),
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
  .input(v.object({ file: v.picklist(['share_links.json', 'share_folder_links.json']) }))
  .output(v.union([ShareLinksMapSchema, ShareFolderLinksMapSchema]))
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
  .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })) }))
  .output(
    v.partial(
      v.object({
        success: v.pipe(v.string(), v.metadata({ examples: ['User removed successfully'] })),
      }),
    ),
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
    v.partial(
      v.object({
        all: v.pipe(
          v.boolean(),
          v.description('Sweep all sources when supported'),
          v.metadata({ examples: [true] }),
        ),
        purgeAll: v.pipe(
          v.boolean(),
          v.description('Remove all resumable temp folders, ignoring TTL'),
          v.metadata({ examples: [true] }),
        ),
        sourceId: v.pipe(
          v.string(),
          v.description('Optional source id to sweep'),
          v.metadata({ examples: ['local'] }),
        ),
      }),
    ),
  )
  .output(
    v.partial(
      v.object({
        success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        checked: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
        removed: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
        remaining: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
        sources: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      }),
    ),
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
    v.object({
      action: v.picklist(['generate', 'clear']),
      force: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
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
  .input(v.object({ license: v.pipe(v.string(), v.metadata({ examples: ['FRPRO-XXXX-XXXX'] })) }))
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
    v.object({
      permissions: v.array(
        v.partial(
          v.object({
            username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
            folderOnly: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            readOnly: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            disableUpload: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        success: v.pipe(
          v.string(),
          v.metadata({ examples: ['User permissions updated successfully.'] }),
        ),
      }),
    ),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      format: v.optional(v.picklist(['json', 'csv'])),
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
    v.object({
      username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
      password: v.pipe(v.string(), v.metadata({ examples: ['secretpassword'] })),
      remember_me: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      totp_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123456'] }))),
    }),
  )
  .output(
    v.partial(
      v.object({
        status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        success: v.pipe(v.string(), v.metadata({ examples: ['Login successful'] })),
        username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
        isAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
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
    v.union([
      v.partial(
        v.object({
          authenticated: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          isAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          totp_enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
          folderOnly: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
      v.partial(v.object({ setup: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
    v.partial(
      v.object({ success: v.pipe(v.string(), v.metadata({ examples: ['Login successful'] })) }),
    ),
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
    v.partial(
      v.object({
        csrf_token: v.pipe(v.string(), v.metadata({ examples: ['0123456789abcdef...'] })),
        share_url: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://yourdomain.com/share.php'] }),
        ),
      }),
    ),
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
    v.object({
      source: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
      destination: v.pipe(v.string(), v.metadata({ examples: ['userA/projects'] })),
      files: v.pipe(v.array(v.string()), v.metadata({ examples: [['report.pdf', 'notes.txt']] })),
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['new.txt'] })),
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
      file: v.pipe(v.string(), v.metadata({ examples: ['invoice.pdf'] })),
      expirationValue: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [60] })),
      ),
      expirationUnit: v.optional(
        v.pipe(
          v.picklist(['seconds', 'minutes', 'hours', 'days']),
          v.metadata({ examples: ['minutes'] }),
        ),
      ),
      password: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
    }),
  )
  .output(
    v.partial(
      v.object({
        token: v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/api/file/share.php?token=abc123'] })),
        expires: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1700000000] })),
      }),
    ),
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
      files: v.pipe(v.array(v.string()), v.metadata({ examples: [['old.docx', 'draft.md']] })),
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
    v.union([
      v.object({ deleteAll: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
      v.object({
        files: v.pipe(v.array(v.string()), v.metadata({ examples: [['trash/abc', 'trash/def']] })),
      }),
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
  .input(v.object({ folder: v.string(), file: v.string() }))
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
      files: v.pipe(v.array(v.string()), v.metadata({ examples: [['a.jpg', 'b.png']] })),
      format: v.optional(
        v.pipe(
          v.picklist(['zip', '7z']),
          v.description('Archive format'),
          v.metadata({ examples: ['zip'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        ok: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        token: v.string(),
        statusUrl: v.string(),
        downloadUrl: v.string(),
      }),
    ),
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
  .input(v.object({ k: v.string(), name: v.optional(v.string()) }))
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
      files: v.pipe(v.array(v.string()), v.metadata({ examples: [['archive.zip', 'archive.7z']] })),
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
  .input(v.object({ folder: v.string(), sourceId: v.optional(v.string()) }))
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
  .input(v.object({ sourceId: v.optional(v.string()) }))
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
    v.object({
      source: v.pipe(v.string(), v.metadata({ examples: ['inbox'] })),
      destination: v.pipe(v.string(), v.metadata({ examples: ['archive'] })),
      files: v.array(v.string()),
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
      oldName: v.pipe(v.string(), v.metadata({ examples: ['old.pdf'] })),
      newName: v.pipe(v.string(), v.metadata({ examples: ['new.pdf'] })),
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
  .input(
    v.object({
      files: v.pipe(v.array(v.string()), v.metadata({ examples: [['trash/12345.json']] })),
    }),
  )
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
      fileName: v.pipe(v.string(), v.metadata({ examples: ['readme.txt'] })),
      content: v.pipe(v.string(), v.metadata({ examples: ['Hello world'] })),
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
      file: v.pipe(v.string(), v.metadata({ examples: ['doc.md'] })),
      sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
      tags: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.metadata({ examples: ['work'] })),
                color: v.pipe(v.string(), v.metadata({ examples: ['#ff0000'] })),
              }),
            ),
          ),
          v.metadata({
            examples: [
              [
                { name: 'work', color: '#ff0000' },
                { name: 'urgent', color: '#00ff00' },
              ],
            ],
          }),
        ),
      ),
      deleteGlobal: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      tagToDelete: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] }))),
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
    v.object({
      token: v.string(),
      pass: v.optional(v.string()),
      view: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
      ),
      inline: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
      ),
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
  .input(v.object({ folder: v.optional(v.string()), file: v.string() }))
  .output(v.partial(v.object({ snippet: v.string(), truncated: v.boolean() })))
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
  .input(v.object({ folder: v.string(), file: v.string() }))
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
  .input(v.object({ k: v.string() }))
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
  .input(v.object({ folder: v.optional(v.string()), sourceId: v.optional(v.string()) }))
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
    v.object({
      folderName: v.pipe(v.string(), v.metadata({ examples: ['reports'] })),
      parent: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Parent folder (default root)'),
          v.metadata({ examples: ['root'] }),
        ),
      ),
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
      expirationValue: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [60] })),
      ),
      expirationUnit: v.optional(
        v.pipe(
          v.picklist(['seconds', 'minutes', 'hours', 'days']),
          v.metadata({ examples: ['minutes'] }),
        ),
      ),
      password: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
      allowUpload: v.optional(
        v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ examples: [0] })),
      ),
      allowSubfolders: v.optional(
        v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ examples: [0] })),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        token: v.pipe(v.string(), v.metadata({ examples: ['sf_abc123'] })),
        link: v.pipe(
          v.string(),
          v.metadata({ examples: ['/api/folder/shareFolder.php?token=sf_abc123'] }),
        ),
        expires: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1700000000] })),
      }),
    ),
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['userA/reports'] })),
      sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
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
  .input(v.object({ token: v.pipe(v.string(), v.metadata({ examples: ['sf_abc123'] })) }))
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
    v.object({
      token: v.string(),
      pass: v.optional(v.string()),
      file: v.optional(v.string()),
      path: v.optional(v.string()),
      inline: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
      ),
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
    v.object({ token: v.string(), pass: v.optional(v.string()), path: v.optional(v.string()) }),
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
      mode: v.picklist(['encrypt', 'decrypt']),
      totalFiles: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      ),
      totalBytes: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      ),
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
  .input(v.object({ jobId: v.string() }))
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
    v.object({
      jobId: v.pipe(v.string(), v.metadata({ examples: ['a1b2c3d4e5f6'] })),
      maxFiles: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] }))),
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
    v.object({
      folder: v.optional(v.string()),
      mode: v.optional(v.picklist(['encrypt', 'decrypt'])),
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
  .input(v.object({ folder: v.optional(v.string()) }))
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
  .input(v.object({ folder: v.optional(v.string()), sourceId: v.optional(v.string()) }))
  .output(
    v.array(
      v.partial(
        v.object({
          folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
          fileCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12] })),
          metadataFile: v.pipe(v.string(), v.metadata({ examples: ['/path/to/meta.json'] })),
        }),
      ),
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
    v.object({
      folder: v.optional(v.string()),
      sourceId: v.optional(v.string()),
      deep: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      depth: v.optional(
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
    v.object({
      folder: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(2000),
        ),
      ),
      cursor: v.optional(v.string()),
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
    v.object({
      source: v.pipe(v.string(), v.metadata({ examples: ['team/q1'] })),
      destination: v.pipe(v.string(), v.metadata({ examples: ['archive'] })),
      mode: v.optional(v.pipe(v.string(), v.metadata({ examples: ['move'] }))),
      sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
      destSourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['s3-main'] }))),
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
    v.object({
      oldFolder: v.pipe(v.string(), v.metadata({ examples: ['team/q1'] })),
      newFolder: v.pipe(v.string(), v.metadata({ examples: ['team/quarter-1'] })),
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
      color: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Empty string clears'),
          v.metadata({ examples: ['#ff9900'] }),
        ),
      ),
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
      encrypted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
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
    v.object({
      token: v.string(),
      pass: v.optional(v.string()),
      path: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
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
  .input(v.object({ folder: v.string(), file: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMediaGetViewedMapPhp = os
  .route({
    method: 'GET',
    path: '/api/media/getViewedMap.php',
    tags: ['Media'],
    summary: 'Get viewed media map',
    successDescription: 'Viewed map',
  })
  .input(v.object({ folder: v.optional(v.string()) }))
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
      file: v.pipe(v.string(), v.metadata({ examples: ['video.mp4'] })),
      seconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.metadata({ examples: [42.5] }),
        ),
      ),
      duration: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.metadata({ examples: [3600] }),
        ),
      ),
      completed: v.optional(v.nullable(v.boolean())),
      clear: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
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
  .input(v.object({ sourceId: v.optional(v.string()) }))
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
    v.object({
      folder: v.optional(v.string()),
      file: v.optional(v.string()),
      sourceId: v.optional(v.string()),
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
  .input(v.object({ tok: v.string() }))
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
    v.object({
      folder: v.optional(v.string()),
      user: v.optional(v.string()),
      action: v.optional(v.string()),
      source: v.optional(v.string()),
      storage: v.optional(v.string()),
      from: v.optional(v.string()),
      to: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(5000),
        ),
      ),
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
    v.object({
      folder: v.optional(v.string()),
      user: v.optional(v.string()),
      action: v.optional(v.string()),
      source: v.optional(v.string()),
      storage: v.optional(v.string()),
      from: v.optional(v.string()),
      to: v.optional(v.string()),
      limit: v.optional(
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
      ),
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
  .input(v.object({ folder: v.optional(v.string()), sourceId: v.optional(v.string()) }))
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
    v.object({
      folder: v.optional(v.pipe(v.string(), v.metadata({ examples: ['root'] }))),
      name: v.pipe(v.string(), v.metadata({ examples: ['large.zip'] })),
      sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['team/archive'] })),
      sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sourceId: v.optional(v.string()),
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
  .input(v.object({ groups: v.object({}) }))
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
  .input(v.object({ slug: v.string() }))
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
  .input(v.object({ slug: v.string() }))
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
  .input(v.object({ portals: v.object({}) }))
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
  .input(v.object({ slug: v.string() }))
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
    v.object({
      slug: v.pipe(v.string(), v.metadata({ examples: ['client-portal'] })),
      form: v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Jane Doe'] })),
          email: v.pipe(v.string(), v.metadata({ examples: ['jane@example.com'] })),
          reference: v.pipe(v.string(), v.metadata({ examples: ['PO-123'] })),
          notes: v.pipe(v.string(), v.metadata({ examples: ['Please review'] })),
        }),
      ),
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
    v.object({
      q: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      sourceId: v.optional(v.string()),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(
    v.object({
      oldPassword: v.pipe(v.string(), v.metadata({ examples: ['oldpass123'] })),
      newPassword: v.pipe(v.string(), v.metadata({ examples: ['newpass456'] })),
      confirmPassword: v.pipe(v.string(), v.metadata({ examples: ['newpass456'] })),
    }),
  )
  .output(
    v.partial(
      v.object({
        success: v.pipe(v.string(), v.metadata({ examples: ['Password updated successfully.'] })),
      }),
    ),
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
    v.object({
      username: v.pipe(v.string(), v.metadata({ examples: ['ryan'] })),
      isAdmin: v.boolean(),
      totp_enabled: v.boolean(),
      profile_picture: v.pipe(
        v.string(),
        v.metadata({ examples: ['/api/public/profilePic.php?file=ryan.png'] }),
      ),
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
  .output(v.object({}))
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
    v.partial(
      v.object({
        success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['TOTP disabled successfully.'] })),
      }),
    ),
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
  .input(
    v.object({ recovery_code: v.pipe(v.string(), v.metadata({ examples: ['ABC123DEF456'] })) }),
  )
  .output(v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })))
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
    v.partial(
      v.object({
        status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        recoveryCode: v.pipe(v.string(), v.metadata({ examples: ['ABC123DEF456'] })),
      }),
    ),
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
  .input(v.object({ totp_code: v.pipe(v.string(), v.metadata({ examples: ['123456'] })) }))
  .output(
    v.partial(
      v.object({
        status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Login successful'] })),
      }),
    ),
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
  .input(v.object({ totp_enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })) }))
  .output(
    v.partial(
      v.object({
        success: v.pipe(
          v.string(),
          v.metadata({ examples: ['User panel updated: TOTP disabled'] }),
        ),
      }),
    ),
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
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      url: v.pipe(
        v.string(),
        v.metadata({ examples: ['/api/public/profilePic.php?file=alice_9f3c2e1a8bcd.png'] }),
      ),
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
    v.object({
      folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
      sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
      files: v.array(
        v.object({
          path: v.pipe(v.string(), v.metadata({ examples: ['team/reports/report.pdf'] })),
          size: v.optional(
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
              v.metadata({ examples: [123456] }),
            ),
          ),
        }),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        existing: v.array(
          v.partial(
            v.object({
              path: v.string(),
              size: v.nullable(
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
              sameSize: v.nullable(v.boolean()),
            }),
          ),
        ),
      }),
    ),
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
    v.partial(
      v.object({
        success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Temporary folder removed.'] })),
      }),
    ),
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
    v.union([
      v.partial(
        v.object({
          success: v.pipe(v.string(), v.metadata({ examples: ['File uploaded successfully'] })),
          newFilename: v.pipe(v.string(), v.metadata({ examples: ['5f2d7c123a_example.png'] })),
        }),
      ),
      v.partial(
        v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['chunk uploaded'] })) }),
      ),
      v.partial(
        v.object({
          csrf_expired: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          csrf_token: v.pipe(v.string(), v.metadata({ examples: ['b1c2...f9'] })),
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

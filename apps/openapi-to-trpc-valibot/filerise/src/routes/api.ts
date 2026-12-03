import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdminGetConfigAdminSchema,
  AdminGetConfigPublicSchema,
  AdminUpdateConfigRequestSchema,
  ShareFolderLinksMapSchema,
  ShareLinksMapSchema,
  SimpleSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAdminAclGetGrantsPhp: t.procedure
    .input(v.object({ user: v.string(), sourceId: v.optional(v.string()) }))
    .output(v.partial(v.object({ grants: v.object({}) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminAclSaveGrantsPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminAddUserPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminChangeUserPasswordPhp: t.procedure
    .input(
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
        newPassword: v.pipe(v.string(), v.metadata({ examples: ['newpass123'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminClamavTestPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminDiskUsageDeleteSnapshotPhp: t.procedure
    .input(
      v.partial(v.object({ sourceId: v.pipe(v.string(), v.metadata({ examples: ['local'] })) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminDiskUsageSummaryPhp: t.procedure
    .input(
      v.partial(
        v.object({
          topFolders: v.pipe(v.number(), v.integer(), v.minValue(1)),
          topFiles: v.pipe(v.number(), v.integer(), v.minValue(0)),
          sourceId: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminDiskUsageTriggerScanPhp: t.procedure
    .input(
      v.partial(v.object({ sourceId: v.pipe(v.string(), v.metadata({ examples: ['local'] })) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminDownloadProBundlePhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminGetConfigPhp: t.procedure
    .output(v.union([AdminGetConfigPublicSchema, AdminGetConfigAdminSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminGetUsersPhp: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminInstallProBundlePhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminOidcDebugInfoPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminOidcTestPhp: t.procedure
    .input(
      v.partial(
        v.object({
          providerUrl: v.pipe(v.string(), v.metadata({ examples: ['https://issuer.example.com'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminReadMetadataPhp: t.procedure
    .input(v.object({ file: v.picklist(['share_links.json', 'share_folder_links.json']) }))
    .output(v.union([ShareLinksMapSchema, ShareFolderLinksMapSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminRemoveUserPhp: t.procedure
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })) }))
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.string(), v.metadata({ examples: ['User removed successfully'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminResumableCleanupPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSetEncryptionKeyPhp: t.procedure
    .input(
      v.object({
        action: v.picklist(['generate', 'clear']),
        force: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSetLicensePhp: t.procedure
    .input(v.object({ license: v.pipe(v.string(), v.metadata({ examples: ['FRPRO-XXXX-XXXX'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUpdateConfigPhp: t.procedure
    .input(AdminUpdateConfigRequestSchema)
    .output(SimpleSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUpdateUserPermissionsPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminVirusLogPhp: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1)),
          format: v.picklist(['json', 'csv']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthAuthPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthCheckAuthPhp: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthLoginBasicPhp: t.procedure
    .output(
      v.partial(
        v.object({ success: v.pipe(v.string(), v.metadata({ examples: ['Login successful'] })) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthLogoutPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAuthTokenPhp: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileCopyFilesPhp: t.procedure
    .input(
      v.object({
        source: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        destination: v.pipe(v.string(), v.metadata({ examples: ['userA/projects'] })),
        files: v.pipe(v.array(v.string()), v.metadata({ examples: [['report.pdf', 'notes.txt']] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileCreateFilePhp: t.procedure
    .input(
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['new.txt'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileCreateShareLinkPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileDeleteFilesPhp: t.procedure
    .input(
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        files: v.pipe(v.array(v.string()), v.metadata({ examples: [['old.docx', 'draft.md']] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileDeleteShareLinkPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFileDeleteTrashFilesPhp: t.procedure
    .input(
      v.union([
        v.object({ deleteAll: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
        v.object({
          files: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['trash/abc', 'trash/def']] }),
          ),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileDownloadPhp: t.procedure
    .input(v.object({ folder: v.string(), file: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileDownloadZipPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileDownloadZipFilePhp: t.procedure
    .input(v.object({ k: v.string(), name: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileExtractZipPhp: t.procedure
    .input(
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        files: v.pipe(
          v.array(v.string()),
          v.metadata({ examples: [['archive.zip', 'archive.7z']] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileGetFileListPhp: t.procedure
    .input(v.object({ folder: v.string(), sourceId: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileGetFileTagPhp: t.procedure
    .input(v.partial(v.object({ sourceId: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileGetShareLinksPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFileGetTrashItemsPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFileMoveFilesPhp: t.procedure
    .input(
      v.object({
        source: v.pipe(v.string(), v.metadata({ examples: ['inbox'] })),
        destination: v.pipe(v.string(), v.metadata({ examples: ['archive'] })),
        files: v.array(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFileRenameFilePhp: t.procedure
    .input(
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        oldName: v.pipe(v.string(), v.metadata({ examples: ['old.pdf'] })),
        newName: v.pipe(v.string(), v.metadata({ examples: ['new.pdf'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileRestoreFilesPhp: t.procedure
    .input(
      v.object({
        files: v.pipe(v.array(v.string()), v.metadata({ examples: [['trash/12345.json']] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFileSaveFilePhp: t.procedure
    .input(
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        fileName: v.pipe(v.string(), v.metadata({ examples: ['readme.txt'] })),
        content: v.pipe(v.string(), v.metadata({ examples: ['Hello world'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileSaveFileTagPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileSharePhp: t.procedure
    .input(
      v.object({
        token: v.string(),
        pass: v.optional(v.string()),
        view: v.optional(v.union([v.literal(0), v.literal(1)])),
        inline: v.optional(v.union([v.literal(0), v.literal(1)])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileSnippetPhp: t.procedure
    .input(v.object({ folder: v.optional(v.string()), file: v.string() }))
    .output(v.partial(v.object({ snippet: v.string(), truncated: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileThumbnailPhp: t.procedure
    .input(v.object({ folder: v.string(), file: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileZipStatusPhp: t.procedure.input(v.object({ k: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFolderCapabilitiesPhp: t.procedure
    .input(v.partial(v.object({ folder: v.string(), sourceId: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderCreateFolderPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderCreateShareFolderLinkPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderDeleteFolderPhp: t.procedure
    .input(
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['userA/reports'] })),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderDeleteShareFolderLinkPhp: t.procedure
    .input(v.object({ token: v.pipe(v.string(), v.metadata({ examples: ['sf_abc123'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderDownloadSharedFilePhp: t.procedure
    .input(
      v.object({
        token: v.string(),
        pass: v.optional(v.string()),
        file: v.optional(v.string()),
        path: v.optional(v.string()),
        inline: v.optional(v.union([v.literal(0), v.literal(1)])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderDownloadSharedFolderPhp: t.procedure
    .input(
      v.object({ token: v.string(), pass: v.optional(v.string()), path: v.optional(v.string()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderEncryptionJobStartPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderEncryptionJobStatusPhp: t.procedure
    .input(v.object({ jobId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderEncryptionJobTickPhp: t.procedure
    .input(
      v.object({
        jobId: v.pipe(v.string(), v.metadata({ examples: ['a1b2c3d4e5f6'] })),
        maxFiles: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderEncryptionPlanPhp: t.procedure
    .input(v.partial(v.object({ folder: v.string(), mode: v.picklist(['encrypt', 'decrypt']) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderGetFolderColorsPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFolderGetFolderEncryptionPhp: t.procedure
    .input(v.partial(v.object({ folder: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderGetFolderListPhp: t.procedure
    .input(v.partial(v.object({ folder: v.string(), sourceId: v.string() })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderGetShareFolderLinksPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFolderIsEmptyPhp: t.procedure
    .input(
      v.partial(
        v.object({
          folder: v.string(),
          sourceId: v.string(),
          deep: v.pipe(v.number(), v.integer()),
          depth: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderListChildrenPhp: t.procedure
    .input(
      v.partial(
        v.object({
          folder: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2000)),
          cursor: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderMoveFolderPhp: t.procedure
    .input(
      v.object({
        source: v.pipe(v.string(), v.metadata({ examples: ['team/q1'] })),
        destination: v.pipe(v.string(), v.metadata({ examples: ['archive'] })),
        mode: v.optional(v.pipe(v.string(), v.metadata({ examples: ['move'] }))),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
        destSourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['s3-main'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderRenameFolderPhp: t.procedure
    .input(
      v.object({
        oldFolder: v.pipe(v.string(), v.metadata({ examples: ['team/q1'] })),
        newFolder: v.pipe(v.string(), v.metadata({ examples: ['team/quarter-1'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderSaveFolderColorPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderSetFolderEncryptionPhp: t.procedure
    .input(
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
        encrypted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderShareFolderPhp: t.procedure
    .input(
      v.object({
        token: v.string(),
        pass: v.optional(v.string()),
        path: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderUploadToSharedFolderPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMediaGetProgressPhp: t.procedure
    .input(v.object({ folder: v.string(), file: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMediaGetViewedMapPhp: t.procedure
    .input(v.partial(v.object({ folder: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMediaUpdateProgressPhp: t.procedure
    .input(
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        file: v.pipe(v.string(), v.metadata({ examples: ['video.mp4'] })),
        seconds: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOnlyofficeCallbackPhp: t.procedure
    .input(v.partial(v.object({ sourceId: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOnlyofficeConfigPhp: t.procedure
    .input(v.partial(v.object({ folder: v.string(), file: v.string(), sourceId: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOnlyofficeSignedDownloadPhp: t.procedure.input(v.object({ tok: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOnlyofficeStatusPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProAuditExportCsvPhp: t.procedure
    .input(
      v.partial(
        v.object({
          folder: v.string(),
          user: v.string(),
          action: v.string(),
          source: v.string(),
          storage: v.string(),
          from: v.string(),
          to: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProAuditListPhp: t.procedure
    .input(
      v.partial(
        v.object({
          folder: v.string(),
          user: v.string(),
          action: v.string(),
          source: v.string(),
          storage: v.string(),
          from: v.string(),
          to: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProDiskUsageChildrenPhp: t.procedure
    .input(v.partial(v.object({ folder: v.string(), sourceId: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProDiskUsageDeleteFilePermanentPhp: t.procedure
    .input(
      v.object({
        folder: v.optional(v.pipe(v.string(), v.metadata({ examples: ['root'] }))),
        name: v.pipe(v.string(), v.metadata({ examples: ['large.zip'] })),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProDiskUsageDeleteFolderRecursivePhp: t.procedure
    .input(
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['team/archive'] })),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProDiskUsageTopFilesPhp: t.procedure
    .input(
      v.partial(
        v.object({ limit: v.pipe(v.number(), v.integer(), v.minValue(1)), sourceId: v.string() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProGroupsListPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProGroupsSavePhp: t.procedure.input(v.object({ groups: v.object({}) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProPortalsGetPhp: t.procedure.input(v.object({ slug: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProPortalsListPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProPortalsPublicMetaPhp: t.procedure.input(v.object({ slug: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProPortalsSavePhp: t.procedure.input(v.object({ portals: v.object({}) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProPortalsSubmissionsPhp: t.procedure.input(v.object({ slug: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProPortalsSubmitFormPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProPortalsUploadLogoPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProSearchQueryPhp: t.procedure
    .input(
      v.partial(
        v.object({
          q: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1)),
          sourceId: v.string(),
          force: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProUploadBrandLogoPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProfileChangePasswordPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileGetCurrentUserPhp: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileGetUserPermissionsPhp: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiProfileTotpDisablePhp: t.procedure
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['TOTP disabled successfully.'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProfileTotpRecoverPhp: t.procedure
    .input(
      v.object({ recovery_code: v.pipe(v.string(), v.metadata({ examples: ['ABC123DEF456'] })) }),
    )
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProfileTotpSaveCodePhp: t.procedure
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          recoveryCode: v.pipe(v.string(), v.metadata({ examples: ['ABC123DEF456'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileTotpSetupPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProfileTotpVerifyPhp: t.procedure
    .input(v.object({ totp_code: v.pipe(v.string(), v.metadata({ examples: ['123456'] })) }))
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Login successful'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiProfileUpdateUserPanelPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProfileUploadPicturePhp: t.procedure
    .output(
      v.object({
        success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        url: v.pipe(
          v.string(),
          v.metadata({ examples: ['/api/public/profilePic.php?file=alice_9f3c2e1a8bcd.png'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicSiteConfigPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadCheckExistingPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadRemoveChunksPhp: t.procedure
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Temporary folder removed.'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

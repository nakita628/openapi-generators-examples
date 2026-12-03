import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ user: z.string(), sourceId: z.string().exactOptional() }))
    .output(z.object({ grants: z.object({}).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminAclSaveGrantsPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminAddUserPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminChangeUserPasswordPhp: t.procedure
    .input(
      z.object({
        username: z.string().meta({ examples: ['johndoe'] }),
        newPassword: z.string().meta({ examples: ['newpass123'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminClamavTestPhp: t.procedure
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        command: z.string().exactOptional(),
        engine: z.string().nullable().exactOptional(),
        details: z.string().exactOptional(),
        error: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminDiskUsageDeleteSnapshotPhp: t.procedure
    .input(
      z.object({
        sourceId: z
          .string()
          .meta({ examples: ['local'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminDiskUsageSummaryPhp: t.procedure
    .input(
      z.object({
        topFolders: z.int().min(1).exactOptional(),
        topFiles: z.int().min(0).exactOptional(),
        sourceId: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminDiskUsageTriggerScanPhp: t.procedure
    .input(
      z.object({
        sourceId: z
          .string()
          .meta({ examples: ['local'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminDownloadProBundlePhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminGetConfigPhp: t.procedure
    .output(z.xor([AdminGetConfigPublicSchema, AdminGetConfigAdminSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminGetUsersPhp: t.procedure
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
      z.object({
        providerUrl: z
          .string()
          .meta({ examples: ['https://issuer.example.com'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminReadMetadataPhp: t.procedure
    .input(z.object({ file: z.enum(['share_links.json', 'share_folder_links.json']) }))
    .output(z.xor([ShareLinksMapSchema, ShareFolderLinksMapSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminRemoveUserPhp: t.procedure
    .input(z.object({ username: z.string().meta({ examples: ['johndoe'] }) }))
    .output(
      z.object({
        success: z
          .string()
          .meta({ examples: ['User removed successfully'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminResumableCleanupPhp: t.procedure
    .input(
      z.object({
        all: z
          .boolean()
          .meta({ description: 'Sweep all sources when supported', examples: [true] })
          .exactOptional(),
        purgeAll: z
          .boolean()
          .meta({
            description: 'Remove all resumable temp folders, ignoring TTL',
            examples: [true],
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSetEncryptionKeyPhp: t.procedure
    .input(
      z.object({
        action: z.enum(['generate', 'clear']),
        force: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSetLicensePhp: t.procedure
    .input(z.object({ license: z.string().meta({ examples: ['FRPRO-XXXX-XXXX'] }) }))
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminVirusLogPhp: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).exactOptional(),
        format: z.enum(['json', 'csv']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthAuthPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthCheckAuthPhp: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthLoginBasicPhp: t.procedure
    .output(
      z.object({
        success: z
          .string()
          .meta({ examples: ['Login successful'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthLogoutPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAuthTokenPhp: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileCopyFilesPhp: t.procedure
    .input(
      z.object({
        source: z.string().meta({ examples: ['root'] }),
        destination: z.string().meta({ examples: ['userA/projects'] }),
        files: z.array(z.string()).meta({ examples: [['report.pdf', 'notes.txt']] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileCreateFilePhp: t.procedure
    .input(
      z.object({
        folder: z.string().meta({ examples: ['root'] }),
        name: z.string().meta({ examples: ['new.txt'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileCreateShareLinkPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileDeleteFilesPhp: t.procedure
    .input(
      z.object({
        folder: z.string().meta({ examples: ['root'] }),
        files: z.array(z.string()).meta({ examples: [['old.docx', 'draft.md']] }),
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
      z.xor([
        z.object({ deleteAll: z.boolean().meta({ examples: [true] }) }),
        z.object({ files: z.array(z.string()).meta({ examples: [['trash/abc', 'trash/def']] }) }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileDownloadPhp: t.procedure
    .input(z.object({ folder: z.string(), file: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileDownloadZipPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileDownloadZipFilePhp: t.procedure
    .input(z.object({ k: z.string(), name: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileExtractZipPhp: t.procedure
    .input(
      z.object({
        folder: z.string().meta({ examples: ['root'] }),
        files: z.array(z.string()).meta({ examples: [['archive.zip', 'archive.7z']] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileGetFileListPhp: t.procedure
    .input(z.object({ folder: z.string(), sourceId: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileGetFileTagPhp: t.procedure
    .input(z.object({ sourceId: z.string().exactOptional() }))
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
      z.object({
        source: z.string().meta({ examples: ['inbox'] }),
        destination: z.string().meta({ examples: ['archive'] }),
        files: z.array(z.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFileRenameFilePhp: t.procedure
    .input(
      z.object({
        folder: z.string().meta({ examples: ['root'] }),
        oldName: z.string().meta({ examples: ['old.pdf'] }),
        newName: z.string().meta({ examples: ['new.pdf'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileRestoreFilesPhp: t.procedure
    .input(z.object({ files: z.array(z.string()).meta({ examples: [['trash/12345.json']] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFileSaveFilePhp: t.procedure
    .input(
      z.object({
        folder: z.string().meta({ examples: ['root'] }),
        fileName: z.string().meta({ examples: ['readme.txt'] }),
        content: z.string().meta({ examples: ['Hello world'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileSaveFileTagPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileSharePhp: t.procedure
    .input(
      z.object({
        token: z.string(),
        pass: z.string().exactOptional(),
        view: z.union([z.literal(0), z.literal(1)]).exactOptional(),
        inline: z.union([z.literal(0), z.literal(1)]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileSnippetPhp: t.procedure
    .input(z.object({ folder: z.string().exactOptional(), file: z.string() }))
    .output(
      z.object({ snippet: z.string().exactOptional(), truncated: z.boolean().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileThumbnailPhp: t.procedure
    .input(z.object({ folder: z.string(), file: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileZipStatusPhp: t.procedure.input(z.object({ k: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFolderCapabilitiesPhp: t.procedure
    .input(z.object({ folder: z.string().exactOptional(), sourceId: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderCreateFolderPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderCreateShareFolderLinkPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderDeleteFolderPhp: t.procedure
    .input(
      z.object({
        folder: z.string().meta({ examples: ['userA/reports'] }),
        sourceId: z
          .string()
          .meta({ examples: ['local'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderDeleteShareFolderLinkPhp: t.procedure
    .input(z.object({ token: z.string().meta({ examples: ['sf_abc123'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderDownloadSharedFilePhp: t.procedure
    .input(
      z.object({
        token: z.string(),
        pass: z.string().exactOptional(),
        file: z.string().exactOptional(),
        path: z.string().exactOptional(),
        inline: z.union([z.literal(0), z.literal(1)]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderDownloadSharedFolderPhp: t.procedure
    .input(
      z.object({
        token: z.string(),
        pass: z.string().exactOptional(),
        path: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderEncryptionJobStartPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderEncryptionJobStatusPhp: t.procedure
    .input(z.object({ jobId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderEncryptionJobTickPhp: t.procedure
    .input(
      z.object({
        jobId: z.string().meta({ examples: ['a1b2c3d4e5f6'] }),
        maxFiles: z
          .int()
          .meta({ examples: [2] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderEncryptionPlanPhp: t.procedure
    .input(
      z.object({
        folder: z.string().exactOptional(),
        mode: z.enum(['encrypt', 'decrypt']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderGetFolderColorsPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFolderGetFolderEncryptionPhp: t.procedure
    .input(z.object({ folder: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderGetFolderListPhp: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderGetShareFolderLinksPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFolderIsEmptyPhp: t.procedure
    .input(
      z.object({
        folder: z.string().exactOptional(),
        sourceId: z.string().exactOptional(),
        deep: z.int().exactOptional(),
        depth: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderListChildrenPhp: t.procedure
    .input(
      z.object({
        folder: z.string().exactOptional(),
        limit: z.int().min(1).max(2000).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderMoveFolderPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderRenameFolderPhp: t.procedure
    .input(
      z.object({
        oldFolder: z.string().meta({ examples: ['team/q1'] }),
        newFolder: z.string().meta({ examples: ['team/quarter-1'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderSaveFolderColorPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderSetFolderEncryptionPhp: t.procedure
    .input(
      z.object({
        folder: z.string().meta({ examples: ['team/reports'] }),
        encrypted: z.boolean().meta({ examples: [true] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderShareFolderPhp: t.procedure
    .input(
      z.object({
        token: z.string(),
        pass: z.string().exactOptional(),
        path: z.string().exactOptional(),
        page: z.int().min(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderUploadToSharedFolderPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMediaGetProgressPhp: t.procedure
    .input(z.object({ folder: z.string(), file: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMediaGetViewedMapPhp: t.procedure
    .input(z.object({ folder: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMediaUpdateProgressPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOnlyofficeCallbackPhp: t.procedure
    .input(z.object({ sourceId: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOnlyofficeConfigPhp: t.procedure
    .input(
      z.object({
        folder: z.string().exactOptional(),
        file: z.string().exactOptional(),
        sourceId: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOnlyofficeSignedDownloadPhp: t.procedure.input(z.object({ tok: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOnlyofficeStatusPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProAuditExportCsvPhp: t.procedure
    .input(
      z.object({
        folder: z.string().exactOptional(),
        user: z.string().exactOptional(),
        action: z.string().exactOptional(),
        source: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
        limit: z.int().min(1).max(5000).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProAuditListPhp: t.procedure
    .input(
      z.object({
        folder: z.string().exactOptional(),
        user: z.string().exactOptional(),
        action: z.string().exactOptional(),
        source: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
        limit: z.int().min(1).max(500).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProDiskUsageChildrenPhp: t.procedure
    .input(z.object({ folder: z.string().exactOptional(), sourceId: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProDiskUsageDeleteFilePermanentPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProDiskUsageDeleteFolderRecursivePhp: t.procedure
    .input(
      z.object({
        folder: z.string().meta({ examples: ['team/archive'] }),
        sourceId: z
          .string()
          .meta({ examples: ['local'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProDiskUsageTopFilesPhp: t.procedure
    .input(
      z.object({ limit: z.int().min(1).exactOptional(), sourceId: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProGroupsListPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProGroupsSavePhp: t.procedure.input(z.object({ groups: z.object({}) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProPortalsGetPhp: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProPortalsListPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProPortalsPublicMetaPhp: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProPortalsSavePhp: t.procedure.input(z.object({ portals: z.object({}) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProPortalsSubmissionsPhp: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProPortalsSubmitFormPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProPortalsUploadLogoPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProSearchQueryPhp: t.procedure
    .input(
      z.object({
        q: z.string().exactOptional(),
        limit: z.int().min(1).exactOptional(),
        sourceId: z.string().exactOptional(),
        force: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProUploadBrandLogoPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProfileChangePasswordPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileGetCurrentUserPhp: t.procedure
    .output(
      z.object({
        username: z.string().meta({ examples: ['ryan'] }),
        isAdmin: z.boolean(),
        totp_enabled: z.boolean(),
        profile_picture: z
          .string()
          .meta({ examples: ['/api/public/profilePic.php?file=ryan.png'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileGetUserPermissionsPhp: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiProfileTotpDisablePhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProfileTotpRecoverPhp: t.procedure
    .input(z.object({ recovery_code: z.string().meta({ examples: ['ABC123DEF456'] }) }))
    .output(
      z.object({
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProfileTotpSaveCodePhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileTotpSetupPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProfileTotpVerifyPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiProfileUpdateUserPanelPhp: t.procedure
    .input(z.object({ totp_enabled: z.boolean().meta({ examples: [false] }) }))
    .output(
      z.object({
        success: z
          .string()
          .meta({ examples: ['User panel updated: TOTP disabled'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProfileUploadPicturePhp: t.procedure
    .output(
      z.object({
        success: z.boolean().meta({ examples: [true] }),
        url: z
          .string()
          .meta({ examples: ['/api/public/profilePic.php?file=alice_9f3c2e1a8bcd.png'] }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadRemoveChunksPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadPhp: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

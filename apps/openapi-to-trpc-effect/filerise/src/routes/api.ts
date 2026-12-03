import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, sourceId: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ grants: Schema.optionalKey(Schema.Struct({})) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminAclSaveGrantsPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            user: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
            sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
            grants: Schema.Struct({}).annotate({ description: 'Map of folder -> capabilities' }),
          }),
          Schema.Struct({
            sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
            changes: Schema.Array(
              Schema.Struct({
                user: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
                grants: Schema.Struct({}),
              }),
            ),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminAddUserPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          setup: Schema.optionalKey(Schema.String),
          username: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
          password: Schema.String.annotate({ jsonSchemaExamples: ['securepassword'] }),
          isAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['User added successfully'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminChangeUserPasswordPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
          newPassword: Schema.String.annotate({ jsonSchemaExamples: ['newpass123'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminClamavTestPhp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean),
          command: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.NullOr(Schema.String)),
          details: Schema.optionalKey(Schema.String),
          error: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminDiskUsageDeleteSnapshotPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminDiskUsageSummaryPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topFolders: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          topFiles: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          sourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminDiskUsageTriggerScanPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminDownloadProBundlePhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminGetConfigPhp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([AdminGetConfigPublicSchema, AdminGetConfigAdminSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminGetUsersPhp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            username: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
            ),
            role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerUrl: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://issuer.example.com'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminReadMetadataPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ file: Schema.Literals(['share_links.json', 'share_folder_links.json']) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Union([ShareLinksMapSchema, ShareFolderLinksMapSchema])),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminRemoveUserPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['User removed successfully'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminResumableCleanupPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Sweep all sources when supported',
              jsonSchemaExamples: [true],
            }),
          ),
          purgeAll: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Remove all resumable temp folders, ignoring TTL',
              jsonSchemaExamples: [true],
            }),
          ),
          sourceId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional source id to sweep',
              jsonSchemaExamples: ['local'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          checked: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
          ),
          removed: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
          ),
          remaining: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
          ),
          sources: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSetEncryptionKeyPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['generate', 'clear']),
          force: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSetLicensePhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          license: Schema.String.annotate({ jsonSchemaExamples: ['FRPRO-XXXX-XXXX'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUpdateConfigPhp: t.procedure
    .input(Schema.toStandardSchemaV1(AdminUpdateConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(SimpleSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUpdateUserPermissionsPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissions: Schema.Array(
            Schema.Struct({
              username: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
              ),
              folderOnly: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              ),
              readOnly: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
              disableUpload: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['User permissions updated successfully.'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminVirusLogPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          format: Schema.optionalKey(Schema.Literals(['json', 'csv'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthAuthPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
          password: Schema.String.annotate({ jsonSchemaExamples: ['secretpassword'] }),
          remember_me: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          totp_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123456'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          success: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Login successful'] }),
          ),
          username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] })),
          isAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthCheckAuthPhp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            authenticated: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
            isAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            totp_enabled: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            ),
            username: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
            ),
            folderOnly: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            ),
          }),
          Schema.Struct({
            setup: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthLoginBasicPhp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Login successful'] }),
          ),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          csrf_token: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['0123456789abcdef...'] }),
          ),
          share_url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://yourdomain.com/share.php'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileCopyFilesPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          destination: Schema.String.annotate({ jsonSchemaExamples: ['userA/projects'] }),
          files: Schema.Array(Schema.String).annotate({
            jsonSchemaExamples: [['report.pdf', 'notes.txt']],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileCreateFilePhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          name: Schema.String.annotate({ jsonSchemaExamples: ['new.txt'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileCreateShareLinkPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          file: Schema.String.annotate({ jsonSchemaExamples: ['invoice.pdf'] }),
          expirationValue: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [60] }),
          ),
          expirationUnit: Schema.optionalKey(
            Schema.Literals(['seconds', 'minutes', 'hours', 'days']).annotate({
              jsonSchemaExamples: ['minutes'],
            }),
          ),
          password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc123'] })),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/api/file/share.php?token=abc123'] }),
          ),
          expires: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1700000000] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileDeleteFilesPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          files: Schema.Array(Schema.String).annotate({
            jsonSchemaExamples: [['old.docx', 'draft.md']],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileDeleteShareLinkPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFileDeleteTrashFilesPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ deleteAll: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }) }),
          Schema.Struct({
            files: Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['trash/abc', 'trash/def']],
            }),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileDownloadPhp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.String, file: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileDownloadZipPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          files: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['a.jpg', 'b.png']] }),
          format: Schema.optionalKey(
            Schema.Literals(['zip', '7z']).annotate({
              description: 'Archive format',
              jsonSchemaExamples: ['zip'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          token: Schema.optionalKey(Schema.String),
          statusUrl: Schema.optionalKey(Schema.String),
          downloadUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileDownloadZipFilePhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ k: Schema.String, name: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileExtractZipPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          files: Schema.Array(Schema.String).annotate({
            jsonSchemaExamples: [['archive.zip', 'archive.7z']],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileGetFileListPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ folder: Schema.String, sourceId: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileGetFileTagPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.optionalKey(Schema.String) })),
    )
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({ jsonSchemaExamples: ['inbox'] }),
          destination: Schema.String.annotate({ jsonSchemaExamples: ['archive'] }),
          files: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFileRenameFilePhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          oldName: Schema.String.annotate({ jsonSchemaExamples: ['old.pdf'] }),
          newName: Schema.String.annotate({ jsonSchemaExamples: ['new.pdf'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileRestoreFilesPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          files: Schema.Array(Schema.String).annotate({
            jsonSchemaExamples: [['trash/12345.json']],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiFileSaveFilePhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          fileName: Schema.String.annotate({ jsonSchemaExamples: ['readme.txt'] }),
          content: Schema.String.annotate({ jsonSchemaExamples: ['Hello world'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFileSaveFileTagPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          file: Schema.String.annotate({ jsonSchemaExamples: ['doc.md'] }),
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['work'] })),
                color: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['#ff0000'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
                [
                  { name: 'work', color: '#ff0000' },
                  { name: 'urgent', color: '#00ff00' },
                ],
              ],
            }),
          ),
          deleteGlobal: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          tagToDelete: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileSharePhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          pass: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(Schema.Literals([0, 1])),
          inline: Schema.optionalKey(Schema.Literals([0, 1])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileSnippetPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ folder: Schema.optionalKey(Schema.String), file: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          snippet: Schema.optionalKey(Schema.String),
          truncated: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileThumbnailPhp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.String, file: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFileZipStatusPhp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ k: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderCapabilitiesPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          sourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderCreateFolderPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderName: Schema.String.annotate({ jsonSchemaExamples: ['reports'] }),
          parent: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Parent folder (default root)',
              jsonSchemaExamples: ['root'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderCreateShareFolderLinkPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['team/reports'] }),
          expirationValue: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [60] }),
          ),
          expirationUnit: Schema.optionalKey(
            Schema.Literals(['seconds', 'minutes', 'hours', 'days']).annotate({
              jsonSchemaExamples: ['minutes'],
            }),
          ),
          password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          allowUpload: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({ jsonSchemaExamples: [0] }),
          ),
          allowSubfolders: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['sf_abc123'] })),
          link: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['/api/folder/shareFolder.php?token=sf_abc123'],
            }),
          ),
          expires: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1700000000] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderDeleteFolderPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['userA/reports'] }),
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderDeleteShareFolderLinkPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String.annotate({ jsonSchemaExamples: ['sf_abc123'] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderDownloadSharedFilePhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          pass: Schema.optionalKey(Schema.String),
          file: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          inline: Schema.optionalKey(Schema.Literals([0, 1])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderDownloadSharedFolderPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          pass: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderEncryptionJobStartPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['team/reports'] }),
          mode: Schema.Literals(['encrypt', 'decrypt']),
          totalFiles: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          totalBytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderEncryptionJobStatusPhp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderEncryptionJobTickPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.annotate({ jsonSchemaExamples: ['a1b2c3d4e5f6'] }),
          maxFiles: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderEncryptionPlanPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          mode: Schema.optionalKey(Schema.Literals(['encrypt', 'decrypt'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderGetFolderColorsPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFolderGetFolderEncryptionPhp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderGetFolderListPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          sourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            folder: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['team/reports'] }),
            ),
            fileCount: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
            ),
            metadataFile: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['/path/to/meta.json'] }),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          sourceId: Schema.optionalKey(Schema.String),
          deep: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          depth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderListChildrenPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2000),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderMoveFolderPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({ jsonSchemaExamples: ['team/q1'] }),
          destination: Schema.String.annotate({ jsonSchemaExamples: ['archive'] }),
          mode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['move'] })),
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
          destSourceId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['s3-main'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderRenameFolderPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oldFolder: Schema.String.annotate({ jsonSchemaExamples: ['team/q1'] }),
          newFolder: Schema.String.annotate({ jsonSchemaExamples: ['team/quarter-1'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderSaveFolderColorPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['team/reports'] }),
          color: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Empty string clears',
              jsonSchemaExamples: ['#ff9900'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderSetFolderEncryptionPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['team/reports'] }),
          encrypted: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderShareFolderPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          pass: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderUploadToSharedFolderPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMediaGetProgressPhp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.String, file: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMediaGetViewedMapPhp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMediaUpdateProgressPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          file: Schema.String.annotate({ jsonSchemaExamples: ['video.mp4'] }),
          seconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [42.5] }),
          ),
          duration: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ).annotate({ jsonSchemaExamples: [3600] }),
          ),
          completed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          clear: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOnlyofficeCallbackPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOnlyofficeConfigPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          file: Schema.optionalKey(Schema.String),
          sourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOnlyofficeSignedDownloadPhp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tok: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOnlyofficeStatusPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProAuditExportCsvPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          action: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(5000),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProAuditListPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          action: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          to: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProDiskUsageChildrenPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String),
          sourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProDiskUsageDeleteFilePermanentPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['root'] })),
          name: Schema.String.annotate({ jsonSchemaExamples: ['large.zip'] }),
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProDiskUsageDeleteFolderRecursivePhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['team/archive'] }),
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProDiskUsageTopFilesPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProGroupsListPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProGroupsSavePhp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groups: Schema.Struct({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProPortalsGetPhp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProPortalsListPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProPortalsPublicMetaPhp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProPortalsSavePhp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ portals: Schema.Struct({}) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProPortalsSubmissionsPhp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProPortalsSubmitFormPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ jsonSchemaExamples: ['client-portal'] }),
          form: Schema.Struct({
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Jane Doe'] })),
            email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['jane@example.com'] }),
            ),
            reference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PO-123'] }),
            ),
            notes: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Please review'] }),
            ),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProPortalsUploadLogoPhp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProSearchQueryPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          sourceId: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oldPassword: Schema.String.annotate({ jsonSchemaExamples: ['oldpass123'] }),
          newPassword: Schema.String.annotate({ jsonSchemaExamples: ['newpass456'] }),
          confirmPassword: Schema.String.annotate({ jsonSchemaExamples: ['newpass456'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Password updated successfully.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileGetCurrentUserPhp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['ryan'] }),
          isAdmin: Schema.Boolean,
          totp_enabled: Schema.Boolean,
          profile_picture: Schema.String.annotate({
            jsonSchemaExamples: ['/api/public/profilePic.php?file=ryan.png'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProfileGetUserPermissionsPhp: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiProfileTotpDisablePhp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['TOTP disabled successfully.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProfileTotpRecoverPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recovery_code: Schema.String.annotate({ jsonSchemaExamples: ['ABC123DEF456'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProfileTotpSaveCodePhp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          recoveryCode: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ABC123DEF456'] }),
          ),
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ totp_code: Schema.String.annotate({ jsonSchemaExamples: ['123456'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Login successful'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiProfileUpdateUserPanelPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ totp_enabled: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['User panel updated: TOTP disabled'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProfileUploadPicturePhp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          url: Schema.String.annotate({
            jsonSchemaExamples: ['/api/public/profilePic.php?file=alice_9f3c2e1a8bcd.png'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPublicSiteConfigPhp: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUploadCheckExistingPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
          sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
          files: Schema.Array(
            Schema.Struct({
              path: Schema.String.annotate({ jsonSchemaExamples: ['team/reports/report.pdf'] }),
              size: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ jsonSchemaExamples: [123456] }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          existing: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                path: Schema.optionalKey(Schema.String),
                size: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                  ),
                ),
                sameSize: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Temporary folder removed.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadUploadPhp: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            success: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['File uploaded successfully'] }),
            ),
            newFilename: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['5f2d7c123a_example.png'] }),
            ),
          }),
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['chunk uploaded'] }),
            ),
          }),
          Schema.Struct({
            csrf_expired: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
            csrf_token: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['b1c2...f9'] }),
            ),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

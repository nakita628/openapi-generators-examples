import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateDriveGroupResponseSchema,
  CreateDriveResponseSchema,
  CreateFileResponseSchema,
  CreateFolderResponseSchema,
  CreateSharedLinkResponseSchema,
  CreateUploadSessionResponseSchema,
  CreatedAtSchema,
  CreatedBySchema,
  DeleteDriveGroupResponseSchema,
  DeleteDriveResponseSchema,
  DeleteFileResponseSchema,
  DeleteFolderResponseSchema,
  DeleteSharedLinkResponseSchema,
  DeleteUploadSessionResponseSchema,
  DescriptionSchema,
  DriveGroupsFilterSchema,
  DrivesFilterSchema,
  ExpiresAtSchema,
  FileSizeSchema,
  FilesFilterSchema,
  FilesSortSchema,
  GetDriveGroupResponseSchema,
  GetDriveGroupsResponseSchema,
  GetDriveResponseSchema,
  GetDrivesResponseSchema,
  GetFileResponseSchema,
  GetFilesResponseSchema,
  GetFolderResponseSchema,
  GetSharedLinkResponseSchema,
  GetSharedLinksResponseSchema,
  GetUploadSessionResponseSchema,
  IdSchema,
  ParentFolderIdSchema,
  PassThroughQuerySchema,
  SharedLinkTargetSchema,
  UpdateDriveGroupResponseSchema,
  UpdateDriveResponseSchema,
  UpdateFileResponseSchema,
  UpdateFolderResponseSchema,
  UpdateSharedLinkResponseSchema,
  UpdateUploadSessionResponseSchema,
  UpdatedAtSchema,
  UpdatedBySchema,
} from '../components'

const t = initTRPC.create()

export const fileStorageRouter = t.router({
  getFileStorageDriveGroups: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        filter: v.optional(DriveGroupsFilterSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetDriveGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageDriveGroups: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        description: v.optional(DescriptionSchema),
        display_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The display name of the drive group'),
            v.metadata({ examples: ['accounting'] }),
          ),
        ),
        id: IdSchema,
        name: v.pipe(
          v.string(),
          v.description('The name of the drive group'),
          v.metadata({ examples: ['accounting'] }),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(CreateDriveGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageDriveGroupsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetDriveGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageDriveGroupsId: t.procedure
    .input(v.object({ id: v.string(), raw: v.optional(v.boolean(), false) }))
    .output(DeleteDriveGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageDriveGroupsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        description: v.optional(DescriptionSchema),
        display_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The display name of the drive group'),
            v.metadata({ examples: ['accounting'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the drive group'),
          v.metadata({ examples: ['accounting'] }),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(UpdateDriveGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageDrives: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        filter: v.optional(DrivesFilterSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetDrivesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageDrives: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        description: v.optional(DescriptionSchema),
        id: IdSchema,
        name: v.pipe(
          v.string(),
          v.description('The name of the drive'),
          v.metadata({ examples: ['Project Resources'] }),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(CreateDriveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageDrivesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetDriveResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageDrivesId: t.procedure
    .input(v.object({ id: v.string(), raw: v.optional(v.boolean(), false) }))
    .output(DeleteDriveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageDrivesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        description: v.optional(DescriptionSchema),
        name: v.pipe(
          v.string(),
          v.description('The name of the drive'),
          v.metadata({ examples: ['Project Resources'] }),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(UpdateDriveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFiles: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        filter: v.optional(FilesFilterSchema),
        sort: v.optional(FilesSortSchema),
        pass_through: v.optional(PassThroughQuerySchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFiles: t.procedure
    .input(v.object({ raw: v.optional(v.boolean(), false) }))
    .output(CreateFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFilesSearch: t.procedure
    .input(
      v.object({
        pass_through: v.optional(PassThroughQuerySchema),
        fields: v.optional(v.nullable(v.string())),
        drive_id: v.optional(
          v.pipe(
            v.string(),
            v.description('ID of the drive to filter on'),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
        query: v.pipe(
          v.string(),
          v.description('The query to search for. May match across multiple fields.'),
          v.metadata({ examples: ['logo jpg'] }),
        ),
      }),
    )
    .output(GetFilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFilesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageFilesId: t.procedure
    .input(v.object({ id: v.string(), raw: v.optional(v.boolean(), false) }))
    .output(DeleteFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageFilesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the file.'),
            v.metadata({ examples: ['Renamed PDF Document'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the file.'),
            v.metadata({ examples: ['New Name.pdf'] }),
          ),
        ),
        parent_folder_id: v.optional(ParentFolderIdSchema),
      }),
    )
    .output(UpdateFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFilesIdDownload: t.procedure
    .input(v.object({ id: v.string(), fields: v.optional(v.nullable(v.string())) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFolders: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the folder.'),
            v.metadata({ examples: ['My Personal Documents'] }),
          ),
        ),
        drive_id: v.optional(
          v.pipe(
            v.string(),
            v.description('ID of the drive to create the folder in.'),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
        id: v.optional(IdSchema),
        name: v.pipe(
          v.string(),
          v.description('The name of the folder.'),
          v.metadata({ examples: ['Documents'] }),
        ),
        parent_folder_id: ParentFolderIdSchema,
      }),
    )
    .output(CreateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFoldersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetFolderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageFoldersId: t.procedure
    .input(v.object({ id: v.string(), raw: v.optional(v.boolean(), false) }))
    .output(DeleteFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageFoldersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of the folder.'),
            v.metadata({ examples: ['My Personal Documents'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the folder.'),
            v.metadata({ examples: ['Documents'] }),
          ),
        ),
        parent_folder_id: v.optional(ParentFolderIdSchema),
      }),
    )
    .output(UpdateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFoldersIdCopy: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the folder.'),
            v.metadata({ examples: ['Documents'] }),
          ),
        ),
        parent_folder_id: ParentFolderIdSchema,
      }),
    )
    .output(UpdateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageSharedLinks: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetSharedLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageSharedLinks: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        created_at: v.optional(CreatedAtSchema),
        download_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL that can be used to download the file.'),
            v.metadata({
              examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
            }),
          ),
        ),
        expires_at: v.optional(ExpiresAtSchema),
        password: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional password for the shared link.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        password_protected: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicated if the shared link is password protected.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.picklist(['public', 'company']),
            v.description('The scope of the shared link.'),
            v.metadata({ examples: ['company'] }),
          ),
        ),
        target: v.optional(SharedLinkTargetSchema),
        target_id: v.pipe(
          v.string(),
          v.description('The ID of the file or folder to link.'),
          v.metadata({ writeOnly: true }),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL that can be used to view the file.'),
            v.metadata({
              examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
              readOnly: true,
            }),
          ),
        ),
      }),
    )
    .output(CreateSharedLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageSharedLinksId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetSharedLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageSharedLinksId: t.procedure
    .input(v.object({ id: v.string(), raw: v.optional(v.boolean(), false) }))
    .output(DeleteSharedLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageSharedLinksId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        created_at: v.optional(CreatedAtSchema),
        download_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL that can be used to download the file.'),
            v.metadata({
              examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
            }),
          ),
        ),
        expires_at: v.optional(ExpiresAtSchema),
        password: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional password for the shared link.'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        password_protected: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicated if the shared link is password protected.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.picklist(['public', 'company']),
            v.description('The scope of the shared link.'),
            v.metadata({ examples: ['company'] }),
          ),
        ),
        target: v.optional(SharedLinkTargetSchema),
        target_id: v.pipe(
          v.string(),
          v.description('The ID of the file or folder to link.'),
          v.metadata({ writeOnly: true }),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL that can be used to view the file.'),
            v.metadata({
              examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
              readOnly: true,
            }),
          ),
        ),
      }),
    )
    .output(UpdateSharedLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageUploadSessions: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        drive_id: v.optional(
          v.pipe(
            v.string(),
            v.description('ID of the drive to upload to.'),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the file.'),
          v.metadata({ examples: ['Documents'] }),
        ),
        parent_folder_id: ParentFolderIdSchema,
        size: FileSizeSchema,
      }),
    )
    .output(CreateUploadSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageUploadSessionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetUploadSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFileStorageUploadSessionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        part_number: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(10000)),
          v.metadata({ examples: [0] }),
        ),
        raw: v.optional(v.boolean(), false),
      }),
    )
    .output(UpdateUploadSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageUploadSessionsId: t.procedure
    .input(v.object({ id: v.string(), raw: v.optional(v.boolean(), false) }))
    .output(DeleteUploadSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageUploadSessionsIdFinish: t.procedure
    .input(v.object({ id: v.string(), raw: v.optional(v.boolean(), false) }))
    .output(GetFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

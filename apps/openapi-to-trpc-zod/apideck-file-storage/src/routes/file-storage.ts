import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        filter: DriveGroupsFilterSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetDriveGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageDriveGroups: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        description: DescriptionSchema.exactOptional(),
        display_name: z
          .string()
          .meta({ description: 'The display name of the drive group', examples: ['accounting'] })
          .exactOptional(),
        id: IdSchema,
        name: z
          .string()
          .meta({ description: 'The name of the drive group', examples: ['accounting'] }),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateDriveGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageDriveGroupsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetDriveGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageDriveGroupsId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteDriveGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageDriveGroupsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        description: DescriptionSchema.exactOptional(),
        display_name: z
          .string()
          .meta({ description: 'The display name of the drive group', examples: ['accounting'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the drive group', examples: ['accounting'] }),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateDriveGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageDrives: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        filter: DrivesFilterSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetDrivesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageDrives: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        description: DescriptionSchema.exactOptional(),
        id: IdSchema,
        name: z
          .string()
          .meta({ description: 'The name of the drive', examples: ['Project Resources'] }),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateDriveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageDrivesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetDriveResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageDrivesId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteDriveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageDrivesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        description: DescriptionSchema.exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the drive', examples: ['Project Resources'] }),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateDriveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFiles: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        filter: FilesFilterSchema.exactOptional(),
        sort: FilesSortSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFiles: t.procedure
    .input(z.object({ raw: z.boolean().default(false).exactOptional() }))
    .output(CreateFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFilesSearch: t.procedure
    .input(
      z.object({
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
        drive_id: z
          .string()
          .meta({ description: 'ID of the drive to filter on', examples: ['1234'] })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description: 'The query to search for. May match across multiple fields.',
            examples: ['logo jpg'],
          }),
      }),
    )
    .output(GetFilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFilesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageFilesId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageFilesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Optional description of the file.',
            examples: ['Renamed PDF Document'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the file.', examples: ['New Name.pdf'] })
          .exactOptional(),
        parent_folder_id: ParentFolderIdSchema.exactOptional(),
      }),
    )
    .output(UpdateFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFilesIdDownload: t.procedure
    .input(z.object({ id: z.string(), fields: z.string().nullable().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFolders: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Optional description of the folder.',
            examples: ['My Personal Documents'],
          })
          .exactOptional(),
        drive_id: z
          .string()
          .meta({ description: 'ID of the drive to create the folder in.', examples: ['1234'] })
          .exactOptional(),
        id: IdSchema.exactOptional(),
        name: z.string().meta({ description: 'The name of the folder.', examples: ['Documents'] }),
        parent_folder_id: ParentFolderIdSchema,
      }),
    )
    .output(CreateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFoldersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetFolderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageFoldersId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageFoldersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Optional description of the folder.',
            examples: ['My Personal Documents'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the folder.', examples: ['Documents'] })
          .exactOptional(),
        parent_folder_id: ParentFolderIdSchema.exactOptional(),
      }),
    )
    .output(UpdateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFoldersIdCopy: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the folder.', examples: ['Documents'] })
          .exactOptional(),
        parent_folder_id: ParentFolderIdSchema,
      }),
    )
    .output(UpdateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageSharedLinks: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetSharedLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageSharedLinks: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        download_url: z
          .string()
          .meta({
            description: 'The URL that can be used to download the file.',
            examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
          })
          .exactOptional(),
        expires_at: ExpiresAtSchema.exactOptional(),
        password: z
          .string()
          .nullable()
          .meta({ description: 'Optional password for the shared link.', writeOnly: true })
          .exactOptional(),
        password_protected: z
          .boolean()
          .meta({
            description: 'Indicated if the shared link is password protected.',
            readOnly: true,
          })
          .exactOptional(),
        scope: z
          .enum(['public', 'company'])
          .meta({ description: 'The scope of the shared link.', examples: ['company'] })
          .exactOptional(),
        target: SharedLinkTargetSchema.exactOptional(),
        target_id: z
          .string()
          .meta({ description: 'The ID of the file or folder to link.', writeOnly: true }),
        updated_at: UpdatedAtSchema.exactOptional(),
        url: z
          .string()
          .meta({
            description: 'The URL that can be used to view the file.',
            examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(CreateSharedLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageSharedLinksId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetSharedLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageSharedLinksId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteSharedLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageSharedLinksId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        download_url: z
          .string()
          .meta({
            description: 'The URL that can be used to download the file.',
            examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
          })
          .exactOptional(),
        expires_at: ExpiresAtSchema.exactOptional(),
        password: z
          .string()
          .nullable()
          .meta({ description: 'Optional password for the shared link.', writeOnly: true })
          .exactOptional(),
        password_protected: z
          .boolean()
          .meta({
            description: 'Indicated if the shared link is password protected.',
            readOnly: true,
          })
          .exactOptional(),
        scope: z
          .enum(['public', 'company'])
          .meta({ description: 'The scope of the shared link.', examples: ['company'] })
          .exactOptional(),
        target: SharedLinkTargetSchema.exactOptional(),
        target_id: z
          .string()
          .meta({ description: 'The ID of the file or folder to link.', writeOnly: true }),
        updated_at: UpdatedAtSchema.exactOptional(),
        url: z
          .string()
          .meta({
            description: 'The URL that can be used to view the file.',
            examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(UpdateSharedLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageUploadSessions: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        drive_id: z
          .string()
          .meta({ description: 'ID of the drive to upload to.', examples: ['1234'] })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the file.', examples: ['Documents'] }),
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
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetUploadSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFileStorageUploadSessionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        part_number: z
          .number()
          .min(0)
          .max(10000)
          .meta({ examples: [0] }),
        raw: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(UpdateUploadSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageUploadSessionsId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteUploadSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageUploadSessionsIdFinish: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(GetFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

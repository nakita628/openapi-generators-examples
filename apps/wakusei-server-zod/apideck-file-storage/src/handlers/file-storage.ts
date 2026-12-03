import { os } from '@orpc/server'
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

export const getFileStorageDriveGroups = os
  .route({
    method: 'GET',
    path: '/file-storage/drive-groups',
    tags: ['Drive Groups'],
    summary: 'List DriveGroups',
    description: 'List DriveGroups',
    successDescription: 'DriveGroups',
  })
  .input(
    z.object({
      raw: z.stringbool().default(false).exactOptional(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      filter: DriveGroupsFilterSchema.exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetDriveGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFileStorageDriveGroups = os
  .route({
    method: 'POST',
    path: '/file-storage/drive-groups',
    tags: ['Drive Groups'],
    summary: 'Create DriveGroup',
    description: 'Create DriveGroup',
    successStatus: 201,
    successDescription: 'DriveGroups',
  })
  .input(
    z.object({
      raw: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileStorageDriveGroupsId = os
  .route({
    method: 'GET',
    path: '/file-storage/drive-groups/{id}',
    tags: ['Drive Groups'],
    summary: 'Get DriveGroup',
    description: 'Get DriveGroup',
    successDescription: 'DriveGroups',
  })
  .input(
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetDriveGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFileStorageDriveGroupsId = os
  .route({
    method: 'DELETE',
    path: '/file-storage/drive-groups/{id}',
    tags: ['Drive Groups'],
    summary: 'Delete DriveGroup',
    description: 'Delete DriveGroup',
    successDescription: 'DriveGroups',
  })
  .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
  .output(DeleteDriveGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFileStorageDriveGroupsId = os
  .route({
    method: 'PATCH',
    path: '/file-storage/drive-groups/{id}',
    tags: ['Drive Groups'],
    summary: 'Update DriveGroup',
    description: 'Update DriveGroup',
    successDescription: 'DriveGroups',
  })
  .input(
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileStorageDrives = os
  .route({
    method: 'GET',
    path: '/file-storage/drives',
    tags: ['Drives'],
    summary: 'List Drives',
    description: 'List Drives',
    successDescription: 'Drives',
  })
  .input(
    z.object({
      raw: z.stringbool().default(false).exactOptional(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      filter: DrivesFilterSchema.exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetDrivesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFileStorageDrives = os
  .route({
    method: 'POST',
    path: '/file-storage/drives',
    tags: ['Drives'],
    summary: 'Create Drive',
    description: 'Create Drive',
    successStatus: 201,
    successDescription: 'Drives',
  })
  .input(
    z.object({
      raw: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileStorageDrivesId = os
  .route({
    method: 'GET',
    path: '/file-storage/drives/{id}',
    tags: ['Drives'],
    summary: 'Get Drive',
    description: 'Get Drive',
    successDescription: 'Drives',
  })
  .input(
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetDriveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFileStorageDrivesId = os
  .route({
    method: 'DELETE',
    path: '/file-storage/drives/{id}',
    tags: ['Drives'],
    summary: 'Delete Drive',
    description: 'Delete Drive',
    successDescription: 'Drives',
  })
  .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
  .output(DeleteDriveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFileStorageDrivesId = os
  .route({
    method: 'PATCH',
    path: '/file-storage/drives/{id}',
    tags: ['Drives'],
    summary: 'Update Drive',
    description: 'Update Drive',
    successDescription: 'Drives',
  })
  .input(
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileStorageFiles = os
  .route({
    method: 'GET',
    path: '/file-storage/files',
    tags: ['Files'],
    summary: 'List Files',
    description: 'List Files',
    successDescription: 'Files',
  })
  .input(
    z.object({
      raw: z.stringbool().default(false).exactOptional(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      filter: FilesFilterSchema.exactOptional(),
      sort: FilesSortSchema.exactOptional(),
      pass_through: PassThroughQuerySchema.exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetFilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFileStorageFiles = os
  .route({
    method: 'POST',
    path: '/file-storage/files',
    tags: ['Files'],
    summary: 'Upload file',
    description:
      'Upload file (max 100MB). Please use the [Upload Sessions API](#operation/uploadSessionsStart) to upload bigger files. For more information on uploads, refer to the [file upload guide](/guides/file-upload).',
    successStatus: 201,
    successDescription: 'Files',
  })
  .input(z.object({ raw: z.stringbool().default(false).exactOptional() }))
  .output(CreateFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFileStorageFilesSearch = os
  .route({
    method: 'POST',
    path: '/file-storage/files/search',
    tags: ['Files'],
    summary: 'Search Files',
    description: 'Search Files',
    successDescription: 'Files',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileStorageFilesId = os
  .route({
    method: 'GET',
    path: '/file-storage/files/{id}',
    tags: ['Files'],
    summary: 'Get File',
    description: 'Get File',
    successDescription: 'File',
  })
  .input(
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFileStorageFilesId = os
  .route({
    method: 'DELETE',
    path: '/file-storage/files/{id}',
    tags: ['Files'],
    summary: 'Delete File',
    description: 'Delete File',
    successDescription: 'Files',
  })
  .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
  .output(DeleteFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFileStorageFilesId = os
  .route({
    method: 'PATCH',
    path: '/file-storage/files/{id}',
    tags: ['Files'],
    summary: 'Rename or move File',
    description: 'Rename or move File',
    successDescription: 'Files',
  })
  .input(
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileStorageFilesIdDownload = os
  .route({
    method: 'GET',
    path: '/file-storage/files/{id}/download',
    tags: ['Files'],
    summary: 'Download File',
    description: 'Download File',
    successDescription: 'File Download',
  })
  .input(z.object({ id: z.string(), fields: z.string().nullable().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFileStorageFolders = os
  .route({
    method: 'POST',
    path: '/file-storage/folders',
    tags: ['Folders'],
    summary: 'Create Folder',
    description: 'Create Folder',
    successStatus: 201,
    successDescription: 'Folders',
  })
  .input(
    z.object({
      raw: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileStorageFoldersId = os
  .route({
    method: 'GET',
    path: '/file-storage/folders/{id}',
    tags: ['Folders'],
    summary: 'Get Folder',
    description: 'Get Folder',
    successDescription: 'Folders',
  })
  .input(
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetFolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFileStorageFoldersId = os
  .route({
    method: 'DELETE',
    path: '/file-storage/folders/{id}',
    tags: ['Folders'],
    summary: 'Delete Folder',
    description: 'Delete Folder',
    successDescription: 'Folders',
  })
  .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
  .output(DeleteFolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFileStorageFoldersId = os
  .route({
    method: 'PATCH',
    path: '/file-storage/folders/{id}',
    tags: ['Folders'],
    summary: 'Rename or move Folder',
    description: 'Rename or move Folder',
    successDescription: 'Folders',
  })
  .input(
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFileStorageFoldersIdCopy = os
  .route({
    method: 'POST',
    path: '/file-storage/folders/{id}/copy',
    tags: ['Folders'],
    summary: 'Copy Folder',
    description: 'Copy Folder',
    successDescription: 'Folders',
  })
  .input(
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
      fields: z.string().nullable().exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the folder.', examples: ['Documents'] })
        .exactOptional(),
      parent_folder_id: ParentFolderIdSchema,
    }),
  )
  .output(UpdateFolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileStorageSharedLinks = os
  .route({
    method: 'GET',
    path: '/file-storage/shared-links',
    tags: ['Shared Links'],
    summary: 'List SharedLinks',
    description: 'List SharedLinks',
    successDescription: 'Shared Links',
  })
  .input(
    z.object({
      raw: z.stringbool().default(false).exactOptional(),
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetSharedLinksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFileStorageSharedLinks = os
  .route({
    method: 'POST',
    path: '/file-storage/shared-links',
    tags: ['Shared Links'],
    summary: 'Create Shared Link',
    description: 'Create Shared Link',
    successStatus: 201,
    successDescription: 'Shared Links',
  })
  .input(
    z.object({
      raw: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileStorageSharedLinksId = os
  .route({
    method: 'GET',
    path: '/file-storage/shared-links/{id}',
    tags: ['Shared Links'],
    summary: 'Get Shared Link',
    description: 'Get Shared Link',
    successDescription: 'Shared Link',
  })
  .input(
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetSharedLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFileStorageSharedLinksId = os
  .route({
    method: 'DELETE',
    path: '/file-storage/shared-links/{id}',
    tags: ['Shared Links'],
    summary: 'Delete Shared Link',
    description: 'Delete Shared Link',
    successDescription: 'Shared Links',
  })
  .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
  .output(DeleteSharedLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFileStorageSharedLinksId = os
  .route({
    method: 'PATCH',
    path: '/file-storage/shared-links/{id}',
    tags: ['Shared Links'],
    summary: 'Update Shared Link',
    description: 'Update Shared Link',
    successDescription: 'Shared Links',
  })
  .input(
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFileStorageUploadSessions = os
  .route({
    method: 'POST',
    path: '/file-storage/upload-sessions',
    tags: ['Upload Sessions'],
    summary: 'Start Upload Session',
    description:
      'Start an Upload Session. Upload sessions are used to upload large files, use the [Upload File](#operation/filesUpload) endpoint to upload smaller files (up to 100MB). Note that the base URL is upload.apideck.com instead of unify.apideck.com. For more information on uploads, refer to the [file upload guide](/guides/file-upload).',
    successStatus: 201,
    successDescription: 'UploadSessions',
  })
  .input(
    z.object({
      raw: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileStorageUploadSessionsId = os
  .route({
    method: 'GET',
    path: '/file-storage/upload-sessions/{id}',
    tags: ['Upload Sessions'],
    summary: 'Get Upload Session',
    description:
      'Get Upload Session. Use the `part_size` to split your file into parts. Upload the parts to the [Upload part of File](#operation/uploadSessionsUpload) endpoint. Note that the base URL is upload.apideck.com instead of unify.apideck.com. For more information on uploads, refer to the [file upload guide](/guides/file-upload).',
    successDescription: 'UploadSessions',
  })
  .input(
    z.object({
      id: z.string(),
      raw: z.stringbool().default(false).exactOptional(),
      fields: z.string().nullable().exactOptional(),
    }),
  )
  .output(GetUploadSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFileStorageUploadSessionsId = os
  .route({
    method: 'PUT',
    path: '/file-storage/upload-sessions/{id}',
    tags: ['Upload Sessions'],
    summary: 'Upload part of File to Upload Session',
    description:
      'Upload part of File to Upload Session (max 100MB). Get `part_size` from [Get Upload Session](#operation/uploadSessionsOne) first. Every File part (except the last one) uploaded to this endpoint should have Content-Length equal to `part_size`. Note that the base URL is upload.apideck.com instead of unify.apideck.com. For more information on uploads, refer to the [file upload guide](/guides/file-upload).',
    successDescription: 'UploadSessions',
  })
  .input(
    z.object({
      id: z.string(),
      part_number: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(10000),
        )
        .meta({ examples: [0] }),
      raw: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(UpdateUploadSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFileStorageUploadSessionsId = os
  .route({
    method: 'DELETE',
    path: '/file-storage/upload-sessions/{id}',
    tags: ['Upload Sessions'],
    summary: 'Abort Upload Session',
    description:
      'Abort Upload Session. Note that the base URL is upload.apideck.com instead of unify.apideck.com. For more information on uploads, refer to the [file upload guide](/guides/file-upload).',
    successDescription: 'UploadSessions',
  })
  .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
  .output(DeleteUploadSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFileStorageUploadSessionsIdFinish = os
  .route({
    method: 'POST',
    path: '/file-storage/upload-sessions/{id}/finish',
    tags: ['Upload Sessions'],
    summary: 'Finish Upload Session',
    description:
      'Finish Upload Session. Only call this endpoint after all File parts have been uploaded to [Upload part of File](#operation/uploadSessionsUpload). Note that the base URL is upload.apideck.com instead of unify.apideck.com. For more information on uploads, refer to the [file upload guide](/guides/file-upload).',
    successStatus: 201,
    successDescription: 'File',
  })
  .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
  .output(GetFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

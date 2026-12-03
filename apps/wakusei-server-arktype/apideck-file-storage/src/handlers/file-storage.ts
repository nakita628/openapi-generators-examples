import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': DriveGroupsFilterSchema,
      'fields?': type('string | null'),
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'description?': DescriptionSchema,
      'display_name?': type('string').describe('The display name of the drive group'),
      id: IdSchema,
      name: type('string').describe('The name of the drive group'),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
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
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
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
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'description?': DescriptionSchema,
      'display_name?': type('string').describe('The display name of the drive group'),
      name: type('string').describe('The name of the drive group'),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': DrivesFilterSchema,
      'fields?': type('string | null'),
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'description?': DescriptionSchema,
      id: IdSchema,
      name: type('string').describe('The name of the drive'),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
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
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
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
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'description?': DescriptionSchema,
      name: type('string').describe('The name of the drive'),
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': FilesFilterSchema,
      'sort?': FilesSortSchema,
      'pass_through?': PassThroughQuerySchema,
      'fields?': type('string | null'),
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
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
    type({
      'pass_through?': PassThroughQuerySchema,
      'fields?': type('string | null'),
      'drive_id?': type('string').describe('ID of the drive to filter on'),
      query: type('string').describe('The query to search for. May match across multiple fields.'),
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
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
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
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'description?': type('string').describe('Optional description of the file.'),
      'name?': type('string').describe('The name of the file.'),
      'parent_folder_id?': ParentFolderIdSchema,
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
  .input(type({ id: type('string'), 'fields?': type('string | null') }))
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
      'description?': type('string').describe('Optional description of the folder.'),
      'drive_id?': type('string').describe('ID of the drive to create the folder in.'),
      'id?': IdSchema,
      name: type('string').describe('The name of the folder.'),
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
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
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
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'description?': type('string').describe('Optional description of the folder.'),
      'name?': type('string').describe('The name of the folder.'),
      'parent_folder_id?': ParentFolderIdSchema,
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
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
      'name?': type('string').describe('The name of the folder.'),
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'fields?': type('string | null'),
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created_at?': CreatedAtSchema,
      'download_url?': type('string').describe('The URL that can be used to download the file.'),
      'expires_at?': ExpiresAtSchema,
      'password?': type('string | null').describe('Optional password for the shared link.'),
      'password_protected?': type('boolean').describe(
        'Indicated if the shared link is password protected.',
      ),
      'scope?': type("'public' | 'company'").describe('The scope of the shared link.'),
      'target?': SharedLinkTargetSchema,
      target_id: type('string').describe('The ID of the file or folder to link.'),
      'updated_at?': UpdatedAtSchema,
      'url?': type('string').describe('The URL that can be used to view the file.'),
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
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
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
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'created_at?': CreatedAtSchema,
      'download_url?': type('string').describe('The URL that can be used to download the file.'),
      'expires_at?': ExpiresAtSchema,
      'password?': type('string | null').describe('Optional password for the shared link.'),
      'password_protected?': type('boolean').describe(
        'Indicated if the shared link is password protected.',
      ),
      'scope?': type("'public' | 'company'").describe('The scope of the shared link.'),
      'target?': SharedLinkTargetSchema,
      target_id: type('string').describe('The ID of the file or folder to link.'),
      'updated_at?': UpdatedAtSchema,
      'url?': type('string').describe('The URL that can be used to view the file.'),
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'drive_id?': type('string').describe('ID of the drive to upload to.'),
      name: type('string').describe('The name of the file.'),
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
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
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
    type({
      id: type('string'),
      part_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 10000'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(GetFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

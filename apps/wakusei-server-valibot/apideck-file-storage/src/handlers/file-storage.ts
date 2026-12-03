import { os } from '@orpc/server'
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
    v.object({
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      filter: v.optional(DriveGroupsFilterSchema),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      filter: v.optional(DrivesFilterSchema),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      filter: v.optional(FilesFilterSchema),
      sort: v.optional(FilesSortSchema),
      pass_through: v.optional(PassThroughQuerySchema),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .input(v.object({ id: v.string(), fields: v.optional(v.nullable(v.string())) }))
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
    v.object({
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      cursor: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      created_at: v.optional(CreatedAtSchema),
      download_url: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL that can be used to download the file.'),
          v.metadata({ examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'] }),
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
          v.metadata({ examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'], readOnly: true }),
        ),
      ),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      created_at: v.optional(CreatedAtSchema),
      download_url: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL that can be used to download the file.'),
          v.metadata({ examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'] }),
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
          v.metadata({ examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'], readOnly: true }),
        ),
      ),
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
    v.object({
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      fields: v.optional(v.nullable(v.string())),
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
    v.object({
      id: v.string(),
      part_number: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(10000),
        ),
        v.metadata({ examples: [0] }),
      ),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    v.object({
      id: v.string(),
      raw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(GetFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

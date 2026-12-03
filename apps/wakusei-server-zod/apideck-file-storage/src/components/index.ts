import * as z from 'zod'

export const BadRequestResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ['Missing property foobar'] }),
      z.object({}).meta({ examples: [{ missing: [{ foobar: 'required' }] }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestvalidationerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [400] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['RequestValidationError'] })
    .exactOptional(),
})

export type BadRequestResponseSchema = z.infer<typeof BadRequestResponseSchema>

export const IdSchema = z
  .string()
  .meta({ description: 'A unique identifier for an object.', examples: ['12345'], readOnly: true })

export type IdSchema = z.infer<typeof IdSchema>

export const ParentFolderIdSchema = z
  .string()
  .meta({ description: 'The parent folder to create the new file within.', examples: ['1234'] })

export type ParentFolderIdSchema = z.infer<typeof ParentFolderIdSchema>

export const CopyFolderRequestSchema = z.strictObject({
  id: IdSchema.exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the folder.', examples: ['Documents'] })
    .exactOptional(),
  parent_folder_id: ParentFolderIdSchema,
})

export type CopyFolderRequestSchema = z.infer<typeof CopyFolderRequestSchema>

export const UnifiedIdSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The unique identifier of the resource',
      examples: ['12345'],
      readOnly: true,
    }),
})

export type UnifiedIdSchema = z.infer<typeof UnifiedIdSchema>

export const CreateDriveGroupResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateDriveGroupResponseSchema = z.infer<typeof CreateDriveGroupResponseSchema>

export const CreateDriveResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Drives'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateDriveResponseSchema = z.infer<typeof CreateDriveResponseSchema>

export const CreateFileRequestSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'Optional description of the file.', examples: ['My Personal Documents'] })
    .exactOptional(),
  drive_id: z
    .string()
    .meta({ description: 'ID of the drive to upload to.', examples: ['1234'] })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the file.', examples: ['Documents'] }),
  parent_folder_id: ParentFolderIdSchema,
})

export type CreateFileRequestSchema = z.infer<typeof CreateFileRequestSchema>

export const CreateFileResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['files'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateFileResponseSchema = z.infer<typeof CreateFileResponseSchema>

export const CreateFolderRequestSchema = z.strictObject({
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
})

export type CreateFolderRequestSchema = z.infer<typeof CreateFolderRequestSchema>

export const CreateFolderResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Folders'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateFolderResponseSchema = z.infer<typeof CreateFolderResponseSchema>

export const CreateSharedLinkResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Shared Links'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateSharedLinkResponseSchema = z.infer<typeof CreateSharedLinkResponseSchema>

export const FileSizeSchema = z
  .int()
  .meta({ description: 'The size of the file in bytes', examples: [1810673] })

export type FileSizeSchema = z.infer<typeof FileSizeSchema>

export const CreateUploadSessionRequestSchema = z.strictObject({
  drive_id: z
    .string()
    .meta({ description: 'ID of the drive to upload to.', examples: ['1234'] })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the file.', examples: ['Documents'] }),
  parent_folder_id: ParentFolderIdSchema,
  size: FileSizeSchema,
})

export type CreateUploadSessionRequestSchema = z.infer<typeof CreateUploadSessionRequestSchema>

export const CreateUploadSessionResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['UploadSessions'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateUploadSessionResponseSchema = z.infer<typeof CreateUploadSessionResponseSchema>

export const CreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'The date and time when the object was created.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })

export type CreatedAtSchema = z.infer<typeof CreatedAtSchema>

export const CreatedBySchema = z
  .string()
  .nullable()
  .meta({ description: 'The user who created the object.', examples: ['12345'], readOnly: true })

export type CreatedBySchema = z.infer<typeof CreatedBySchema>

export const DeleteDriveGroupResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteDriveGroupResponseSchema = z.infer<typeof DeleteDriveGroupResponseSchema>

export const DeleteDriveResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Drives'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteDriveResponseSchema = z.infer<typeof DeleteDriveResponseSchema>

export const DeleteFileResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['files'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteFileResponseSchema = z.infer<typeof DeleteFileResponseSchema>

export const DeleteFolderResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Folders'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteFolderResponseSchema = z.infer<typeof DeleteFolderResponseSchema>

export const DeleteSharedLinkResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Shared Links'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteSharedLinkResponseSchema = z.infer<typeof DeleteSharedLinkResponseSchema>

export const DeleteUploadSessionResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['UploadSessions'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteUploadSessionResponseSchema = z.infer<typeof DeleteUploadSessionResponseSchema>

export const DescriptionSchema = z
  .string()
  .nullable()
  .meta({ description: 'A description of the object.', examples: ['A description'] })

export type DescriptionSchema = z.infer<typeof DescriptionSchema>

export const DownstreamIdSchema = z
  .string()
  .nullable()
  .meta({
    description: 'The third-party API ID of original entity',
    examples: ['12345'],
    readOnly: true,
  })

export type DownstreamIdSchema = z.infer<typeof DownstreamIdSchema>

export const UpdatedAtSchema = z.iso
  .datetime({ offset: true })
  .nullable()
  .meta({
    description: 'The date and time when the object was last updated.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })

export type UpdatedAtSchema = z.infer<typeof UpdatedAtSchema>

export const UpdatedBySchema = z
  .string()
  .nullable()
  .meta({
    description: 'The user who last updated the object.',
    examples: ['12345'],
    readOnly: true,
  })

export type UpdatedBySchema = z.infer<typeof UpdatedBySchema>

export const DriveSchema = z.strictObject({
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  description: DescriptionSchema.exactOptional(),
  id: IdSchema,
  name: z.string().meta({ description: 'The name of the drive', examples: ['Project Resources'] }),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type DriveSchema = z.infer<typeof DriveSchema>

export const DriveGroupSchema = z.strictObject({
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  description: DescriptionSchema.exactOptional(),
  display_name: z
    .string()
    .meta({ description: 'The display name of the drive group', examples: ['accounting'] })
    .exactOptional(),
  id: IdSchema,
  name: z.string().meta({ description: 'The name of the drive group', examples: ['accounting'] }),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type DriveGroupSchema = z.infer<typeof DriveGroupSchema>

export const DriveGroupsFilterSchema = z.strictObject({
  parent_group_id: z
    .string()
    .meta({ description: 'ID of the drive group to filter on', examples: ['1234'] })
    .exactOptional(),
})

export type DriveGroupsFilterSchema = z.infer<typeof DriveGroupsFilterSchema>

export const DrivesFilterSchema = z.strictObject({
  group_id: z
    .string()
    .meta({ description: 'ID of the drive group to filter on', examples: ['1234'] })
    .exactOptional(),
})

export type DrivesFilterSchema = z.infer<typeof DrivesFilterSchema>

export const ExpiresAtSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2022-09-30T07:43:32.000Z'], readOnly: true })

export type ExpiresAtSchema = z.infer<typeof ExpiresAtSchema>

export const FileStorageEventTypeSchema = z
  .enum([
    '*',
    'file-storage.file.created',
    'file-storage.file.updated',
    'file-storage.file.deleted',
  ])
  .meta({ examples: ['file-storage.file.created'] })

export type FileStorageEventTypeSchema = z.infer<typeof FileStorageEventTypeSchema>

export const FileTypeSchema = z
  .enum(['file', 'folder', 'url'])
  .meta({
    description: 'The type of resource. Could be file, folder or url',
    examples: ['file'],
    readOnly: true,
  })

export type FileTypeSchema = z.infer<typeof FileTypeSchema>

export const FilesFilterSchema = z.strictObject({
  drive_id: z
    .string()
    .meta({ description: 'ID of the drive to filter on', examples: ['1234'] })
    .exactOptional(),
  folder_id: z
    .string()
    .meta({
      description: 'ID of the folder to filter on. The root folder has an alias "root"',
      examples: ['root'],
    })
    .exactOptional(),
  shared: z
    .boolean()
    .meta({ description: 'Only return files and folders that are shared' })
    .exactOptional(),
})

export type FilesFilterSchema = z.infer<typeof FilesFilterSchema>

export const FilesSearchSchema = z
  .strictObject({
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
  })
  .meta({ examples: [{ query: 'logo jpg' }] })

export type FilesSearchSchema = z.infer<typeof FilesSearchSchema>

export const SortDirectionSchema = z
  .enum(['asc', 'desc'])
  .default('asc')
  .meta({ description: 'The direction in which to sort the results' })

export type SortDirectionSchema = z.infer<typeof SortDirectionSchema>

export const FilesSortSchema = z
  .strictObject({
    by: z
      .enum(['updated_at', 'name'])
      .meta({ description: 'The field on which to sort the Files', examples: ['updated_at'] })
      .exactOptional(),
    direction: SortDirectionSchema.exactOptional(),
  })
  .meta({ examples: [{ by: 'updated_at', direction: 'desc' }] })

export type FilesSortSchema = z.infer<typeof FilesSortSchema>

export const OwnerSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'Email of the owner', examples: ['hello@apideck.com'], readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of the owner', examples: ['12345'], readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the owner', examples: ['Elon Musk'], readOnly: true })
      .exactOptional(),
  })
  .meta({ readOnly: true })

export type OwnerSchema = z.infer<typeof OwnerSchema>

export const LinkedFolderSchema = z.object({
  id: IdSchema,
  name: z
    .string()
    .meta({ description: 'The name of the folder', examples: ['Personal'] })
    .exactOptional(),
})

export type LinkedFolderSchema = z.infer<typeof LinkedFolderSchema>

export const FolderSchema = z.strictObject({
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Optional description of the folder',
      examples: ['My Personal Documents'],
    })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  name: z.string().meta({ description: 'The name of the folder', examples: ['Documents'] }),
  owner: OwnerSchema.exactOptional(),
  parent_folders: z
    .array(LinkedFolderSchema)
    .meta({ description: 'The parent folders of the file, starting from the root' }),
  parent_folders_complete: z
    .boolean()
    .meta({
      description:
        'Whether the list of parent folder is complete. Some connectors only return the direct parent of a folder',
      readOnly: true,
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description: 'The full path of the folder (includes the folder name)',
      examples: ['/Personal/Documents'],
      readOnly: true,
    })
    .exactOptional(),
  size: z
    .int()
    .meta({ description: 'The size of the folder in bytes', examples: [1810673], readOnly: true })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type FolderSchema = z.infer<typeof FolderSchema>

export const GetDriveGroupResponseSchema = z.object({
  data: DriveGroupSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetDriveGroupResponseSchema = z.infer<typeof GetDriveGroupResponseSchema>

export const LinksSchema = z
  .object({
    current: z
      .string()
      .meta({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://unify.apideck.com/crm/companies'],
      })
      .exactOptional(),
    next: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
      })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Links to navigate to previous or next pages through the API' })

export type LinksSchema = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .object({
    cursors: z
      .object({
        current: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the current page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjI='],
          })
          .exactOptional(),
        next: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the next page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjM='],
          })
          .exactOptional(),
        previous: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the previous page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjE='],
          })
          .exactOptional(),
      })
      .meta({ description: 'Cursors to navigate to previous or next pages through the API' })
      .exactOptional(),
    items_on_page: z
      .int()
      .meta({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response metadata' })

export type MetaSchema = z.infer<typeof MetaSchema>

export const GetDriveGroupsResponseSchema = z.object({
  data: z.array(DriveGroupSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetDriveGroupsResponseSchema = z.infer<typeof GetDriveGroupsResponseSchema>

export const GetDriveResponseSchema = z.object({
  data: DriveSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Drives'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetDriveResponseSchema = z.infer<typeof GetDriveResponseSchema>

export const GetDrivesResponseSchema = z.object({
  data: z.array(DriveSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Drives'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetDrivesResponseSchema = z.infer<typeof GetDrivesResponseSchema>

export const UnifiedFileSchema = z.strictObject({
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  description: z
    .string()
    .meta({ description: 'Optional description of the file', examples: ['A sample image'] })
    .exactOptional(),
  downloadable: z
    .boolean()
    .meta({ description: 'Whether the current user can download this file' })
    .exactOptional(),
  downstream_id: DownstreamIdSchema.exactOptional(),
  id: IdSchema,
  mime_type: z
    .string()
    .meta({ description: 'The MIME type of the file.', examples: ['image/jpeg'] })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the file', examples: ['sample.jpg'] }),
  owner: OwnerSchema.exactOptional(),
  parent_folders: z
    .array(LinkedFolderSchema)
    .meta({ description: 'The parent folders of the file, starting from the root' })
    .exactOptional(),
  parent_folders_complete: z
    .boolean()
    .meta({
      description:
        'Whether the list of parent folder is complete. Some connectors only return the direct parent of a file',
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description: 'The full path of the file or folder (includes the file name)',
      examples: ['/Documents/sample.jpg'],
    })
    .exactOptional(),
  size: FileSizeSchema.exactOptional(),
  type: FileTypeSchema,
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type UnifiedFileSchema = z.infer<typeof UnifiedFileSchema>

export const GetFileResponseSchema = z.object({
  data: UnifiedFileSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['files'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetFileResponseSchema = z.infer<typeof GetFileResponseSchema>

export const GetFilesResponseSchema = z.object({
  data: z.array(UnifiedFileSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['files'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetFilesResponseSchema = z.infer<typeof GetFilesResponseSchema>

export const GetFolderResponseSchema = z.object({
  data: FolderSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Folders'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetFolderResponseSchema = z.infer<typeof GetFolderResponseSchema>

export const GetFoldersResponseSchema = z.object({
  data: z.array(FolderSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Folders'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetFoldersResponseSchema = z.infer<typeof GetFoldersResponseSchema>

export const SharedLinkTargetSchema = z
  .strictObject({
    id: IdSchema,
    name: z
      .string()
      .meta({ description: 'The name of the file', examples: ['sample.jpg'] })
      .exactOptional(),
    type: FileTypeSchema.exactOptional(),
  })
  .meta({ readOnly: true })

export type SharedLinkTargetSchema = z.infer<typeof SharedLinkTargetSchema>

export const SharedLinkSchema = z.strictObject({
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
    .meta({ description: 'Indicated if the shared link is password protected.', readOnly: true })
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
})

export type SharedLinkSchema = z.infer<typeof SharedLinkSchema>

export const GetSharedLinkResponseSchema = z.object({
  data: SharedLinkSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Shared Links'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetSharedLinkResponseSchema = z.infer<typeof GetSharedLinkResponseSchema>

export const GetSharedLinksResponseSchema = z.object({
  data: z.array(SharedLinkSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Shared Links'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetSharedLinksResponseSchema = z.infer<typeof GetSharedLinksResponseSchema>

export const UploadSessionSchema = z.strictObject({
  expires_at: ExpiresAtSchema.exactOptional(),
  id: IdSchema.exactOptional(),
  parallel_upload_supported: z
    .boolean()
    .meta({
      description: 'Indicates if parts of the file can uploaded in parallel.',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  part_size: z
    .number()
    .meta({
      description:
        'Size in bytes of each part of the file that you will upload. Uploaded parts need to be this size for the upload to be successful.',
      examples: [1000000],
      readOnly: true,
    })
    .exactOptional(),
  success: z
    .boolean()
    .meta({
      description: 'Indicates if the upload session was completed successfully.',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  uploaded_byte_range: z
    .string()
    .meta({
      description: 'The range of bytes that was successfully uploaded.',
      examples: ['0-42'],
      readOnly: true,
    })
    .exactOptional(),
})

export type UploadSessionSchema = z.infer<typeof UploadSessionSchema>

export const GetUploadSessionResponseSchema = z.object({
  data: UploadSessionSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['UploadSessions'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetUploadSessionResponseSchema = z.infer<typeof GetUploadSessionResponseSchema>

export const NotFoundResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ["Could not find widget with id: '123'"] }),
      z.object({}).meta({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Found'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unknown Widget'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#entitynotfounderror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [404] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['EntityNotFoundError'] })
    .exactOptional(),
})

export type NotFoundResponseSchema = z.infer<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = z.object({
  detail: z
    .union([
      z
        .string()
        .meta({
          examples: [
            "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
          ],
        }),
      z.object({}),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Implemented'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unmapped Attribute'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#mappingerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [501] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['MappingError'] })
    .exactOptional(),
})

export type NotImplementedResponseSchema = z.infer<typeof NotImplementedResponseSchema>

export const PassThroughQuerySchema = z.looseObject({
  example_downstream_property: z
    .string()
    .meta({
      description:
        'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
    })
    .exactOptional(),
})

export type PassThroughQuerySchema = z.infer<typeof PassThroughQuerySchema>

export const PaymentRequiredResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['You have reached your limit of 2000'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Payment Required'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Request Limit Reached'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestlimiterror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [402] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['RequestLimitError'] })
    .exactOptional(),
})

export type PaymentRequiredResponseSchema = z.infer<typeof PaymentRequiredResponseSchema>

export const TooManyRequestsResponseSchema = z.object({
  detail: z
    .object({ context: z.string().exactOptional(), error: z.any().exactOptional() })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      examples: ['Too Many Requests'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Connector Rate Limit Error'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [429] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['ConnectorRateLimitError'] })
    .exactOptional(),
})

export type TooManyRequestsResponseSchema = z.infer<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unauthorized'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unauthorized Request'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [401] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['UnauthorizedError'] })
    .exactOptional(),
})

export type UnauthorizedResponseSchema = z.infer<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ['Missing Header: x-apideck-consumer-id'] }),
      z.object({}).meta({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [400] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({
      description: 'The type of error returned',
      examples: ['RequestHeadersValidationError'],
    })
    .exactOptional(),
})

export type UnexpectedErrorResponseSchema = z.infer<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Unprocessable request, please verify your request headers and body.'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unprocessable Entity'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid State'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#invalidstateerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [422] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['InvalidStateError'] })
    .exactOptional(),
})

export type UnprocessableResponseSchema = z.infer<typeof UnprocessableResponseSchema>

export const UpdateDriveGroupResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateDriveGroupResponseSchema = z.infer<typeof UpdateDriveGroupResponseSchema>

export const UpdateDriveResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Drives'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateDriveResponseSchema = z.infer<typeof UpdateDriveResponseSchema>

export const UpdateFileRequestSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'Optional description of the file.', examples: ['Renamed PDF Document'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the file.', examples: ['New Name.pdf'] })
    .exactOptional(),
  parent_folder_id: ParentFolderIdSchema.exactOptional(),
})

export type UpdateFileRequestSchema = z.infer<typeof UpdateFileRequestSchema>

export const UpdateFileResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['files'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateFileResponseSchema = z.infer<typeof UpdateFileResponseSchema>

export const UpdateFolderRequestSchema = z.strictObject({
  description: z
    .string()
    .meta({
      description: 'Optional description of the folder.',
      examples: ['My Personal Documents'],
    })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the folder.', examples: ['Documents'] })
    .exactOptional(),
  parent_folder_id: ParentFolderIdSchema.exactOptional(),
})

export type UpdateFolderRequestSchema = z.infer<typeof UpdateFolderRequestSchema>

export const UpdateFolderResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Folders'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateFolderResponseSchema = z.infer<typeof UpdateFolderResponseSchema>

export const UpdateSharedLinkResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Shared Links'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateSharedLinkResponseSchema = z.infer<typeof UpdateSharedLinkResponseSchema>

export const UpdateUploadSessionResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['UploadSessions'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateUploadSessionResponseSchema = z.infer<typeof UpdateUploadSessionResponseSchema>

export const WebhookEventSchema = z.intersection(
  z.object({
    entity_id: z
      .string()
      .meta({
        description: "The service provider's ID of the entity that triggered this event",
        examples: ['123456ASDF'],
      })
      .exactOptional(),
    entity_type: z
      .string()
      .meta({ description: 'The type entity that triggered this event', examples: ['Company'] })
      .exactOptional(),
    entity_url: z
      .string()
      .meta({
        description: 'The url to retrieve entity detail.',
        examples: ['https://unify.apideck.com/crm/contacts/123456'],
      })
      .exactOptional(),
    event_id: z
      .string()
      .meta({
        description: 'Unique reference to this request event',
        examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
      })
      .exactOptional(),
    execution_attempt: z
      .number()
      .meta({
        description: 'The current count this request event has been attempted',
        examples: [2],
      })
      .exactOptional(),
    occurred_at: z
      .string()
      .meta({
        description: 'ISO Datetime for when the original event occurred',
        examples: ['2021-10-01T03:14:55.419Z'],
      })
      .exactOptional(),
    service_id: z
      .string()
      .meta({ description: 'Service provider identifier', examples: ['close'] })
      .exactOptional(),
  }),
  z.object({ event_type: FileStorageEventTypeSchema.exactOptional() }),
)

export type WebhookEventSchema = z.infer<typeof WebhookEventSchema>

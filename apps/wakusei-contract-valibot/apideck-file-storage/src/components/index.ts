import * as v from 'valibot'

export const BadRequestResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ['Missing property foobar'] })),
        v.pipe(v.object({}), v.metadata({ examples: [{ missing: [{ foobar: 'required' }] }] })),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Bad Request'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid Params'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#requestvalidationerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [400] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestValidationError'] }),
    ),
  }),
)

export type BadRequestResponseSchema = v.InferOutput<typeof BadRequestResponseSchema>

export const IdSchema = v.pipe(
  v.string(),
  v.description('A unique identifier for an object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type IdSchema = v.InferOutput<typeof IdSchema>

export const ParentFolderIdSchema = v.pipe(
  v.string(),
  v.description('The parent folder to create the new file within.'),
  v.metadata({ examples: ['1234'] }),
)

export type ParentFolderIdSchema = v.InferOutput<typeof ParentFolderIdSchema>

export const CopyFolderRequestSchema = v.strictObject({
  id: v.optional(IdSchema),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the folder.'),
      v.metadata({ examples: ['Documents'] }),
    ),
  ),
  parent_folder_id: ParentFolderIdSchema,
})

export type CopyFolderRequestSchema = v.InferOutput<typeof CopyFolderRequestSchema>

export const UnifiedIdSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the resource'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
})

export type UnifiedIdSchema = v.InferOutput<typeof UnifiedIdSchema>

export const CreateDriveGroupResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['DriveGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateDriveGroupResponseSchema = v.InferOutput<typeof CreateDriveGroupResponseSchema>

export const CreateDriveResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Drives'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateDriveResponseSchema = v.InferOutput<typeof CreateDriveResponseSchema>

export const CreateFileRequestSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the file.'),
      v.metadata({ examples: ['My Personal Documents'] }),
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
})

export type CreateFileRequestSchema = v.InferOutput<typeof CreateFileRequestSchema>

export const CreateFileResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['files'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateFileResponseSchema = v.InferOutput<typeof CreateFileResponseSchema>

export const CreateFolderRequestSchema = v.strictObject({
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
})

export type CreateFolderRequestSchema = v.InferOutput<typeof CreateFolderRequestSchema>

export const CreateFolderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Folders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['undefined'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateFolderResponseSchema = v.InferOutput<typeof CreateFolderResponseSchema>

export const CreateSharedLinkResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Shared Links'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['dropbox'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateSharedLinkResponseSchema = v.InferOutput<typeof CreateSharedLinkResponseSchema>

export const FileSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The size of the file in bytes'),
  v.metadata({ examples: [1810673] }),
)

export type FileSizeSchema = v.InferOutput<typeof FileSizeSchema>

export const CreateUploadSessionRequestSchema = v.strictObject({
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
})

export type CreateUploadSessionRequestSchema = v.InferOutput<
  typeof CreateUploadSessionRequestSchema
>

export const CreateUploadSessionResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['UploadSessions'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['dropbox'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateUploadSessionResponseSchema = v.InferOutput<
  typeof CreateUploadSessionResponseSchema
>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('The date and time when the object was created.'),
  v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
)

export type CreatedAtSchema = v.InferOutput<typeof CreatedAtSchema>

export const CreatedBySchema = v.pipe(
  v.nullable(v.string()),
  v.description('The user who created the object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type CreatedBySchema = v.InferOutput<typeof CreatedBySchema>

export const DeleteDriveGroupResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['DriveGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteDriveGroupResponseSchema = v.InferOutput<typeof DeleteDriveGroupResponseSchema>

export const DeleteDriveResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Drives'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteDriveResponseSchema = v.InferOutput<typeof DeleteDriveResponseSchema>

export const DeleteFileResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['files'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteFileResponseSchema = v.InferOutput<typeof DeleteFileResponseSchema>

export const DeleteFolderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Folders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['undefined'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteFolderResponseSchema = v.InferOutput<typeof DeleteFolderResponseSchema>

export const DeleteSharedLinkResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Shared Links'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['dropbox'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteSharedLinkResponseSchema = v.InferOutput<typeof DeleteSharedLinkResponseSchema>

export const DeleteUploadSessionResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['UploadSessions'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['dropbox'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteUploadSessionResponseSchema = v.InferOutput<
  typeof DeleteUploadSessionResponseSchema
>

export const DescriptionSchema = v.pipe(
  v.nullable(v.string()),
  v.description('A description of the object.'),
  v.metadata({ examples: ['A description'] }),
)

export type DescriptionSchema = v.InferOutput<typeof DescriptionSchema>

export const DownstreamIdSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The third-party API ID of original entity'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type DownstreamIdSchema = v.InferOutput<typeof DownstreamIdSchema>

export const UpdatedAtSchema = v.pipe(
  v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  v.description('The date and time when the object was last updated.'),
  v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
)

export type UpdatedAtSchema = v.InferOutput<typeof UpdatedAtSchema>

export const UpdatedBySchema = v.pipe(
  v.nullable(v.string()),
  v.description('The user who last updated the object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type UpdatedBySchema = v.InferOutput<typeof UpdatedBySchema>

export const DriveSchema = v.strictObject({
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
})

export type DriveSchema = v.InferOutput<typeof DriveSchema>

export const DriveGroupSchema = v.strictObject({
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
})

export type DriveGroupSchema = v.InferOutput<typeof DriveGroupSchema>

export const DriveGroupsFilterSchema = v.partial(
  v.strictObject({
    parent_group_id: v.pipe(
      v.string(),
      v.description('ID of the drive group to filter on'),
      v.metadata({ examples: ['1234'] }),
    ),
  }),
)

export type DriveGroupsFilterSchema = v.InferOutput<typeof DriveGroupsFilterSchema>

export const DrivesFilterSchema = v.partial(
  v.strictObject({
    group_id: v.pipe(
      v.string(),
      v.description('ID of the drive group to filter on'),
      v.metadata({ examples: ['1234'] }),
    ),
  }),
)

export type DrivesFilterSchema = v.InferOutput<typeof DrivesFilterSchema>

export const ExpiresAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2022-09-30T07:43:32.000Z'], readOnly: true }),
)

export type ExpiresAtSchema = v.InferOutput<typeof ExpiresAtSchema>

export const FileStorageEventTypeSchema = v.pipe(
  v.picklist([
    '*',
    'file-storage.file.created',
    'file-storage.file.updated',
    'file-storage.file.deleted',
  ]),
  v.metadata({ examples: ['file-storage.file.created'] }),
)

export type FileStorageEventTypeSchema = v.InferOutput<typeof FileStorageEventTypeSchema>

export const FileTypeSchema = v.pipe(
  v.picklist(['file', 'folder', 'url']),
  v.description('The type of resource. Could be file, folder or url'),
  v.metadata({ examples: ['file'], readOnly: true }),
)

export type FileTypeSchema = v.InferOutput<typeof FileTypeSchema>

export const FilesFilterSchema = v.partial(
  v.strictObject({
    drive_id: v.pipe(
      v.string(),
      v.description('ID of the drive to filter on'),
      v.metadata({ examples: ['1234'] }),
    ),
    folder_id: v.pipe(
      v.string(),
      v.description('ID of the folder to filter on. The root folder has an alias "root"'),
      v.metadata({ examples: ['root'] }),
    ),
    shared: v.pipe(v.boolean(), v.description('Only return files and folders that are shared')),
  }),
)

export type FilesFilterSchema = v.InferOutput<typeof FilesFilterSchema>

export const FilesSearchSchema = v.pipe(
  v.strictObject({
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
  v.metadata({ examples: [{ query: 'logo jpg' }] }),
)

export type FilesSearchSchema = v.InferOutput<typeof FilesSearchSchema>

export const SortDirectionSchema = v.pipe(
  v.optional(v.picklist(['asc', 'desc']), 'asc'),
  v.description('The direction in which to sort the results'),
)

export type SortDirectionSchema = v.InferOutput<typeof SortDirectionSchema>

export const FilesSortSchema = v.pipe(
  v.partial(
    v.strictObject({
      by: v.pipe(
        v.picklist(['updated_at', 'name']),
        v.description('The field on which to sort the Files'),
        v.metadata({ examples: ['updated_at'] }),
      ),
      direction: SortDirectionSchema,
    }),
  ),
  v.metadata({ examples: [{ by: 'updated_at', direction: 'desc' }] }),
)

export type FilesSortSchema = v.InferOutput<typeof FilesSortSchema>

export const OwnerSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('Email of the owner'),
        v.metadata({ examples: ['hello@apideck.com'], readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('ID of the owner'),
        v.metadata({ examples: ['12345'], readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the owner'),
        v.metadata({ examples: ['Elon Musk'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type OwnerSchema = v.InferOutput<typeof OwnerSchema>

export const LinkedFolderSchema = v.object({
  id: IdSchema,
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the folder'),
      v.metadata({ examples: ['Personal'] }),
    ),
  ),
})

export type LinkedFolderSchema = v.InferOutput<typeof LinkedFolderSchema>

export const FolderSchema = v.strictObject({
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the folder'),
      v.metadata({ examples: ['My Personal Documents'] }),
    ),
  ),
  id: v.optional(IdSchema),
  name: v.pipe(
    v.string(),
    v.description('The name of the folder'),
    v.metadata({ examples: ['Documents'] }),
  ),
  owner: v.optional(OwnerSchema),
  parent_folders: v.pipe(
    v.array(LinkedFolderSchema),
    v.description('The parent folders of the file, starting from the root'),
  ),
  parent_folders_complete: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the list of parent folder is complete. Some connectors only return the direct parent of a folder',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  path: v.optional(
    v.pipe(
      v.string(),
      v.description('The full path of the folder (includes the folder name)'),
      v.metadata({ examples: ['/Personal/Documents'], readOnly: true }),
    ),
  ),
  size: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The size of the folder in bytes'),
      v.metadata({ examples: [1810673], readOnly: true }),
    ),
  ),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
})

export type FolderSchema = v.InferOutput<typeof FolderSchema>

export const GetDriveGroupResponseSchema = v.object({
  data: DriveGroupSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['DriveGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetDriveGroupResponseSchema = v.InferOutput<typeof GetDriveGroupResponseSchema>

export const LinksSchema = v.pipe(
  v.partial(
    v.object({
      current: v.pipe(
        v.string(),
        v.description('Link to navigate to the current page through the API'),
        v.metadata({ examples: ['https://unify.apideck.com/crm/companies'] }),
      ),
      next: v.pipe(
        v.nullable(v.string()),
        v.description('Link to navigate to the previous page through the API'),
        v.metadata({
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
        }),
      ),
      previous: v.pipe(
        v.nullable(v.string()),
        v.description('Link to navigate to the previous page through the API'),
        v.metadata({
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
        }),
      ),
    }),
  ),
  v.description('Links to navigate to previous or next pages through the API'),
)

export type LinksSchema = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.partial(
    v.object({
      cursors: v.pipe(
        v.partial(
          v.object({
            current: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the current page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjI='] }),
            ),
            next: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the next page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjM='] }),
            ),
            previous: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the previous page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjE='] }),
            ),
          }),
        ),
        v.description('Cursors to navigate to previous or next pages through the API'),
      ),
      items_on_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of items returned in the data property of the response'),
        v.metadata({ examples: [50] }),
      ),
    }),
  ),
  v.description('Response metadata'),
)

export type MetaSchema = v.InferOutput<typeof MetaSchema>

export const GetDriveGroupsResponseSchema = v.object({
  data: v.array(DriveGroupSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['DriveGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetDriveGroupsResponseSchema = v.InferOutput<typeof GetDriveGroupsResponseSchema>

export const GetDriveResponseSchema = v.object({
  data: DriveSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Drives'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetDriveResponseSchema = v.InferOutput<typeof GetDriveResponseSchema>

export const GetDrivesResponseSchema = v.object({
  data: v.array(DriveSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Drives'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetDrivesResponseSchema = v.InferOutput<typeof GetDrivesResponseSchema>

export const UnifiedFileSchema = v.strictObject({
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the file'),
      v.metadata({ examples: ['A sample image'] }),
    ),
  ),
  downloadable: v.optional(
    v.pipe(v.boolean(), v.description('Whether the current user can download this file')),
  ),
  downstream_id: v.optional(DownstreamIdSchema),
  id: IdSchema,
  mime_type: v.optional(
    v.pipe(
      v.string(),
      v.description('The MIME type of the file.'),
      v.metadata({ examples: ['image/jpeg'] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the file'),
    v.metadata({ examples: ['sample.jpg'] }),
  ),
  owner: v.optional(OwnerSchema),
  parent_folders: v.optional(
    v.pipe(
      v.array(LinkedFolderSchema),
      v.description('The parent folders of the file, starting from the root'),
    ),
  ),
  parent_folders_complete: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the list of parent folder is complete. Some connectors only return the direct parent of a file',
      ),
    ),
  ),
  path: v.optional(
    v.pipe(
      v.string(),
      v.description('The full path of the file or folder (includes the file name)'),
      v.metadata({ examples: ['/Documents/sample.jpg'] }),
    ),
  ),
  size: v.optional(FileSizeSchema),
  type: FileTypeSchema,
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
})

export type UnifiedFileSchema = v.InferOutput<typeof UnifiedFileSchema>

export const GetFileResponseSchema = v.object({
  data: UnifiedFileSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['files'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetFileResponseSchema = v.InferOutput<typeof GetFileResponseSchema>

export const GetFilesResponseSchema = v.object({
  data: v.array(UnifiedFileSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['files'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetFilesResponseSchema = v.InferOutput<typeof GetFilesResponseSchema>

export const GetFolderResponseSchema = v.object({
  data: FolderSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Folders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['undefined'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetFolderResponseSchema = v.InferOutput<typeof GetFolderResponseSchema>

export const GetFoldersResponseSchema = v.object({
  data: v.array(FolderSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Folders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['undefined'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetFoldersResponseSchema = v.InferOutput<typeof GetFoldersResponseSchema>

export const SharedLinkTargetSchema = v.pipe(
  v.strictObject({
    id: IdSchema,
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the file'),
        v.metadata({ examples: ['sample.jpg'] }),
      ),
    ),
    type: v.optional(FileTypeSchema),
  }),
  v.metadata({ readOnly: true }),
)

export type SharedLinkTargetSchema = v.InferOutput<typeof SharedLinkTargetSchema>

export const SharedLinkSchema = v.strictObject({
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
})

export type SharedLinkSchema = v.InferOutput<typeof SharedLinkSchema>

export const GetSharedLinkResponseSchema = v.object({
  data: SharedLinkSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Shared Links'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['dropbox'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetSharedLinkResponseSchema = v.InferOutput<typeof GetSharedLinkResponseSchema>

export const GetSharedLinksResponseSchema = v.object({
  data: v.array(SharedLinkSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Shared Links'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['dropbox'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetSharedLinksResponseSchema = v.InferOutput<typeof GetSharedLinksResponseSchema>

export const UploadSessionSchema = v.partial(
  v.strictObject({
    expires_at: ExpiresAtSchema,
    id: IdSchema,
    parallel_upload_supported: v.pipe(
      v.boolean(),
      v.description('Indicates if parts of the file can uploaded in parallel.'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    part_size: v.pipe(
      v.number(),
      v.description(
        'Size in bytes of each part of the file that you will upload. Uploaded parts need to be this size for the upload to be successful.',
      ),
      v.metadata({ examples: [1000000], readOnly: true }),
    ),
    success: v.pipe(
      v.boolean(),
      v.description('Indicates if the upload session was completed successfully.'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    uploaded_byte_range: v.pipe(
      v.string(),
      v.description('The range of bytes that was successfully uploaded.'),
      v.metadata({ examples: ['0-42'], readOnly: true }),
    ),
  }),
)

export type UploadSessionSchema = v.InferOutput<typeof UploadSessionSchema>

export const GetUploadSessionResponseSchema = v.object({
  data: UploadSessionSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['UploadSessions'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['dropbox'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetUploadSessionResponseSchema = v.InferOutput<typeof GetUploadSessionResponseSchema>

export const NotFoundResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ["Could not find widget with id: '123'"] })),
        v.pipe(
          v.object({}),
          v.metadata({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
        ),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Not Found'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unknown Widget'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#entitynotfounderror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [404] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['EntityNotFoundError'] }),
    ),
  }),
)

export type NotFoundResponseSchema = v.InferOutput<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
            ],
          }),
        ),
        v.object({}),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Not Implemented'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unmapped Attribute'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#mappingerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [501] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['MappingError'] }),
    ),
  }),
)

export type NotImplementedResponseSchema = v.InferOutput<typeof NotImplementedResponseSchema>

export const PassThroughQuerySchema = v.partial(
  v.looseObject({
    example_downstream_property: v.pipe(
      v.string(),
      v.description(
        'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
      ),
    ),
  }),
)

export type PassThroughQuerySchema = v.InferOutput<typeof PassThroughQuerySchema>

export const PaymentRequiredResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({ examples: ['You have reached your limit of 2000'] }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Payment Required'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Request Limit Reached'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#requestlimiterror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [402] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestLimitError'] }),
    ),
  }),
)

export type PaymentRequiredResponseSchema = v.InferOutput<typeof PaymentRequiredResponseSchema>

export const TooManyRequestsResponseSchema = v.partial(
  v.object({
    detail: v.partial(v.object({ context: v.string(), error: v.any() })),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      ),
      v.metadata({ examples: ['Too Many Requests'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Connector Rate Limit Error'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#connectorratelimiterror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [429] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['ConnectorRateLimitError'] }),
    ),
  }),
)

export type TooManyRequestsResponseSchema = v.InferOutput<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({
        examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
      }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Unauthorized'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unauthorized Request'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [401] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['UnauthorizedError'] }),
    ),
  }),
)

export type UnauthorizedResponseSchema = v.InferOutput<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ['Missing Header: x-apideck-consumer-id'] })),
        v.pipe(
          v.object({}),
          v.metadata({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
        ),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Bad Request'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid Params'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [400] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestHeadersValidationError'] }),
    ),
  }),
)

export type UnexpectedErrorResponseSchema = v.InferOutput<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({
        examples: ['Unprocessable request, please verify your request headers and body.'],
      }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Unprocessable Entity'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid State'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#invalidstateerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [422] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['InvalidStateError'] }),
    ),
  }),
)

export type UnprocessableResponseSchema = v.InferOutput<typeof UnprocessableResponseSchema>

export const UpdateDriveGroupResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['DriveGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateDriveGroupResponseSchema = v.InferOutput<typeof UpdateDriveGroupResponseSchema>

export const UpdateDriveResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Drives'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateDriveResponseSchema = v.InferOutput<typeof UpdateDriveResponseSchema>

export const UpdateFileRequestSchema = v.partial(
  v.strictObject({
    description: v.pipe(
      v.string(),
      v.description('Optional description of the file.'),
      v.metadata({ examples: ['Renamed PDF Document'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the file.'),
      v.metadata({ examples: ['New Name.pdf'] }),
    ),
    parent_folder_id: ParentFolderIdSchema,
  }),
)

export type UpdateFileRequestSchema = v.InferOutput<typeof UpdateFileRequestSchema>

export const UpdateFileResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['files'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['google-drive'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateFileResponseSchema = v.InferOutput<typeof UpdateFileResponseSchema>

export const UpdateFolderRequestSchema = v.partial(
  v.strictObject({
    description: v.pipe(
      v.string(),
      v.description('Optional description of the folder.'),
      v.metadata({ examples: ['My Personal Documents'] }),
    ),
    id: IdSchema,
    name: v.pipe(
      v.string(),
      v.description('The name of the folder.'),
      v.metadata({ examples: ['Documents'] }),
    ),
    parent_folder_id: ParentFolderIdSchema,
  }),
)

export type UpdateFolderRequestSchema = v.InferOutput<typeof UpdateFolderRequestSchema>

export const UpdateFolderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Folders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['undefined'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateFolderResponseSchema = v.InferOutput<typeof UpdateFolderResponseSchema>

export const UpdateSharedLinkResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Shared Links'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['dropbox'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateSharedLinkResponseSchema = v.InferOutput<typeof UpdateSharedLinkResponseSchema>

export const UpdateUploadSessionResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['UploadSessions'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['dropbox'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateUploadSessionResponseSchema = v.InferOutput<
  typeof UpdateUploadSessionResponseSchema
>

export const WebhookEventSchema = v.intersect([
  v.partial(
    v.object({
      entity_id: v.pipe(
        v.string(),
        v.description("The service provider's ID of the entity that triggered this event"),
        v.metadata({ examples: ['123456ASDF'] }),
      ),
      entity_type: v.pipe(
        v.string(),
        v.description('The type entity that triggered this event'),
        v.metadata({ examples: ['Company'] }),
      ),
      entity_url: v.pipe(
        v.string(),
        v.description('The url to retrieve entity detail.'),
        v.metadata({ examples: ['https://unify.apideck.com/crm/contacts/123456'] }),
      ),
      event_id: v.pipe(
        v.string(),
        v.description('Unique reference to this request event'),
        v.metadata({ examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'] }),
      ),
      execution_attempt: v.pipe(
        v.number(),
        v.description('The current count this request event has been attempted'),
        v.metadata({ examples: [2] }),
      ),
      occurred_at: v.pipe(
        v.string(),
        v.description('ISO Datetime for when the original event occurred'),
        v.metadata({ examples: ['2021-10-01T03:14:55.419Z'] }),
      ),
      service_id: v.pipe(
        v.string(),
        v.description('Service provider identifier'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
  ),
  v.partial(v.object({ event_type: FileStorageEventTypeSchema })),
])

export type WebhookEventSchema = v.InferOutput<typeof WebhookEventSchema>

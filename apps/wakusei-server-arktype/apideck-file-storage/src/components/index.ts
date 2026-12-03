import { type } from 'arktype'

export const BadRequestResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type BadRequestResponseSchema = typeof BadRequestResponseSchema.infer

export const IdSchema = type('string').describe('A unique identifier for an object.')

export type IdSchema = typeof IdSchema.infer

export const ParentFolderIdSchema = type('string').describe(
  'The parent folder to create the new file within.',
)

export type ParentFolderIdSchema = typeof ParentFolderIdSchema.infer

export const CopyFolderRequestSchema = type({
  'id?': IdSchema,
  'name?': type('string').describe('The name of the folder.'),
  parent_folder_id: ParentFolderIdSchema,
  '+': 'reject',
})

export type CopyFolderRequestSchema = typeof CopyFolderRequestSchema.infer

export const UnifiedIdSchema = type({
  id: type('string').describe('The unique identifier of the resource'),
})

export type UnifiedIdSchema = typeof UnifiedIdSchema.infer

export const CreateDriveGroupResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateDriveGroupResponseSchema = typeof CreateDriveGroupResponseSchema.infer

export const CreateDriveResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateDriveResponseSchema = typeof CreateDriveResponseSchema.infer

export const CreateFileRequestSchema = type({
  'description?': type('string').describe('Optional description of the file.'),
  'drive_id?': type('string').describe('ID of the drive to upload to.'),
  name: type('string').describe('The name of the file.'),
  parent_folder_id: ParentFolderIdSchema,
  '+': 'reject',
})

export type CreateFileRequestSchema = typeof CreateFileRequestSchema.infer

export const CreateFileResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateFileResponseSchema = typeof CreateFileResponseSchema.infer

export const CreateFolderRequestSchema = type({
  'description?': type('string').describe('Optional description of the folder.'),
  'drive_id?': type('string').describe('ID of the drive to create the folder in.'),
  'id?': IdSchema,
  name: type('string').describe('The name of the folder.'),
  parent_folder_id: ParentFolderIdSchema,
  '+': 'reject',
})

export type CreateFolderRequestSchema = typeof CreateFolderRequestSchema.infer

export const CreateFolderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateFolderResponseSchema = typeof CreateFolderResponseSchema.infer

export const CreateSharedLinkResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateSharedLinkResponseSchema = typeof CreateSharedLinkResponseSchema.infer

export const FileSizeSchema = type('number.integer').describe('The size of the file in bytes')

export type FileSizeSchema = typeof FileSizeSchema.infer

export const CreateUploadSessionRequestSchema = type({
  'drive_id?': type('string').describe('ID of the drive to upload to.'),
  name: type('string').describe('The name of the file.'),
  parent_folder_id: ParentFolderIdSchema,
  size: FileSizeSchema,
  '+': 'reject',
})

export type CreateUploadSessionRequestSchema = typeof CreateUploadSessionRequestSchema.infer

export const CreateUploadSessionResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateUploadSessionResponseSchema = typeof CreateUploadSessionResponseSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('The date and time when the object was created.')

export type CreatedAtSchema = typeof CreatedAtSchema.infer

export const CreatedBySchema = type('string | null').describe('The user who created the object.')

export type CreatedBySchema = typeof CreatedBySchema.infer

export const DeleteDriveGroupResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteDriveGroupResponseSchema = typeof DeleteDriveGroupResponseSchema.infer

export const DeleteDriveResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteDriveResponseSchema = typeof DeleteDriveResponseSchema.infer

export const DeleteFileResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteFileResponseSchema = typeof DeleteFileResponseSchema.infer

export const DeleteFolderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteFolderResponseSchema = typeof DeleteFolderResponseSchema.infer

export const DeleteSharedLinkResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteSharedLinkResponseSchema = typeof DeleteSharedLinkResponseSchema.infer

export const DeleteUploadSessionResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteUploadSessionResponseSchema = typeof DeleteUploadSessionResponseSchema.infer

export const DescriptionSchema = type('string | null').describe('A description of the object.')

export type DescriptionSchema = typeof DescriptionSchema.infer

export const DownstreamIdSchema = type('string | null').describe(
  'The third-party API ID of original entity',
)

export type DownstreamIdSchema = typeof DownstreamIdSchema.infer

export const UpdatedAtSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .or('null')
  .describe('The date and time when the object was last updated.')

export type UpdatedAtSchema = typeof UpdatedAtSchema.infer

export const UpdatedBySchema = type('string | null').describe(
  'The user who last updated the object.',
)

export type UpdatedBySchema = typeof UpdatedBySchema.infer

export const DriveSchema = type({
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'description?': DescriptionSchema,
  id: IdSchema,
  name: type('string').describe('The name of the drive'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
})

export type DriveSchema = typeof DriveSchema.infer

export const DriveGroupSchema = type({
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'description?': DescriptionSchema,
  'display_name?': type('string').describe('The display name of the drive group'),
  id: IdSchema,
  name: type('string').describe('The name of the drive group'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
})

export type DriveGroupSchema = typeof DriveGroupSchema.infer

export const DriveGroupsFilterSchema = type({
  'parent_group_id?': type('string').describe('ID of the drive group to filter on'),
  '+': 'reject',
})

export type DriveGroupsFilterSchema = typeof DriveGroupsFilterSchema.infer

export const DrivesFilterSchema = type({
  'group_id?': type('string').describe('ID of the drive group to filter on'),
  '+': 'reject',
})

export type DrivesFilterSchema = typeof DrivesFilterSchema.infer

export const ExpiresAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ExpiresAtSchema = typeof ExpiresAtSchema.infer

export const FileStorageEventTypeSchema = type(
  "'*' | 'file-storage.file.created' | 'file-storage.file.updated' | 'file-storage.file.deleted'",
)

export type FileStorageEventTypeSchema = typeof FileStorageEventTypeSchema.infer

export const FileTypeSchema = type("'file' | 'folder' | 'url'").describe(
  'The type of resource. Could be file, folder or url',
)

export type FileTypeSchema = typeof FileTypeSchema.infer

export const FilesFilterSchema = type({
  'drive_id?': type('string').describe('ID of the drive to filter on'),
  'folder_id?': type('string').describe(
    'ID of the folder to filter on. The root folder has an alias "root"',
  ),
  'shared?': type('boolean').describe('Only return files and folders that are shared'),
  '+': 'reject',
})

export type FilesFilterSchema = typeof FilesFilterSchema.infer

export const FilesSearchSchema = type({
  'drive_id?': type('string').describe('ID of the drive to filter on'),
  query: type('string').describe('The query to search for. May match across multiple fields.'),
  '+': 'reject',
})

export type FilesSearchSchema = typeof FilesSearchSchema.infer

export const SortDirectionSchema = type("'asc' | 'desc'").describe(
  'The direction in which to sort the results',
)

export type SortDirectionSchema = typeof SortDirectionSchema.infer

export const FilesSortSchema = type({
  'by?': type("'updated_at' | 'name'").describe('The field on which to sort the Files'),
  'direction?': SortDirectionSchema,
  '+': 'reject',
})

export type FilesSortSchema = typeof FilesSortSchema.infer

export const OwnerSchema = type({
  'email?': type('string').describe('Email of the owner'),
  'id?': type('string').describe('ID of the owner'),
  'name?': type('string').describe('Name of the owner'),
})

export type OwnerSchema = typeof OwnerSchema.infer

export const LinkedFolderSchema = type({
  id: IdSchema,
  'name?': type('string').describe('The name of the folder'),
})

export type LinkedFolderSchema = typeof LinkedFolderSchema.infer

export const FolderSchema = type({
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'description?': type('string').describe('Optional description of the folder'),
  'id?': IdSchema,
  name: type('string').describe('The name of the folder'),
  'owner?': OwnerSchema,
  parent_folders: type(LinkedFolderSchema)
    .array()
    .describe('The parent folders of the file, starting from the root'),
  'parent_folders_complete?': type('boolean').describe(
    'Whether the list of parent folder is complete. Some connectors only return the direct parent of a folder',
  ),
  'path?': type('string').describe('The full path of the folder (includes the folder name)'),
  'size?': type('number.integer').describe('The size of the folder in bytes'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
})

export type FolderSchema = typeof FolderSchema.infer

export const GetDriveGroupResponseSchema = type({
  data: DriveGroupSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetDriveGroupResponseSchema = typeof GetDriveGroupResponseSchema.infer

export const LinksSchema = type({
  'current?': type('string').describe('Link to navigate to the current page through the API'),
  'next?': type('string | null').describe('Link to navigate to the previous page through the API'),
  'previous?': type('string | null').describe(
    'Link to navigate to the previous page through the API',
  ),
}).describe('Links to navigate to previous or next pages through the API')

export type LinksSchema = typeof LinksSchema.infer

export const MetaSchema = type({
  'cursors?': type({
    'current?': type('string | null').describe(
      'Cursor to navigate to the current page of results through the API',
    ),
    'next?': type('string | null').describe(
      'Cursor to navigate to the next page of results through the API',
    ),
    'previous?': type('string | null').describe(
      'Cursor to navigate to the previous page of results through the API',
    ),
  }).describe('Cursors to navigate to previous or next pages through the API'),
  'items_on_page?': type('number.integer').describe(
    'Number of items returned in the data property of the response',
  ),
}).describe('Response metadata')

export type MetaSchema = typeof MetaSchema.infer

export const GetDriveGroupsResponseSchema = type({
  data: type(DriveGroupSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetDriveGroupsResponseSchema = typeof GetDriveGroupsResponseSchema.infer

export const GetDriveResponseSchema = type({
  data: DriveSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetDriveResponseSchema = typeof GetDriveResponseSchema.infer

export const GetDrivesResponseSchema = type({
  data: type(DriveSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetDrivesResponseSchema = typeof GetDrivesResponseSchema.infer

export const UnifiedFileSchema = type({
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'description?': type('string').describe('Optional description of the file'),
  'downloadable?': type('boolean').describe('Whether the current user can download this file'),
  'downstream_id?': DownstreamIdSchema,
  id: IdSchema,
  'mime_type?': type('string').describe('The MIME type of the file.'),
  name: type('string').describe('The name of the file'),
  'owner?': OwnerSchema,
  'parent_folders?': type(LinkedFolderSchema)
    .array()
    .describe('The parent folders of the file, starting from the root'),
  'parent_folders_complete?': type('boolean').describe(
    'Whether the list of parent folder is complete. Some connectors only return the direct parent of a file',
  ),
  'path?': type('string').describe('The full path of the file or folder (includes the file name)'),
  'size?': FileSizeSchema,
  type: FileTypeSchema,
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
})

export type UnifiedFileSchema = typeof UnifiedFileSchema.infer

export const GetFileResponseSchema = type({
  data: UnifiedFileSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetFileResponseSchema = typeof GetFileResponseSchema.infer

export const GetFilesResponseSchema = type({
  data: type(UnifiedFileSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetFilesResponseSchema = typeof GetFilesResponseSchema.infer

export const GetFolderResponseSchema = type({
  data: FolderSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetFolderResponseSchema = typeof GetFolderResponseSchema.infer

export const GetFoldersResponseSchema = type({
  data: type(FolderSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetFoldersResponseSchema = typeof GetFoldersResponseSchema.infer

export const SharedLinkTargetSchema = type({
  id: IdSchema,
  'name?': type('string').describe('The name of the file'),
  'type?': FileTypeSchema,
  '+': 'reject',
})

export type SharedLinkTargetSchema = typeof SharedLinkTargetSchema.infer

export const SharedLinkSchema = type({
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
  '+': 'reject',
})

export type SharedLinkSchema = typeof SharedLinkSchema.infer

export const GetSharedLinkResponseSchema = type({
  data: SharedLinkSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetSharedLinkResponseSchema = typeof GetSharedLinkResponseSchema.infer

export const GetSharedLinksResponseSchema = type({
  data: type(SharedLinkSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetSharedLinksResponseSchema = typeof GetSharedLinksResponseSchema.infer

export const UploadSessionSchema = type({
  'expires_at?': ExpiresAtSchema,
  'id?': IdSchema,
  'parallel_upload_supported?': type('boolean').describe(
    'Indicates if parts of the file can uploaded in parallel.',
  ),
  'part_size?': type('number').describe(
    'Size in bytes of each part of the file that you will upload. Uploaded parts need to be this size for the upload to be successful.',
  ),
  'success?': type('boolean').describe(
    'Indicates if the upload session was completed successfully.',
  ),
  'uploaded_byte_range?': type('string').describe(
    'The range of bytes that was successfully uploaded.',
  ),
  '+': 'reject',
})

export type UploadSessionSchema = typeof UploadSessionSchema.infer

export const GetUploadSessionResponseSchema = type({
  data: UploadSessionSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetUploadSessionResponseSchema = typeof GetUploadSessionResponseSchema.infer

export const NotFoundResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type NotFoundResponseSchema = typeof NotFoundResponseSchema.infer

export const NotImplementedResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type NotImplementedResponseSchema = typeof NotImplementedResponseSchema.infer

export const PassThroughQuerySchema = type({
  'example_downstream_property?': type('string').describe(
    'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
  ),
  '+': 'delete',
})

export type PassThroughQuerySchema = typeof PassThroughQuerySchema.infer

export const PaymentRequiredResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type PaymentRequiredResponseSchema = typeof PaymentRequiredResponseSchema.infer

export const TooManyRequestsResponseSchema = type({
  'detail?': type({ 'context?': 'string', 'error?': 'unknown' }),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type TooManyRequestsResponseSchema = typeof TooManyRequestsResponseSchema.infer

export const UnauthorizedResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnauthorizedResponseSchema = typeof UnauthorizedResponseSchema.infer

export const UnexpectedErrorResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnexpectedErrorResponseSchema = typeof UnexpectedErrorResponseSchema.infer

export const UnprocessableResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnprocessableResponseSchema = typeof UnprocessableResponseSchema.infer

export const UpdateDriveGroupResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateDriveGroupResponseSchema = typeof UpdateDriveGroupResponseSchema.infer

export const UpdateDriveResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateDriveResponseSchema = typeof UpdateDriveResponseSchema.infer

export const UpdateFileRequestSchema = type({
  'description?': type('string').describe('Optional description of the file.'),
  'name?': type('string').describe('The name of the file.'),
  'parent_folder_id?': ParentFolderIdSchema,
  '+': 'reject',
})

export type UpdateFileRequestSchema = typeof UpdateFileRequestSchema.infer

export const UpdateFileResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateFileResponseSchema = typeof UpdateFileResponseSchema.infer

export const UpdateFolderRequestSchema = type({
  'description?': type('string').describe('Optional description of the folder.'),
  'id?': IdSchema,
  'name?': type('string').describe('The name of the folder.'),
  'parent_folder_id?': ParentFolderIdSchema,
  '+': 'reject',
})

export type UpdateFolderRequestSchema = typeof UpdateFolderRequestSchema.infer

export const UpdateFolderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateFolderResponseSchema = typeof UpdateFolderResponseSchema.infer

export const UpdateSharedLinkResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateSharedLinkResponseSchema = typeof UpdateSharedLinkResponseSchema.infer

export const UpdateUploadSessionResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateUploadSessionResponseSchema = typeof UpdateUploadSessionResponseSchema.infer

export const WebhookEventSchema = type(
  type({
    'entity_id?': type('string').describe(
      "The service provider's ID of the entity that triggered this event",
    ),
    'entity_type?': type('string').describe('The type entity that triggered this event'),
    'entity_url?': type('string').describe('The url to retrieve entity detail.'),
    'event_id?': type('string').describe('Unique reference to this request event'),
    'execution_attempt?': type('number').describe(
      'The current count this request event has been attempted',
    ),
    'occurred_at?': type('string').describe('ISO Datetime for when the original event occurred'),
    'service_id?': type('string').describe('Service provider identifier'),
  }),
).and(type({ 'event_type?': FileStorageEventTypeSchema }))

export type WebhookEventSchema = typeof WebhookEventSchema.infer

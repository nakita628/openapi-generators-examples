import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActivateUserResponseSchema,
  AddResourcePermissionsResponseSchema,
  AdditionalResponseFieldTypeSchema,
  BooleanTypeSchema,
  CreateCommentResponseSchema,
  CreateCustomMetadataResponseSchema,
  CreateFolderResponseSchema,
  CreateLabelsResponseSchema,
  CreateNotificationSubscriptionResponseSchema,
  CreateUserResponseSchema,
  CustomMetadataKeyTypeSchema,
  CustomMetadataValueTypeSchema,
  DateRangeTypeSchema,
  DeleteCustomMetadataResponseSchema,
  DeleteLabelsResponseSchema,
  DescribeActivitiesResponseSchema,
  DescribeCommentsResponseSchema,
  DescribeDocumentVersionsResponseSchema,
  DescribeFolderContentsResponseSchema,
  DescribeGroupsResponseSchema,
  DescribeNotificationSubscriptionsResponseSchema,
  DescribeResourcePermissionsResponseSchema,
  DescribeRootFoldersResponseSchema,
  DescribeUsersResponseSchema,
  GetCurrentUserResponseSchema,
  GetDocumentPathResponseSchema,
  GetDocumentResponseSchema,
  GetDocumentVersionResponseSchema,
  GetFolderPathResponseSchema,
  GetFolderResponseSchema,
  GetResourcesResponseSchema,
  InitiateDocumentVersionUploadResponseSchema,
  LongRangeTypeSchema,
  MessageTypeSchema,
  PositiveSizeTypeSchema,
  SearchAncestorIdListSchema,
  SearchCollectionTypeListSchema,
  SearchContentCategoryTypeListSchema,
  SearchLabelListSchema,
  SearchPrincipalTypeListSchema,
  SearchQueryScopeTypeSchema,
  SearchResourceTypeListSchema,
  SearchResourcesResponseSchema,
  SearchSortResultSchema,
  SharePrincipalSchema,
  SharedLabelSchema,
  StorageTypeSchema,
  TextLocaleTypeListSchema,
  UpdateUserResponseSchema,
} from '../components'

export const getApiV1DocumentsDocumentIdVersionsVersionId = os
  .route({
    method: 'GET',
    path: '/api/v1/documents/{DocumentId}/versions/{VersionId}',
    description: 'Retrieves version metadata for the specified document.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DocumentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      VersionId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      fields: z
        .string()
        .regex(/[\w,]+/)
        .min(1)
        .max(256)
        .exactOptional(),
      includeCustomMetadata: z.stringbool().exactOptional(),
    }),
  )
  .output(GetDocumentVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DocumentsDocumentIdVersionsVersionId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/documents/{DocumentId}/versions/{VersionId}',
    description:
      'Aborts the upload of the specified document version that was previously initiated by <a>InitiateDocumentVersionUpload</a>. The client should make this call only when it no longer intends to upload the document version, or fails to do so.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      DocumentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      VersionId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1DocumentsDocumentIdVersionsVersionId = os
  .route({
    method: 'PATCH',
    path: '/api/v1/documents/{DocumentId}/versions/{VersionId}',
    description:
      '<p>Changes the status of the document version to ACTIVE. </p> <p>Amazon WorkDocs also sets its document container to ACTIVE. This is the last step in a document upload, after the client uploads the document to an S3-presigned URL returned by <a>InitiateDocumentVersionUpload</a>. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DocumentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      VersionId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      VersionStatus: z
        .literal('ACTIVE')
        .meta({ description: 'The status of the version.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdActivation = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{UserId}/activation',
    description: 'Activates the specified user. Only active users can access Amazon WorkDocs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256),
    }),
  )
  .output(ActivateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UsersUserIdActivation = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/{UserId}/activation',
    description:
      "Deactivates the specified user, which revokes the user's access to Amazon WorkDocs.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ResourcesResourceIdPermissions = os
  .route({
    method: 'GET',
    path: '/api/v1/resources/{ResourceId}/permissions',
    description: 'Describes the permissions of a specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      principalId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(999),
        )
        .exactOptional(),
      marker: z.string().min(1).max(2048).exactOptional(),
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
    }),
  )
  .output(DescribeResourcePermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ResourcesResourceIdPermissions = os
  .route({
    method: 'POST',
    path: '/api/v1/resources/{ResourceId}/permissions',
    description:
      'Creates a set of permissions for the specified folder or document. The resource permissions are overwritten if the principals already have different permissions.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      Principals: z
        .array(SharePrincipalSchema)
        .meta({ description: 'The users, groups, or organization being granted permission.' }),
      NotificationOptions: z
        .object({
          SendEmail: z
            .intersection(
              BooleanTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'Boolean value to indicate an email notification should be sent to the recipients.',
                }),
            )
            .exactOptional(),
          EmailMessage: z
            .intersection(
              MessageTypeSchema,
              z.any().meta({ description: 'Text value to be included in the email body.' }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Set of options which defines notification preferences of given action.',
        })
        .exactOptional(),
    }),
  )
  .output(AddResourcePermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ResourcesResourceIdPermissions = os
  .route({
    method: 'DELETE',
    path: '/api/v1/resources/{ResourceId}/permissions',
    description: 'Removes all the permissions from the specified resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DocumentsDocumentIdVersionsVersionIdComment = os
  .route({
    method: 'POST',
    path: '/api/v1/documents/{DocumentId}/versions/{VersionId}/comment',
    description: 'Adds a new comment to the specified document version.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      DocumentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      VersionId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      ParentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The ID of the parent comment.' })
        .exactOptional(),
      ThreadId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The ID of the root comment in the thread.' })
        .exactOptional(),
      Text: z.string().min(1).max(2048).meta({ description: 'The text of the comment.' }),
      Visibility: z
        .enum(['PUBLIC', 'PRIVATE'])
        .meta({
          description:
            'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
        })
        .exactOptional(),
      NotifyCollaborators: z
        .boolean()
        .meta({
          description:
            'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateCommentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ResourcesResourceIdCustomMetadata = os
  .route({
    method: 'PUT',
    path: '/api/v1/resources/{ResourceId}/customMetadata',
    description:
      'Adds one or more custom properties to the specified resource (a folder, document, or version).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      versionid: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128)
        .exactOptional(),
      CustomMetadata: z
        .record(z.string(), CustomMetadataValueTypeSchema)
        .meta({ description: 'Custom metadata in the form of name-value pairs.' }),
    }),
  )
  .output(CreateCustomMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ResourcesResourceIdCustomMetadata = os
  .route({
    method: 'DELETE',
    path: '/api/v1/resources/{ResourceId}/customMetadata',
    description: 'Deletes custom metadata from the specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      versionId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128)
        .exactOptional(),
      keys: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CustomMetadataKeyTypeSchema).max(8),
        )
        .exactOptional(),
      deleteAll: z.stringbool().exactOptional(),
    }),
  )
  .output(DeleteCustomMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Folders = os
  .route({
    method: 'POST',
    path: '/api/v1/folders',
    description: 'Creates a folder with the specified name and parent folder.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .regex(/[\u0020-\u202D\u202F-\uFFFF]+/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the new folder.' })
        .exactOptional(),
      ParentFolderId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The ID of the parent folder.' }),
    }),
  )
  .output(CreateFolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ResourcesResourceIdLabels = os
  .route({
    method: 'PUT',
    path: '/api/v1/resources/{ResourceId}/labels',
    description: 'Adds the specified list of labels to the given resource (a document or folder)',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      Labels: z
        .array(SharedLabelSchema)
        .max(20)
        .meta({ description: 'List of labels to add to the resource.' }),
    }),
  )
  .output(CreateLabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ResourcesResourceIdLabels = os
  .route({
    method: 'DELETE',
    path: '/api/v1/resources/{ResourceId}/labels',
    description: 'Deletes the specified list of labels from a resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      labels: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SharedLabelSchema).max(20),
        )
        .exactOptional(),
      deleteAll: z.stringbool().exactOptional(),
    }),
  )
  .output(DeleteLabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationIdSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{OrganizationId}/subscriptions',
    description: 'Lists the specified notification subscriptions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      OrganizationId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256),
      marker: z.string().min(1).max(2048).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(999),
        )
        .exactOptional(),
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
    }),
  )
  .output(DescribeNotificationSubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrganizationsOrganizationIdSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/organizations/{OrganizationId}/subscriptions',
    description:
      '<p>Configure Amazon WorkDocs to use Amazon SNS notifications. The endpoint receives a confirmation message, and must confirm the subscription.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/workdocs/latest/developerguide/manage-notifications.html">Setting up notifications for an IAM user or role</a> in the <i>Amazon WorkDocs Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      OrganizationId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256),
      Endpoint: z
        .string()
        .min(1)
        .max(256)
        .meta({
          description:
            'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
        }),
      Protocol: z
        .enum(['HTTPS', 'SQS'])
        .meta({
          description:
            'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
        }),
      SubscriptionType: z.literal('ALL').meta({ description: 'The notification type.' }),
    }),
  )
  .output(CreateNotificationSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Users = os
  .route({
    method: 'GET',
    path: '/api/v1/users',
    description:
      '<p>Describes the specified users. You can describe all users or filter the results (for example, by status or organization).</p> <p>By default, Amazon WorkDocs returns the first 24 active or pending users. If there are more results, the response includes a marker that you can use to request the next set of results.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      organizationId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256)
        .exactOptional(),
      userIds: z
        .string()
        .regex(/[&\w+-.@, ]+/)
        .min(1)
        .max(2000)
        .exactOptional(),
      query: z
        .string()
        .regex(/[\u0020-\uFFFF]+/)
        .min(1)
        .max(512)
        .exactOptional(),
      include: z.enum(['ALL', 'ACTIVE_PENDING']).exactOptional(),
      order: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      sort: z
        .enum(['USER_NAME', 'FULL_NAME', 'STORAGE_LIMIT', 'USER_STATUS', 'STORAGE_USED'])
        .exactOptional(),
      marker: z.string().min(1).max(2048).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(999),
        )
        .exactOptional(),
      fields: z
        .string()
        .regex(/[\w,]+/)
        .min(1)
        .max(256)
        .exactOptional(),
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
    }),
  )
  .output(DescribeUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Users = os
  .route({
    method: 'POST',
    path: '/api/v1/users',
    description:
      'Creates a user in a Simple AD or Microsoft AD directory. The status of a newly created user is "ACTIVE". New users can access Amazon WorkDocs.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      OrganizationId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256)
        .meta({ description: 'The ID of the organization.' })
        .exactOptional(),
      Username: z
        .string()
        .regex(/[\w\-+.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z]+)?/)
        .min(1)
        .max(256)
        .meta({ description: 'The login name of the user.' }),
      EmailAddress: z
        .string()
        .regex(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)
        .min(1)
        .max(256)
        .meta({ description: 'The email address of the user.' })
        .exactOptional(),
      GivenName: z.string().min(1).max(64).meta({ description: 'The given name of the user.' }),
      Surname: z.string().min(1).max(64).meta({ description: 'The surname of the user.' }),
      Password: z
        .string()
        .regex(/[\u0020-\u00FF]+/)
        .min(4)
        .max(32)
        .meta({ description: 'The password of the user.' }),
      TimeZoneId: z
        .string()
        .min(1)
        .max(256)
        .meta({ description: 'The time zone ID of the user.' })
        .exactOptional(),
      StorageRule: z
        .object({
          StorageAllocatedInBytes: z
            .intersection(
              PositiveSizeTypeSchema,
              z.any().meta({ description: 'The amount of storage allocated, in bytes.' }),
            )
            .exactOptional(),
          StorageType: z
            .intersection(StorageTypeSchema, z.any().meta({ description: 'The type of storage.' }))
            .exactOptional(),
        })
        .meta({ description: 'Describes the storage for a user.' })
        .exactOptional(),
    }),
  )
  .output(CreateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DocumentsDocumentIdVersionsVersionIdCommentCommentId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/documents/{DocumentId}/versions/{VersionId}/comment/{CommentId}',
    description: 'Deletes the specified comment from the document version.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      DocumentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      VersionId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      CommentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DocumentsDocumentId = os
  .route({
    method: 'GET',
    path: '/api/v1/documents/{DocumentId}',
    description: 'Retrieves details of a document.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DocumentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      includeCustomMetadata: z.stringbool().exactOptional(),
    }),
  )
  .output(GetDocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DocumentsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/documents/{DocumentId}',
    description: 'Permanently deletes the specified document and its associated metadata.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      DocumentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1DocumentsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/api/v1/documents/{DocumentId}',
    description:
      'Updates the specified attributes of a document. The user must have access to both the document and its parent folder, if applicable.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DocumentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      Name: z
        .string()
        .regex(/[\u0020-\u202D\u202F-\uFFFF]+/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the document.' })
        .exactOptional(),
      ParentFolderId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The ID of the parent folder.' })
        .exactOptional(),
      ResourceState: z
        .enum(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED'])
        .meta({
          description:
            'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DocumentVersionsDocumentIdVersionsVersionIdDeletePriorVersions = os
  .route({
    method: 'DELETE',
    path: '/api/v1/documentVersions/{DocumentId}/versions/{VersionId}#deletePriorVersions',
    description: 'Deletes a specific version of a document.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      DocumentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      VersionId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      deletePriorVersions: z.stringbool(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FoldersFolderId = os
  .route({
    method: 'GET',
    path: '/api/v1/folders/{FolderId}',
    description: 'Retrieves the metadata of the specified folder.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      FolderId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      includeCustomMetadata: z.stringbool().exactOptional(),
    }),
  )
  .output(GetFolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1FoldersFolderId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/folders/{FolderId}',
    description: 'Permanently deletes the specified folder and its contents.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      FolderId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1FoldersFolderId = os
  .route({
    method: 'PATCH',
    path: '/api/v1/folders/{FolderId}',
    description:
      'Updates the specified attributes of the specified folder. The user must have access to both the folder and its parent folder, if applicable.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      FolderId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      Name: z
        .string()
        .regex(/[\u0020-\u202D\u202F-\uFFFF]+/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the folder.' })
        .exactOptional(),
      ParentFolderId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The ID of the parent folder.' })
        .exactOptional(),
      ResourceState: z
        .enum(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED'])
        .meta({
          description:
            'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FoldersFolderIdContents = os
  .route({
    method: 'GET',
    path: '/api/v1/folders/{FolderId}/contents',
    description:
      '<p>Describes the contents of the specified folder, including its documents and subfolders.</p> <p>By default, Amazon WorkDocs returns the first 100 active document and folder metadata items. If there are more results, the response includes a marker that you can use to request the next set of results. You can also request initialized documents.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      FolderId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      sort: z.enum(['DATE', 'NAME']).exactOptional(),
      order: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(999),
        )
        .exactOptional(),
      marker: z.string().min(1).max(2048).exactOptional(),
      type: z.enum(['ALL', 'DOCUMENT', 'FOLDER']).exactOptional(),
      include: z
        .string()
        .regex(/[\w,]+/)
        .min(1)
        .max(256)
        .exactOptional(),
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
    }),
  )
  .output(DescribeFolderContentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1FoldersFolderIdContents = os
  .route({
    method: 'DELETE',
    path: '/api/v1/folders/{FolderId}/contents',
    description: 'Deletes the contents of the specified folder.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      FolderId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrganizationsOrganizationIdSubscriptionsSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/organizations/{OrganizationId}/subscriptions/{SubscriptionId}',
    description: 'Deletes the specified subscription from the specified organization.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SubscriptionId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256),
      OrganizationId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UsersUserId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/{UserId}',
    description:
      "<p>Deletes the specified user from a Simple AD or Microsoft AD directory.</p> <important> <p>Deleting a user immediately and permanently deletes all content in that user's folder structure. Site retention policies do NOT apply to this type of deletion.</p> </important>",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1UsersUserId = os
  .route({
    method: 'PATCH',
    path: '/api/v1/users/{UserId}',
    description:
      'Updates the specified attributes of the specified user, and grants or revokes administrative privileges to the Amazon WorkDocs site.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256),
      GivenName: z
        .string()
        .min(1)
        .max(64)
        .meta({ description: 'The given name of the user.' })
        .exactOptional(),
      Surname: z
        .string()
        .min(1)
        .max(64)
        .meta({ description: 'The surname of the user.' })
        .exactOptional(),
      Type: z
        .enum(['USER', 'ADMIN', 'POWERUSER', 'MINIMALUSER', 'WORKSPACESUSER'])
        .meta({ description: 'The type of the user.' })
        .exactOptional(),
      StorageRule: z
        .object({
          StorageAllocatedInBytes: z
            .intersection(
              PositiveSizeTypeSchema,
              z.any().meta({ description: 'The amount of storage allocated, in bytes.' }),
            )
            .exactOptional(),
          StorageType: z
            .intersection(StorageTypeSchema, z.any().meta({ description: 'The type of storage.' }))
            .exactOptional(),
        })
        .meta({ description: 'Describes the storage for a user.' })
        .exactOptional(),
      TimeZoneId: z
        .string()
        .min(1)
        .max(256)
        .meta({ description: 'The time zone ID of the user.' })
        .exactOptional(),
      Locale: z
        .enum(['en', 'fr', 'ko', 'de', 'es', 'ja', 'ru', 'zh_CN', 'zh_TW', 'pt_BR', 'default'])
        .meta({ description: 'The locale of the user.' })
        .exactOptional(),
      GrantPoweruserPrivileges: z
        .enum(['TRUE', 'FALSE'])
        .meta({
          description:
            'Boolean value to determine whether the user is granted Power user privileges.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Activities = os
  .route({
    method: 'GET',
    path: '/api/v1/activities',
    description: 'Describes the user activities in a specified time period.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      startTime: z.iso.datetime({ offset: true }).exactOptional(),
      endTime: z.iso.datetime({ offset: true }).exactOptional(),
      organizationId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256)
        .exactOptional(),
      activityTypes: z
        .string()
        .regex(/[\w,]+/)
        .min(1)
        .max(1024)
        .exactOptional(),
      resourceId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256)
        .exactOptional(),
      userId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256)
        .exactOptional(),
      includeIndirectActivities: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(999),
        )
        .exactOptional(),
      marker: z
        .string()
        .regex(/[\u0000-\u00FF]+/)
        .min(1)
        .max(12288)
        .exactOptional(),
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
    }),
  )
  .output(DescribeActivitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DocumentsDocumentIdVersionsVersionIdComments = os
  .route({
    method: 'GET',
    path: '/api/v1/documents/{DocumentId}/versions/{VersionId}/comments',
    description: 'List all the comments for the specified document version.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DocumentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      VersionId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(999),
        )
        .exactOptional(),
      marker: z
        .string()
        .regex(/[\u0000-\u00FF]+/)
        .min(1)
        .max(2048)
        .exactOptional(),
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
    }),
  )
  .output(DescribeCommentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DocumentsDocumentIdVersions = os
  .route({
    method: 'GET',
    path: '/api/v1/documents/{DocumentId}/versions',
    description:
      '<p>Retrieves the document versions for the specified document.</p> <p>By default, only active versions are returned.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DocumentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      marker: z.string().min(1).max(2048).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(999),
        )
        .exactOptional(),
      include: z
        .string()
        .regex(/[\w,]+/)
        .min(1)
        .max(256)
        .exactOptional(),
      fields: z
        .string()
        .regex(/[\w,]+/)
        .min(1)
        .max(256)
        .exactOptional(),
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
    }),
  )
  .output(DescribeDocumentVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupsSearchQuery = os
  .route({
    method: 'GET',
    path: '/api/v1/groups#searchQuery',
    description:
      'Describes the groups specified by the query. Groups are defined by the underlying Active Directory.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      searchQuery: z
        .string()
        .regex(/[\u0020-\uFFFF]+/)
        .min(1)
        .max(512),
      organizationId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256)
        .exactOptional(),
      marker: z
        .string()
        .regex(/[\u0000-\u00FF]+/)
        .min(1)
        .max(2048)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
    }),
  )
  .output(DescribeGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MeRootAuthentication = os
  .route({
    method: 'GET',
    path: '/api/v1/me/root#Authentication',
    description:
      '<p>Describes the current user\'s special folders; the <code>RootFolder</code> and the <code>RecycleBin</code>. <code>RootFolder</code> is the root of user\'s files and folders and <code>RecycleBin</code> is the root of recycled items. This is not a valid action for SigV4 (administrative API) clients.</p> <p>This action requires an authentication token. To get an authentication token, register an application with Amazon WorkDocs. For more information, see <a href="https://docs.aws.amazon.com/workdocs/latest/developerguide/wd-auth-user.html">Authentication and Access Control for User Applications</a> in the <i>Amazon WorkDocs Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(999),
        )
        .exactOptional(),
      marker: z.string().min(1).max(2048).exactOptional(),
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
    }),
  )
  .output(DescribeRootFoldersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MeAuthentication = os
  .route({
    method: 'GET',
    path: '/api/v1/me#Authentication',
    description:
      '<p>Retrieves details of the current user for whom the authentication token was generated. This is not a valid action for SigV4 (administrative API) clients.</p> <p>This action requires an authentication token. To get an authentication token, register an application with Amazon WorkDocs. For more information, see <a href="https://docs.aws.amazon.com/workdocs/latest/developerguide/wd-auth-user.html">Authentication and Access Control for User Applications</a> in the <i>Amazon WorkDocs Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .output(GetCurrentUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DocumentsDocumentIdPath = os
  .route({
    method: 'GET',
    path: '/api/v1/documents/{DocumentId}/path',
    description:
      '<p>Retrieves the path information (the hierarchy from the root folder) for the requested document.</p> <p>By default, Amazon WorkDocs returns a maximum of 100 levels upwards from the requested document and only includes the IDs of the parent folders in the path. You can limit the maximum number of levels. You can also request the names of the parent folders.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DocumentId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(999),
        )
        .exactOptional(),
      fields: z
        .string()
        .regex(/[\w,]+/)
        .min(1)
        .max(256)
        .exactOptional(),
      marker: z.string().min(1).max(2048).exactOptional(),
    }),
  )
  .output(GetDocumentPathResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FoldersFolderIdPath = os
  .route({
    method: 'GET',
    path: '/api/v1/folders/{FolderId}/path',
    description:
      '<p>Retrieves the path information (the hierarchy from the root folder) for the specified folder.</p> <p>By default, Amazon WorkDocs returns a maximum of 100 levels upwards from the requested folder and only includes the IDs of the parent folders in the path. You can limit the maximum number of levels. You can also request the parent folder names.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      FolderId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(999),
        )
        .exactOptional(),
      fields: z
        .string()
        .regex(/[\w,]+/)
        .min(1)
        .max(256)
        .exactOptional(),
      marker: z.string().min(1).max(2048).exactOptional(),
    }),
  )
  .output(GetFolderPathResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Resources = os
  .route({
    method: 'GET',
    path: '/api/v1/resources',
    description:
      'Retrieves a collection of resources, including folders and documents. The only <code>CollectionType</code> supported is <code>SHARED_WITH_ME</code>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      userId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256)
        .exactOptional(),
      collectionType: z.literal('SHARED_WITH_ME').exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(999),
        )
        .exactOptional(),
      marker: z.string().min(1).max(2048).exactOptional(),
    }),
  )
  .output(GetResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Documents = os
  .route({
    method: 'POST',
    path: '/api/v1/documents',
    description:
      '<p>Creates a new document object and version object.</p> <p>The client specifies the parent folder ID and name of the document to upload. The ID is optionally specified when creating a new version of an existing document. This is the first step to upload a document. Next, upload the document to the URL returned from the call, and then call <a>UpdateDocumentVersion</a>.</p> <p>To cancel the document upload, call <a>AbortDocumentVersionUpload</a>.</p>',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      Id: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The ID of the document.' })
        .exactOptional(),
      Name: z
        .string()
        .regex(/[\u0020-\u202D\u202F-\uFFFF]+/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the document.' })
        .exactOptional(),
      ContentCreatedTimestamp: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The timestamp when the content of the document was originally created.',
        })
        .exactOptional(),
      ContentModifiedTimestamp: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp when the content of the document was modified.' })
        .exactOptional(),
      ContentType: z
        .string()
        .min(1)
        .max(128)
        .meta({ description: 'The content type of the document.' })
        .exactOptional(),
      DocumentSizeInBytes: z
        .int()
        .meta({ description: 'The size of the document, in bytes.' })
        .exactOptional(),
      ParentFolderId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128)
        .meta({ description: 'The ID of the parent folder.' })
        .exactOptional(),
    }),
  )
  .output(InitiateDocumentVersionUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ResourcesResourceIdPermissionsPrincipalId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/resources/{ResourceId}/permissions/{PrincipalId}',
    description: 'Removes the permission for the specified principal from the specified resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
      PrincipalId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256),
      type: z.enum(['USER', 'GROUP', 'INVITE', 'ANONYMOUS', 'ORGANIZATION']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DocumentVersionsRestoreDocumentId = os
  .route({
    method: 'POST',
    path: '/api/v1/documentVersions/restore/{DocumentId}',
    description: 'Recovers a deleted version of an Amazon WorkDocs document.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      DocumentId: z
        .string()
        .regex(/[\w+-.@]+/)
        .min(1)
        .max(128),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Search = os
  .route({
    method: 'POST',
    path: '/api/v1/search',
    description:
      'Searches metadata and the content of folders, documents, document versions, and comments.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      QueryText: z
        .string()
        .regex(/[\u0020-\uFFFF]+/)
        .min(1)
        .max(512)
        .meta({
          description:
            'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
        })
        .exactOptional(),
      QueryScopes: z
        .array(SearchQueryScopeTypeSchema)
        .max(2)
        .meta({
          description:
            'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
        })
        .exactOptional(),
      OrganizationId: z
        .string()
        .regex(/[&\w+-.@]+/)
        .min(1)
        .max(256)
        .meta({
          description:
            'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
        })
        .exactOptional(),
      AdditionalResponseFields: z
        .array(AdditionalResponseFieldTypeSchema)
        .meta({
          description:
            'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
        })
        .exactOptional(),
      Filters: z
        .object({
          TextLocales: z
            .intersection(
              TextLocaleTypeListSchema,
              z.any().meta({ description: 'Filters by the locale of the content or comment.' }),
            )
            .exactOptional(),
          ContentCategories: z
            .intersection(
              SearchContentCategoryTypeListSchema,
              z.any().meta({ description: 'Filters by content category.' }),
            )
            .exactOptional(),
          ResourceTypes: z
            .intersection(
              SearchResourceTypeListSchema,
              z.any().meta({ description: 'Filters based on entity type.' }),
            )
            .exactOptional(),
          Labels: z
            .intersection(
              SearchLabelListSchema,
              z.any().meta({ description: 'Filter by labels using exact match.' }),
            )
            .exactOptional(),
          Principals: z
            .intersection(
              SearchPrincipalTypeListSchema,
              z.any().meta({ description: 'Filter based on UserIds or GroupIds.' }),
            )
            .exactOptional(),
          AncestorIds: z
            .intersection(
              SearchAncestorIdListSchema,
              z.any().meta({ description: 'Filter based on resource’s path.' }),
            )
            .exactOptional(),
          SearchCollectionTypes: z
            .intersection(
              SearchCollectionTypeListSchema,
              z.any().meta({ description: 'Filter based on file groupings.' }),
            )
            .exactOptional(),
          SizeRange: z
            .intersection(
              LongRangeTypeSchema,
              z.any().meta({ description: 'Filter based on size (in bytes).' }),
            )
            .exactOptional(),
          CreatedRange: z
            .intersection(
              DateRangeTypeSchema,
              z.any().meta({ description: 'Filter based on resource’s creation timestamp.' }),
            )
            .exactOptional(),
          ModifiedRange: z
            .intersection(
              DateRangeTypeSchema,
              z.any().meta({ description: 'Filter based on resource’s modified timestamp.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Filters results based on entity metadata.' })
        .exactOptional(),
      OrderBy: z
        .array(SearchSortResultSchema)
        .max(1)
        .meta({ description: 'Order by results in one or more categories.' })
        .exactOptional(),
    }),
  )
  .output(SearchResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

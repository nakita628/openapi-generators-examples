import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      VersionId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'fields?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'includeCustomMetadata?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      VersionId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      VersionId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'VersionStatus?': type("'ACTIVE'").describe('The status of the version.'),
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
    type({
      UserId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
    type({
      UserId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
    type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'principalId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'Limit?': type('string'),
      'Marker?': type('string'),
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
    type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Principals: type(SharePrincipalSchema)
        .array()
        .describe('The users, groups, or organization being granted permission.'),
      'NotificationOptions?': type({
        'SendEmail?': type(BooleanTypeSchema).and(
          type('unknown').describe(
            'Boolean value to indicate an email notification should be sent to the recipients.',
          ),
        ),
        'EmailMessage?': type(MessageTypeSchema).and(
          type('unknown').describe('Text value to be included in the email body.'),
        ),
      }).describe('Set of options which defines notification preferences of given action.'),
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
    type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      VersionId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'ParentId?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the parent comment.'),
      'ThreadId?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the root comment in the thread.'),
      Text: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The text of the comment.'),
      'Visibility?': type("'PUBLIC' | 'PRIVATE'").describe(
        'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
      ),
      'NotifyCollaborators?': type('boolean').describe(
        'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
      ),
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
    type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'versionid?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      CustomMetadata: type({ '[string]': CustomMetadataValueTypeSchema }).describe(
        'Custom metadata in the form of name-value pairs.',
      ),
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
    type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'versionId?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'keys?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(CustomMetadataKeyTypeSchema).array()).and(type('unknown[] <= 8')),
      ),
      'deleteAll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'Name?': type('string')
        .and(/[\u0020-\u202D\u202F-\uFFFF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the new folder.'),
      ParentFolderId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the parent folder.'),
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
    type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Labels: type(type(SharedLabelSchema).array())
        .and(type('unknown[] <= 20'))
        .describe('List of labels to add to the resource.'),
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
    type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'labels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SharedLabelSchema).array()).and(type('unknown[] <= 20')),
      ),
      'deleteAll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      OrganizationId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'Limit?': type('string'),
      'Marker?': type('string'),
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
    type({
      OrganizationId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      Endpoint: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
        ),
      Protocol: type("'HTTPS' | 'SQS'").describe(
        'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
      ),
      SubscriptionType: type("'ALL'").describe('The notification type.'),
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
    type({
      'organizationId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'userIds?': type('string')
        .and(/[&\w+-.@, ]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'query?': type('string')
        .and(/[\u0020-\uFFFF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'include?': type("'ALL' | 'ACTIVE_PENDING'"),
      'order?': type("'ASCENDING' | 'DESCENDING'"),
      'sort?': type("'USER_NAME' | 'FULL_NAME' | 'STORAGE_LIMIT' | 'USER_STATUS' | 'STORAGE_USED'"),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'fields?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'Limit?': type('string'),
      'Marker?': type('string'),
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
    type({
      'OrganizationId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ID of the organization.'),
      Username: type('string')
        .and(/[\w\-+.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z]+)?/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The login name of the user.'),
      'EmailAddress?': type('string')
        .and(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The email address of the user.'),
      GivenName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The given name of the user.'),
      Surname: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The surname of the user.'),
      Password: type('string')
        .and(/[\u0020-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The password of the user.'),
      'TimeZoneId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The time zone ID of the user.'),
      'StorageRule?': type({
        'StorageAllocatedInBytes?': type(PositiveSizeTypeSchema).and(
          type('unknown').describe('The amount of storage allocated, in bytes.'),
        ),
        'StorageType?': type(StorageTypeSchema).and(
          type('unknown').describe('The type of storage.'),
        ),
      }).describe('Describes the storage for a user.'),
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
    type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      VersionId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      CommentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'includeCustomMetadata?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Name?': type('string')
        .and(/[\u0020-\u202D\u202F-\uFFFF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the document.'),
      'ParentFolderId?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the parent folder.'),
      'ResourceState?': type("'ACTIVE' | 'RESTORING' | 'RECYCLING' | 'RECYCLED'").describe(
        'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
      ),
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
    type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      VersionId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      deletePriorVersions: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      FolderId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'includeCustomMetadata?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    type({
      FolderId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      FolderId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'Name?': type('string')
        .and(/[\u0020-\u202D\u202F-\uFFFF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the folder.'),
      'ParentFolderId?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the parent folder.'),
      'ResourceState?': type("'ACTIVE' | 'RESTORING' | 'RECYCLING' | 'RECYCLED'").describe(
        'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
      ),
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
    type({
      FolderId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'sort?': type("'DATE' | 'NAME'"),
      'order?': type("'ASCENDING' | 'DESCENDING'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'type?': type("'ALL' | 'DOCUMENT' | 'FOLDER'"),
      'include?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'Limit?': type('string'),
      'Marker?': type('string'),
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
    type({
      FolderId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      SubscriptionId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      OrganizationId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
    type({
      UserId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
    type({
      UserId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'GivenName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The given name of the user.'),
      'Surname?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The surname of the user.'),
      'Type?': type("'USER' | 'ADMIN' | 'POWERUSER' | 'MINIMALUSER' | 'WORKSPACESUSER'").describe(
        'The type of the user.',
      ),
      'StorageRule?': type({
        'StorageAllocatedInBytes?': type(PositiveSizeTypeSchema).and(
          type('unknown').describe('The amount of storage allocated, in bytes.'),
        ),
        'StorageType?': type(StorageTypeSchema).and(
          type('unknown').describe('The type of storage.'),
        ),
      }).describe('Describes the storage for a user.'),
      'TimeZoneId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The time zone ID of the user.'),
      'Locale?': type(
        "'en' | 'fr' | 'ko' | 'de' | 'es' | 'ja' | 'ru' | 'zh_CN' | 'zh_TW' | 'pt_BR' | 'default'",
      ).describe('The locale of the user.'),
      'GrantPoweruserPrivileges?': type("'TRUE' | 'FALSE'").describe(
        'Boolean value to determine whether the user is granted Power user privileges.',
      ),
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
    type({
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'organizationId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'activityTypes?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'resourceId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'userId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'includeIndirectActivities?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'marker?': type('string')
        .and(/[\u0000-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 12288 || ctx.mustBe('at most 12288 characters')),
      'Limit?': type('string'),
      'Marker?': type('string'),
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
    type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      VersionId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'marker?': type('string')
        .and(/[\u0000-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'Limit?': type('string'),
      'Marker?': type('string'),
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
    type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'include?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'fields?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'Limit?': type('string'),
      'Marker?': type('string'),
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
    type({
      searchQuery: type('string')
        .and(/[\u0020-\uFFFF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      'organizationId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'marker?': type('string')
        .and(/[\u0000-\u00FF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'Limit?': type('string'),
      'Marker?': type('string'),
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'Limit?': type('string'),
      'Marker?': type('string'),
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
    type({
      DocumentId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'fields?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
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
    type({
      FolderId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'fields?': type('string')
        .and(/[\w,]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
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
    type({
      'userId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'collectionType?': type("'SHARED_WITH_ME'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 999'),
      'marker?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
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
    type({
      'Id?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the document.'),
      'Name?': type('string')
        .and(/[\u0020-\u202D\u202F-\uFFFF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the document.'),
      'ContentCreatedTimestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the content of the document was originally created.'),
      'ContentModifiedTimestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The timestamp when the content of the document was modified.'),
      'ContentType?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The content type of the document.'),
      'DocumentSizeInBytes?': type('number.integer').describe(
        'The size of the document, in bytes.',
      ),
      'ParentFolderId?': type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The ID of the parent folder.'),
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
    type({
      ResourceId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      PrincipalId: type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'type?': type("'USER' | 'GROUP' | 'INVITE' | 'ANONYMOUS' | 'ORGANIZATION'"),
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
    type({
      DocumentId: type('string')
        .and(/[\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      'Limit?': type('string'),
      'Marker?': type('string'),
      'QueryText?': type('string')
        .and(/[\u0020-\uFFFF]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
        ),
      'QueryScopes?': type(type(SearchQueryScopeTypeSchema).array())
        .and(type('unknown[] <= 2'))
        .describe(
          'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
        ),
      'OrganizationId?': type('string')
        .and(/[&\w+-.@]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
        ),
      'AdditionalResponseFields?': type(AdditionalResponseFieldTypeSchema)
        .array()
        .describe(
          'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
        ),
      'Filters?': type({
        'TextLocales?': type(TextLocaleTypeListSchema).and(
          type('unknown').describe('Filters by the locale of the content or comment.'),
        ),
        'ContentCategories?': type(SearchContentCategoryTypeListSchema).and(
          type('unknown').describe('Filters by content category.'),
        ),
        'ResourceTypes?': type(SearchResourceTypeListSchema).and(
          type('unknown').describe('Filters based on entity type.'),
        ),
        'Labels?': type(SearchLabelListSchema).and(
          type('unknown').describe('Filter by labels using exact match.'),
        ),
        'Principals?': type(SearchPrincipalTypeListSchema).and(
          type('unknown').describe('Filter based on UserIds or GroupIds.'),
        ),
        'AncestorIds?': type(SearchAncestorIdListSchema).and(
          type('unknown').describe('Filter based on resource’s path.'),
        ),
        'SearchCollectionTypes?': type(SearchCollectionTypeListSchema).and(
          type('unknown').describe('Filter based on file groupings.'),
        ),
        'SizeRange?': type(LongRangeTypeSchema).and(
          type('unknown').describe('Filter based on size (in bytes).'),
        ),
        'CreatedRange?': type(DateRangeTypeSchema).and(
          type('unknown').describe('Filter based on resource’s creation timestamp.'),
        ),
        'ModifiedRange?': type(DateRangeTypeSchema).and(
          type('unknown').describe('Filter based on resource’s modified timestamp.'),
        ),
      }).describe('Filters results based on entity metadata.'),
      'OrderBy?': type(type(SearchSortResultSchema).array())
        .and(type('unknown[] <= 1'))
        .describe('Order by results in one or more categories.'),
    }),
  )
  .output(SearchResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

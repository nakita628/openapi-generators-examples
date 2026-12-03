import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getApiV1DocumentsDocumentIdVersionsVersionId: oc
    .route({
      method: 'GET',
      path: '/api/v1/documents/{DocumentId}/versions/{VersionId}',
      description: 'Retrieves version metadata for the specified document.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        fields: v.optional(
          v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        includeCustomMetadata: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(GetDocumentVersionResponseSchema),
  deleteApiV1DocumentsDocumentIdVersionsVersionId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/documents/{DocumentId}/versions/{VersionId}',
      description:
        'Aborts the upload of the specified document version that was previously initiated by <a>InitiateDocumentVersionUpload</a>. The client should make this call only when it no longer intends to upload the document version, or fails to do so.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  patchApiV1DocumentsDocumentIdVersionsVersionId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/documents/{DocumentId}/versions/{VersionId}',
      description:
        '<p>Changes the status of the document version to ACTIVE. </p> <p>Amazon WorkDocs also sets its document container to ACTIVE. This is the last step in a document upload, after the client uploads the document to an S3-presigned URL returned by <a>InitiateDocumentVersionUpload</a>. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionStatus: v.optional(
          v.pipe(v.literal('ACTIVE'), v.description('The status of the version.')),
        ),
      }),
    ),
  postApiV1UsersUserIdActivation: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{UserId}/activation',
      description: 'Activates the specified user. Only active users can access Amazon WorkDocs.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    )
    .output(ActivateUserResponseSchema),
  deleteApiV1UsersUserIdActivation: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/users/{UserId}/activation',
      description:
        "Deactivates the specified user, which revokes the user's access to Amazon WorkDocs.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    ),
  getApiV1ResourcesResourceIdPermissions: oc
    .route({
      method: 'GET',
      path: '/api/v1/resources/{ResourceId}/permissions',
      description: 'Describes the permissions of a specified resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        principalId: v.optional(
          v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
        ),
        marker: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
      }),
    )
    .output(DescribeResourcePermissionsResponseSchema),
  postApiV1ResourcesResourceIdPermissions: oc
    .route({
      method: 'POST',
      path: '/api/v1/resources/{ResourceId}/permissions',
      description:
        'Creates a set of permissions for the specified folder or document. The resource permissions are overwritten if the principals already have different permissions.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        Principals: v.pipe(
          v.array(SharePrincipalSchema),
          v.description('The users, groups, or organization being granted permission.'),
        ),
        NotificationOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SendEmail: v.intersect([
                  BooleanTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Boolean value to indicate an email notification should be sent to the recipients.',
                    ),
                  ),
                ]),
                EmailMessage: v.intersect([
                  MessageTypeSchema,
                  v.pipe(v.any(), v.description('Text value to be included in the email body.')),
                ]),
              }),
            ),
            v.description('Set of options which defines notification preferences of given action.'),
          ),
        ),
      }),
    )
    .output(AddResourcePermissionsResponseSchema),
  deleteApiV1ResourcesResourceIdPermissions: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/resources/{ResourceId}/permissions',
      description: 'Removes all the permissions from the specified resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  postApiV1DocumentsDocumentIdVersionsVersionIdComment: oc
    .route({
      method: 'POST',
      path: '/api/v1/documents/{DocumentId}/versions/{VersionId}/comment',
      description: 'Adds a new comment to the specified document version.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        ParentId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The ID of the parent comment.'),
          ),
        ),
        ThreadId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The ID of the root comment in the thread.'),
          ),
        ),
        Text: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The text of the comment.'),
        ),
        Visibility: v.optional(
          v.pipe(
            v.picklist(['PUBLIC', 'PRIVATE']),
            v.description(
              'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
            ),
          ),
        ),
        NotifyCollaborators: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
            ),
          ),
        ),
      }),
    )
    .output(CreateCommentResponseSchema),
  putApiV1ResourcesResourceIdCustomMetadata: oc
    .route({
      method: 'PUT',
      path: '/api/v1/resources/{ResourceId}/customMetadata',
      description:
        'Adds one or more custom properties to the specified resource (a folder, document, or version).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        versionid: v.optional(
          v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        CustomMetadata: v.pipe(
          v.record(v.string(), CustomMetadataValueTypeSchema),
          v.description('Custom metadata in the form of name-value pairs.'),
        ),
      }),
    )
    .output(CreateCustomMetadataResponseSchema),
  deleteApiV1ResourcesResourceIdCustomMetadata: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/resources/{ResourceId}/customMetadata',
      description: 'Deletes custom metadata from the specified resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        versionId: v.optional(
          v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        keys: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CustomMetadataKeyTypeSchema),
            v.maxLength(8),
          ),
        ),
        deleteAll: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(DeleteCustomMetadataResponseSchema),
  postApiV1Folders: oc
    .route({
      method: 'POST',
      path: '/api/v1/folders',
      description: 'Creates a folder with the specified name and parent folder.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\u0020-\u202D\u202F-\uFFFF]+/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The name of the new folder.'),
          ),
        ),
        ParentFolderId: v.pipe(
          v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The ID of the parent folder.'),
        ),
      }),
    )
    .output(CreateFolderResponseSchema),
  putApiV1ResourcesResourceIdLabels: oc
    .route({
      method: 'PUT',
      path: '/api/v1/resources/{ResourceId}/labels',
      description: 'Adds the specified list of labels to the given resource (a document or folder)',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        Labels: v.pipe(
          v.pipe(v.array(SharedLabelSchema), v.maxLength(20)),
          v.description('List of labels to add to the resource.'),
        ),
      }),
    )
    .output(CreateLabelsResponseSchema),
  deleteApiV1ResourcesResourceIdLabels: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/resources/{ResourceId}/labels',
      description: 'Deletes the specified list of labels from a resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        labels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SharedLabelSchema),
            v.maxLength(20),
          ),
        ),
        deleteAll: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(DeleteLabelsResponseSchema),
  getApiV1OrganizationsOrganizationIdSubscriptions: oc
    .route({
      method: 'GET',
      path: '/api/v1/organizations/{OrganizationId}/subscriptions',
      description: 'Lists the specified notification subscriptions.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        OrganizationId: v.pipe(
          v.string(),
          v.regex(/[&\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        marker: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
        ),
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
      }),
    )
    .output(DescribeNotificationSubscriptionsResponseSchema),
  postApiV1OrganizationsOrganizationIdSubscriptions: oc
    .route({
      method: 'POST',
      path: '/api/v1/organizations/{OrganizationId}/subscriptions',
      description:
        '<p>Configure Amazon WorkDocs to use Amazon SNS notifications. The endpoint receives a confirmation message, and must confirm the subscription.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/workdocs/latest/developerguide/manage-notifications.html">Setting up notifications for an IAM user or role</a> in the <i>Amazon WorkDocs Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        OrganizationId: v.pipe(
          v.string(),
          v.regex(/[&\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        Endpoint: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
          ),
        ),
        Protocol: v.pipe(
          v.picklist(['HTTPS', 'SQS']),
          v.description(
            'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
          ),
        ),
        SubscriptionType: v.pipe(v.literal('ALL'), v.description('The notification type.')),
      }),
    )
    .output(CreateNotificationSubscriptionResponseSchema),
  getApiV1Users: oc
    .route({
      method: 'GET',
      path: '/api/v1/users',
      description:
        '<p>Describes the specified users. You can describe all users or filter the results (for example, by status or organization).</p> <p>By default, Amazon WorkDocs returns the first 24 active or pending users. If there are more results, the response includes a marker that you can use to request the next set of results.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        organizationId: v.optional(
          v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        userIds: v.optional(
          v.pipe(v.string(), v.regex(/[&\w+-.@, ]+/), v.minCodePoints(1), v.maxCodePoints(2000)),
        ),
        query: v.optional(
          v.pipe(v.string(), v.regex(/[\u0020-\uFFFF]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        ),
        include: v.optional(v.picklist(['ALL', 'ACTIVE_PENDING'])),
        order: v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
        sort: v.optional(
          v.picklist(['USER_NAME', 'FULL_NAME', 'STORAGE_LIMIT', 'USER_STATUS', 'STORAGE_USED']),
        ),
        marker: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
        ),
        fields: v.optional(
          v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
      }),
    )
    .output(DescribeUsersResponseSchema),
  postApiV1Users: oc
    .route({
      method: 'POST',
      path: '/api/v1/users',
      description:
        'Creates a user in a Simple AD or Microsoft AD directory. The status of a newly created user is "ACTIVE". New users can access Amazon WorkDocs.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        OrganizationId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('The ID of the organization.'),
          ),
        ),
        Username: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\w\-+.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z]+)?/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('The login name of the user.'),
        ),
        EmailAddress: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('The email address of the user.'),
          ),
        ),
        GivenName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The given name of the user.'),
        ),
        Surname: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The surname of the user.'),
        ),
        Password: v.pipe(
          v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(4), v.maxCodePoints(32)),
          v.description('The password of the user.'),
        ),
        TimeZoneId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('The time zone ID of the user.'),
          ),
        ),
        StorageRule: v.optional(
          v.pipe(
            v.partial(
              v.object({
                StorageAllocatedInBytes: v.intersect([
                  PositiveSizeTypeSchema,
                  v.pipe(v.any(), v.description('The amount of storage allocated, in bytes.')),
                ]),
                StorageType: v.intersect([
                  StorageTypeSchema,
                  v.pipe(v.any(), v.description('The type of storage.')),
                ]),
              }),
            ),
            v.description('Describes the storage for a user.'),
          ),
        ),
      }),
    )
    .output(CreateUserResponseSchema),
  deleteApiV1DocumentsDocumentIdVersionsVersionIdCommentCommentId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/documents/{DocumentId}/versions/{VersionId}/comment/{CommentId}',
      description: 'Deletes the specified comment from the document version.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        CommentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  getApiV1DocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/api/v1/documents/{DocumentId}',
      description: 'Retrieves details of a document.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        includeCustomMetadata: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(GetDocumentResponseSchema),
  deleteApiV1DocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/documents/{DocumentId}',
      description: 'Permanently deletes the specified document and its associated metadata.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  patchApiV1DocumentsDocumentId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/documents/{DocumentId}',
      description:
        'Updates the specified attributes of a document. The user must have access to both the document and its parent folder, if applicable.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\u0020-\u202D\u202F-\uFFFF]+/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The name of the document.'),
          ),
        ),
        ParentFolderId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The ID of the parent folder.'),
          ),
        ),
        ResourceState: v.optional(
          v.pipe(
            v.picklist(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED']),
            v.description(
              'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
            ),
          ),
        ),
      }),
    ),
  deleteApiV1DocumentVersionsDocumentIdVersionsVersionIdDeletePriorVersions: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/documentVersions/{DocumentId}/versions/{VersionId}#deletePriorVersions',
      description: 'Deletes a specific version of a document.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        deletePriorVersions: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  getApiV1FoldersFolderId: oc
    .route({
      method: 'GET',
      path: '/api/v1/folders/{FolderId}',
      description: 'Retrieves the metadata of the specified folder.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        FolderId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        includeCustomMetadata: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(GetFolderResponseSchema),
  deleteApiV1FoldersFolderId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/folders/{FolderId}',
      description: 'Permanently deletes the specified folder and its contents.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FolderId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  patchApiV1FoldersFolderId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/folders/{FolderId}',
      description:
        'Updates the specified attributes of the specified folder. The user must have access to both the folder and its parent folder, if applicable.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        FolderId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\u0020-\u202D\u202F-\uFFFF]+/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The name of the folder.'),
          ),
        ),
        ParentFolderId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The ID of the parent folder.'),
          ),
        ),
        ResourceState: v.optional(
          v.pipe(
            v.picklist(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED']),
            v.description(
              'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
            ),
          ),
        ),
      }),
    ),
  getApiV1FoldersFolderIdContents: oc
    .route({
      method: 'GET',
      path: '/api/v1/folders/{FolderId}/contents',
      description:
        '<p>Describes the contents of the specified folder, including its documents and subfolders.</p> <p>By default, Amazon WorkDocs returns the first 100 active document and folder metadata items. If there are more results, the response includes a marker that you can use to request the next set of results. You can also request initialized documents.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        FolderId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        sort: v.optional(v.picklist(['DATE', 'NAME'])),
        order: v.optional(v.picklist(['ASCENDING', 'DESCENDING'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
        ),
        marker: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        type: v.optional(v.picklist(['ALL', 'DOCUMENT', 'FOLDER'])),
        include: v.optional(
          v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
      }),
    )
    .output(DescribeFolderContentsResponseSchema),
  deleteApiV1FoldersFolderIdContents: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/folders/{FolderId}/contents',
      description: 'Deletes the contents of the specified folder.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        FolderId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  deleteApiV1OrganizationsOrganizationIdSubscriptionsSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/organizations/{OrganizationId}/subscriptions/{SubscriptionId}',
      description: 'Deletes the specified subscription from the specified organization.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SubscriptionId: v.pipe(
          v.string(),
          v.regex(/[&\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        OrganizationId: v.pipe(
          v.string(),
          v.regex(/[&\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
  deleteApiV1UsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/users/{UserId}',
      description:
        "<p>Deletes the specified user from a Simple AD or Microsoft AD directory.</p> <important> <p>Deleting a user immediately and permanently deletes all content in that user's folder structure. Site retention policies do NOT apply to this type of deletion.</p> </important>",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    ),
  patchApiV1UsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/users/{UserId}',
      description:
        'Updates the specified attributes of the specified user, and grants or revokes administrative privileges to the Amazon WorkDocs site.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        GivenName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The given name of the user.'),
          ),
        ),
        Surname: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The surname of the user.'),
          ),
        ),
        Type: v.optional(
          v.pipe(
            v.picklist(['USER', 'ADMIN', 'POWERUSER', 'MINIMALUSER', 'WORKSPACESUSER']),
            v.description('The type of the user.'),
          ),
        ),
        StorageRule: v.optional(
          v.pipe(
            v.partial(
              v.object({
                StorageAllocatedInBytes: v.intersect([
                  PositiveSizeTypeSchema,
                  v.pipe(v.any(), v.description('The amount of storage allocated, in bytes.')),
                ]),
                StorageType: v.intersect([
                  StorageTypeSchema,
                  v.pipe(v.any(), v.description('The type of storage.')),
                ]),
              }),
            ),
            v.description('Describes the storage for a user.'),
          ),
        ),
        TimeZoneId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('The time zone ID of the user.'),
          ),
        ),
        Locale: v.optional(
          v.pipe(
            v.picklist([
              'en',
              'fr',
              'ko',
              'de',
              'es',
              'ja',
              'ru',
              'zh_CN',
              'zh_TW',
              'pt_BR',
              'default',
            ]),
            v.description('The locale of the user.'),
          ),
        ),
        GrantPoweruserPrivileges: v.optional(
          v.pipe(
            v.picklist(['TRUE', 'FALSE']),
            v.description(
              'Boolean value to determine whether the user is granted Power user privileges.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateUserResponseSchema),
  getApiV1Activities: oc
    .route({
      method: 'GET',
      path: '/api/v1/activities',
      description: 'Describes the user activities in a specified time period.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        organizationId: v.optional(
          v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        activityTypes: v.optional(
          v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
        ),
        resourceId: v.optional(
          v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        userId: v.optional(
          v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        includeIndirectActivities: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
        ),
        marker: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0000-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(12288),
          ),
        ),
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
      }),
    )
    .output(DescribeActivitiesResponseSchema),
  getApiV1DocumentsDocumentIdVersionsVersionIdComments: oc
    .route({
      method: 'GET',
      path: '/api/v1/documents/{DocumentId}/versions/{VersionId}/comments',
      description: 'List all the comments for the specified document version.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        VersionId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
        ),
        marker: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0000-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
      }),
    )
    .output(DescribeCommentsResponseSchema),
  getApiV1DocumentsDocumentIdVersions: oc
    .route({
      method: 'GET',
      path: '/api/v1/documents/{DocumentId}/versions',
      description:
        '<p>Retrieves the document versions for the specified document.</p> <p>By default, only active versions are returned.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        marker: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
        ),
        include: v.optional(
          v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        fields: v.optional(
          v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
      }),
    )
    .output(DescribeDocumentVersionsResponseSchema),
  getApiV1GroupsSearchQuery: oc
    .route({
      method: 'GET',
      path: '/api/v1/groups#searchQuery',
      description:
        'Describes the groups specified by the query. Groups are defined by the underlying Active Directory.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        searchQuery: v.pipe(
          v.string(),
          v.regex(/[\u0020-\uFFFF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        organizationId: v.optional(
          v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        marker: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0000-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
      }),
    )
    .output(DescribeGroupsResponseSchema),
  getApiV1MeRootAuthentication: oc
    .route({
      method: 'GET',
      path: '/api/v1/me/root#Authentication',
      description:
        '<p>Describes the current user\'s special folders; the <code>RootFolder</code> and the <code>RecycleBin</code>. <code>RootFolder</code> is the root of user\'s files and folders and <code>RecycleBin</code> is the root of recycled items. This is not a valid action for SigV4 (administrative API) clients.</p> <p>This action requires an authentication token. To get an authentication token, register an application with Amazon WorkDocs. For more information, see <a href="https://docs.aws.amazon.com/workdocs/latest/developerguide/wd-auth-user.html">Authentication and Access Control for User Applications</a> in the <i>Amazon WorkDocs Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
        ),
        marker: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
      }),
    )
    .output(DescribeRootFoldersResponseSchema),
  getApiV1MeAuthentication: oc
    .route({
      method: 'GET',
      path: '/api/v1/me#Authentication',
      description:
        '<p>Retrieves details of the current user for whom the authentication token was generated. This is not a valid action for SigV4 (administrative API) clients.</p> <p>This action requires an authentication token. To get an authentication token, register an application with Amazon WorkDocs. For more information, see <a href="https://docs.aws.amazon.com/workdocs/latest/developerguide/wd-auth-user.html">Authentication and Access Control for User Applications</a> in the <i>Amazon WorkDocs Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .output(GetCurrentUserResponseSchema),
  getApiV1DocumentsDocumentIdPath: oc
    .route({
      method: 'GET',
      path: '/api/v1/documents/{DocumentId}/path',
      description:
        '<p>Retrieves the path information (the hierarchy from the root folder) for the requested document.</p> <p>By default, Amazon WorkDocs returns a maximum of 100 levels upwards from the requested document and only includes the IDs of the parent folders in the path. You can limit the maximum number of levels. You can also request the names of the parent folders.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[&\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
        ),
        fields: v.optional(
          v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        marker: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
      }),
    )
    .output(GetDocumentPathResponseSchema),
  getApiV1FoldersFolderIdPath: oc
    .route({
      method: 'GET',
      path: '/api/v1/folders/{FolderId}/path',
      description:
        '<p>Retrieves the path information (the hierarchy from the root folder) for the specified folder.</p> <p>By default, Amazon WorkDocs returns a maximum of 100 levels upwards from the requested folder and only includes the IDs of the parent folders in the path. You can limit the maximum number of levels. You can also request the parent folder names.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        FolderId: v.pipe(
          v.string(),
          v.regex(/[&\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
        ),
        fields: v.optional(
          v.pipe(v.string(), v.regex(/[\w,]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        marker: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
      }),
    )
    .output(GetFolderPathResponseSchema),
  getApiV1Resources: oc
    .route({
      method: 'GET',
      path: '/api/v1/resources',
      description:
        'Retrieves a collection of resources, including folders and documents. The only <code>CollectionType</code> supported is <code>SHARED_WITH_ME</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.optional(
          v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
        collectionType: v.optional(v.literal('SHARED_WITH_ME')),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(999),
          ),
        ),
        marker: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
      }),
    )
    .output(GetResourcesResponseSchema),
  postApiV1Documents: oc
    .route({
      method: 'POST',
      path: '/api/v1/documents',
      description:
        '<p>Creates a new document object and version object.</p> <p>The client specifies the parent folder ID and name of the document to upload. The ID is optionally specified when creating a new version of an existing document. This is the first step to upload a document. Next, upload the document to the URL returned from the call, and then call <a>UpdateDocumentVersion</a>.</p> <p>To cancel the document upload, call <a>AbortDocumentVersionUpload</a>.</p>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          Id: v.pipe(
            v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The ID of the document.'),
          ),
          Name: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\u0020-\u202D\u202F-\uFFFF]+/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The name of the document.'),
          ),
          ContentCreatedTimestamp: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the content of the document was originally created.'),
          ),
          ContentModifiedTimestamp: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the content of the document was modified.'),
          ),
          ContentType: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The content type of the document.'),
          ),
          DocumentSizeInBytes: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The size of the document, in bytes.'),
          ),
          ParentFolderId: v.pipe(
            v.pipe(v.string(), v.regex(/[\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The ID of the parent folder.'),
          ),
        }),
      ),
    )
    .output(InitiateDocumentVersionUploadResponseSchema),
  deleteApiV1ResourcesResourceIdPermissionsPrincipalId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/resources/{ResourceId}/permissions/{PrincipalId}',
      description:
        'Removes the permission for the specified principal from the specified resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        PrincipalId: v.pipe(
          v.string(),
          v.regex(/[&\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        type: v.optional(v.picklist(['USER', 'GROUP', 'INVITE', 'ANONYMOUS', 'ORGANIZATION'])),
      }),
    ),
  postApiV1DocumentVersionsRestoreDocumentId: oc
    .route({
      method: 'POST',
      path: '/api/v1/documentVersions/restore/{DocumentId}',
      description: 'Recovers a deleted version of an Amazon WorkDocs document.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        DocumentId: v.pipe(
          v.string(),
          v.regex(/[\w+-.@]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  postApiV1Search: oc
    .route({
      method: 'POST',
      path: '/api/v1/search',
      description:
        'Searches metadata and the content of folders, documents, document versions, and comments.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
        QueryText: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\u0020-\uFFFF]+/),
              v.minCodePoints(1),
              v.maxCodePoints(512),
            ),
            v.description(
              'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
            ),
          ),
        ),
        QueryScopes: v.optional(
          v.pipe(
            v.pipe(v.array(SearchQueryScopeTypeSchema), v.maxLength(2)),
            v.description(
              'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
            ),
          ),
        ),
        OrganizationId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[&\w+-.@]+/), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
            ),
          ),
        ),
        AdditionalResponseFields: v.optional(
          v.pipe(
            v.array(AdditionalResponseFieldTypeSchema),
            v.description(
              'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
            ),
          ),
        ),
        Filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                TextLocales: v.intersect([
                  TextLocaleTypeListSchema,
                  v.pipe(
                    v.any(),
                    v.description('Filters by the locale of the content or comment.'),
                  ),
                ]),
                ContentCategories: v.intersect([
                  SearchContentCategoryTypeListSchema,
                  v.pipe(v.any(), v.description('Filters by content category.')),
                ]),
                ResourceTypes: v.intersect([
                  SearchResourceTypeListSchema,
                  v.pipe(v.any(), v.description('Filters based on entity type.')),
                ]),
                Labels: v.intersect([
                  SearchLabelListSchema,
                  v.pipe(v.any(), v.description('Filter by labels using exact match.')),
                ]),
                Principals: v.intersect([
                  SearchPrincipalTypeListSchema,
                  v.pipe(v.any(), v.description('Filter based on UserIds or GroupIds.')),
                ]),
                AncestorIds: v.intersect([
                  SearchAncestorIdListSchema,
                  v.pipe(v.any(), v.description('Filter based on resource’s path.')),
                ]),
                SearchCollectionTypes: v.intersect([
                  SearchCollectionTypeListSchema,
                  v.pipe(v.any(), v.description('Filter based on file groupings.')),
                ]),
                SizeRange: v.intersect([
                  LongRangeTypeSchema,
                  v.pipe(v.any(), v.description('Filter based on size (in bytes).')),
                ]),
                CreatedRange: v.intersect([
                  DateRangeTypeSchema,
                  v.pipe(v.any(), v.description('Filter based on resource’s creation timestamp.')),
                ]),
                ModifiedRange: v.intersect([
                  DateRangeTypeSchema,
                  v.pipe(v.any(), v.description('Filter based on resource’s modified timestamp.')),
                ]),
              }),
            ),
            v.description('Filters results based on entity metadata.'),
          ),
        ),
        OrderBy: v.optional(
          v.pipe(
            v.pipe(v.array(SearchSortResultSchema), v.maxLength(1)),
            v.description('Order by results in one or more categories.'),
          ),
        ),
      }),
    )
    .output(SearchResourcesResponseSchema),
}

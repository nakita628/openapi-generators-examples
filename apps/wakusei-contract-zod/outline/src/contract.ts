import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccessRequestSchema,
  ApiKeySchema,
  AttachmentSchema,
  AuthSchema,
  CollectionFilterSchema,
  CollectionGroupMembershipSchema,
  CollectionSchema,
  CollectionStatusSchema,
  CommentSchema,
  DataAttributeDataTypeSchema,
  DataAttributeOptionsSchema,
  DataAttributeSchema,
  DocumentFilterSchema,
  DocumentInsightSchema,
  DocumentSchema,
  DocumentsDeletedFilterSchema,
  EventSchema,
  FileOperationSchema,
  GroupMembershipSchema,
  GroupSchema,
  InviteSchema,
  MembershipSchema,
  NavigationNodeSchema,
  NotificationSchema,
  OAuthAuthenticationSchema,
  OAuthClientSchema,
  PaginationSchema,
  PermissionSchema,
  PinSchema,
  PolicySchema,
  ReactionSchema,
  RevisionDetailSchema,
  RevisionSchema,
  SearchResultSchema,
  ShareSchema,
  SortingSchema,
  StarSchema,
  SubscriptionSchema,
  TemplateSchema,
  TextEditModeSchema,
  UserFilterSchema,
  UserRoleSchema,
  UserSchema,
  ViewSchema,
  WebhookSubscriptionSchema,
} from './components'

export const contract = {
  postAccessRequestsCreate: oc
    .route({
      method: 'POST',
      path: '/accessRequests.create',
      tags: ['AccessRequests'],
      summary: 'Create an access request',
      description:
        'Request access to a document. The request will be sent to users with permission to share the document for approval or dismissal.',
    })
    .input(
      z.object({
        documentId: z
          .uuid()
          .meta({ description: 'Identifier for the document to request access to.' }),
      }),
    )
    .output(
      z.object({
        data: AccessRequestSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postAccessRequestsInfo: oc
    .route({
      method: 'POST',
      path: '/accessRequests.info',
      tags: ['AccessRequests'],
      summary: 'Retrieve an access request',
      description:
        "Retrieve information about an access request by `id`, or the current user's pending request for a document by `documentId`. At least one of these parameters must be provided.",
    })
    .input(
      z.object({
        id: z
          .uuid()
          .meta({ description: 'Unique identifier for the access request.' })
          .exactOptional(),
        documentId: z
          .uuid()
          .meta({
            description:
              'Identifier for the document to find a pending request for the current user.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: AccessRequestSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postAccessRequestsApprove: oc
    .route({
      method: 'POST',
      path: '/accessRequests.approve',
      tags: ['AccessRequests'],
      summary: 'Approve an access request',
      description:
        'Approve a pending access request, granting the requesting user a membership on the document with the specified permission.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the access request.' }),
        permission: z
          .enum(['read', 'read_write', 'admin'])
          .default('read')
          .meta({ description: 'The permission to grant the requesting user.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: AccessRequestSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postAccessRequestsDismiss: oc
    .route({
      method: 'POST',
      path: '/accessRequests.dismiss',
      tags: ['AccessRequests'],
      summary: 'Dismiss an access request',
      description:
        'Dismiss a pending access request without granting the requesting user access to the document.',
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the access request.' }) }),
    )
    .output(
      z.object({
        data: AccessRequestSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postApiKeysCreate: oc
    .route({
      method: 'POST',
      path: '/apiKeys.create',
      tags: ['ApiKeys'],
      summary: 'Create an API key',
      description:
        'Create a new personal API key for the authenticated user. The full key `value` is only returned in this response and cannot be retrieved again, so it should be stored securely.',
    })
    .input(
      z.object({
        name: z.string().max(255).meta({ description: 'A name to identify the API key.' }),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'An optional date and time when the key should expire.' })
          .exactOptional(),
        scope: z
          .array(z.string())
          .meta({
            description:
              'An optional list of scopes to restrict which endpoints the key can access.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ApiKeySchema.exactOptional() })),
  postApiKeysList: oc
    .route({
      method: 'POST',
      path: '/apiKeys.list',
      tags: ['ApiKeys'],
      summary: 'List API keys',
      description:
        'List API keys for the authenticated user, or for all users in the workspace when called by an administrator. The secret key `value` is never included in this response.',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          userId: z
            .uuid()
            .meta({ description: 'Filter to keys belonging to this user (admin only).' })
            .exactOptional(),
          query: z
            .string()
            .meta({ description: 'Filter to keys whose name matches this search term.' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(ApiKeySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postApiKeysDelete: oc
    .route({
      method: 'POST',
      path: '/apiKeys.delete',
      tags: ['ApiKeys'],
      summary: 'Delete an API key',
      description:
        'Permanently revoke an API key. Any requests made with the key afterwards will be rejected.',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the API key.' }) }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postAttachmentsCreate: oc
    .route({
      method: 'POST',
      path: '/attachments.create',
      tags: ['Attachments'],
      summary: 'Create an attachment',
      description:
        'Creating an attachment object creates a database record and returns the inputs needed to generate a signed url and upload the file from the client to cloud storage.',
    })
    .input(
      z.object({
        name: z
          .string()
          .meta({ description: 'Name of the file attachment.', examples: ['image.png'] }),
        documentId: z
          .uuid()
          .meta({ description: 'Identifier for the associated document, if any.' })
          .exactOptional(),
        contentType: z
          .string()
          .meta({ description: 'MIME type of the file attachment.', examples: ['image/png'] }),
        size: z.int().min(0).meta({ description: 'Size of the file attachment in bytes.' }),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            maxUploadSize: z.number().exactOptional(),
            mode: z
              .enum(['post', 'put'])
              .meta({
                description:
                  'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
              })
              .exactOptional(),
            uploadUrl: z
              .url()
              .meta({
                description:
                  'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
              })
              .exactOptional(),
            form: z
              .object({})
              .meta({
                description:
                  'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
              })
              .exactOptional(),
            url: z
              .url()
              .meta({
                description:
                  'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
              })
              .exactOptional(),
            headers: z
              .object({})
              .meta({
                description:
                  'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
              })
              .exactOptional(),
            attachment: AttachmentSchema.exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postAttachmentsRedirect: oc
    .route({
      method: 'POST',
      path: '/attachments.redirect',
      tags: ['Attachments'],
      summary: 'Retrieve an attachment',
      description:
        'Load an attachment from where it is stored based on the id. If the attachment is private then a temporary, signed url with embedded credentials is generated on demand.',
      successStatus: 201,
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the attachment.' }) }),
    ),
  postAttachmentsDelete: oc
    .route({
      method: 'POST',
      path: '/attachments.delete',
      tags: ['Attachments'],
      summary: 'Delete an attachment',
      description:
        'Deleting an attachment is permanent. It will not delete references or links to the attachment that may exist in your documents.',
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the attachment.' }) }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postAttachmentsList: oc
    .route({
      method: 'POST',
      path: '/attachments.list',
      tags: ['Attachments'],
      summary: 'List all attachments',
      description:
        'List all attachments in the workspace, optionally filtered by the document or user they are associated with.',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          documentId: z
            .uuid()
            .meta({ description: 'Filter to attachments associated with this document.' })
            .exactOptional(),
          userId: z
            .uuid()
            .meta({ description: 'Filter to attachments uploaded by this user.' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(AttachmentSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postAttachmentsCreateFromUrl: oc
    .route({
      method: 'POST',
      path: '/attachments.createFromUrl',
      tags: ['Attachments'],
      summary: 'Create an attachment from a URL',
      description:
        'Fetch a file from a remote URL and store it as an attachment. Unlike `attachments.create`, the server downloads and uploads the file, so the returned attachment is immediately available.',
    })
    .input(
      z.object({
        url: z.url().meta({ description: 'The remote URL to fetch the file from.' }),
        documentId: z
          .uuid()
          .meta({ description: 'Identifier for the associated document, if any.' })
          .exactOptional(),
        id: z
          .uuid()
          .meta({ description: 'An optional client-generated identifier for the attachment.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: AttachmentSchema.exactOptional() })),
  postAuthInfo: oc
    .route({
      method: 'POST',
      path: '/auth.info',
      tags: ['Auth'],
      summary: 'Retrieve auth',
      description: 'Retrieve authentication details for the current API key',
    })
    .output(z.object({ data: AuthSchema.exactOptional() })),
  postAuthConfig: oc
    .route({
      method: 'POST',
      path: '/auth.config',
      tags: ['Auth'],
      summary: 'Retrieve auth config',
      description: 'Retrieve authentication options',
    })
    .output(
      z.object({
        data: z
          .object({
            name: z
              .string()
              .meta({ examples: ['Acme Inc'] })
              .exactOptional(),
            hostname: z
              .string()
              .meta({ examples: ['acme-inc.getoutline.com'] })
              .exactOptional(),
            services: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['slack'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Slack'] })
                    .exactOptional(),
                  authUrl: z
                    .string()
                    .meta({ examples: ['https://acme-inc.getoutline.com/auth/slack'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postAuthDelete: oc
    .route({
      method: 'POST',
      path: '/auth.delete',
      tags: ['Auth'],
      summary: 'Sign out',
      description:
        "Sign out the authenticated user. This rotates the user's token secret, immediately invalidating all existing API tokens and sessions for that user.",
    })
    .input(z.object({}))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postCollectionsInfo: oc
    .route({
      method: 'POST',
      path: '/collections.info',
      tags: ['Collections'],
      summary: 'Retrieve a collection',
      description: 'Retrieve the details of a collection by its unique identifier.',
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the collection.' }) }),
    )
    .output(
      z.object({
        data: CollectionSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postCollectionsDocuments: oc
    .route({
      method: 'POST',
      path: '/collections.documents',
      tags: ['Collections'],
      summary: 'Retrieve a collections document structure',
      description:
        'Returns the document structure of a collection as a tree of navigation nodes, representing the hierarchy of documents within the collection.',
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the collection.' }) }),
    )
    .output(
      z.object({
        data: z
          .array(NavigationNodeSchema)
          .meta({ examples: [[]] })
          .exactOptional(),
      }),
    ),
  postCollectionsList: oc
    .route({
      method: 'POST',
      path: '/collections.list',
      tags: ['Collections'],
      summary: 'List all collections',
      description: 'List all collections that the authenticated user has access to.',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          filters: z
            .array(CollectionFilterSchema)
            .meta({
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
            })
            .exactOptional(),
          query: z
            .string()
            .meta({
              description:
                'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          statusFilter: z
            .array(CollectionStatusSchema)
            .meta({
              description:
                'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(CollectionSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postCollectionsCreate: oc
    .route({
      method: 'POST',
      path: '/collections.create',
      tags: ['Collections'],
      summary: 'Create a collection',
      description:
        'Create a new collection with the specified name, description, icon, color, and permission settings. Collections are used to organize documents.',
    })
    .input(
      z.object({
        name: z
          .string()
          .max(100)
          .meta({ examples: ['Human Resources'] }),
        description: z
          .string()
          .max(100000)
          .meta({
            description:
              'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
            examples: ['HR documentation is confidential and should be handled with care.'],
          })
          .exactOptional(),
        data: z
          .object({})
          .meta({
            description:
              'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
          })
          .exactOptional(),
        permission: PermissionSchema.exactOptional(),
        icon: z
          .string()
          .meta({
            description:
              'A string that represents an icon in the outline-icons package or an emoji',
          })
          .exactOptional(),
        color: z
          .string()
          .meta({ description: 'A hex color code for the collection icon', examples: ['#123123'] })
          .exactOptional(),
        sharing: z
          .boolean()
          .meta({
            description: 'Whether public sharing of documents is allowed',
            examples: [false],
          })
          .exactOptional(),
        ownerIds: z
          .array(z.uuid())
          .max(5)
          .meta({
            description:
              'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: CollectionSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postCollectionsDuplicate: oc
    .route({
      method: 'POST',
      path: '/collections.duplicate',
      tags: ['Collections'],
      summary: 'Duplicate a collection',
      description:
        "Duplicate an existing collection along with its published documents. The\noriginal collection's settings – icon, color, permission, sharing, and\nsorting – are preserved on the copy. Draft and archived documents are\nnot duplicated. Document duplication runs asynchronously in the\nbackground, so the copy may initially be returned before all of its\ndocuments have been created.\n",
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the collection to duplicate.' }),
        name: z
          .string()
          .max(100)
          .meta({
            description:
              "An optional name for the new collection. If omitted, the original collection's name is reused.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: CollectionSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postCollectionsUpdate: oc
    .route({
      method: 'POST',
      path: '/collections.update',
      tags: ['Collections'],
      summary: 'Update a collection',
      description:
        "Update an existing collection's properties such as name, description, icon, color, sharing settings, or permission level.",
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .max(100)
          .meta({ examples: ['Human Resources'] })
          .exactOptional(),
        description: z
          .string()
          .max(100000)
          .meta({
            description:
              'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
            examples: ['HR documentation is confidential and should be handled with care.'],
          })
          .exactOptional(),
        data: z
          .object({})
          .meta({
            description:
              'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
          })
          .exactOptional(),
        permission: PermissionSchema.exactOptional(),
        icon: z
          .string()
          .meta({
            description:
              'A string that represents an icon in the outline-icons package or an emoji',
          })
          .exactOptional(),
        color: z
          .string()
          .meta({ description: 'A hex color code for the collection icon', examples: ['#123123'] })
          .exactOptional(),
        sharing: z
          .boolean()
          .meta({
            description: 'Whether public sharing of documents is allowed',
            examples: [false],
          })
          .exactOptional(),
        deprecatedReason: z
          .string()
          .max(2000)
          .nullable()
          .meta({
            description:
              'The reason the collection was archived. Can only be updated on an archived collection.',
          })
          .exactOptional(),
        ownerIds: z
          .array(z.uuid())
          .max(5)
          .meta({
            description:
              'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection. Replaces the existing set of owners.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: CollectionSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postCollectionsAddUser: oc
    .route({
      method: 'POST',
      path: '/collections.add_user',
      tags: ['Collections'],
      summary: 'Add a collection user',
      description: 'This method allows you to add a user membership to the specified collection.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Identifier for the collection' }),
        userId: z.uuid().meta({ description: 'Identifier for the user to add to the collection' }),
        permission: PermissionSchema.exactOptional(),
        owner: z
          .boolean()
          .meta({
            description:
              'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            users: z.array(UserSchema).exactOptional(),
            memberships: z.array(MembershipSchema).exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postCollectionsRemoveUser: oc
    .route({
      method: 'POST',
      path: '/collections.remove_user',
      tags: ['Collections'],
      summary: 'Remove a collection user',
      description: 'This method allows you to remove a user from the specified collection.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Identifier for the collection' }),
        userId: z
          .uuid()
          .meta({ description: 'Identifier for the user to remove from the collection' }),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postCollectionsMemberships: oc
    .route({
      method: 'POST',
      path: '/collections.memberships',
      tags: ['Collections'],
      summary: 'List all collection memberships',
      description:
        "This method allows you to list a collections individual memberships. It's important to note that memberships returned from this endpoint do not include group memberships.",
    })
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          id: z.uuid().meta({ description: 'Identifier for the collection' }),
          query: z
            .string()
            .meta({ description: 'Filter memberships by user names', examples: ['jenny'] })
            .exactOptional(),
          permission: PermissionSchema.exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z
          .object({
            users: z.array(UserSchema).exactOptional(),
            memberships: z.array(MembershipSchema).exactOptional(),
          })
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postCollectionsAddGroup: oc
    .route({
      method: 'POST',
      path: '/collections.add_group',
      tags: ['Collections'],
      summary: 'Add a group to a collection',
      description: 'This method allows you to give all members in a group access to a collection.',
    })
    .input(
      z.object({ id: z.uuid(), groupId: z.uuid(), permission: PermissionSchema.exactOptional() }),
    )
    .output(
      z.object({
        data: z
          .object({
            collectionGroupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postCollectionsRemoveGroup: oc
    .route({
      method: 'POST',
      path: '/collections.remove_group',
      tags: ['Collections'],
      summary: 'Remove a collection group',
      description:
        'This method allows you to revoke all members in a group access to a collection. Note that members of the group may still retain access through other groups or individual memberships.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Identifier for the collection' }),
        groupId: z.uuid(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postCollectionsGroupMemberships: oc
    .route({
      method: 'POST',
      path: '/collections.group_memberships',
      tags: ['Collections'],
      summary: 'List all collection group members',
      description:
        'This method allows you to list a collections group memberships. This is the list of groups that have been given access to the collection.',
    })
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          id: z.uuid().meta({ description: 'Identifier for the collection' }),
          query: z
            .string()
            .meta({ description: 'Filter memberships by group names', examples: ['developers'] })
            .exactOptional(),
          permission: PermissionSchema.exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z
          .object({
            groups: z.array(GroupSchema).exactOptional(),
            collectionGroupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional(),
          })
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postCollectionsDelete: oc
    .route({
      method: 'POST',
      path: '/collections.delete',
      tags: ['Collections'],
      summary: 'Delete a collection',
      description:
        'Delete a collection and all of its documents. This action can’t be undone so please be careful.',
    })
    .input(
      z.object({
        id: z.uuid(),
        reason: z
          .string()
          .max(2000)
          .nullable()
          .meta({
            description:
              'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postCollectionsExport: oc
    .route({
      method: 'POST',
      path: '/collections.export',
      tags: ['Collections'],
      summary: 'Export a collection',
      description:
        'Triggers a bulk export of the collection in markdown format and their attachments. If documents are nested then they will be nested in folders inside the zip file. The endpoint returns a `FileOperation` that can be queried to track the progress of the export and get the url for the final file.',
    })
    .input(
      z.object({
        format: z.enum(['outline-markdown', 'json', 'html', 'okf']).exactOptional(),
        id: z.uuid(),
      }),
    )
    .output(
      z.object({
        data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
      }),
    ),
  postCollectionsExportAll: oc
    .route({
      method: 'POST',
      path: '/collections.export_all',
      tags: ['Collections'],
      summary: 'Export all collections',
      description:
        'Triggers a bulk export of multiple collections and their documents. The endpoint returns a `FileOperation` that can be queried through the fileOperations endpoint to track the progress of the export and get the url for the final file.',
    })
    .input(
      z.object({
        format: z.enum(['outline-markdown', 'json', 'html', 'okf']).exactOptional(),
        includeAttachments: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to include attachments in the export.' })
          .exactOptional(),
        includePrivate: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to include private collections in the export.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
      }),
    ),
  postCollectionsArchive: oc
    .route({
      method: 'POST',
      path: '/collections.archive',
      tags: ['Collections'],
      summary: 'Archive a collection',
      description:
        'Archiving a collection hides it, and all of the documents within it, from the sidebar and search results. Archived collections can be restored at a later date.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the collection.' }),
        reason: z
          .string()
          .max(2000)
          .nullable()
          .meta({
            description:
              'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: CollectionSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postCollectionsRestore: oc
    .route({
      method: 'POST',
      path: '/collections.restore',
      tags: ['Collections'],
      summary: 'Restore an archived collection',
      description:
        'Restore a previously archived collection, making it and the documents within it visible in the sidebar and search results once again.',
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the collection.' }) }),
    )
    .output(
      z.object({
        data: CollectionSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postCollectionsMove: oc
    .route({
      method: 'POST',
      path: '/collections.move',
      tags: ['Collections'],
      summary: 'Move a collection',
      description:
        'Move a collection to a new position in the sidebar. Collections are ordered using a fractional index; provide the new index to reposition the collection relative to its siblings.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the collection.' }),
        index: z
          .string()
          .meta({
            description:
              'The fractional index to move the collection to, used for ordering in the sidebar.',
          }),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        data: z
          .object({
            index: z
              .string()
              .meta({ description: 'The fractional index the collection was moved to.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postCollectionsImport: oc
    .route({
      method: 'POST',
      path: '/collections.import',
      tags: ['Collections'],
      summary: 'Import documents into a new collection',
      description:
        'Import a file that was previously uploaded through `attachments.create` and create a new collection from its contents. The endpoint returns a `FileOperation` that can be queried to track the progress of the import.',
    })
    .input(
      z.object({
        attachmentId: z
          .uuid()
          .meta({ description: 'Identifier for the attachment that contains the file to import.' }),
        format: z
          .enum(['outline-markdown', 'json'])
          .default('outline-markdown')
          .meta({ description: 'The format of the file being imported.' })
          .exactOptional(),
        permission: PermissionSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
      }),
    ),
  postCommentsCreate: oc
    .route({
      method: 'POST',
      path: '/comments.create',
      tags: ['Comments'],
      summary: 'Create a comment',
      description:
        'Add a comment or reply to a document, either `data` or `text` is required. Provide `anchorText` to create an inline comment attached to a specific text range in the document.',
    })
    .input(
      z.object({
        id: z.uuid().exactOptional(),
        documentId: z.uuid(),
        parentCommentId: z.uuid().exactOptional(),
        data: z.object({}).meta({ description: 'The body of the comment.' }).exactOptional(),
        text: z
          .string()
          .max(10000)
          .meta({ description: 'The body of the comment in markdown.', examples: ['Sounds great'] })
          .exactOptional(),
        anchorText: z
          .string()
          .meta({
            description:
              "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
          })
          .exactOptional(),
        anchorPrefix: z
          .string()
          .meta({
            description:
              'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
          })
          .exactOptional(),
        anchorSuffix: z
          .string()
          .meta({
            description:
              'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CommentSchema.exactOptional() })),
  postCommentsInfo: oc
    .route({
      method: 'POST',
      path: '/comments.info',
      tags: ['Comments'],
      summary: 'Retrieve a comment',
      description: 'Retrieve a comment',
    })
    .input(
      z.object({
        id: z.uuid(),
        includeAnchorText: z
          .boolean()
          .meta({
            description:
              'Include the document text that the comment is anchored to, if any, in the response.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: CommentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postCommentsUpdate: oc
    .route({
      method: 'POST',
      path: '/comments.update',
      tags: ['Comments'],
      summary: 'Update a comment',
      description: 'Update a comment, either `data` or `text` is required.',
    })
    .input(
      z.object({
        id: z.uuid(),
        data: z.object({}).meta({ description: 'The body of the comment.' }).exactOptional(),
        text: z
          .string()
          .max(10000)
          .meta({ description: 'The body of the comment in markdown.', examples: ['Sounds great'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: CommentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postCommentsDelete: oc
    .route({
      method: 'POST',
      path: '/comments.delete',
      tags: ['Comments'],
      summary: 'Delete a comment',
      description:
        'Deletes a comment. If the comment is a top-level comment, all its children will be deleted as well.',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postCommentsList: oc
    .route({
      method: 'POST',
      path: '/comments.list',
      tags: ['Comments'],
      summary: 'List all comments',
      description: 'This method will list all comments matching the given properties.',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          documentId: z
            .uuid()
            .meta({ description: 'Filter to a specific document' })
            .exactOptional(),
          collectionId: z
            .uuid()
            .meta({ description: 'Filter to a specific collection' })
            .exactOptional(),
          includeAnchorText: z
            .boolean()
            .meta({
              description:
                'Include the document text that the comment is anchored to, if any, in the response.',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(CommentSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postCommentsResolve: oc
    .route({
      method: 'POST',
      path: '/comments.resolve',
      tags: ['Comments'],
      summary: 'Resolve a comment',
      description:
        'Mark a comment thread as resolved. Resolved comments are hidden from the document by default and indicate that the discussion has been dealt with.',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the comment.' }) }))
    .output(
      z.object({
        data: CommentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postCommentsUnresolve: oc
    .route({
      method: 'POST',
      path: '/comments.unresolve',
      tags: ['Comments'],
      summary: 'Unresolve a comment',
      description:
        'Mark a previously resolved comment thread as unresolved, making it visible on the document again.',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the comment.' }) }))
    .output(
      z.object({
        data: CommentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postCommentsAddReaction: oc
    .route({
      method: 'POST',
      path: '/comments.add_reaction',
      tags: ['Comments'],
      summary: 'Add a reaction to a comment',
      description: 'Add an emoji reaction to a comment on behalf of the authenticated user.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the comment.' }),
        emoji: z.string().meta({ description: 'A native emoji to react with, for example `😄`.' }),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postCommentsRemoveReaction: oc
    .route({
      method: 'POST',
      path: '/comments.remove_reaction',
      tags: ['Comments'],
      summary: 'Remove a reaction from a comment',
      description:
        'Remove an emoji reaction that the authenticated user previously added to a comment.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the comment.' }),
        emoji: z
          .string()
          .meta({ description: 'The native emoji reaction to remove, for example `😄`.' }),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postDataAttributesInfo: oc
    .route({
      method: 'POST',
      path: '/dataAttributes.info',
      tags: ['DataAttributes'],
      summary: 'Retrieve a data attribute',
      description: 'Retrieve a data attribute by its unique identifier.',
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }) }),
    )
    .output(z.object({ data: DataAttributeSchema.exactOptional() })),
  postDataAttributesList: oc
    .route({
      method: 'POST',
      path: '/dataAttributes.list',
      tags: ['DataAttributes'],
      summary: 'List all data attributes',
      description: 'List all data attributes.',
    })
    .input(z.intersection(PaginationSchema, SortingSchema))
    .output(
      z.object({
        data: z.array(DataAttributeSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postDataAttributesCreate: oc
    .route({
      method: 'POST',
      path: '/dataAttributes.create',
      tags: ['DataAttributes'],
      summary: 'Create a data attribute',
      description: 'Create a new data attribute. Only admins can create data attributes.',
    })
    .input(
      z.object({
        name: z.string().meta({ description: 'Name of the data attribute.', examples: ['Status'] }),
        description: z
          .string()
          .meta({
            description: 'Description of the data attribute.',
            examples: ['The current status of the document.'],
          })
          .exactOptional(),
        dataType: DataAttributeDataTypeSchema,
        options: DataAttributeOptionsSchema.exactOptional(),
        pinned: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether the data attribute is pinned to the top of document.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DataAttributeSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postDataAttributesUpdate: oc
    .route({
      method: 'POST',
      path: '/dataAttributes.update',
      tags: ['DataAttributes'],
      summary: 'Update a data attribute',
      description:
        'Update an existing data attribute. Only admins can update data attributes. Note that the dataType cannot be changed after creation.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }),
        name: z.string().meta({ description: 'Name of the data attribute.', examples: ['Status'] }),
        description: z
          .string()
          .meta({ description: 'Description of the data attribute.' })
          .exactOptional(),
        options: DataAttributeOptionsSchema.exactOptional(),
        pinned: z
          .boolean()
          .meta({ description: 'Whether the data attribute is pinned to the top of document.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DataAttributeSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postDataAttributesDelete: oc
    .route({
      method: 'POST',
      path: '/dataAttributes.delete',
      tags: ['DataAttributes'],
      summary: 'Delete a data attribute',
      description: 'Delete a data attribute. Only admins can delete data attributes.',
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }) }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postDocumentsInfo: oc
    .route({
      method: 'POST',
      path: '/documents.info',
      tags: ['Documents'],
      summary: 'Retrieve a document',
      description:
        'Retrieve a document by its `UUID`, `urlId`, or `shareId`. At least one of these parameters must be provided.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          })
          .exactOptional(),
        shareId: z
          .uuid()
          .meta({
            description:
              'Unique identifier for a document share, a shareId may be used in place of a document UUID',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DocumentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postDocumentsInsights: oc
    .route({
      method: 'POST',
      path: '/documents.insights',
      tags: ['Documents'],
      summary: 'Retrieve insights for a document',
      description:
        'Retrieve a chronologically sorted array of activity rollups (views, comments, reactions, revisions, editors) for a document. Recent activity is returned as daily rollups, while older activity is aggregated into weekly rollups. Insights must be enabled on the document. Defaults to the last 30 days when no date range is provided.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the document.' }),
        startDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Start of the insights window (inclusive). Defaults to 30 days ago.',
          })
          .exactOptional(),
        endDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'End of the insights window (inclusive). Defaults to today.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(DocumentInsightSchema).exactOptional() })),
  postDocumentsImport: oc
    .route({
      method: 'POST',
      path: '/documents.import',
      tags: ['Documents'],
      summary: 'Import a file as a document',
      description:
        'This method allows you to create a new document by importing an existing file. By default a document is set to the collection root. If you want to create a nested/child document, you should pass parentDocumentId to set the parent document.',
    })
    .output(
      z.object({
        data: DocumentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postDocumentsExport: oc
    .route({
      method: 'POST',
      path: '/documents.export',
      tags: ['Documents'],
      summary: 'Export a document.',
      description:
        'Export a document in Markdown, HTML, PDF, or TextBundle format. The response format is determined by the Accept header (`text/markdown`, `text/html`, `application/pdf`, or `application/x-textbundle`). Optionally include child documents in the export as a zip file.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        paperSize: z
          .string()
          .meta({ description: 'Paper size for PDF export (e.g., "A4", "Letter")' })
          .exactOptional(),
        signedUrls: z
          .number()
          .meta({
            description:
              'How long signed URLs should remain valid for attachment links (in seconds)',
          })
          .exactOptional(),
        includeChildDocuments: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to include child documents in the export. Using this option will always return a zip file.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .string()
          .meta({ description: 'The document content in Markdown formatting' })
          .exactOptional(),
      }),
    ),
  postDocumentsList: oc
    .route({
      method: 'POST',
      path: '/documents.list',
      tags: ['Documents'],
      summary: 'List all documents',
      description:
        'This method will list all published documents and draft documents belonging to the current user.',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          filters: z
            .array(DocumentFilterSchema)
            .meta({
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
            })
            .exactOptional(),
          collectionId: z
            .uuid()
            .meta({
              description:
                'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          userId: z
            .uuid()
            .meta({
              description:
                'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          backlinkDocumentId: z.uuid().exactOptional(),
          parentDocumentId: z
            .uuid()
            .meta({
              description:
                'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          statusFilter: z
            .array(z.enum(['draft', 'archived', 'published']))
            .meta({
              description:
                'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(DocumentSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postDocumentsDocuments: oc
    .route({
      method: 'POST',
      path: '/documents.documents',
      tags: ['Documents'],
      summary: "Retrieve a document's child structure",
      description:
        'This method returns the nested document structure (tree) for the children of the specified document.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
      }),
    )
    .output(z.object({ data: NavigationNodeSchema.exactOptional() })),
  postDocumentsDrafts: oc
    .route({
      method: 'POST',
      path: '/documents.drafts',
      tags: ['Documents'],
      summary: 'List all draft documents',
      description: 'This method will list all draft documents belonging to the current user.',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          collectionId: z
            .uuid()
            .meta({ description: 'A collection to search within' })
            .exactOptional(),
          dateFilter: z
            .enum(['day', 'week', 'month', 'year'])
            .meta({
              description:
                'Any documents that have not been updated within the specified period will be filtered out',
              examples: ['month'],
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(DocumentSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postDocumentsViewed: oc
    .route({
      method: 'POST',
      path: '/documents.viewed',
      tags: ['Documents'],
      summary: 'List all recently viewed documents',
      description: 'This method will list all documents recently viewed by the current user.',
    })
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          sort: z
            .enum(['updatedAt', 'createdAt'])
            .default('updatedAt')
            .meta({
              description:
                'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
            })
            .exactOptional(),
          direction: z
            .enum(['ASC', 'DESC'])
            .default('DESC')
            .meta({ examples: ['DESC'] })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(DocumentSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postDocumentsAnswerQuestion: oc
    .route({
      method: 'POST',
      path: '/documents.answerQuestion',
      tags: ['Documents'],
      summary: 'Query documents with natural language',
      description:
        'This method allows asking direct questions of your documents – where possible an answer will be provided. Search results will be restricted to those accessible by the current access token. Note that "AI answers" must be enabled for the workspace.',
    })
    .input(
      z.object({
        query: z
          .string()
          .meta({ examples: ['What is our holiday policy?'] })
          .exactOptional(),
        userId: z
          .uuid()
          .meta({
            description:
              'Any documents that have not been edited by the user identifier will be filtered out',
          })
          .exactOptional(),
        collectionId: z
          .uuid()
          .meta({ description: 'A collection to search within' })
          .exactOptional(),
        documentId: z.uuid().meta({ description: 'A document to search within' }).exactOptional(),
        statusFilter: z
          .enum(['draft', 'archived', 'published'])
          .meta({
            description: 'Any documents that are not in the specified status will be filtered out',
          })
          .exactOptional(),
        dateFilter: z
          .enum(['day', 'week', 'month', 'year'])
          .meta({
            description:
              'Any documents that have not been updated within the specified period will be filtered out',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        documents: z.array(DocumentSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        search: SearchResultSchema.exactOptional(),
      }),
    ),
  postDocumentsSearchTitles: oc
    .route({
      method: 'POST',
      path: '/documents.search_titles',
      tags: ['Documents'],
      summary: 'Search document titles',
      description:
        'This method allows you to search document titles with keywords. Unlike documents.search, this only searches titles and returns faster results.',
    })
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          query: z.string().meta({ description: 'Search query to match against document titles' }),
          filters: z
            .array(DocumentFilterSchema)
            .meta({
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
            })
            .exactOptional(),
          collectionId: z
            .uuid()
            .meta({
              description:
                'Filter to a specific collection. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          userId: z
            .uuid()
            .meta({
              description:
                'Filter results based on user. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          documentId: z
            .uuid()
            .meta({
              description:
                'Filter results based on content within a document and its children. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          statusFilter: z
            .array(z.enum(['draft', 'archived', 'published']))
            .meta({
              description:
                'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          dateFilter: z
            .enum(['day', 'week', 'month', 'year'])
            .meta({
              description:
                'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
              deprecated: true,
            })
            .exactOptional(),
          shareId: z
            .string()
            .meta({
              description:
                'Filter results for the collection or document referenced by the shareId',
            })
            .exactOptional(),
          sort: z
            .enum(['relevance', 'createdAt', 'updatedAt', 'title'])
            .meta({
              description: 'Specifies the attributes by which search results will be sorted',
            })
            .exactOptional(),
          direction: z
            .enum(['ASC', 'DESC'])
            .meta({ description: 'Specifies the sort order with respect to sort field' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(DocumentSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postDocumentsSearch: oc
    .route({
      method: 'POST',
      path: '/documents.search',
      tags: ['Documents'],
      summary: 'Search all documents',
      description:
        "This methods allows you to search your workspace's documents with keywords. Note that search results will be restricted to those accessible by the current access token.",
    })
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          query: z
            .string()
            .meta({ examples: ['hiring'] })
            .exactOptional(),
          filters: z
            .array(DocumentFilterSchema)
            .meta({
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
            })
            .exactOptional(),
          userId: z
            .uuid()
            .meta({
              description:
                'Any documents that have not been edited by the user identifier will be filtered out. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          collectionId: z
            .uuid()
            .meta({
              description:
                'A collection to search within. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          documentId: z
            .uuid()
            .meta({
              description:
                'A document to search within. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          statusFilter: z
            .array(z.enum(['draft', 'archived', 'published']))
            .meta({
              description:
                'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            })
            .exactOptional(),
          dateFilter: z
            .enum(['day', 'week', 'month', 'year'])
            .meta({
              description:
                'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
              examples: ['month'],
              deprecated: true,
            })
            .exactOptional(),
          shareId: z
            .string()
            .meta({
              description: 'Filter results to the collection or document referenced by the shareId',
            })
            .exactOptional(),
          snippetMinWords: z
            .number()
            .default(20)
            .meta({ description: 'Minimum number of words to show in search result snippets' })
            .exactOptional(),
          snippetMaxWords: z
            .number()
            .default(30)
            .meta({ description: 'Maximum number of words to show in search result snippets' })
            .exactOptional(),
          sort: z
            .enum(['relevance', 'createdAt', 'updatedAt', 'title'])
            .meta({
              description: 'Specifies the attributes by which search results will be sorted',
            })
            .exactOptional(),
          direction: z
            .enum(['ASC', 'DESC'])
            .meta({ description: 'Specifies the sort order with respect to sort field' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z
          .array(
            z.object({
              context: z
                .string()
                .meta({
                  description:
                    'A short snippet of context from the document that includes the search query.',
                  examples: ['At Acme Inc our hiring practices are inclusive'],
                })
                .exactOptional(),
              ranking: z
                .float32()
                .meta({
                  description: 'The ranking used to order search results based on relevance.',
                  examples: [1.1844109],
                })
                .exactOptional(),
              document: DocumentSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postDocumentsCreate: oc
    .route({
      method: 'POST',
      path: '/documents.create',
      tags: ['Documents'],
      summary: 'Create a document',
      description:
        'This method allows you to create or publish a new document. By default a document is set to the collection root. If you want to create a nested/child document, you should pass parentDocumentId to set the parent document.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Optional identifier for the document' }).exactOptional(),
        title: z
          .string()
          .max(100)
          .meta({ examples: ['Welcome to Acme Inc'] })
          .exactOptional(),
        text: z
          .string()
          .max(1536000)
          .meta({ description: 'The body of the document in markdown' })
          .exactOptional(),
        icon: z
          .string()
          .meta({ description: 'Icon displayed alongside the document title' })
          .exactOptional(),
        color: z
          .string()
          .nullable()
          .meta({ description: 'Color for the document icon (hex format)' })
          .exactOptional(),
        collectionId: z
          .string()
          .nullable()
          .meta({
            description:
              "Identifier for the collection. Required to publish unless parentDocumentId is provided. Pass the literal string `personal` to create the document in the authenticated user's personal collection.",
          })
          .exactOptional(),
        parentDocumentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Identifier for the parent document. Required to publish unless collectionId is provided',
          })
          .exactOptional(),
        templateId: z.uuid().exactOptional(),
        publish: z
          .boolean()
          .meta({
            description:
              'Whether this document should be immediately published and made visible to other workspace members.',
          })
          .exactOptional(),
        fullWidth: z
          .boolean()
          .meta({ description: 'Whether the document should be displayed in full width' })
          .exactOptional(),
        preferences: z
          .object({
            headingPrefix: z
              .enum(['none', 'numeric', 'alphanumeric', 'outline'])
              .meta({
                description: "Numbering style applied to the document's headings when rendered.",
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
          })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Optionally set the created date in the past' })
          .exactOptional(),
        dataAttributes: z
          .array(
            z.object({
              dataAttributeId: z
                .uuid()
                .meta({ description: 'Unique identifier for the data attribute.' }),
              value: z
                .xor([z.string(), z.boolean(), z.number()])
                .meta({
                  description:
                    'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
                  examples: ['In Progress'],
                }),
            }),
          )
          .meta({ description: 'Data attributes to be included on the document.' })
          .exactOptional(),
        ownerIds: z
          .array(z.uuid())
          .max(5)
          .meta({
            description:
              'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DocumentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postDocumentsUpdate: oc
    .route({
      method: 'POST',
      path: '/documents.update',
      tags: ['Documents'],
      summary: 'Update a document',
      description: 'This method allows you to modify an already created document',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        title: z
          .string()
          .max(100)
          .meta({ description: 'The title of the document.' })
          .exactOptional(),
        text: z
          .string()
          .max(1536000)
          .meta({ description: 'The body of the document in markdown.' })
          .exactOptional(),
        icon: z
          .string()
          .nullable()
          .meta({ description: 'Icon displayed alongside the document title' })
          .exactOptional(),
        color: z
          .string()
          .nullable()
          .meta({ description: 'Color for the document icon (hex format)' })
          .exactOptional(),
        fullWidth: z
          .boolean()
          .meta({ description: 'Whether the document should be displayed in full width' })
          .exactOptional(),
        preferences: z
          .object({
            headingPrefix: z
              .enum(['none', 'numeric', 'alphanumeric', 'outline'])
              .meta({
                description: "Numbering style applied to the document's headings when rendered.",
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
          })
          .exactOptional(),
        templateId: z
          .uuid()
          .nullable()
          .meta({ description: 'Identifier for the template this document is based on' })
          .exactOptional(),
        collectionId: z
          .uuid()
          .nullable()
          .meta({ description: 'Identifier for the collection to move the document to' })
          .exactOptional(),
        insightsEnabled: z
          .boolean()
          .meta({ description: 'Whether insights should be visible on the document' })
          .exactOptional(),
        editMode: TextEditModeSchema.exactOptional(),
        findText: z
          .string()
          .meta({
            description:
              'The text to find within the document when using `patch` editMode. This text will be replaced with the value of `text`. Required when `editMode` is `patch`.',
          })
          .exactOptional(),
        publish: z
          .boolean()
          .meta({
            description:
              'Whether this document should be published and made visible to other workspace members, if a draft',
          })
          .exactOptional(),
        lastRevision: z
          .int()
          .min(0)
          .meta({
            description:
              "If set, the update is rejected with a 409 response when the document's current revision number does not match this value. Use this for optimistic concurrency control to avoid overwriting changes made since the client last loaded the document.",
          })
          .exactOptional(),
        dataAttributes: z
          .array(
            z.object({
              dataAttributeId: z
                .uuid()
                .meta({ description: 'Unique identifier for the data attribute.' }),
              value: z
                .xor([z.string(), z.boolean(), z.number()])
                .meta({
                  description:
                    'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
                  examples: ['In Progress'],
                }),
            }),
          )
          .nullable()
          .meta({
            description:
              'Data attributes to be updated. Attributes not included will be removed from the document.',
          })
          .exactOptional(),
        deprecatedReason: z
          .string()
          .max(2000)
          .nullable()
          .meta({
            description:
              'The reason the document was archived or deleted. Can only be updated on an archived or deleted document.',
          })
          .exactOptional(),
        ownerIds: z
          .array(z.uuid())
          .max(5)
          .meta({
            description:
              'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access. Replaces the existing set of owners.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DocumentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postDocumentsTemplatize: oc
    .route({
      method: 'POST',
      path: '/documents.templatize',
      tags: ['Documents'],
      summary: 'Create a template from a document',
      description:
        'This method allows you to create a new template using an existing document as the basis',
    })
    .input(
      z.object({
        id: z.uuid(),
        collectionId: z
          .uuid()
          .nullable()
          .meta({
            description: 'Identifier for the collection where the template should be created',
          })
          .exactOptional(),
        publish: z.boolean().meta({ description: 'Whether the new template should be published' }),
      }),
    )
    .output(
      z.object({
        data: TemplateSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postDocumentsUnpublish: oc
    .route({
      method: 'POST',
      path: '/documents.unpublish',
      tags: ['Documents'],
      summary: 'Unpublish a document',
      description:
        'Unpublishing a document moves it back to a draft status and out of the collection.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        detach: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to detach the document from the collection' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DocumentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postDocumentsMove: oc
    .route({
      method: 'POST',
      path: '/documents.move',
      tags: ['Documents'],
      summary: 'Move a document',
      description:
        'Move a document to a new location or collection. If no parent document is provided, the document will be moved to the collection root.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        collectionId: z.uuid().exactOptional(),
        parentDocumentId: z.uuid().exactOptional(),
        index: z
          .number()
          .meta({ description: 'The position index in the collection structure' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            documents: z.array(DocumentSchema).exactOptional(),
            collections: z.array(CollectionSchema).exactOptional(),
          })
          .exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postDocumentsArchive: oc
    .route({
      method: 'POST',
      path: '/documents.archive',
      tags: ['Documents'],
      summary: 'Archive a document',
      description:
        'Archiving a document allows outdated information to be moved out of sight whilst retaining the ability to optionally search and restore it later.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        reason: z
          .string()
          .max(2000)
          .nullable()
          .meta({
            description:
              'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DocumentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postDocumentsRestore: oc
    .route({
      method: 'POST',
      path: '/documents.restore',
      tags: ['Documents'],
      summary: 'Restore a document',
      description:
        'If a document has been archived or deleted, it can be restored. Optionally a revision can be passed to restore the document to a previous point in time.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        collectionId: z
          .uuid()
          .meta({ description: 'Identifier for the collection to restore the document to.' })
          .exactOptional(),
        revisionId: z
          .uuid()
          .meta({ description: 'Identifier for the revision to restore to.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DocumentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postDocumentsDelete: oc
    .route({
      method: 'POST',
      path: '/documents.delete',
      tags: ['Documents'],
      summary: 'Delete a document',
      description:
        'Deleting a document moves it to the trash. If not restored within 30 days it is permanently deleted.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        permanent: z
          .boolean()
          .meta({
            description:
              'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
            examples: [false],
          })
          .exactOptional(),
        reason: z
          .string()
          .max(2000)
          .nullable()
          .meta({
            description:
              'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postDocumentsUsers: oc
    .route({
      method: 'POST',
      path: '/documents.users',
      tags: ['Documents'],
      summary: 'List document users',
      description:
        'All users with access to a document. To list only users with direct membership to the document use `documents.memberships`',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        query: z
          .string()
          .meta({ description: 'If set, will filter the results by user name.' })
          .exactOptional(),
        userId: z
          .uuid()
          .meta({ description: 'If set, will filter the results to a specific user.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(UserSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postDocumentsMemberships: oc
    .route({
      method: 'POST',
      path: '/documents.memberships',
      tags: ['Documents'],
      summary: 'List document memberships',
      description:
        'Users with direct membership to a document. To list all users with access to a document use `documents.users`.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        query: z
          .string()
          .meta({ description: 'If set, will filter the results by user name' })
          .exactOptional(),
        permission: PermissionSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            users: z.array(UserSchema).exactOptional(),
            memberships: z.array(MembershipSchema).exactOptional(),
          })
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postDocumentsAddUser: oc
    .route({
      method: 'POST',
      path: '/documents.add_user',
      tags: ['Documents'],
      summary: 'Add a document user',
      description: 'This method allows you to add a user membership to the specified document.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        userId: z.uuid(),
        permission: PermissionSchema.exactOptional(),
        owner: z
          .boolean()
          .meta({
            description:
              'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            users: z.array(UserSchema).exactOptional(),
            memberships: z.array(MembershipSchema).exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postDocumentsRemoveUser: oc
    .route({
      method: 'POST',
      path: '/documents.remove_user',
      tags: ['Documents'],
      summary: 'Remove a document user',
      description:
        'This method allows you to remove a user membership from the specified document.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        userId: z.uuid(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postDocumentsArchived: oc
    .route({
      method: 'POST',
      path: '/documents.archived',
      tags: ['Documents'],
      summary: 'List all archived documents',
      description:
        'This method will list all archived documents belonging to the workspace that the current user has access to.',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          collectionId: z
            .uuid()
            .meta({ description: 'Optionally filter to a specific collection' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(DocumentSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postDocumentsDeleted: oc
    .route({
      method: 'POST',
      path: '/documents.deleted',
      tags: ['Documents'],
      summary: 'List all deleted documents',
      description:
        'This method will list all deleted documents belonging to the workspace that the current user has access to.',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          filters: z
            .array(DocumentsDeletedFilterSchema)
            .meta({
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(DocumentSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postDocumentsDuplicate: oc
    .route({
      method: 'POST',
      path: '/documents.duplicate',
      tags: ['Documents'],
      summary: 'Duplicate a document',
      description:
        'This method allows you to duplicate an existing document and optionally all of its child documents.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        title: z
          .string()
          .max(100)
          .meta({ description: 'New title for the duplicated document' })
          .exactOptional(),
        recursive: z
          .boolean()
          .meta({ description: 'Whether child documents should also be duplicated' })
          .exactOptional(),
        publish: z
          .boolean()
          .meta({ description: 'Whether the new document should be published' })
          .exactOptional(),
        collectionId: z
          .uuid()
          .meta({ description: 'Identifier for the collection the document should be copied to' })
          .exactOptional(),
        parentDocumentId: z
          .uuid()
          .meta({
            description: 'Identifier for the parent document the document should be copied to',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.object({ documents: z.array(DocumentSchema).exactOptional() }).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postDocumentsAddGroup: oc
    .route({
      method: 'POST',
      path: '/documents.add_group',
      tags: ['Documents'],
      summary: 'Add a group to a document',
      description: 'This method allows you to give all members in a group access to a document.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        groupId: z.uuid(),
        permission: PermissionSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({ groupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional() })
          .exactOptional(),
      }),
    ),
  postDocumentsRemoveGroup: oc
    .route({
      method: 'POST',
      path: '/documents.remove_group',
      tags: ['Documents'],
      summary: 'Remove a group from a document',
      description: 'This method allows you to revoke all members in a group access to a document.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        groupId: z.uuid(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postDocumentsGroupMemberships: oc
    .route({
      method: 'POST',
      path: '/documents.group_memberships',
      tags: ['Documents'],
      summary: 'List document group memberships',
      description: "This method allows you to list a document's group memberships.",
    })
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          id: z
            .string()
            .meta({
              description:
                'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            }),
          query: z
            .string()
            .meta({ description: 'Filter memberships by group names' })
            .exactOptional(),
          permission: PermissionSchema.exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z
          .object({
            groups: z.array(GroupSchema).exactOptional(),
            groupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional(),
          })
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postDocumentsEmptyTrash: oc
    .route({
      method: 'POST',
      path: '/documents.empty_trash',
      tags: ['Documents'],
      summary: 'Empty trash',
      description:
        'Permanently delete all documents in the trash. This action is irreversible. Only available to admin users.',
    })
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postEventsList: oc
    .route({
      method: 'POST',
      path: '/events.list',
      tags: ['Events'],
      summary: 'List all events',
      description:
        'Events are an audit trail of important events that happen in the knowledge base.',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          name: z
            .string()
            .meta({
              description:
                'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
            })
            .exactOptional(),
          actorId: z
            .uuid()
            .meta({ description: 'Filter to events performed by the selected user' })
            .exactOptional(),
          documentId: z
            .uuid()
            .meta({ description: 'Filter to events performed in the selected document' })
            .exactOptional(),
          collectionId: z
            .uuid()
            .meta({ description: 'Filter to events performed in the selected collection' })
            .exactOptional(),
          auditLog: z
            .boolean()
            .meta({
              description:
                'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(EventSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postFileOperationsInfo: oc
    .route({
      method: 'POST',
      path: '/fileOperations.info',
      tags: ['FileOperations'],
      summary: 'Retrieve a file operation',
      description:
        'Retrieve the details and current status of a file operation by its unique identifier. File operations represent long-running import or export tasks.',
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the file operation.' }) }),
    )
    .output(z.object({ data: FileOperationSchema.exactOptional() })),
  postFileOperationsDelete: oc
    .route({
      method: 'POST',
      path: '/fileOperations.delete',
      tags: ['FileOperations'],
      summary: 'Delete a file operation',
      description:
        'Delete a file operation and its associated files. This is useful for cleaning up completed or failed import/export operations.',
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the file operation.' }) }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postFileOperationsRedirect: oc
    .route({
      method: 'POST',
      path: '/fileOperations.redirect',
      tags: ['FileOperations'],
      summary: 'Retrieve the file',
      description:
        'Load the resulting file from where it is stored based on the id. A temporary, signed url with embedded credentials is generated on demand.',
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the file operation.' }) }),
    ),
  postFileOperationsList: oc
    .route({
      method: 'POST',
      path: '/fileOperations.list',
      tags: ['FileOperations'],
      summary: 'List all file operations',
      description:
        'List all file operations for the current workspace, filtered by type (import or export).',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          type: z
            .enum(['export', 'import'])
            .meta({ description: 'The type of fileOperation', examples: ['export'] }),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(FileOperationSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postGroupMembershipsList: oc
    .route({
      method: 'POST',
      path: '/groupMemberships.list',
      tags: ['GroupMemberships'],
      summary: 'List group memberships',
      description:
        'List the documents that have been shared with groups the authenticated user belongs to, along with the associated group membership records.',
    })
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          groupId: z
            .uuid()
            .meta({ description: 'Filter to memberships for a specific group.' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z
          .object({
            groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
            groups: z.array(GroupSchema).exactOptional(),
            documents: z.array(DocumentSchema).exactOptional(),
          })
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postGroupsInfo: oc
    .route({
      method: 'POST',
      path: '/groups.info',
      tags: ['Groups'],
      summary: 'Retrieve a group',
      description:
        'Retrieve the details of a group by its unique identifier, including its name and member count.',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the group.' }) }))
    .output(
      z.object({
        data: GroupSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postGroupsList: oc
    .route({
      method: 'POST',
      path: '/groups.list',
      tags: ['Groups'],
      summary: 'List all groups',
      description:
        'List all groups in the workspace. Groups are used to organize users and manage permissions for collections.',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          userId: z
            .uuid()
            .meta({ description: 'Filter to groups including a specific user' })
            .exactOptional(),
          externalId: z
            .uuid()
            .meta({ description: 'Filter to groups matching an external ID' })
            .exactOptional(),
          query: z
            .uuid()
            .meta({ description: 'Filter to groups matching a search query' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z
          .object({
            groups: z.array(GroupSchema).exactOptional(),
            groupMemberships: z
              .array(GroupMembershipSchema)
              .meta({
                description:
                  'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postGroupsCreate: oc
    .route({
      method: 'POST',
      path: '/groups.create',
      tags: ['Groups'],
      summary: 'Create a group',
      description:
        'Create a new group with the specified name. Groups can be used to organize users and assign collection permissions to multiple users at once.',
    })
    .input(
      z.object({
        name: z
          .string()
          .max(255)
          .meta({ examples: ['Designers'] }),
        description: z
          .string()
          .max(2000)
          .nullable()
          .meta({ description: 'A short description of the group.' })
          .exactOptional(),
        icon: z
          .string()
          .nullable()
          .meta({ description: 'An icon or emoji to use as the group icon.' })
          .exactOptional(),
        color: z
          .string()
          .regex(/^#[0-9A-Fa-f]{6}$/)
          .nullable()
          .meta({ description: 'The color of the group icon in hex format.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: GroupSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postGroupsUpdate: oc
    .route({
      method: 'POST',
      path: '/groups.update',
      tags: ['Groups'],
      summary: 'Update a group',
      description:
        "Update an existing group's name. The group is identified by its unique identifier.",
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .max(255)
          .meta({ examples: ['Designers'] }),
        icon: z
          .string()
          .nullable()
          .meta({ description: 'An icon or emoji to use as the group icon.' })
          .exactOptional(),
        color: z
          .string()
          .regex(/^#[0-9A-Fa-f]{6}$/)
          .nullable()
          .meta({ description: 'The color of the group icon in hex format.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: GroupSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postGroupsDelete: oc
    .route({
      method: 'POST',
      path: '/groups.delete',
      tags: ['Groups'],
      summary: 'Delete a group',
      description:
        'Deleting a group will cause all of its members to lose access to any collections the group has previously been added to. This action can’t be undone so please be careful.',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postGroupsMemberships: oc
    .route({
      method: 'POST',
      path: '/groups.memberships',
      tags: ['Groups'],
      summary: 'List all group members',
      description: 'List and filter all the members in a group.',
    })
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          id: z
            .string()
            .meta({ description: 'Group id', examples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'] }),
          query: z
            .string()
            .meta({ description: 'Filter memberships by user names', examples: ['jenny'] })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z
          .object({
            users: z.array(UserSchema).exactOptional(),
            groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
          })
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postGroupsAddUser: oc
    .route({
      method: 'POST',
      path: '/groups.add_user',
      tags: ['Groups'],
      summary: 'Add a group member',
      description: 'This method allows you to add a user to the specified group.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Identifier for the group' }),
        userId: z.uuid().meta({ description: 'Identifier for the user to add to the group' }),
        permission: z
          .enum(['member', 'admin'])
          .meta({
            description:
              "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            users: z.array(UserSchema).exactOptional(),
            groups: z.array(GroupSchema).exactOptional(),
            groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postGroupsRemoveUser: oc
    .route({
      method: 'POST',
      path: '/groups.remove_user',
      tags: ['Groups'],
      summary: 'Remove a group member',
      description: 'This method allows you to remove a user from the group.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Identifier for the group' }),
        userId: z.uuid().meta({ description: 'Identifier for the user to remove from the group' }),
      }),
    )
    .output(
      z.object({
        data: z.object({ groups: z.array(GroupSchema).exactOptional() }).exactOptional(),
      }),
    ),
  postGroupsUpdateUser: oc
    .route({
      method: 'POST',
      path: '/groups.update_user',
      tags: ['Groups'],
      summary: 'Update a group member',
      description:
        'Update the role of an existing member of a group, for example to promote them to a group admin or demote them back to a regular member.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Identifier for the group' }),
        userId: z
          .uuid()
          .meta({ description: 'Identifier for the user whose membership should be updated' }),
        permission: z
          .enum(['member', 'admin'])
          .meta({ description: 'The permission the user should have within the group' }),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            users: z.array(UserSchema).exactOptional(),
            groups: z.array(GroupSchema).exactOptional(),
            groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postNotificationsList: oc
    .route({
      method: 'POST',
      path: '/notifications.list',
      tags: ['Notifications'],
      summary: 'List notifications',
      description:
        "List the authenticated user's notifications, most recent first, optionally filtered by event type or archived status.",
    })
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          eventType: z
            .string()
            .meta({ description: 'Filter to notifications of a specific event type.' })
            .exactOptional(),
          archived: z
            .boolean()
            .meta({ description: 'When true, only archived notifications are returned.' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(NotificationSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postNotificationsUpdate: oc
    .route({
      method: 'POST',
      path: '/notifications.update',
      tags: ['Notifications'],
      summary: 'Update a notification',
      description:
        'Update a single notification, for example to mark it as viewed or archived by setting the relevant timestamp.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the notification.' }),
        viewedAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The date and time the notification was viewed, or `null` to mark it unviewed.',
          })
          .exactOptional(),
        archivedAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The date and time the notification was archived, or `null` to unarchive it.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: NotificationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postNotificationsUpdateAll: oc
    .route({
      method: 'POST',
      path: '/notifications.update_all',
      tags: ['Notifications'],
      summary: 'Update all notifications',
      description:
        "Update all of the authenticated user's notifications at once, for example to mark them all as viewed or archived.",
    })
    .input(
      z.object({
        viewedAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The date and time to mark notifications viewed, or `null` to mark them unviewed.',
          })
          .exactOptional(),
        archivedAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The date and time to archive notifications, or `null` to unarchive them.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postOauthAuthenticationsList: oc
    .route({
      method: 'POST',
      path: '/oauthAuthentications.list',
      tags: ['OAuthAuthentications'],
      summary: 'List accessible OAuth authentications',
      description:
        'List all OAuth authentications for the current user. These represent the third-party applications that the user has authorized to access their account.',
    })
    .input(PaginationSchema)
    .output(
      z.object({
        data: z.array(OAuthAuthenticationSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postOauthAuthenticationsDelete: oc
    .route({
      method: 'POST',
      path: '/oauthAuthentications.delete',
      tags: ['OAuthAuthentications'],
      summary: 'Delete an OAuth authentiation',
      description:
        "Revoke an OAuth authentication, removing the third-party application's access to the user's account.",
    })
    .input(z.object({ oauthClientId: z.uuid(), scope: z.array(z.string()).exactOptional() }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postOauthClientsInfo: oc
    .route({
      method: 'POST',
      path: '/oauthClients.info',
      tags: ['OAuthClients'],
      summary: 'Retrieve an OAuth client',
      description:
        'To retrieve information about an OAuth client you must pass either an `id` or a `clientId`.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .meta({ description: 'Unique identifier for the OAuth client.' })
          .exactOptional(),
        clientId: z
          .string()
          .max(1024)
          .meta({
            description:
              "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
            examples: ['2bquf8avrpdv31par42a'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: OAuthClientSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postOauthClientsList: oc
    .route({
      method: 'POST',
      path: '/oauthClients.list',
      tags: ['OAuthClients'],
      summary: 'List accessible OAuth clients',
      description:
        'List all OAuth clients that the authenticated user has access to. This includes both clients created by the user and published clients available to the workspace.',
    })
    .input(PaginationSchema)
    .output(
      z.object({
        data: z.array(OAuthClientSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postOauthClientsCreate: oc
    .route({
      method: 'POST',
      path: '/oauthClients.create',
      tags: ['OAuthClients'],
      summary: 'Create an OAuth client',
      description:
        'Create a new OAuth client application that can be used to authenticate users and access the API on their behalf.',
    })
    .input(
      z.object({
        name: z
          .string()
          .max(100)
          .meta({ description: 'Name of the OAuth client.', examples: ['My App'] }),
        description: z
          .string()
          .max(255)
          .meta({
            description: 'A short description of this OAuth client.',
            examples: ["Integrate Acme Inc's services into Outline."],
          })
          .exactOptional(),
        developerName: z
          .string()
          .max(100)
          .meta({
            description: 'The name of the developer who created this OAuth client.',
            examples: ['Acme Inc'],
          })
          .exactOptional(),
        developerUrl: z
          .string()
          .max(1024)
          .meta({
            description: 'The URL of the developer who created this OAuth client.',
            examples: ['https://example.com'],
          })
          .exactOptional(),
        avatarUrl: z
          .string()
          .max(1024)
          .meta({ description: 'A URL pointing to an image representing the OAuth client.' })
          .exactOptional(),
        redirectUris: z
          .array(z.string().max(1024))
          .meta({
            description:
              'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
            examples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
          }),
        published: z
          .boolean()
          .meta({
            description: 'Whether the OAuth client is available to other workspaces.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: OAuthClientSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postOauthClientsUpdate: oc
    .route({
      method: 'POST',
      path: '/oauthClients.update',
      tags: ['OAuthClients'],
      summary: 'Update an OAuth client',
      description:
        "Update an existing OAuth client's properties such as name, description, redirect URIs, or published status.",
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }),
        name: z
          .string()
          .max(100)
          .meta({ description: 'Name of the OAuth client.', examples: ['My App'] })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({
            description: 'A short description of this OAuth client.',
            examples: ["Integrate Acme Inc's services into Outline."],
          })
          .exactOptional(),
        developerName: z
          .string()
          .max(100)
          .meta({
            description: 'The name of the developer who created this OAuth client.',
            examples: ['Acme Inc'],
          })
          .exactOptional(),
        developerUrl: z
          .string()
          .max(1024)
          .meta({
            description: 'The URL of the developer who created this OAuth client.',
            examples: ['https://example.com'],
          })
          .exactOptional(),
        avatarUrl: z
          .string()
          .max(1024)
          .meta({ description: 'A URL pointing to an image representing the OAuth client.' })
          .exactOptional(),
        redirectUris: z
          .array(z.string().max(1024))
          .meta({
            description:
              'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
            examples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
          })
          .exactOptional(),
        published: z
          .boolean()
          .meta({
            description: 'Whether the OAuth client is available to other workspaces.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: OAuthClientSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postOauthClientsRotateSecret: oc
    .route({
      method: 'POST',
      path: '/oauthClients.rotate_secret',
      tags: ['OAuthClients'],
      summary: 'Rotate the secret for an OAuth client',
      description:
        'Generate a new client secret for an OAuth client. The old secret will be invalidated immediately, so ensure your application is updated to use the new secret.',
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }) }),
    )
    .output(
      z.object({
        data: OAuthClientSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postOauthClientsDelete: oc
    .route({
      method: 'POST',
      path: '/oauthClients.delete',
      tags: ['OAuthClients'],
      summary: 'Delete an OAuth client',
      description:
        'Permanently delete an OAuth client and revoke all associated access tokens. This action cannot be undone.',
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }) }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postPinsCreate: oc
    .route({
      method: 'POST',
      path: '/pins.create',
      tags: ['Pins'],
      summary: 'Pin a document',
      description:
        'Pin a document to the top of a collection or to the home screen. Pinned documents are visible to all members of the workspace. Provide a `collectionId` to pin within a collection, or omit it to pin to the home screen.',
    })
    .input(
      z.object({
        documentId: z
          .string()
          .meta({
            description:
              'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
          }),
        collectionId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
          })
          .exactOptional(),
        index: z
          .string()
          .meta({ description: 'An optional fractional index to control the position of the pin.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: PinSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postPinsInfo: oc
    .route({
      method: 'POST',
      path: '/pins.info',
      tags: ['Pins'],
      summary: 'Retrieve a pin',
      description:
        'Retrieve the pin for a document, either within a collection or on the home screen.',
    })
    .input(
      z.object({
        documentId: z.uuid().meta({ description: 'Identifier for the pinned document.' }),
        collectionId: z
          .uuid()
          .nullable()
          .meta({
            description: 'Identifier for the collection. Omit to retrieve the home screen pin.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: PinSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postPinsList: oc
    .route({
      method: 'POST',
      path: '/pins.list',
      tags: ['Pins'],
      summary: 'List pins',
      description:
        'List the pinned documents for a collection, or for the home screen when no `collectionId` is provided.',
    })
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          collectionId: z
            .uuid()
            .nullable()
            .meta({
              description: 'The collection to list pins for. Omit to list home screen pins.',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(PinSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postPinsUpdate: oc
    .route({
      method: 'POST',
      path: '/pins.update',
      tags: ['Pins'],
      summary: 'Update a pin',
      description: 'Update the position of an existing pin, used to reorder pinned documents.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the pin.' }),
        index: z.string().meta({ description: 'The fractional index to move the pin to.' }),
      }),
    )
    .output(
      z.object({
        data: PinSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postPinsDelete: oc
    .route({
      method: 'POST',
      path: '/pins.delete',
      tags: ['Pins'],
      summary: 'Delete a pin',
      description:
        'Remove a pin, un-pinning the document from its collection or the home screen. The document itself is not affected.',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the pin.' }) }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postReactionsList: oc
    .route({
      method: 'POST',
      path: '/reactions.list',
      tags: ['Reactions'],
      summary: 'List reactions',
      description: 'List the emoji reactions that have been added to a comment.',
    })
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          commentId: z
            .uuid()
            .meta({ description: 'Identifier for the comment to list reactions for.' }),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(ReactionSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postRevisionsInfo: oc
    .route({
      method: 'POST',
      path: '/revisions.info',
      tags: ['Revisions'],
      summary: 'Retrieve a revision',
      description:
        'A revision is a snapshot of a document at a specific point in time. This endpoint allows you to retrieve a specific version of a document by its unique identifier.',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the revision.' }) }))
    .output(z.object({ data: RevisionDetailSchema.exactOptional() })),
  postRevisionsList: oc
    .route({
      method: 'POST',
      path: '/revisions.list',
      tags: ['Revisions'],
      summary: 'List all revisions',
      description:
        "List all revisions for a specific document. Revisions represent historical snapshots of a document's content and can be used to track changes over time. The `data` and `text` fields are omitted from listed revisions for performance; use `revisions.info` to retrieve the full content of a specific revision.",
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          documentId: z
            .uuid()
            .meta({ description: 'The document ID to retrieve revisions for' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(RevisionSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postRevisionsUpdate: oc
    .route({
      method: 'POST',
      path: '/revisions.update',
      tags: ['Revisions'],
      summary: 'Update a revision',
      description:
        'Update the details of a revision. Currently only the name of the revision can be changed, which is used to label significant versions of a document.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the revision.' }),
        name: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the revision, or `null` to remove an existing name.' }),
      }),
    )
    .output(z.object({ data: RevisionSchema.exactOptional() })),
  postRevisionsDelete: oc
    .route({
      method: 'POST',
      path: '/revisions.delete',
      tags: ['Revisions'],
      summary: 'Delete a revision',
      description:
        'Delete a specific revision of a document. The latest revision of a document cannot be deleted.',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the revision.' }) }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postRevisionsExport: oc
    .route({
      method: 'POST',
      path: '/revisions.export',
      tags: ['Revisions'],
      summary: 'Export a revision',
      description:
        'Triggers an export of a single revision to a file. The endpoint returns a `FileOperation` that can be queried to track the progress of the export and get the url for the final file.',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the revision.' }) }))
    .output(
      z.object({
        data: z.object({ fileOperation: FileOperationSchema.exactOptional() }).exactOptional(),
      }),
    ),
  postSharesInfo: oc
    .route({
      method: 'POST',
      path: '/shares.info',
      tags: ['Shares'],
      summary: 'Retrieve a share object',
      description:
        'Retrieve the details of a share link by its unique identifier or by the associated document ID. Shares allow documents to be accessed publicly or by specific users.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
          })
          .exactOptional(),
        documentId: z
          .uuid()
          .meta({
            description:
              'Unique identifier for a document. One of id or documentId must be provided.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: ShareSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postSharesList: oc
    .route({
      method: 'POST',
      path: '/shares.list',
      tags: ['Shares'],
      summary: 'List all shares',
      description: 'List all share links in the workspace.',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          query: z
            .string()
            .meta({ description: 'Filter to shared documents matching a search query' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(ShareSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postSharesCreate: oc
    .route({
      method: 'POST',
      path: '/shares.create',
      tags: ['Shares'],
      summary: 'Create a share',
      description:
        'Creates a new share link that can be used by to access a document or collection. If you request multiple shares for the same resource with the same API key, the same share object will be returned. By default all shares are unpublished. Exactly one of `documentId` or `collectionId` must be provided.',
    })
    .input(z.xor([z.any(), z.any()]))
    .output(
      z.object({
        data: ShareSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postSharesUpdate: oc
    .route({
      method: 'POST',
      path: '/shares.update',
      tags: ['Shares'],
      summary: 'Update a share',
      description:
        "Allows changing an existing share's published status, which removes authentication and makes it available to anyone with the link.",
    })
    .input(
      z.object({
        id: z.uuid(),
        published: z.boolean(),
        title: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description:
              'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
          })
          .exactOptional(),
        iconUrl: z
          .url()
          .max(4096)
          .nullable()
          .meta({
            description:
              'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
          })
          .exactOptional(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: ShareSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postSharesRevoke: oc
    .route({
      method: 'POST',
      path: '/shares.revoke',
      tags: ['Shares'],
      summary: 'Revoke a share',
      description:
        'Makes the share link inactive so that it can no longer be used to access the document.',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postStarsCreate: oc
    .route({
      method: 'POST',
      path: '/stars.create',
      tags: ['Stars'],
      summary: 'Create a star',
      description:
        'Stars a document or collection so it appears in the users sidebar. One of either `documentId` or `collectionId` must be provided.',
    })
    .input(
      z.object({
        documentId: z
          .string()
          .meta({
            description:
              'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
          })
          .exactOptional(),
        collectionId: z.uuid().exactOptional(),
        index: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: StarSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postStarsList: oc
    .route({
      method: 'POST',
      path: '/stars.list',
      tags: ['Stars'],
      summary: 'List all stars',
      description:
        'List all starred documents for the authenticated user. Stars allow users to bookmark important documents for quick access in the sidebar.',
    })
    .input(PaginationSchema)
    .output(
      z.object({
        data: z
          .object({
            stars: z.array(StarSchema).exactOptional(),
            documents: z.array(DocumentSchema).exactOptional(),
          })
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postStarsUpdate: oc
    .route({
      method: 'POST',
      path: '/stars.update',
      tags: ['Stars'],
      summary: 'Update a stars order in the sidebar',
      description:
        'Update the position of a starred document in the sidebar. The index parameter determines the display order relative to other starred documents.',
    })
    .input(z.object({ id: z.uuid(), index: z.string() }))
    .output(
      z.object({
        data: StarSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postStarsDelete: oc
    .route({
      method: 'POST',
      path: '/stars.delete',
      tags: ['Stars'],
      summary: 'Delete a star',
      description:
        "Remove a star from a document, removing it from the user's starred documents list in the sidebar.",
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postSubscriptionsList: oc
    .route({
      method: 'POST',
      path: '/subscriptions.list',
      tags: ['Subscriptions'],
      summary: 'List subscriptions',
      description:
        "List the authenticated user's subscriptions for a given document or collection.",
    })
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          event: z
            .literal('documents')
            .meta({ description: 'The type of event that is subscribed to.' }),
          documentId: z
            .string()
            .meta({
              description:
                'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
            })
            .exactOptional(),
          collectionId: z
            .uuid()
            .meta({
              description:
                'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(SubscriptionSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postSubscriptionsInfo: oc
    .route({
      method: 'POST',
      path: '/subscriptions.info',
      tags: ['Subscriptions'],
      summary: 'Retrieve a subscription',
      description:
        "Retrieve the authenticated user's subscription for a specific document or collection, if one exists.",
    })
    .input(
      z.object({
        event: z
          .literal('documents')
          .meta({ description: 'The type of event that is subscribed to.' }),
        documentId: z
          .string()
          .meta({
            description:
              'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          })
          .exactOptional(),
        collectionId: z
          .uuid()
          .meta({
            description:
              'The subscribed collection. Provide exactly one of documentId or collectionId.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: SubscriptionSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postSubscriptionsCreate: oc
    .route({
      method: 'POST',
      path: '/subscriptions.create',
      tags: ['Subscriptions'],
      summary: 'Create a subscription',
      description:
        'Subscribe the authenticated user to a document or collection so that they receive notifications when it changes. Provide exactly one of `documentId` or `collectionId`.',
    })
    .input(
      z.object({
        event: z.literal('documents').meta({ description: 'The type of event to subscribe to.' }),
        documentId: z
          .string()
          .meta({
            description:
              'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          })
          .exactOptional(),
        collectionId: z
          .uuid()
          .meta({
            description:
              'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: SubscriptionSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postSubscriptionsDelete: oc
    .route({
      method: 'POST',
      path: '/subscriptions.delete',
      tags: ['Subscriptions'],
      summary: 'Delete a subscription',
      description:
        "Unsubscribe the authenticated user from a document or collection by the subscription's identifier.",
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the subscription.' }) }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postTemplatesCreate: oc
    .route({
      method: 'POST',
      path: '/templates.create',
      tags: ['Templates'],
      summary: 'Create a template',
      description:
        'Create a new template that can be used as a starting point for new documents. Templates can optionally be scoped to a specific collection.',
    })
    .input(
      z.object({
        id: z
          .uuid()
          .meta({ description: 'Optionally provide a specific UUID for the template.' })
          .exactOptional(),
        title: z
          .string()
          .max(255)
          .meta({ description: 'The title of the template. Required when publishing.' })
          .exactOptional(),
        data: z
          .object({})
          .meta({
            description:
              'The body of the template as a Prosemirror document. Required when publishing.',
          })
          .exactOptional(),
        icon: z
          .string()
          .nullable()
          .meta({ description: 'An emoji to use as the template icon.' })
          .exactOptional(),
        color: z
          .string()
          .regex(/^#[0-9A-Fa-f]{6}$/)
          .nullable()
          .meta({ description: 'The color of the template icon in hex format.' })
          .exactOptional(),
        collectionId: z
          .uuid()
          .meta({ description: 'Identifier for the collection to which the template belongs.' })
          .exactOptional(),
        publish: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: TemplateSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postTemplatesList: oc
    .route({
      method: 'POST',
      path: '/templates.list',
      tags: ['Templates'],
      summary: 'List all templates',
      description:
        'List all templates available to the current user. Optionally filter by collection. Templates not associated with a collection are workspace-wide.',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          collectionId: z
            .uuid()
            .meta({ description: 'Optionally filter to a specific collection' })
            .exactOptional(),
          query: z
            .string()
            .meta({ description: 'Search query to filter templates by title' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(TemplateSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postTemplatesInfo: oc
    .route({
      method: 'POST',
      path: '/templates.info',
      tags: ['Templates'],
      summary: 'Retrieve a template',
      description: 'Retrieve a template by its unique identifier.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
          }),
      }),
    )
    .output(
      z.object({
        data: TemplateSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postTemplatesUpdate: oc
    .route({
      method: 'POST',
      path: '/templates.update',
      tags: ['Templates'],
      summary: 'Update a template',
      description: 'Update an existing template by its unique identifier.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
          }),
        title: z.string().meta({ description: 'The title of the template.' }).exactOptional(),
        data: z
          .object({})
          .meta({ description: 'The body of the template as a Prosemirror document.' })
          .exactOptional(),
        icon: z
          .string()
          .nullable()
          .meta({ description: 'An emoji to use as the template icon.' })
          .exactOptional(),
        color: z
          .string()
          .regex(/^#[0-9A-Fa-f]{6}$/)
          .nullable()
          .meta({ description: 'The color of the template icon in hex format.' })
          .exactOptional(),
        fullWidth: z
          .boolean()
          .meta({ description: 'Whether the template should be displayed full width.' })
          .exactOptional(),
        collectionId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
          })
          .exactOptional(),
        publish: z
          .boolean()
          .meta({
            description:
              'Set to true to publish a draft template so it becomes available to other members.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: TemplateSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postTemplatesDelete: oc
    .route({
      method: 'POST',
      path: '/templates.delete',
      tags: ['Templates'],
      summary: 'Delete a template',
      description:
        'Delete a template by its unique identifier. This will soft-delete the template, it can be restored later.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postTemplatesRestore: oc
    .route({
      method: 'POST',
      path: '/templates.restore',
      tags: ['Templates'],
      summary: 'Restore a template',
      description: 'Restore a previously deleted template by its unique identifier.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
          }),
      }),
    )
    .output(
      z.object({
        data: TemplateSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postTemplatesDuplicate: oc
    .route({
      method: 'POST',
      path: '/templates.duplicate',
      tags: ['Templates'],
      summary: 'Duplicate a template',
      description:
        'Create a copy of an existing template. Optionally override the title and target collection.',
    })
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
          }),
        title: z
          .string()
          .meta({ description: 'Override the title of the duplicated template.' })
          .exactOptional(),
        collectionId: z
          .uuid()
          .nullable()
          .meta({
            description:
              "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: TemplateSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postUserMembershipsList: oc
    .route({
      method: 'POST',
      path: '/userMemberships.list',
      tags: ['UserMemberships'],
      summary: 'List document memberships',
      description:
        'List the documents that have been shared directly with the authenticated user, along with the associated membership records.',
    })
    .input(PaginationSchema)
    .output(
      z.object({
        data: z
          .object({
            memberships: z.array(MembershipSchema).exactOptional(),
            documents: z.array(DocumentSchema).exactOptional(),
          })
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postUserMembershipsUpdate: oc
    .route({
      method: 'POST',
      path: '/userMemberships.update',
      tags: ['UserMemberships'],
      summary: 'Update a document membership',
      description:
        "Update the authenticated user's membership of a shared document, used to reorder documents in the sidebar.",
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the membership.' }),
        index: z
          .string()
          .meta({ description: 'The fractional index to move the document to in the sidebar.' }),
      }),
    )
    .output(
      z.object({
        data: MembershipSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postUsersInvite: oc
    .route({
      method: 'POST',
      path: '/users.invite',
      tags: ['Users'],
      summary: 'Invite users',
      description:
        'Send email invitations to one or more users to join the workspace. Invitations include a link to create an account and join the workspace.',
    })
    .input(
      z.object({
        invites: z.array(InviteSchema),
        suppressEmail: z
          .boolean()
          .meta({
            description:
              'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            sent: z.array(InviteSchema).exactOptional(),
            users: z.array(UserSchema).exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postUsersInfo: oc
    .route({
      method: 'POST',
      path: '/users.info',
      tags: ['Users'],
      summary: 'Retrieve a user',
      description:
        'Retrieve the details of a user by their unique identifier, including their name, email, avatar, and role within the workspace.',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }))
    .output(
      z.object({
        data: UserSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postUsersList: oc
    .route({
      method: 'POST',
      path: '/users.list',
      tags: ['Users'],
      summary: 'List all users',
      description: 'List and filter all the users in the workspace',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          query: z
            .string()
            .meta({ examples: ['jane'] })
            .exactOptional(),
          filters: z
            .array(UserFilterSchema)
            .meta({
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `emails`, `role` or `filter` parameters.',
            })
            .exactOptional(),
          emails: z
            .array(z.string())
            .meta({
              description:
                'Array of emails. Deprecated – prefer the `filters` parameter with an `email` field and the `in` operator.',
              examples: [['jane.crandall@mail.com', 'prudence.crandall@mail.com']],
              deprecated: true,
            })
            .exactOptional(),
          filter: z
            .enum(['all', 'invited', 'active', 'suspended'])
            .meta({
              description:
                'The status to filter by. Deprecated – prefer the `filters` parameter (for example filter on `suspendedAt` or `lastActiveAt`).',
              deprecated: true,
            })
            .exactOptional(),
          role: UserRoleSchema.meta({
            description:
              'The role to filter by. Deprecated – prefer the `filters` parameter with a `role` field.',
            deprecated: true,
          }).exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(UserSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postUsersUpdate: oc
    .route({
      method: 'POST',
      path: '/users.update',
      tags: ['Users'],
      summary: 'Update a user',
      description:
        'Update a users name or avatar. If no `id` is passed then the user associated with the authentication will be updated by default.',
    })
    .input(
      z.object({
        name: z.string().max(255).exactOptional(),
        language: z.string().exactOptional(),
        avatarUrl: z.url().exactOptional(),
        preferences: z
          .object({
            sidebarSectionOrder: z
              .array(z.enum(['starred', 'shared', 'collections']))
              .meta({
                description:
                  'The order in which the top-level sections appear in the sidebar of the app UI.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: UserSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postUsersUpdateRole: oc
    .route({
      method: 'POST',
      path: '/users.update_role',
      tags: ['Users'],
      summary: 'Change a users role',
      description: 'Change the role of a user, only available to admin authorization.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the user.' }),
        role: UserRoleSchema,
      }),
    )
    .output(
      z.object({
        data: UserSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postUsersSuspend: oc
    .route({
      method: 'POST',
      path: '/users.suspend',
      tags: ['Users'],
      summary: 'Suspend a user',
      description:
        'Suspending a user prevents the user from signing in. Users that are suspended are also not counted against billing totals in the hosted version.',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }))
    .output(
      z.object({
        data: UserSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postUsersActivate: oc
    .route({
      method: 'POST',
      path: '/users.activate',
      tags: ['Users'],
      summary: 'Activate a user',
      description:
        'Activating a previously suspended user allows them to signin again. Users that are activated will cause billing totals to be re-calculated in the hosted version.',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }))
    .output(
      z.object({
        data: UserSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    ),
  postUsersDelete: oc
    .route({
      method: 'POST',
      path: '/users.delete',
      tags: ['Users'],
      summary: 'Delete a user',
      description:
        'Deleting a user removes the object entirely. In almost every circumstance it is preferable to suspend a user, as a deleted user can be recreated by signing in with SSO again.',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postUsersResendInvite: oc
    .route({
      method: 'POST',
      path: '/users.resendInvite',
      tags: ['Users'],
      summary: 'Resend a user invite',
      description:
        'Resend the invitation email to a user who has been invited but has not yet signed in. Only applies to users in the invited state.',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Identifier for the invited user.' }) }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
  postUsersNotificationsSubscribe: oc
    .route({
      method: 'POST',
      path: '/users.notificationsSubscribe',
      tags: ['Users'],
      summary: 'Subscribe to a notification type',
      description:
        'Enable a specific type of notification for the authenticated user. This controls which events the user receives email and in-app notifications for.',
    })
    .input(
      z.object({
        eventType: z
          .enum([
            'documents.publish',
            'documents.update',
            'documents.add_user',
            'collections.add_user',
            'revisions.create',
            'collections.create',
            'comments.create',
            'comments.resolve',
            'reactions.create',
            'documents.mentioned',
            'comments.mentioned',
            'documents.group_mentioned',
            'comments.group_mentioned',
            'emails.invite_accepted',
            'emails.onboarding',
            'emails.features',
            'emails.export_completed',
            'access_requests.create',
          ])
          .meta({ description: 'The notification event type to subscribe to.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: UserSchema.exactOptional() })),
  postUsersNotificationsUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/users.notificationsUnsubscribe',
      tags: ['Users'],
      summary: 'Unsubscribe from a notification type',
      description: 'Disable a specific type of notification for the authenticated user.',
    })
    .input(
      z.object({
        eventType: z
          .enum([
            'documents.publish',
            'documents.update',
            'documents.add_user',
            'collections.add_user',
            'revisions.create',
            'collections.create',
            'comments.create',
            'comments.resolve',
            'reactions.create',
            'documents.mentioned',
            'comments.mentioned',
            'documents.group_mentioned',
            'comments.group_mentioned',
            'emails.invite_accepted',
            'emails.onboarding',
            'emails.features',
            'emails.export_completed',
            'access_requests.create',
          ])
          .meta({ description: 'The notification event type to unsubscribe from.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: UserSchema.exactOptional() })),
  postViewsList: oc
    .route({
      method: 'POST',
      path: '/views.list',
      tags: ['Views'],
      summary: 'List all views',
      description: 'List all users that have viewed a document and the overall view count.',
    })
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          documentId: z.uuid().meta({ description: 'The document ID to retrieve views for' }),
          includeSuspended: z
            .boolean()
            .default(false)
            .meta({ description: 'Whether to include views from suspended users' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(ViewSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postWebhookSubscriptionsList: oc
    .route({
      method: 'POST',
      path: '/webhookSubscriptions.list',
      tags: ['WebhookSubscriptions'],
      summary: 'List all webhook subscriptions',
      description:
        'List all webhook subscriptions for the workspace. Only workspace administrators can access this endpoint.',
    })
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          query: z
            .string()
            .meta({ description: 'Search query to filter webhook subscriptions by name.' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(WebhookSubscriptionSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    ),
  postWebhookSubscriptionsCreate: oc
    .route({
      method: 'POST',
      path: '/webhookSubscriptions.create',
      tags: ['WebhookSubscriptions'],
      summary: 'Create a webhook subscription',
      description:
        'Create a webhook subscription for the workspace. Only workspace administrators can access this endpoint.',
    })
    .input(
      z.object({
        name: z
          .string()
          .max(255)
          .meta({
            description: 'A descriptive name for the webhook subscription.',
            examples: ['Production webhook'],
          }),
        url: z
          .url()
          .max(1024)
          .meta({
            description:
              'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
            examples: ['https://example.com/webhooks/outline'],
          }),
        secret: z
          .string()
          .nullable()
          .meta({
            description: 'An optional secret used to sign webhook requests.',
            examples: ['ol_whs_1234567890abcdef'],
          })
          .exactOptional(),
        events: z
          .array(z.string())
          .meta({
            description:
              'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
            examples: [['documents.create', 'documents.update']],
          }),
      }),
    )
    .output(z.object({ data: WebhookSubscriptionSchema.exactOptional() })),
  postWebhookSubscriptionsUpdate: oc
    .route({
      method: 'POST',
      path: '/webhookSubscriptions.update',
      tags: ['WebhookSubscriptions'],
      summary: 'Update a webhook subscription',
      description:
        'Update an existing webhook subscription. Updating a disabled subscription enables it again. Only workspace administrators can access this endpoint.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the webhook subscription.' }),
        name: z
          .string()
          .max(255)
          .meta({
            description: 'A descriptive name for the webhook subscription.',
            examples: ['Production webhook'],
          }),
        url: z
          .url()
          .max(1024)
          .meta({
            description:
              'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
            examples: ['https://example.com/webhooks/outline'],
          }),
        secret: z
          .string()
          .nullable()
          .meta({
            description: 'An optional secret used to sign webhook requests.',
            examples: ['ol_whs_1234567890abcdef'],
          })
          .exactOptional(),
        events: z
          .array(z.string())
          .meta({
            description:
              'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
            examples: [['documents.create', 'documents.update']],
          }),
      }),
    )
    .output(z.object({ data: WebhookSubscriptionSchema.exactOptional() })),
  postWebhookSubscriptionsDelete: oc
    .route({
      method: 'POST',
      path: '/webhookSubscriptions.delete',
      tags: ['WebhookSubscriptions'],
      summary: 'Delete a webhook subscription',
      description:
        'Delete a webhook subscription. Only workspace administrators can access this endpoint.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the webhook subscription.' }),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
}

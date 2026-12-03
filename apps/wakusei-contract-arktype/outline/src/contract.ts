import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        documentId: type('string.uuid').describe(
          'Identifier for the document to request access to.',
        ),
      }),
    )
    .output(type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        'id?': type('string.uuid').describe('Unique identifier for the access request.'),
        'documentId?': type('string.uuid').describe(
          'Identifier for the document to find a pending request for the current user.',
        ),
      }),
    )
    .output(type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: type('string.uuid').describe('Unique identifier for the access request.'),
        'permission?': type("'read' | 'read_write' | 'admin'").describe(
          'The permission to grant the requesting user.',
        ),
      }),
    )
    .output(type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() })),
  postAccessRequestsDismiss: oc
    .route({
      method: 'POST',
      path: '/accessRequests.dismiss',
      tags: ['AccessRequests'],
      summary: 'Dismiss an access request',
      description:
        'Dismiss a pending access request without granting the requesting user access to the document.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the access request.') }))
    .output(type({ 'data?': AccessRequestSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('A name to identify the API key.'),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('An optional date and time when the key should expire.'),
        'scope?': type('string[]').describe(
          'An optional list of scopes to restrict which endpoints the key can access.',
        ),
      }),
    )
    .output(type({ 'data?': ApiKeySchema })),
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
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'userId?': type('string.uuid').describe(
            'Filter to keys belonging to this user (admin only).',
          ),
          'query?': type('string').describe('Filter to keys whose name matches this search term.'),
        }),
      ),
    )
    .output(
      type({
        'data?': type(ApiKeySchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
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
    .input(type({ id: type('string.uuid').describe('Unique identifier for the API key.') }))
    .output(type({ 'success?': 'boolean' })),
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
      type({
        name: type('string').describe('Name of the file attachment.'),
        'documentId?': type('string.uuid').describe(
          'Identifier for the associated document, if any.',
        ),
        contentType: type('string').describe('MIME type of the file attachment.'),
        size: type('number.integer >= 0').describe('Size of the file attachment in bytes.'),
      }),
    )
    .output(
      type({
        'data?': type({
          'maxUploadSize?': 'number',
          'mode?': type("'post' | 'put'").describe(
            'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
          ),
          'uploadUrl?': type('string.url').describe(
            'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
          ),
          'form?': type({}).describe(
            'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
          ),
          'url?': type('string.url').describe(
            'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
          ),
          'headers?': type({}).describe(
            'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
          ),
          'attachment?': AttachmentSchema,
        }),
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
    .input(type({ id: type('string.uuid').describe('Unique identifier for the attachment.') })),
  postAttachmentsDelete: oc
    .route({
      method: 'POST',
      path: '/attachments.delete',
      tags: ['Attachments'],
      summary: 'Delete an attachment',
      description:
        'Deleting an attachment is permanent. It will not delete references or links to the attachment that may exist in your documents.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the attachment.') }))
    .output(type({ 'success?': 'boolean' })),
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
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'documentId?': type('string.uuid').describe(
            'Filter to attachments associated with this document.',
          ),
          'userId?': type('string.uuid').describe('Filter to attachments uploaded by this user.'),
        }),
      ),
    )
    .output(
      type({
        'data?': type(AttachmentSchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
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
      type({
        url: type('string.url').describe('The remote URL to fetch the file from.'),
        'documentId?': type('string.uuid').describe(
          'Identifier for the associated document, if any.',
        ),
        'id?': type('string.uuid').describe(
          'An optional client-generated identifier for the attachment.',
        ),
      }),
    )
    .output(type({ 'data?': AttachmentSchema })),
  postAuthInfo: oc
    .route({
      method: 'POST',
      path: '/auth.info',
      tags: ['Auth'],
      summary: 'Retrieve auth',
      description: 'Retrieve authentication details for the current API key',
    })
    .output(type({ 'data?': AuthSchema })),
  postAuthConfig: oc
    .route({
      method: 'POST',
      path: '/auth.config',
      tags: ['Auth'],
      summary: 'Retrieve auth config',
      description: 'Retrieve authentication options',
    })
    .output(
      type({
        'data?': type({
          'name?': 'string',
          'hostname?': 'string',
          'services?': type(
            type({ 'id?': 'string', 'name?': 'string', 'authUrl?': 'string' }),
          ).array(),
        }),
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
    .input(type({}))
    .output(type({ 'success?': 'boolean' })),
  postCollectionsInfo: oc
    .route({
      method: 'POST',
      path: '/collections.info',
      tags: ['Collections'],
      summary: 'Retrieve a collection',
      description: 'Retrieve the details of a collection by its unique identifier.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the collection.') }))
    .output(type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() })),
  postCollectionsDocuments: oc
    .route({
      method: 'POST',
      path: '/collections.documents',
      tags: ['Collections'],
      summary: 'Retrieve a collections document structure',
      description:
        'Returns the document structure of a collection as a tree of navigation nodes, representing the hierarchy of documents within the collection.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the collection.') }))
    .output(type({ 'data?': type(NavigationNodeSchema).array() })),
  postCollectionsList: oc
    .route({
      method: 'POST',
      path: '/collections.list',
      tags: ['Collections'],
      summary: 'List all collections',
      description: 'List all collections that the authenticated user has access to.',
    })
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'filters?': type(CollectionFilterSchema)
            .array()
            .describe(
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
            ),
          'query?': type('string').describe(
            'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
          ),
          'statusFilter?': type(CollectionStatusSchema)
            .array()
            .describe(
              'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
            ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(CollectionSchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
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
      type({
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'description?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
          )
          .describe(
            'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
          ),
        'data?': type({}).describe(
          'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
        ),
        'permission?': PermissionSchema,
        'icon?': type('string').describe(
          'A string that represents an icon in the outline-icons package or an emoji',
        ),
        'color?': type('string').describe('A hex color code for the collection icon'),
        'sharing?': type('boolean').describe('Whether public sharing of documents is allowed'),
        'ownerIds?': type('string.uuid[]')
          .and(type('unknown[] <= 5'))
          .describe(
            'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection.',
          ),
      }),
    )
    .output(type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: type('string.uuid').describe('Unique identifier for the collection to duplicate.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            "An optional name for the new collection. If omitted, the original collection's name is reused.",
          ),
      }),
    )
    .output(type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: 'string.uuid',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'description?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
          )
          .describe(
            'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
          ),
        'data?': type({}).describe(
          'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
        ),
        'permission?': PermissionSchema,
        'icon?': type('string').describe(
          'A string that represents an icon in the outline-icons package or an emoji',
        ),
        'color?': type('string').describe('A hex color code for the collection icon'),
        'sharing?': type('boolean').describe('Whether public sharing of documents is allowed'),
        'deprecatedReason?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        )
          .or('null')
          .describe(
            'The reason the collection was archived. Can only be updated on an archived collection.',
          ),
        'ownerIds?': type('string.uuid[]')
          .and(type('unknown[] <= 5'))
          .describe(
            'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection. Replaces the existing set of owners.',
          ),
      }),
    )
    .output(type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() })),
  postCollectionsAddUser: oc
    .route({
      method: 'POST',
      path: '/collections.add_user',
      tags: ['Collections'],
      summary: 'Add a collection user',
      description: 'This method allows you to add a user membership to the specified collection.',
    })
    .input(
      type({
        id: type('string.uuid').describe('Identifier for the collection'),
        userId: type('string.uuid').describe('Identifier for the user to add to the collection'),
        'permission?': PermissionSchema,
        'owner?': type('boolean').describe(
          'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'users?': type(UserSchema).array(),
          'memberships?': type(MembershipSchema).array(),
        }),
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
      type({
        id: type('string.uuid').describe('Identifier for the collection'),
        userId: type('string.uuid').describe(
          'Identifier for the user to remove from the collection',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' })),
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
      type(PaginationSchema).and(
        type({
          id: type('string.uuid').describe('Identifier for the collection'),
          'query?': type('string').describe('Filter memberships by user names'),
          'permission?': PermissionSchema,
        }),
      ),
    )
    .output(
      type({
        'data?': type({
          'users?': type(UserSchema).array(),
          'memberships?': type(MembershipSchema).array(),
        }),
        'pagination?': PaginationSchema,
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
    .input(type({ id: 'string.uuid', groupId: 'string.uuid', 'permission?': PermissionSchema }))
    .output(
      type({
        'data?': type({
          'collectionGroupMemberships?': type(CollectionGroupMembershipSchema).array(),
        }),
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
      type({
        id: type('string.uuid').describe('Identifier for the collection'),
        groupId: 'string.uuid',
      }),
    )
    .output(type({ 'success?': 'boolean' })),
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
      type(PaginationSchema).and(
        type({
          id: type('string.uuid').describe('Identifier for the collection'),
          'query?': type('string').describe('Filter memberships by group names'),
          'permission?': PermissionSchema,
        }),
      ),
    )
    .output(
      type({
        'data?': type({
          'groups?': type(GroupSchema).array(),
          'collectionGroupMemberships?': type(CollectionGroupMembershipSchema).array(),
        }),
        'pagination?': PaginationSchema,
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
      type({
        id: 'string.uuid',
        'reason?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        )
          .or('null')
          .describe(
            'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
          ),
      }),
    )
    .output(type({ 'success?': 'boolean' })),
  postCollectionsExport: oc
    .route({
      method: 'POST',
      path: '/collections.export',
      tags: ['Collections'],
      summary: 'Export a collection',
      description:
        'Triggers a bulk export of the collection in markdown format and their attachments. If documents are nested then they will be nested in folders inside the zip file. The endpoint returns a `FileOperation` that can be queried to track the progress of the export and get the url for the final file.',
    })
    .input(type({ 'format?': "'outline-markdown' | 'json' | 'html' | 'okf'", id: 'string.uuid' }))
    .output(type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) })),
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
      type({
        'format?': "'outline-markdown' | 'json' | 'html' | 'okf'",
        'includeAttachments?': type('boolean').describe(
          'Whether to include attachments in the export.',
        ),
        'includePrivate?': type('boolean').describe(
          'Whether to include private collections in the export.',
        ),
      }),
    )
    .output(type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) })),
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
      type({
        id: type('string.uuid').describe('Unique identifier for the collection.'),
        'reason?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        )
          .or('null')
          .describe(
            'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
          ),
      }),
    )
    .output(type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() })),
  postCollectionsRestore: oc
    .route({
      method: 'POST',
      path: '/collections.restore',
      tags: ['Collections'],
      summary: 'Restore an archived collection',
      description:
        'Restore a previously archived collection, making it and the documents within it visible in the sidebar and search results once again.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the collection.') }))
    .output(type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: type('string.uuid').describe('Unique identifier for the collection.'),
        index: type('string').describe(
          'The fractional index to move the collection to, used for ordering in the sidebar.',
        ),
      }),
    )
    .output(
      type({
        'success?': 'boolean',
        'data?': type({
          'index?': type('string').describe('The fractional index the collection was moved to.'),
        }),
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
      type({
        attachmentId: type('string.uuid').describe(
          'Identifier for the attachment that contains the file to import.',
        ),
        'format?': type("'outline-markdown' | 'json'").describe(
          'The format of the file being imported.',
        ),
        'permission?': PermissionSchema,
      }),
    )
    .output(type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) })),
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
      type({
        'id?': 'string.uuid',
        documentId: 'string.uuid',
        'parentCommentId?': 'string.uuid',
        'data?': type({}).describe('The body of the comment.'),
        'text?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('The body of the comment in markdown.'),
        'anchorText?': type('string').describe(
          "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
        ),
        'anchorPrefix?': type('string').describe(
          'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
        ),
        'anchorSuffix?': type('string').describe(
          'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
        ),
      }),
    )
    .output(type({ 'data?': CommentSchema })),
  postCommentsInfo: oc
    .route({
      method: 'POST',
      path: '/comments.info',
      tags: ['Comments'],
      summary: 'Retrieve a comment',
      description: 'Retrieve a comment',
    })
    .input(
      type({
        id: 'string.uuid',
        'includeAnchorText?': type('boolean').describe(
          'Include the document text that the comment is anchored to, if any, in the response.',
        ),
      }),
    )
    .output(type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() })),
  postCommentsUpdate: oc
    .route({
      method: 'POST',
      path: '/comments.update',
      tags: ['Comments'],
      summary: 'Update a comment',
      description: 'Update a comment, either `data` or `text` is required.',
    })
    .input(
      type({
        id: 'string.uuid',
        'data?': type({}).describe('The body of the comment.'),
        'text?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('The body of the comment in markdown.'),
      }),
    )
    .output(type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() })),
  postCommentsDelete: oc
    .route({
      method: 'POST',
      path: '/comments.delete',
      tags: ['Comments'],
      summary: 'Delete a comment',
      description:
        'Deletes a comment. If the comment is a top-level comment, all its children will be deleted as well.',
    })
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'success?': 'boolean' })),
  postCommentsList: oc
    .route({
      method: 'POST',
      path: '/comments.list',
      tags: ['Comments'],
      summary: 'List all comments',
      description: 'This method will list all comments matching the given properties.',
    })
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'documentId?': type('string.uuid').describe('Filter to a specific document'),
          'collectionId?': type('string.uuid').describe('Filter to a specific collection'),
          'includeAnchorText?': type('boolean').describe(
            'Include the document text that the comment is anchored to, if any, in the response.',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(CommentSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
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
    .input(type({ id: type('string.uuid').describe('Unique identifier for the comment.') }))
    .output(type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() })),
  postCommentsUnresolve: oc
    .route({
      method: 'POST',
      path: '/comments.unresolve',
      tags: ['Comments'],
      summary: 'Unresolve a comment',
      description:
        'Mark a previously resolved comment thread as unresolved, making it visible on the document again.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the comment.') }))
    .output(type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() })),
  postCommentsAddReaction: oc
    .route({
      method: 'POST',
      path: '/comments.add_reaction',
      tags: ['Comments'],
      summary: 'Add a reaction to a comment',
      description: 'Add an emoji reaction to a comment on behalf of the authenticated user.',
    })
    .input(
      type({
        id: type('string.uuid').describe('Unique identifier for the comment.'),
        emoji: type('string').describe('A native emoji to react with, for example `😄`.'),
      }),
    )
    .output(type({ 'success?': 'boolean' })),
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
      type({
        id: type('string.uuid').describe('Unique identifier for the comment.'),
        emoji: type('string').describe('The native emoji reaction to remove, for example `😄`.'),
      }),
    )
    .output(type({ 'success?': 'boolean' })),
  postDataAttributesInfo: oc
    .route({
      method: 'POST',
      path: '/dataAttributes.info',
      tags: ['DataAttributes'],
      summary: 'Retrieve a data attribute',
      description: 'Retrieve a data attribute by its unique identifier.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the data attribute.') }))
    .output(type({ 'data?': DataAttributeSchema })),
  postDataAttributesList: oc
    .route({
      method: 'POST',
      path: '/dataAttributes.list',
      tags: ['DataAttributes'],
      summary: 'List all data attributes',
      description: 'List all data attributes.',
    })
    .input(type(PaginationSchema).and(SortingSchema))
    .output(type({ 'data?': type(DataAttributeSchema).array(), 'pagination?': PaginationSchema })),
  postDataAttributesCreate: oc
    .route({
      method: 'POST',
      path: '/dataAttributes.create',
      tags: ['DataAttributes'],
      summary: 'Create a data attribute',
      description: 'Create a new data attribute. Only admins can create data attributes.',
    })
    .input(
      type({
        name: type('string').describe('Name of the data attribute.'),
        'description?': type('string').describe('Description of the data attribute.'),
        dataType: DataAttributeDataTypeSchema,
        'options?': DataAttributeOptionsSchema,
        'pinned?': type('boolean').describe(
          'Whether the data attribute is pinned to the top of document.',
        ),
      }),
    )
    .output(type({ 'data?': DataAttributeSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: type('string.uuid').describe('Unique identifier for the data attribute.'),
        name: type('string').describe('Name of the data attribute.'),
        'description?': type('string').describe('Description of the data attribute.'),
        'options?': DataAttributeOptionsSchema,
        'pinned?': type('boolean').describe(
          'Whether the data attribute is pinned to the top of document.',
        ),
      }),
    )
    .output(type({ 'data?': DataAttributeSchema, 'policies?': type(PolicySchema).array() })),
  postDataAttributesDelete: oc
    .route({
      method: 'POST',
      path: '/dataAttributes.delete',
      tags: ['DataAttributes'],
      summary: 'Delete a data attribute',
      description: 'Delete a data attribute. Only admins can delete data attributes.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the data attribute.') }))
    .output(type({ 'success?': 'boolean' })),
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
      type({
        'id?': type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'shareId?': type('string.uuid').describe(
          'Unique identifier for a document share, a shareId may be used in place of a document UUID',
        ),
      }),
    )
    .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: type('string.uuid').describe('Unique identifier for the document.'),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Start of the insights window (inclusive). Defaults to 30 days ago.'),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('End of the insights window (inclusive). Defaults to today.'),
      }),
    )
    .output(type({ 'data?': type(DocumentInsightSchema).array() })),
  postDocumentsImport: oc
    .route({
      method: 'POST',
      path: '/documents.import',
      tags: ['Documents'],
      summary: 'Import a file as a document',
      description:
        'This method allows you to create a new document by importing an existing file. By default a document is set to the collection root. If you want to create a nested/child document, you should pass parentDocumentId to set the parent document.',
    })
    .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'paperSize?': type('string').describe('Paper size for PDF export (e.g., "A4", "Letter")'),
        'signedUrls?': type('number').describe(
          'How long signed URLs should remain valid for attachment links (in seconds)',
        ),
        'includeChildDocuments?': type('boolean').describe(
          'Whether to include child documents in the export. Using this option will always return a zip file.',
        ),
      }),
    )
    .output(
      type({ 'data?': type('string').describe('The document content in Markdown formatting') }),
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
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'filters?': type(DocumentFilterSchema)
            .array()
            .describe(
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
            ),
          'collectionId?': type('string.uuid').describe(
            'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
          ),
          'userId?': type('string.uuid').describe(
            'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
          ),
          'backlinkDocumentId?': 'string.uuid',
          'parentDocumentId?': type('string.uuid').describe(
            'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
          ),
          'statusFilter?': type("'draft' | 'archived' | 'published'")
            .array()
            .describe(
              'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
            ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(DocumentSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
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
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
      }),
    )
    .output(type({ 'data?': NavigationNodeSchema })),
  postDocumentsDrafts: oc
    .route({
      method: 'POST',
      path: '/documents.drafts',
      tags: ['Documents'],
      summary: 'List all draft documents',
      description: 'This method will list all draft documents belonging to the current user.',
    })
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'collectionId?': type('string.uuid').describe('A collection to search within'),
          'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
            'Any documents that have not been updated within the specified period will be filtered out',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(DocumentSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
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
      type(PaginationSchema).and(
        type({
          'sort?': type("'updatedAt' | 'createdAt'").describe(
            'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
          ),
          'direction?': "'ASC' | 'DESC'",
        }),
      ),
    )
    .output(
      type({
        'data?': type(DocumentSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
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
      type({
        'query?': 'string',
        'userId?': type('string.uuid').describe(
          'Any documents that have not been edited by the user identifier will be filtered out',
        ),
        'collectionId?': type('string.uuid').describe('A collection to search within'),
        'documentId?': type('string.uuid').describe('A document to search within'),
        'statusFilter?': type("'draft' | 'archived' | 'published'").describe(
          'Any documents that are not in the specified status will be filtered out',
        ),
        'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Any documents that have not been updated within the specified period will be filtered out',
        ),
      }),
    )
    .output(
      type({
        'documents?': type(DocumentSchema).array(),
        'policies?': type(PolicySchema).array(),
        'search?': SearchResultSchema,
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
      type(PaginationSchema).and(
        type({
          query: type('string').describe('Search query to match against document titles'),
          'filters?': type(DocumentFilterSchema)
            .array()
            .describe(
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
            ),
          'collectionId?': type('string.uuid').describe(
            'Filter to a specific collection. Deprecated – prefer the `filters` parameter.',
          ),
          'userId?': type('string.uuid').describe(
            'Filter results based on user. Deprecated – prefer the `filters` parameter.',
          ),
          'documentId?': type('string.uuid').describe(
            'Filter results based on content within a document and its children. Deprecated – prefer the `filters` parameter.',
          ),
          'statusFilter?': type("'draft' | 'archived' | 'published'")
            .array()
            .describe(
              'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
            ),
          'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
            'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
          ),
          'shareId?': type('string').describe(
            'Filter results for the collection or document referenced by the shareId',
          ),
          'sort?': type("'relevance' | 'createdAt' | 'updatedAt' | 'title'").describe(
            'Specifies the attributes by which search results will be sorted',
          ),
          'direction?': type("'ASC' | 'DESC'").describe(
            'Specifies the sort order with respect to sort field',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(DocumentSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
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
      type(PaginationSchema).and(
        type({
          'query?': 'string',
          'filters?': type(DocumentFilterSchema)
            .array()
            .describe(
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
            ),
          'userId?': type('string.uuid').describe(
            'Any documents that have not been edited by the user identifier will be filtered out. Deprecated – prefer the `filters` parameter.',
          ),
          'collectionId?': type('string.uuid').describe(
            'A collection to search within. Deprecated – prefer the `filters` parameter.',
          ),
          'documentId?': type('string.uuid').describe(
            'A document to search within. Deprecated – prefer the `filters` parameter.',
          ),
          'statusFilter?': type("'draft' | 'archived' | 'published'")
            .array()
            .describe(
              'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
            ),
          'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
            'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
          ),
          'shareId?': type('string').describe(
            'Filter results to the collection or document referenced by the shareId',
          ),
          'snippetMinWords?': type('number').describe(
            'Minimum number of words to show in search result snippets',
          ),
          'snippetMaxWords?': type('number').describe(
            'Maximum number of words to show in search result snippets',
          ),
          'sort?': type("'relevance' | 'createdAt' | 'updatedAt' | 'title'").describe(
            'Specifies the attributes by which search results will be sorted',
          ),
          'direction?': type("'ASC' | 'DESC'").describe(
            'Specifies the sort order with respect to sort field',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(
          type({
            'context?': type('string').describe(
              'A short snippet of context from the document that includes the search query.',
            ),
            'ranking?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The ranking used to order search results based on relevance.'),
            'document?': DocumentSchema,
          }),
        ).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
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
      type({
        'id?': type('string.uuid').describe('Optional identifier for the document'),
        'title?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'text?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 1536000 || ctx.mustBe('at most 1536000 characters'),
          )
          .describe('The body of the document in markdown'),
        'icon?': type('string').describe('Icon displayed alongside the document title'),
        'color?': type('string | null').describe('Color for the document icon (hex format)'),
        'collectionId?': type('string | null').describe(
          "Identifier for the collection. Required to publish unless parentDocumentId is provided. Pass the literal string `personal` to create the document in the authenticated user's personal collection.",
        ),
        'parentDocumentId?': type('string.uuid | null').describe(
          'Identifier for the parent document. Required to publish unless collectionId is provided',
        ),
        'templateId?': 'string.uuid',
        'publish?': type('boolean').describe(
          'Whether this document should be immediately published and made visible to other workspace members.',
        ),
        'fullWidth?': type('boolean').describe(
          'Whether the document should be displayed in full width',
        ),
        'preferences?': type(
          type({
            'headingPrefix?': type("'none' | 'numeric' | 'alphanumeric' | 'outline'").describe(
              "Numbering style applied to the document's headings when rendered.",
            ),
          }),
        )
          .or('null')
          .describe(
            'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
          ),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Optionally set the created date in the past'),
        'dataAttributes?': type(
          type({
            dataAttributeId: type('string.uuid').describe(
              'Unique identifier for the data attribute.',
            ),
            value: type('string | boolean | number').describe(
              'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
            ),
          }),
        )
          .array()
          .describe('Data attributes to be included on the document.'),
        'ownerIds?': type('string.uuid[]')
          .and(type('unknown[] <= 5'))
          .describe(
            'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access.',
          ),
      }),
    )
    .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() })),
  postDocumentsUpdate: oc
    .route({
      method: 'POST',
      path: '/documents.update',
      tags: ['Documents'],
      summary: 'Update a document',
      description: 'This method allows you to modify an already created document',
    })
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The title of the document.'),
        'text?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 1536000 || ctx.mustBe('at most 1536000 characters'),
          )
          .describe('The body of the document in markdown.'),
        'icon?': type('string | null').describe('Icon displayed alongside the document title'),
        'color?': type('string | null').describe('Color for the document icon (hex format)'),
        'fullWidth?': type('boolean').describe(
          'Whether the document should be displayed in full width',
        ),
        'preferences?': type(
          type({
            'headingPrefix?': type("'none' | 'numeric' | 'alphanumeric' | 'outline'").describe(
              "Numbering style applied to the document's headings when rendered.",
            ),
          }),
        )
          .or('null')
          .describe(
            'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
          ),
        'templateId?': type('string.uuid | null').describe(
          'Identifier for the template this document is based on',
        ),
        'collectionId?': type('string.uuid | null').describe(
          'Identifier for the collection to move the document to',
        ),
        'insightsEnabled?': type('boolean').describe(
          'Whether insights should be visible on the document',
        ),
        'editMode?': TextEditModeSchema,
        'findText?': type('string').describe(
          'The text to find within the document when using `patch` editMode. This text will be replaced with the value of `text`. Required when `editMode` is `patch`.',
        ),
        'publish?': type('boolean').describe(
          'Whether this document should be published and made visible to other workspace members, if a draft',
        ),
        'lastRevision?': type('number.integer >= 0').describe(
          "If set, the update is rejected with a 409 response when the document's current revision number does not match this value. Use this for optimistic concurrency control to avoid overwriting changes made since the client last loaded the document.",
        ),
        'dataAttributes?': type(
          type(
            type({
              dataAttributeId: type('string.uuid').describe(
                'Unique identifier for the data attribute.',
              ),
              value: type('string | boolean | number').describe(
                'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
              ),
            }),
          ).array(),
        )
          .or('null')
          .describe(
            'Data attributes to be updated. Attributes not included will be removed from the document.',
          ),
        'deprecatedReason?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        )
          .or('null')
          .describe(
            'The reason the document was archived or deleted. Can only be updated on an archived or deleted document.',
          ),
        'ownerIds?': type('string.uuid[]')
          .and(type('unknown[] <= 5'))
          .describe(
            'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access. Replaces the existing set of owners.',
          ),
      }),
    )
    .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: 'string.uuid',
        'collectionId?': type('string.uuid | null').describe(
          'Identifier for the collection where the template should be created',
        ),
        publish: type('boolean').describe('Whether the new template should be published'),
      }),
    )
    .output(type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'detach?': type('boolean').describe('Whether to detach the document from the collection'),
      }),
    )
    .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'collectionId?': 'string.uuid',
        'parentDocumentId?': 'string.uuid',
        'index?': type('number').describe('The position index in the collection structure'),
      }),
    )
    .output(
      type({
        'data?': type({
          'documents?': type(DocumentSchema).array(),
          'collections?': type(CollectionSchema).array(),
        }),
        'policies?': type(PolicySchema).array(),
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
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'reason?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        )
          .or('null')
          .describe(
            'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
          ),
      }),
    )
    .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'collectionId?': type('string.uuid').describe(
          'Identifier for the collection to restore the document to.',
        ),
        'revisionId?': type('string.uuid').describe('Identifier for the revision to restore to.'),
      }),
    )
    .output(type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'permanent?': type('boolean').describe(
          'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
        ),
        'reason?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        )
          .or('null')
          .describe(
            'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
          ),
      }),
    )
    .output(type({ 'success?': 'boolean' })),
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
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'query?': type('string').describe('If set, will filter the results by user name.'),
        'userId?': type('string.uuid').describe(
          'If set, will filter the results to a specific user.',
        ),
      }),
    )
    .output(
      type({
        'data?': type(UserSchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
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
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'query?': type('string').describe('If set, will filter the results by user name'),
        'permission?': PermissionSchema,
      }),
    )
    .output(
      type({
        'data?': type({
          'users?': type(UserSchema).array(),
          'memberships?': type(MembershipSchema).array(),
        }),
        'pagination?': PaginationSchema,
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
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        userId: 'string.uuid',
        'permission?': PermissionSchema,
        'owner?': type('boolean').describe(
          'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'users?': type(UserSchema).array(),
          'memberships?': type(MembershipSchema).array(),
        }),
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
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        userId: 'string.uuid',
      }),
    )
    .output(type({ 'success?': 'boolean' })),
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
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'collectionId?': type('string.uuid').describe(
            'Optionally filter to a specific collection',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(DocumentSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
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
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'filters?': type(DocumentsDeletedFilterSchema)
            .array()
            .describe(
              'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
            ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(DocumentSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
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
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('New title for the duplicated document'),
        'recursive?': type('boolean').describe('Whether child documents should also be duplicated'),
        'publish?': type('boolean').describe('Whether the new document should be published'),
        'collectionId?': type('string.uuid').describe(
          'Identifier for the collection the document should be copied to',
        ),
        'parentDocumentId?': type('string.uuid').describe(
          'Identifier for the parent document the document should be copied to',
        ),
      }),
    )
    .output(
      type({
        'data?': type({ 'documents?': type(DocumentSchema).array() }),
        'policies?': type(PolicySchema).array(),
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
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        groupId: 'string.uuid',
        'permission?': PermissionSchema,
      }),
    )
    .output(
      type({
        'data?': type({ 'groupMemberships?': type(CollectionGroupMembershipSchema).array() }),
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
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        groupId: 'string.uuid',
      }),
    )
    .output(type({ 'success?': 'boolean' })),
  postDocumentsGroupMemberships: oc
    .route({
      method: 'POST',
      path: '/documents.group_memberships',
      tags: ['Documents'],
      summary: 'List document group memberships',
      description: "This method allows you to list a document's group memberships.",
    })
    .input(
      type(PaginationSchema).and(
        type({
          id: type('string').describe(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
          'query?': type('string').describe('Filter memberships by group names'),
          'permission?': PermissionSchema,
        }),
      ),
    )
    .output(
      type({
        'data?': type({
          'groups?': type(GroupSchema).array(),
          'groupMemberships?': type(CollectionGroupMembershipSchema).array(),
        }),
        'pagination?': PaginationSchema,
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
    .output(type({ 'success?': 'boolean' })),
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
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'name?': type('string').describe(
            'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
          ),
          'actorId?': type('string.uuid').describe(
            'Filter to events performed by the selected user',
          ),
          'documentId?': type('string.uuid').describe(
            'Filter to events performed in the selected document',
          ),
          'collectionId?': type('string.uuid').describe(
            'Filter to events performed in the selected collection',
          ),
          'auditLog?': type('boolean').describe(
            'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
          ),
        }),
      ),
    )
    .output(type({ 'data?': type(EventSchema).array(), 'pagination?': PaginationSchema })),
  postFileOperationsInfo: oc
    .route({
      method: 'POST',
      path: '/fileOperations.info',
      tags: ['FileOperations'],
      summary: 'Retrieve a file operation',
      description:
        'Retrieve the details and current status of a file operation by its unique identifier. File operations represent long-running import or export tasks.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the file operation.') }))
    .output(type({ 'data?': FileOperationSchema })),
  postFileOperationsDelete: oc
    .route({
      method: 'POST',
      path: '/fileOperations.delete',
      tags: ['FileOperations'],
      summary: 'Delete a file operation',
      description:
        'Delete a file operation and its associated files. This is useful for cleaning up completed or failed import/export operations.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the file operation.') }))
    .output(type({ 'success?': 'boolean' })),
  postFileOperationsRedirect: oc
    .route({
      method: 'POST',
      path: '/fileOperations.redirect',
      tags: ['FileOperations'],
      summary: 'Retrieve the file',
      description:
        'Load the resulting file from where it is stored based on the id. A temporary, signed url with embedded credentials is generated on demand.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the file operation.') })),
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
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({ type: type("'export' | 'import'").describe('The type of fileOperation') }),
      ),
    )
    .output(type({ 'data?': type(FileOperationSchema).array(), 'pagination?': PaginationSchema })),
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
      type(PaginationSchema).and(
        type({
          'groupId?': type('string.uuid').describe('Filter to memberships for a specific group.'),
        }),
      ),
    )
    .output(
      type({
        'data?': type({
          'groupMemberships?': type(GroupMembershipSchema).array(),
          'groups?': type(GroupSchema).array(),
          'documents?': type(DocumentSchema).array(),
        }),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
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
    .input(type({ id: type('string.uuid').describe('Unique identifier for the group.') }))
    .output(type({ 'data?': GroupSchema, 'policies?': type(PolicySchema).array() })),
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
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'userId?': type('string.uuid').describe('Filter to groups including a specific user'),
          'externalId?': type('string.uuid').describe('Filter to groups matching an external ID'),
          'query?': type('string.uuid').describe('Filter to groups matching a search query'),
        }),
      ),
    )
    .output(
      type({
        'data?': type({
          'groups?': type(GroupSchema).array(),
          'groupMemberships?': type(GroupMembershipSchema)
            .array()
            .describe(
              'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
            ),
        }),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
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
      type({
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        )
          .or('null')
          .describe('A short description of the group.'),
        'icon?': type('string | null').describe('An icon or emoji to use as the group icon.'),
        'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
          .or('null')
          .describe('The color of the group icon in hex format.'),
      }),
    )
    .output(type({ 'data?': GroupSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: 'string.uuid',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'icon?': type('string | null').describe('An icon or emoji to use as the group icon.'),
        'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
          .or('null')
          .describe('The color of the group icon in hex format.'),
      }),
    )
    .output(type({ 'data?': GroupSchema, 'policies?': type(PolicySchema).array() })),
  postGroupsDelete: oc
    .route({
      method: 'POST',
      path: '/groups.delete',
      tags: ['Groups'],
      summary: 'Delete a group',
      description:
        'Deleting a group will cause all of its members to lose access to any collections the group has previously been added to. This action can’t be undone so please be careful.',
    })
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'success?': 'boolean' })),
  postGroupsMemberships: oc
    .route({
      method: 'POST',
      path: '/groups.memberships',
      tags: ['Groups'],
      summary: 'List all group members',
      description: 'List and filter all the members in a group.',
    })
    .input(
      type(PaginationSchema).and(
        type({
          id: type('string').describe('Group id'),
          'query?': type('string').describe('Filter memberships by user names'),
        }),
      ),
    )
    .output(
      type({
        'data?': type({
          'users?': type(UserSchema).array(),
          'groupMemberships?': type(GroupMembershipSchema).array(),
        }),
        'pagination?': PaginationSchema,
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
      type({
        id: type('string.uuid').describe('Identifier for the group'),
        userId: type('string.uuid').describe('Identifier for the user to add to the group'),
        'permission?': type("'member' | 'admin'").describe(
          "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'users?': type(UserSchema).array(),
          'groups?': type(GroupSchema).array(),
          'groupMemberships?': type(GroupMembershipSchema).array(),
        }),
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
      type({
        id: type('string.uuid').describe('Identifier for the group'),
        userId: type('string.uuid').describe('Identifier for the user to remove from the group'),
      }),
    )
    .output(type({ 'data?': type({ 'groups?': type(GroupSchema).array() }) })),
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
      type({
        id: type('string.uuid').describe('Identifier for the group'),
        userId: type('string.uuid').describe(
          'Identifier for the user whose membership should be updated',
        ),
        permission: type("'member' | 'admin'").describe(
          'The permission the user should have within the group',
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'users?': type(UserSchema).array(),
          'groups?': type(GroupSchema).array(),
          'groupMemberships?': type(GroupMembershipSchema).array(),
        }),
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
      type(PaginationSchema).and(
        type({
          'eventType?': type('string').describe(
            'Filter to notifications of a specific event type.',
          ),
          'archived?': type('boolean').describe(
            'When true, only archived notifications are returned.',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(NotificationSchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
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
      type({
        id: type('string.uuid').describe('Unique identifier for the notification.'),
        'viewedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The date and time the notification was viewed, or `null` to mark it unviewed.',
          ),
        'archivedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time the notification was archived, or `null` to unarchive it.'),
      }),
    )
    .output(type({ 'data?': NotificationSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        'viewedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The date and time to mark notifications viewed, or `null` to mark them unviewed.',
          ),
        'archivedAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time to archive notifications, or `null` to unarchive them.'),
      }),
    )
    .output(type({ 'success?': 'boolean' })),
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
      type({
        'data?': type(OAuthAuthenticationSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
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
    .input(type({ oauthClientId: 'string.uuid', 'scope?': 'string[]' }))
    .output(type({ 'success?': 'boolean' })),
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
      type({
        'id?': type('string.uuid').describe('Unique identifier for the OAuth client.'),
        'clientId?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
          ),
      }),
    )
    .output(type({ 'data?': OAuthClientSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        'data?': type(OAuthClientSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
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
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Name of the OAuth client.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('A short description of this OAuth client.'),
        'developerName?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the developer who created this OAuth client.'),
        'developerUrl?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The URL of the developer who created this OAuth client.'),
        'avatarUrl?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A URL pointing to an image representing the OAuth client.'),
        redirectUris: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .array()
          .describe(
            'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
          ),
        'published?': type('boolean').describe(
          'Whether the OAuth client is available to other workspaces.',
        ),
      }),
    )
    .output(type({ 'data?': OAuthClientSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: type('string.uuid').describe('Unique identifier for the OAuth client.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Name of the OAuth client.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('A short description of this OAuth client.'),
        'developerName?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the developer who created this OAuth client.'),
        'developerUrl?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The URL of the developer who created this OAuth client.'),
        'avatarUrl?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A URL pointing to an image representing the OAuth client.'),
        'redirectUris?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .array()
          .describe(
            'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
          ),
        'published?': type('boolean').describe(
          'Whether the OAuth client is available to other workspaces.',
        ),
      }),
    )
    .output(type({ 'data?': OAuthClientSchema, 'policies?': type(PolicySchema).array() })),
  postOauthClientsRotateSecret: oc
    .route({
      method: 'POST',
      path: '/oauthClients.rotate_secret',
      tags: ['OAuthClients'],
      summary: 'Rotate the secret for an OAuth client',
      description:
        'Generate a new client secret for an OAuth client. The old secret will be invalidated immediately, so ensure your application is updated to use the new secret.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the OAuth client.') }))
    .output(type({ 'data?': OAuthClientSchema, 'policies?': type(PolicySchema).array() })),
  postOauthClientsDelete: oc
    .route({
      method: 'POST',
      path: '/oauthClients.delete',
      tags: ['OAuthClients'],
      summary: 'Delete an OAuth client',
      description:
        'Permanently delete an OAuth client and revoke all associated access tokens. This action cannot be undone.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the OAuth client.') }))
    .output(type({ 'success?': 'boolean' })),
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
      type({
        documentId: type('string').describe(
          'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
        ),
        'collectionId?': type('string.uuid | null').describe(
          'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
        ),
        'index?': type('string').describe(
          'An optional fractional index to control the position of the pin.',
        ),
      }),
    )
    .output(type({ 'data?': PinSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        documentId: type('string.uuid').describe('Identifier for the pinned document.'),
        'collectionId?': type('string.uuid | null').describe(
          'Identifier for the collection. Omit to retrieve the home screen pin.',
        ),
      }),
    )
    .output(type({ 'data?': PinSchema, 'policies?': type(PolicySchema).array() })),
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
      type(PaginationSchema).and(
        type({
          'collectionId?': type('string.uuid | null').describe(
            'The collection to list pins for. Omit to list home screen pins.',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(PinSchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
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
      type({
        id: type('string.uuid').describe('Unique identifier for the pin.'),
        index: type('string').describe('The fractional index to move the pin to.'),
      }),
    )
    .output(type({ 'data?': PinSchema, 'policies?': type(PolicySchema).array() })),
  postPinsDelete: oc
    .route({
      method: 'POST',
      path: '/pins.delete',
      tags: ['Pins'],
      summary: 'Delete a pin',
      description:
        'Remove a pin, un-pinning the document from its collection or the home screen. The document itself is not affected.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the pin.') }))
    .output(type({ 'success?': 'boolean' })),
  postReactionsList: oc
    .route({
      method: 'POST',
      path: '/reactions.list',
      tags: ['Reactions'],
      summary: 'List reactions',
      description: 'List the emoji reactions that have been added to a comment.',
    })
    .input(
      type(PaginationSchema).and(
        type({
          commentId: type('string.uuid').describe(
            'Identifier for the comment to list reactions for.',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(ReactionSchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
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
    .input(type({ id: type('string.uuid').describe('Unique identifier for the revision.') }))
    .output(type({ 'data?': RevisionDetailSchema })),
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
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'documentId?': type('string.uuid').describe('The document ID to retrieve revisions for'),
        }),
      ),
    )
    .output(type({ 'data?': type(RevisionSchema).array(), 'pagination?': PaginationSchema })),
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
      type({
        id: type('string.uuid').describe('Unique identifier for the revision.'),
        name: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the revision, or `null` to remove an existing name.'),
      }),
    )
    .output(type({ 'data?': RevisionSchema })),
  postRevisionsDelete: oc
    .route({
      method: 'POST',
      path: '/revisions.delete',
      tags: ['Revisions'],
      summary: 'Delete a revision',
      description:
        'Delete a specific revision of a document. The latest revision of a document cannot be deleted.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the revision.') }))
    .output(type({ 'success?': 'boolean' })),
  postRevisionsExport: oc
    .route({
      method: 'POST',
      path: '/revisions.export',
      tags: ['Revisions'],
      summary: 'Export a revision',
      description:
        'Triggers an export of a single revision to a file. The endpoint returns a `FileOperation` that can be queried to track the progress of the export and get the url for the final file.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the revision.') }))
    .output(type({ 'data?': type({ 'fileOperation?': FileOperationSchema }) })),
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
      type({
        'id?': type('string').describe(
          'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
        ),
        'documentId?': type('string.uuid').describe(
          'Unique identifier for a document. One of id or documentId must be provided.',
        ),
      }),
    )
    .output(type({ 'data?': ShareSchema, 'policies?': type(PolicySchema).array() })),
  postSharesList: oc
    .route({
      method: 'POST',
      path: '/shares.list',
      tags: ['Shares'],
      summary: 'List all shares',
      description: 'List all share links in the workspace.',
    })
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'query?': type('string').describe('Filter to shared documents matching a search query'),
        }),
      ),
    )
    .output(
      type({
        'data?': type(ShareSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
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
    .input(type('unknown | unknown'))
    .output(type({ 'data?': ShareSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: 'string.uuid',
        published: 'boolean',
        'title?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
          ),
        'iconUrl?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        )
          .or('null')
          .describe(
            'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
          ),
        'expiresAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
          ),
      }),
    )
    .output(type({ 'data?': ShareSchema, 'policies?': type(PolicySchema).array() })),
  postSharesRevoke: oc
    .route({
      method: 'POST',
      path: '/shares.revoke',
      tags: ['Shares'],
      summary: 'Revoke a share',
      description:
        'Makes the share link inactive so that it can no longer be used to access the document.',
    })
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'success?': 'boolean' })),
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
      type({
        'documentId?': type('string').describe(
          'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
        ),
        'collectionId?': 'string.uuid',
        'index?': 'string',
      }),
    )
    .output(type({ 'data?': StarSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        'data?': type({
          'stars?': type(StarSchema).array(),
          'documents?': type(DocumentSchema).array(),
        }),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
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
    .input(type({ id: 'string.uuid', index: 'string' }))
    .output(type({ 'data?': StarSchema, 'policies?': type(PolicySchema).array() })),
  postStarsDelete: oc
    .route({
      method: 'POST',
      path: '/stars.delete',
      tags: ['Stars'],
      summary: 'Delete a star',
      description:
        "Remove a star from a document, removing it from the user's starred documents list in the sidebar.",
    })
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'success?': 'boolean' })),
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
      type(PaginationSchema).and(
        type({
          event: type("'documents'").describe('The type of event that is subscribed to.'),
          'documentId?': type('string').describe(
            'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          ),
          'collectionId?': type('string.uuid').describe(
            'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(SubscriptionSchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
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
      type({
        event: type("'documents'").describe('The type of event that is subscribed to.'),
        'documentId?': type('string').describe(
          'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        ),
        'collectionId?': type('string.uuid').describe(
          'The subscribed collection. Provide exactly one of documentId or collectionId.',
        ),
      }),
    )
    .output(type({ 'data?': SubscriptionSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        event: type("'documents'").describe('The type of event to subscribe to.'),
        'documentId?': type('string').describe(
          'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        ),
        'collectionId?': type('string.uuid').describe(
          'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
        ),
      }),
    )
    .output(type({ 'data?': SubscriptionSchema, 'policies?': type(PolicySchema).array() })),
  postSubscriptionsDelete: oc
    .route({
      method: 'POST',
      path: '/subscriptions.delete',
      tags: ['Subscriptions'],
      summary: 'Delete a subscription',
      description:
        "Unsubscribe the authenticated user from a document or collection by the subscription's identifier.",
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the subscription.') }))
    .output(type({ 'success?': 'boolean' })),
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
      type({
        'id?': type('string.uuid').describe('Optionally provide a specific UUID for the template.'),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The title of the template. Required when publishing.'),
        'data?': type({}).describe(
          'The body of the template as a Prosemirror document. Required when publishing.',
        ),
        'icon?': type('string | null').describe('An emoji to use as the template icon.'),
        'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
          .or('null')
          .describe('The color of the template icon in hex format.'),
        'collectionId?': type('string.uuid').describe(
          'Identifier for the collection to which the template belongs.',
        ),
        'publish?': type('boolean').describe(
          'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
        ),
      }),
    )
    .output(type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() })),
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
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'collectionId?': type('string.uuid').describe(
            'Optionally filter to a specific collection',
          ),
          'query?': type('string').describe('Search query to filter templates by title'),
        }),
      ),
    )
    .output(
      type({
        'data?': type(TemplateSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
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
      type({
        id: type('string').describe(
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        ),
      }),
    )
    .output(type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() })),
  postTemplatesUpdate: oc
    .route({
      method: 'POST',
      path: '/templates.update',
      tags: ['Templates'],
      summary: 'Update a template',
      description: 'Update an existing template by its unique identifier.',
    })
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        ),
        'title?': type('string').describe('The title of the template.'),
        'data?': type({}).describe('The body of the template as a Prosemirror document.'),
        'icon?': type('string | null').describe('An emoji to use as the template icon.'),
        'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
          .or('null')
          .describe('The color of the template icon in hex format.'),
        'fullWidth?': type('boolean').describe(
          'Whether the template should be displayed full width.',
        ),
        'collectionId?': type('string.uuid | null').describe(
          'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
        ),
        'publish?': type('boolean').describe(
          'Set to true to publish a draft template so it becomes available to other members.',
        ),
      }),
    )
    .output(type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: type('string').describe(
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' })),
  postTemplatesRestore: oc
    .route({
      method: 'POST',
      path: '/templates.restore',
      tags: ['Templates'],
      summary: 'Restore a template',
      description: 'Restore a previously deleted template by its unique identifier.',
    })
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        ),
      }),
    )
    .output(type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        id: type('string').describe(
          'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
        ),
        'title?': type('string').describe('Override the title of the duplicated template.'),
        'collectionId?': type('string.uuid | null').describe(
          "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
        ),
      }),
    )
    .output(type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        'data?': type({
          'memberships?': type(MembershipSchema).array(),
          'documents?': type(DocumentSchema).array(),
        }),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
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
      type({
        id: type('string.uuid').describe('Unique identifier for the membership.'),
        index: type('string').describe(
          'The fractional index to move the document to in the sidebar.',
        ),
      }),
    )
    .output(type({ 'data?': MembershipSchema, 'policies?': type(PolicySchema).array() })),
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
      type({
        invites: type(InviteSchema).array(),
        'suppressEmail?': type('boolean').describe(
          'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
        ),
      }),
    )
    .output(
      type({
        'data?': type({ 'sent?': type(InviteSchema).array(), 'users?': type(UserSchema).array() }),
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
    .input(type({ id: type('string.uuid').describe('Unique identifier for the user.') }))
    .output(type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() })),
  postUsersList: oc
    .route({
      method: 'POST',
      path: '/users.list',
      tags: ['Users'],
      summary: 'List all users',
      description: 'List and filter all the users in the workspace',
    })
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'query?': 'string',
          'filters?': type(UserFilterSchema)
            .array()
            .describe(
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `emails`, `role` or `filter` parameters.',
            ),
          'emails?': type('string[]').describe(
            'Array of emails. Deprecated – prefer the `filters` parameter with an `email` field and the `in` operator.',
          ),
          'filter?': type("'all' | 'invited' | 'active' | 'suspended'").describe(
            'The status to filter by. Deprecated – prefer the `filters` parameter (for example filter on `suspendedAt` or `lastActiveAt`).',
          ),
          'role?': UserRoleSchema.describe(
            'The role to filter by. Deprecated – prefer the `filters` parameter with a `role` field.',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(UserSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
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
      type({
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'language?': 'string',
        'avatarUrl?': 'string.url',
        'preferences?': type({
          'sidebarSectionOrder?': type("'starred' | 'shared' | 'collections'")
            .array()
            .describe(
              'The order in which the top-level sections appear in the sidebar of the app UI.',
            ),
        }).describe(
          'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
        ),
      }),
    )
    .output(type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() })),
  postUsersUpdateRole: oc
    .route({
      method: 'POST',
      path: '/users.update_role',
      tags: ['Users'],
      summary: 'Change a users role',
      description: 'Change the role of a user, only available to admin authorization.',
    })
    .input(
      type({
        id: type('string.uuid').describe('Unique identifier for the user.'),
        role: UserRoleSchema,
      }),
    )
    .output(type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() })),
  postUsersSuspend: oc
    .route({
      method: 'POST',
      path: '/users.suspend',
      tags: ['Users'],
      summary: 'Suspend a user',
      description:
        'Suspending a user prevents the user from signing in. Users that are suspended are also not counted against billing totals in the hosted version.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the user.') }))
    .output(type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() })),
  postUsersActivate: oc
    .route({
      method: 'POST',
      path: '/users.activate',
      tags: ['Users'],
      summary: 'Activate a user',
      description:
        'Activating a previously suspended user allows them to signin again. Users that are activated will cause billing totals to be re-calculated in the hosted version.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the user.') }))
    .output(type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() })),
  postUsersDelete: oc
    .route({
      method: 'POST',
      path: '/users.delete',
      tags: ['Users'],
      summary: 'Delete a user',
      description:
        'Deleting a user removes the object entirely. In almost every circumstance it is preferable to suspend a user, as a deleted user can be recreated by signing in with SSO again.',
    })
    .input(type({ id: type('string.uuid').describe('Unique identifier for the user.') }))
    .output(type({ 'success?': 'boolean' })),
  postUsersResendInvite: oc
    .route({
      method: 'POST',
      path: '/users.resendInvite',
      tags: ['Users'],
      summary: 'Resend a user invite',
      description:
        'Resend the invitation email to a user who has been invited but has not yet signed in. Only applies to users in the invited state.',
    })
    .input(type({ id: type('string.uuid').describe('Identifier for the invited user.') }))
    .output(type({ 'success?': 'boolean' })),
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
      type({
        'eventType?': type
          .enumerated(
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
          )
          .describe('The notification event type to subscribe to.'),
      }),
    )
    .output(type({ 'data?': UserSchema })),
  postUsersNotificationsUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/users.notificationsUnsubscribe',
      tags: ['Users'],
      summary: 'Unsubscribe from a notification type',
      description: 'Disable a specific type of notification for the authenticated user.',
    })
    .input(
      type({
        'eventType?': type
          .enumerated(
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
          )
          .describe('The notification event type to unsubscribe from.'),
      }),
    )
    .output(type({ 'data?': UserSchema })),
  postViewsList: oc
    .route({
      method: 'POST',
      path: '/views.list',
      tags: ['Views'],
      summary: 'List all views',
      description: 'List all users that have viewed a document and the overall view count.',
    })
    .input(
      type(PaginationSchema).and(
        type({
          documentId: type('string.uuid').describe('The document ID to retrieve views for'),
          'includeSuspended?': type('boolean').describe(
            'Whether to include views from suspended users',
          ),
        }),
      ),
    )
    .output(type({ 'data?': type(ViewSchema).array(), 'pagination?': PaginationSchema })),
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
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'query?': type('string').describe(
            'Search query to filter webhook subscriptions by name.',
          ),
        }),
      ),
    )
    .output(
      type({ 'data?': type(WebhookSubscriptionSchema).array(), 'pagination?': PaginationSchema }),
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
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('A descriptive name for the webhook subscription.'),
        url: type('string.url')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
          ),
        'secret?': type('string | null').describe(
          'An optional secret used to sign webhook requests.',
        ),
        events: type('string[]').describe(
          'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
        ),
      }),
    )
    .output(type({ 'data?': WebhookSubscriptionSchema })),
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
      type({
        id: type('string.uuid').describe('Unique identifier for the webhook subscription.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('A descriptive name for the webhook subscription.'),
        url: type('string.url')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
          ),
        'secret?': type('string | null').describe(
          'An optional secret used to sign webhook requests.',
        ),
        events: type('string[]').describe(
          'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
        ),
      }),
    )
    .output(type({ 'data?': WebhookSubscriptionSchema })),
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
      type({ id: type('string.uuid').describe('Unique identifier for the webhook subscription.') }),
    )
    .output(type({ 'success?': 'boolean' })),
}

import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        documentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the document to request access to.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: AccessRequestSchema, policies: v.array(PolicySchema) }))),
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
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique identifier for the access request.'),
          ),
          documentId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Identifier for the document to find a pending request for the current user.',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: AccessRequestSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the access request.'),
        ),
        permission: v.pipe(
          v.optional(v.picklist(['read', 'read_write', 'admin']), 'read'),
          v.description('The permission to grant the requesting user.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: AccessRequestSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the access request.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: AccessRequestSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('A name to identify the API key.'),
        ),
        expiresAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('An optional date and time when the key should expire.'),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An optional list of scopes to restrict which endpoints the key can access.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ApiKeySchema }))),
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
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            userId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Filter to keys belonging to this user (admin only).'),
            ),
            query: v.pipe(
              v.string(),
              v.description('Filter to keys whose name matches this search term.'),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(ApiKeySchema),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the API key.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of the file attachment.'),
          v.metadata({ examples: ['image.png'] }),
        ),
        documentId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier for the associated document, if any.'),
          ),
        ),
        contentType: v.pipe(
          v.string(),
          v.description('MIME type of the file attachment.'),
          v.metadata({ examples: ['image/png'] }),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Size of the file attachment in bytes.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              maxUploadSize: v.number(),
              mode: v.pipe(
                v.picklist(['post', 'put']),
                v.description(
                  'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
                ),
              ),
              uploadUrl: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description(
                  'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
                ),
              ),
              form: v.pipe(
                v.object({}),
                v.description(
                  'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
                ),
              ),
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description(
                  'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
                ),
              ),
              headers: v.pipe(
                v.object({}),
                v.description(
                  'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
                ),
              ),
              attachment: AttachmentSchema,
            }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the attachment.'),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the attachment.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            documentId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Filter to attachments associated with this document.'),
            ),
            userId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Filter to attachments uploaded by this user.'),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(AttachmentSchema),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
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
      v.object({
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The remote URL to fetch the file from.'),
        ),
        documentId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier for the associated document, if any.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('An optional client-generated identifier for the attachment.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: AttachmentSchema }))),
  postAuthInfo: oc
    .route({
      method: 'POST',
      path: '/auth.info',
      tags: ['Auth'],
      summary: 'Retrieve auth',
      description: 'Retrieve authentication details for the current API key',
    })
    .output(v.partial(v.object({ data: AuthSchema }))),
  postAuthConfig: oc
    .route({
      method: 'POST',
      path: '/auth.config',
      tags: ['Auth'],
      summary: 'Retrieve auth config',
      description: 'Retrieve authentication options',
    })
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              name: v.pipe(v.string(), v.metadata({ examples: ['Acme Inc'] })),
              hostname: v.pipe(v.string(), v.metadata({ examples: ['acme-inc.getoutline.com'] })),
              services: v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.metadata({ examples: ['slack'] })),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Slack'] })),
                    authUrl: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['https://acme-inc.getoutline.com/auth/slack'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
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
    .input(v.object({}))
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the collection.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the collection.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.pipe(v.array(NavigationNodeSchema), v.metadata({ examples: [[]] })) }),
      ),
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
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            filters: v.pipe(
              v.array(CollectionFilterSchema),
              v.description(
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
              ),
            ),
            query: v.pipe(
              v.string(),
              v.description(
                'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
            statusFilter: v.pipe(
              v.array(CollectionStatusSchema),
              v.description(
                'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(CollectionSchema),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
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
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.metadata({ examples: ['Human Resources'] }),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100000)),
            v.description(
              'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
            ),
            v.metadata({
              examples: ['HR documentation is confidential and should be handled with care.'],
            }),
          ),
        ),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
            ),
          ),
        ),
        permission: v.optional(PermissionSchema),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string that represents an icon in the outline-icons package or an emoji',
            ),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('A hex color code for the collection icon'),
            v.metadata({ examples: ['#123123'] }),
          ),
        ),
        sharing: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether public sharing of documents is allowed'),
            v.metadata({ examples: [false] }),
          ),
        ),
        ownerIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.maxLength(5),
            ),
            v.description(
              'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the collection to duplicate.'),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              "An optional name for the new collection. If omitted, the original collection's name is reused.",
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.metadata({ examples: ['Human Resources'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100000)),
            v.description(
              'A brief description of the collection, markdown supported. Only one of `description` or `data` may be provided.',
            ),
            v.metadata({
              examples: ['HR documentation is confidential and should be handled with care.'],
            }),
          ),
        ),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The collection description as a rich-text ProseMirror JSON document. Only one of `description` or `data` may be provided.',
            ),
          ),
        ),
        permission: v.optional(PermissionSchema),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string that represents an icon in the outline-icons package or an emoji',
            ),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('A hex color code for the collection icon'),
            v.metadata({ examples: ['#123123'] }),
          ),
        ),
        sharing: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether public sharing of documents is allowed'),
            v.metadata({ examples: [false] }),
          ),
        ),
        deprecatedReason: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
            v.description(
              'The reason the collection was archived. Can only be updated on an archived collection.',
            ),
          ),
        ),
        ownerIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.maxLength(5),
            ),
            v.description(
              'Identifiers of up to 5 users who own the collection. Owners are responsible for the collection and can manage its access, and also own every document in the collection. Replaces the existing set of owners.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) }))),
  postCollectionsAddUser: oc
    .route({
      method: 'POST',
      path: '/collections.add_user',
      tags: ['Collections'],
      summary: 'Add a collection user',
      description: 'This method allows you to add a user membership to the specified collection.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the collection'),
        ),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the user to add to the collection'),
        ),
        permission: v.optional(PermissionSchema),
        owner: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({ users: v.array(UserSchema), memberships: v.array(MembershipSchema) }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the collection'),
        ),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the user to remove from the collection'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.intersect([
        PaginationSchema,
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier for the collection'),
          ),
          query: v.optional(
            v.pipe(
              v.string(),
              v.description('Filter memberships by user names'),
              v.metadata({ examples: ['jenny'] }),
            ),
          ),
          permission: v.optional(PermissionSchema),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({ users: v.array(UserSchema), memberships: v.array(MembershipSchema) }),
          ),
          pagination: PaginationSchema,
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        groupId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        permission: v.optional(PermissionSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({ collectionGroupMemberships: v.array(CollectionGroupMembershipSchema) }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the collection'),
        ),
        groupId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.intersect([
        PaginationSchema,
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier for the collection'),
          ),
          query: v.optional(
            v.pipe(
              v.string(),
              v.description('Filter memberships by group names'),
              v.metadata({ examples: ['developers'] }),
            ),
          ),
          permission: v.optional(PermissionSchema),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              groups: v.array(GroupSchema),
              collectionGroupMemberships: v.array(CollectionGroupMembershipSchema),
            }),
          ),
          pagination: PaginationSchema,
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
            v.description(
              'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.object({
        format: v.optional(v.picklist(['outline-markdown', 'json', 'html', 'okf'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.partial(v.object({ fileOperation: FileOperationSchema })) })),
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
      v.object({
        format: v.optional(v.picklist(['outline-markdown', 'json', 'html', 'okf'])),
        includeAttachments: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to include attachments in the export.'),
        ),
        includePrivate: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to include private collections in the export.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.partial(v.object({ fileOperation: FileOperationSchema })) })),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the collection.'),
        ),
        reason: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
            v.description(
              'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the collection.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CollectionSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the collection.'),
        ),
        index: v.pipe(
          v.string(),
          v.description(
            'The fractional index to move the collection to, used for ordering in the sidebar.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.partial(
            v.object({
              index: v.pipe(
                v.string(),
                v.description('The fractional index the collection was moved to.'),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        attachmentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the attachment that contains the file to import.'),
        ),
        format: v.pipe(
          v.optional(v.picklist(['outline-markdown', 'json']), 'outline-markdown'),
          v.description('The format of the file being imported.'),
        ),
        permission: v.optional(PermissionSchema),
      }),
    )
    .output(
      v.partial(v.object({ data: v.partial(v.object({ fileOperation: FileOperationSchema })) })),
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
      v.object({
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        documentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        parentCommentId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        data: v.optional(v.pipe(v.object({}), v.description('The body of the comment.'))),
        text: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description('The body of the comment in markdown.'),
            v.metadata({ examples: ['Sounds great'] }),
          ),
        ),
        anchorText: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
            ),
          ),
        ),
        anchorPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
            ),
          ),
        ),
        anchorSuffix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CommentSchema }))),
  postCommentsInfo: oc
    .route({
      method: 'POST',
      path: '/comments.info',
      tags: ['Comments'],
      summary: 'Retrieve a comment',
      description: 'Retrieve a comment',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        includeAnchorText: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Include the document text that the comment is anchored to, if any, in the response.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CommentSchema, policies: v.array(PolicySchema) }))),
  postCommentsUpdate: oc
    .route({
      method: 'POST',
      path: '/comments.update',
      tags: ['Comments'],
      summary: 'Update a comment',
      description: 'Update a comment, either `data` or `text` is required.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        data: v.optional(v.pipe(v.object({}), v.description('The body of the comment.'))),
        text: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description('The body of the comment in markdown.'),
            v.metadata({ examples: ['Sounds great'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CommentSchema, policies: v.array(PolicySchema) }))),
  postCommentsDelete: oc
    .route({
      method: 'POST',
      path: '/comments.delete',
      tags: ['Comments'],
      summary: 'Delete a comment',
      description:
        'Deletes a comment. If the comment is a top-level comment, all its children will be deleted as well.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            documentId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Filter to a specific document'),
            ),
            collectionId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Filter to a specific collection'),
            ),
            includeAnchorText: v.pipe(
              v.boolean(),
              v.description(
                'Include the document text that the comment is anchored to, if any, in the response.',
              ),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(CommentSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the comment.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CommentSchema, policies: v.array(PolicySchema) }))),
  postCommentsUnresolve: oc
    .route({
      method: 'POST',
      path: '/comments.unresolve',
      tags: ['Comments'],
      summary: 'Unresolve a comment',
      description:
        'Mark a previously resolved comment thread as unresolved, making it visible on the document again.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the comment.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CommentSchema, policies: v.array(PolicySchema) }))),
  postCommentsAddReaction: oc
    .route({
      method: 'POST',
      path: '/comments.add_reaction',
      tags: ['Comments'],
      summary: 'Add a reaction to a comment',
      description: 'Add an emoji reaction to a comment on behalf of the authenticated user.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the comment.'),
        ),
        emoji: v.pipe(v.string(), v.description('A native emoji to react with, for example `😄`.')),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the comment.'),
        ),
        emoji: v.pipe(
          v.string(),
          v.description('The native emoji reaction to remove, for example `😄`.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the data attribute.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DataAttributeSchema }))),
  postDataAttributesList: oc
    .route({
      method: 'POST',
      path: '/dataAttributes.list',
      tags: ['DataAttributes'],
      summary: 'List all data attributes',
      description: 'List all data attributes.',
    })
    .input(v.intersect([PaginationSchema, SortingSchema]))
    .output(
      v.partial(v.object({ data: v.array(DataAttributeSchema), pagination: PaginationSchema })),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of the data attribute.'),
          v.metadata({ examples: ['Status'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the data attribute.'),
            v.metadata({ examples: ['The current status of the document.'] }),
          ),
        ),
        dataType: DataAttributeDataTypeSchema,
        options: v.optional(DataAttributeOptionsSchema),
        pinned: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether the data attribute is pinned to the top of document.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DataAttributeSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the data attribute.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the data attribute.'),
          v.metadata({ examples: ['Status'] }),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the data attribute.')),
        ),
        options: v.optional(DataAttributeOptionsSchema),
        pinned: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the data attribute is pinned to the top of document.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DataAttributeSchema, policies: v.array(PolicySchema) }))),
  postDataAttributesDelete: oc
    .route({
      method: 'POST',
      path: '/dataAttributes.delete',
      tags: ['DataAttributes'],
      summary: 'Delete a data attribute',
      description: 'Delete a data attribute. Only admins can delete data attributes.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the data attribute.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            ),
          ),
          shareId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Unique identifier for a document share, a shareId may be used in place of a document UUID',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the document.'),
        ),
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Start of the insights window (inclusive). Defaults to 30 days ago.'),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('End of the insights window (inclusive). Defaults to today.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(DocumentInsightSchema) }))),
  postDocumentsImport: oc
    .route({
      method: 'POST',
      path: '/documents.import',
      tags: ['Documents'],
      summary: 'Import a file as a document',
      description:
        'This method allows you to create a new document by importing an existing file. By default a document is set to the collection root. If you want to create a nested/child document, you should pass parentDocumentId to set the parent document.',
    })
    .output(v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
        ),
        paperSize: v.optional(
          v.pipe(v.string(), v.description('Paper size for PDF export (e.g., "A4", "Letter")')),
        ),
        signedUrls: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'How long signed URLs should remain valid for attachment links (in seconds)',
            ),
          ),
        ),
        includeChildDocuments: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to include child documents in the export. Using this option will always return a zip file.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.pipe(v.string(), v.description('The document content in Markdown formatting')),
        }),
      ),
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
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            filters: v.pipe(
              v.array(DocumentFilterSchema),
              v.description(
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
              ),
            ),
            collectionId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
            userId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
            backlinkDocumentId: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            parentDocumentId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
            statusFilter: v.pipe(
              v.array(v.picklist(['draft', 'archived', 'published'])),
              v.description(
                'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(DocumentSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NavigationNodeSchema }))),
  postDocumentsDrafts: oc
    .route({
      method: 'POST',
      path: '/documents.drafts',
      tags: ['Documents'],
      summary: 'List all draft documents',
      description: 'This method will list all draft documents belonging to the current user.',
    })
    .input(
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            collectionId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('A collection to search within'),
            ),
            dateFilter: v.pipe(
              v.picklist(['day', 'week', 'month', 'year']),
              v.description(
                'Any documents that have not been updated within the specified period will be filtered out',
              ),
              v.metadata({ examples: ['month'] }),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(DocumentSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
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
      v.intersect([
        PaginationSchema,
        v.object({
          sort: v.pipe(
            v.optional(v.picklist(['updatedAt', 'createdAt']), 'updatedAt'),
            v.description(
              'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
            ),
          ),
          direction: v.pipe(
            v.optional(v.picklist(['ASC', 'DESC']), 'DESC'),
            v.metadata({ examples: ['DESC'] }),
          ),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(DocumentSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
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
      v.partial(
        v.object({
          query: v.pipe(v.string(), v.metadata({ examples: ['What is our holiday policy?'] })),
          userId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Any documents that have not been edited by the user identifier will be filtered out',
            ),
          ),
          collectionId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('A collection to search within'),
          ),
          documentId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('A document to search within'),
          ),
          statusFilter: v.pipe(
            v.picklist(['draft', 'archived', 'published']),
            v.description(
              'Any documents that are not in the specified status will be filtered out',
            ),
          ),
          dateFilter: v.pipe(
            v.picklist(['day', 'week', 'month', 'year']),
            v.description(
              'Any documents that have not been updated within the specified period will be filtered out',
            ),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          documents: v.array(DocumentSchema),
          policies: v.array(PolicySchema),
          search: SearchResultSchema,
        }),
      ),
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
      v.intersect([
        PaginationSchema,
        v.object({
          query: v.pipe(v.string(), v.description('Search query to match against document titles')),
          filters: v.optional(
            v.pipe(
              v.array(DocumentFilterSchema),
              v.description(
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
              ),
            ),
          ),
          collectionId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Filter to a specific collection. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          userId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Filter results based on user. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          documentId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Filter results based on content within a document and its children. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          statusFilter: v.optional(
            v.pipe(
              v.array(v.picklist(['draft', 'archived', 'published'])),
              v.description(
                'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          dateFilter: v.optional(
            v.pipe(
              v.picklist(['day', 'week', 'month', 'year']),
              v.description(
                'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          shareId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Filter results for the collection or document referenced by the shareId',
              ),
            ),
          ),
          sort: v.optional(
            v.pipe(
              v.picklist(['relevance', 'createdAt', 'updatedAt', 'title']),
              v.description('Specifies the attributes by which search results will be sorted'),
            ),
          ),
          direction: v.optional(
            v.pipe(
              v.picklist(['ASC', 'DESC']),
              v.description('Specifies the sort order with respect to sort field'),
            ),
          ),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(DocumentSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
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
      v.intersect([
        PaginationSchema,
        v.object({
          query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['hiring'] }))),
          filters: v.optional(
            v.pipe(
              v.array(DocumentFilterSchema),
              v.description(
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
              ),
            ),
          ),
          userId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Any documents that have not been edited by the user identifier will be filtered out. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          collectionId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'A collection to search within. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          documentId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'A document to search within. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          statusFilter: v.optional(
            v.pipe(
              v.array(v.picklist(['draft', 'archived', 'published'])),
              v.description(
                'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          dateFilter: v.optional(
            v.pipe(
              v.picklist(['day', 'week', 'month', 'year']),
              v.description(
                'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
              ),
              v.metadata({ examples: ['month'], deprecated: true }),
            ),
          ),
          shareId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Filter results to the collection or document referenced by the shareId',
              ),
            ),
          ),
          snippetMinWords: v.pipe(
            v.optional(v.number(), 20),
            v.description('Minimum number of words to show in search result snippets'),
          ),
          snippetMaxWords: v.pipe(
            v.optional(v.number(), 30),
            v.description('Maximum number of words to show in search result snippets'),
          ),
          sort: v.optional(
            v.pipe(
              v.picklist(['relevance', 'createdAt', 'updatedAt', 'title']),
              v.description('Specifies the attributes by which search results will be sorted'),
            ),
          ),
          direction: v.optional(
            v.pipe(
              v.picklist(['ASC', 'DESC']),
              v.description('Specifies the sort order with respect to sort field'),
            ),
          ),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                context: v.pipe(
                  v.string(),
                  v.description(
                    'A short snippet of context from the document that includes the search query.',
                  ),
                  v.metadata({ examples: ['At Acme Inc our hiring practices are inclusive'] }),
                ),
                ranking: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The ranking used to order search results based on relevance.'),
                  v.metadata({ examples: [1.1844109] }),
                ),
                document: DocumentSchema,
              }),
            ),
          ),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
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
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Optional identifier for the document'),
          ),
          title: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.metadata({ examples: ['Welcome to Acme Inc'] }),
          ),
          text: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1536000)),
            v.description('The body of the document in markdown'),
          ),
          icon: v.pipe(v.string(), v.description('Icon displayed alongside the document title')),
          color: v.pipe(
            v.nullable(v.string()),
            v.description('Color for the document icon (hex format)'),
          ),
          collectionId: v.pipe(
            v.nullable(v.string()),
            v.description(
              "Identifier for the collection. Required to publish unless parentDocumentId is provided. Pass the literal string `personal` to create the document in the authenticated user's personal collection.",
            ),
          ),
          parentDocumentId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Identifier for the parent document. Required to publish unless collectionId is provided',
            ),
          ),
          templateId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          publish: v.pipe(
            v.boolean(),
            v.description(
              'Whether this document should be immediately published and made visible to other workspace members.',
            ),
          ),
          fullWidth: v.pipe(
            v.boolean(),
            v.description('Whether the document should be displayed in full width'),
          ),
          preferences: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  headingPrefix: v.pipe(
                    v.picklist(['none', 'numeric', 'alphanumeric', 'outline']),
                    v.description(
                      "Numbering style applied to the document's headings when rendered.",
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
            ),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Optionally set the created date in the past'),
          ),
          dataAttributes: v.pipe(
            v.array(
              v.object({
                dataAttributeId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Unique identifier for the data attribute.'),
                ),
                value: v.pipe(
                  v.union([v.string(), v.boolean(), v.number()]),
                  v.description(
                    'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
                  ),
                  v.metadata({ examples: ['In Progress'] }),
                ),
              }),
            ),
            v.description('Data attributes to be included on the document.'),
          ),
          ownerIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.maxLength(5),
            ),
            v.description(
              'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access.',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) }))),
  postDocumentsUpdate: oc
    .route({
      method: 'POST',
      path: '/documents.update',
      tags: ['Documents'],
      summary: 'Update a document',
      description: 'This method allows you to modify an already created document',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
          v.metadata({ examples: ['hDYep1TPAM'] }),
        ),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The title of the document.'),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1536000)),
            v.description('The body of the document in markdown.'),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Icon displayed alongside the document title'),
          ),
        ),
        color: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Color for the document icon (hex format)')),
        ),
        fullWidth: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the document should be displayed in full width'),
          ),
        ),
        preferences: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  headingPrefix: v.pipe(
                    v.picklist(['none', 'numeric', 'alphanumeric', 'outline']),
                    v.description(
                      "Numbering style applied to the document's headings when rendered.",
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Document-level display preferences. Only the fields supplied are updated; existing values for other preferences are preserved. Pass `null` to clear all preferences.',
            ),
          ),
        ),
        templateId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Identifier for the template this document is based on'),
          ),
        ),
        collectionId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Identifier for the collection to move the document to'),
          ),
        ),
        insightsEnabled: v.optional(
          v.pipe(v.boolean(), v.description('Whether insights should be visible on the document')),
        ),
        editMode: v.optional(TextEditModeSchema),
        findText: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The text to find within the document when using `patch` editMode. This text will be replaced with the value of `text`. Required when `editMode` is `patch`.',
            ),
          ),
        ),
        publish: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this document should be published and made visible to other workspace members, if a draft',
            ),
          ),
        ),
        lastRevision: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              "If set, the update is rejected with a 409 response when the document's current revision number does not match this value. Use this for optimistic concurrency control to avoid overwriting changes made since the client last loaded the document.",
            ),
          ),
        ),
        dataAttributes: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.object({
                  dataAttributeId: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Unique identifier for the data attribute.'),
                  ),
                  value: v.pipe(
                    v.union([v.string(), v.boolean(), v.number()]),
                    v.description(
                      'The value of the data attribute. Can be a string, boolean, or number depending on the data attribute type.',
                    ),
                    v.metadata({ examples: ['In Progress'] }),
                  ),
                }),
              ),
            ),
            v.description(
              'Data attributes to be updated. Attributes not included will be removed from the document.',
            ),
          ),
        ),
        deprecatedReason: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
            v.description(
              'The reason the document was archived or deleted. Can only be updated on an archived or deleted document.',
            ),
          ),
        ),
        ownerIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.maxLength(5),
            ),
            v.description(
              'Identifiers of up to 5 users who own the document. Owners are responsible for the document and can manage its access. Replaces the existing set of owners.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        collectionId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Identifier for the collection where the template should be created'),
          ),
        ),
        publish: v.pipe(v.boolean(), v.description('Whether the new template should be published')),
      }),
    )
    .output(v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
          v.metadata({ examples: ['hDYep1TPAM'] }),
        ),
        detach: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to detach the document from the collection'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
          v.metadata({ examples: ['hDYep1TPAM'] }),
        ),
        collectionId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        parentDocumentId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        index: v.optional(
          v.pipe(v.number(), v.description('The position index in the collection structure')),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              documents: v.array(DocumentSchema),
              collections: v.array(CollectionSchema),
            }),
          ),
          policies: v.array(PolicySchema),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
          v.metadata({ examples: ['hDYep1TPAM'] }),
        ),
        reason: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
            v.description(
              'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
          v.metadata({ examples: ['hDYep1TPAM'] }),
        ),
        collectionId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier for the collection to restore the document to.'),
          ),
        ),
        revisionId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier for the revision to restore to.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
          v.metadata({ examples: ['hDYep1TPAM'] }),
        ),
        permanent: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
            v.description(
              'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
          v.metadata({ examples: ['hDYep1TPAM'] }),
        ),
        query: v.optional(
          v.pipe(v.string(), v.description('If set, will filter the results by user name.')),
        ),
        userId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('If set, will filter the results to a specific user.'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(UserSchema),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
          v.metadata({ examples: ['hDYep1TPAM'] }),
        ),
        query: v.optional(
          v.pipe(v.string(), v.description('If set, will filter the results by user name')),
        ),
        permission: v.optional(PermissionSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({ users: v.array(UserSchema), memberships: v.array(MembershipSchema) }),
          ),
          pagination: PaginationSchema,
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
        ),
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        permission: v.optional(PermissionSchema),
        owner: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the user is an owner of the document. Owners are responsible for the document and can manage its access. An owner must be granted the manage permission.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({ users: v.array(UserSchema), memberships: v.array(MembershipSchema) }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
        ),
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            collectionId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Optionally filter to a specific collection'),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(DocumentSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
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
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            filters: v.pipe(
              v.array(DocumentsDeletedFilterSchema),
              v.description(
                'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
              ),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(DocumentSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
        ),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('New title for the duplicated document'),
          ),
        ),
        recursive: v.optional(
          v.pipe(v.boolean(), v.description('Whether child documents should also be duplicated')),
        ),
        publish: v.optional(
          v.pipe(v.boolean(), v.description('Whether the new document should be published')),
        ),
        collectionId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier for the collection the document should be copied to'),
          ),
        ),
        parentDocumentId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier for the parent document the document should be copied to'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(v.object({ documents: v.array(DocumentSchema) })),
          policies: v.array(PolicySchema),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
        ),
        groupId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        permission: v.optional(PermissionSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(v.object({ groupMemberships: v.array(CollectionGroupMembershipSchema) })),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
        ),
        groupId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.intersect([
        PaginationSchema,
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            ),
          ),
          query: v.optional(v.pipe(v.string(), v.description('Filter memberships by group names'))),
          permission: v.optional(PermissionSchema),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              groups: v.array(GroupSchema),
              groupMemberships: v.array(CollectionGroupMembershipSchema),
            }),
          ),
          pagination: PaginationSchema,
        }),
      ),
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
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description(
                'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
              ),
            ),
            actorId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Filter to events performed by the selected user'),
            ),
            documentId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Filter to events performed in the selected document'),
            ),
            collectionId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Filter to events performed in the selected collection'),
            ),
            auditLog: v.pipe(
              v.boolean(),
              v.description(
                'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
              ),
            ),
          }),
        ),
      ]),
    )
    .output(v.partial(v.object({ data: v.array(EventSchema), pagination: PaginationSchema }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the file operation.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FileOperationSchema }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the file operation.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the file operation.'),
        ),
      }),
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
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.object({
          type: v.pipe(
            v.picklist(['export', 'import']),
            v.description('The type of fileOperation'),
            v.metadata({ examples: ['export'] }),
          ),
        }),
      ]),
    )
    .output(
      v.partial(v.object({ data: v.array(FileOperationSchema), pagination: PaginationSchema })),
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
      v.intersect([
        PaginationSchema,
        v.partial(
          v.object({
            groupId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Filter to memberships for a specific group.'),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              groupMemberships: v.array(GroupMembershipSchema),
              groups: v.array(GroupSchema),
              documents: v.array(DocumentSchema),
            }),
          ),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the group.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: GroupSchema, policies: v.array(PolicySchema) }))),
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
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            userId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Filter to groups including a specific user'),
            ),
            externalId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Filter to groups matching an external ID'),
            ),
            query: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Filter to groups matching a search query'),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              groups: v.array(GroupSchema),
              groupMemberships: v.pipe(
                v.array(GroupMembershipSchema),
                v.description(
                  'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
                ),
              ),
            }),
          ),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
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
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.metadata({ examples: ['Designers'] }),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
            v.description('A short description of the group.'),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An icon or emoji to use as the group icon.'),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
            v.description('The color of the group icon in hex format.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: GroupSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.metadata({ examples: ['Designers'] }),
        ),
        icon: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An icon or emoji to use as the group icon.'),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
            v.description('The color of the group icon in hex format.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: GroupSchema, policies: v.array(PolicySchema) }))),
  postGroupsDelete: oc
    .route({
      method: 'POST',
      path: '/groups.delete',
      tags: ['Groups'],
      summary: 'Delete a group',
      description:
        'Deleting a group will cause all of its members to lose access to any collections the group has previously been added to. This action can’t be undone so please be careful.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.intersect([
        PaginationSchema,
        v.object({
          id: v.pipe(
            v.string(),
            v.description('Group id'),
            v.metadata({ examples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'] }),
          ),
          query: v.optional(
            v.pipe(
              v.string(),
              v.description('Filter memberships by user names'),
              v.metadata({ examples: ['jenny'] }),
            ),
          ),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              users: v.array(UserSchema),
              groupMemberships: v.array(GroupMembershipSchema),
            }),
          ),
          pagination: PaginationSchema,
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the group'),
        ),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the user to add to the group'),
        ),
        permission: v.optional(
          v.pipe(
            v.picklist(['member', 'admin']),
            v.description(
              "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              users: v.array(UserSchema),
              groups: v.array(GroupSchema),
              groupMemberships: v.array(GroupMembershipSchema),
            }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the group'),
        ),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the user to remove from the group'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.partial(v.object({ groups: v.array(GroupSchema) })) }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the group'),
        ),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the user whose membership should be updated'),
        ),
        permission: v.pipe(
          v.picklist(['member', 'admin']),
          v.description('The permission the user should have within the group'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              users: v.array(UserSchema),
              groups: v.array(GroupSchema),
              groupMemberships: v.array(GroupMembershipSchema),
            }),
          ),
        }),
      ),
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
      v.intersect([
        PaginationSchema,
        v.partial(
          v.object({
            eventType: v.pipe(
              v.string(),
              v.description('Filter to notifications of a specific event type.'),
            ),
            archived: v.pipe(
              v.boolean(),
              v.description('When true, only archived notifications are returned.'),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(NotificationSchema),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the notification.'),
        ),
        viewedAt: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The date and time the notification was viewed, or `null` to mark it unviewed.',
            ),
          ),
        ),
        archivedAt: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The date and time the notification was archived, or `null` to unarchive it.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NotificationSchema, policies: v.array(PolicySchema) }))),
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
      v.partial(
        v.object({
          viewedAt: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The date and time to mark notifications viewed, or `null` to mark them unviewed.',
            ),
          ),
          archivedAt: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The date and time to archive notifications, or `null` to unarchive them.',
            ),
          ),
        }),
      ),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.partial(
        v.object({
          data: v.array(OAuthAuthenticationSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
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
    .input(
      v.object({
        oauthClientId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        scope: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique identifier for the OAuth client.'),
          ),
          clientId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description(
              "Public identifier for the OAuth client. This may also be the URL of a client ID metadata document, in which case the client's details are resolved from that document.",
            ),
            v.metadata({ examples: ['2bquf8avrpdv31par42a'] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: OAuthClientSchema, policies: v.array(PolicySchema) }))),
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
      v.partial(
        v.object({
          data: v.array(OAuthClientSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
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
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('Name of the OAuth client.'),
          v.metadata({ examples: ['My App'] }),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A short description of this OAuth client.'),
            v.metadata({ examples: ["Integrate Acme Inc's services into Outline."] }),
          ),
        ),
        developerName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The name of the developer who created this OAuth client.'),
            v.metadata({ examples: ['Acme Inc'] }),
          ),
        ),
        developerUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('The URL of the developer who created this OAuth client.'),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        avatarUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('A URL pointing to an image representing the OAuth client.'),
          ),
        ),
        redirectUris: v.pipe(
          v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
          v.description(
            'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
          ),
          v.metadata({
            examples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
          }),
        ),
        published: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the OAuth client is available to other workspaces.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: OAuthClientSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the OAuth client.'),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('Name of the OAuth client.'),
            v.metadata({ examples: ['My App'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A short description of this OAuth client.'),
            v.metadata({ examples: ["Integrate Acme Inc's services into Outline."] }),
          ),
        ),
        developerName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The name of the developer who created this OAuth client.'),
            v.metadata({ examples: ['Acme Inc'] }),
          ),
        ),
        developerUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('The URL of the developer who created this OAuth client.'),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        avatarUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('A URL pointing to an image representing the OAuth client.'),
          ),
        ),
        redirectUris: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description(
              'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
            ),
            v.metadata({
              examples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
            }),
          ),
        ),
        published: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the OAuth client is available to other workspaces.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: OAuthClientSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the OAuth client.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: OAuthClientSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the OAuth client.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.object({
        documentId: v.pipe(
          v.string(),
          v.description(
            'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
          ),
        ),
        collectionId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
            ),
          ),
        ),
        index: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional fractional index to control the position of the pin.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PinSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        documentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the pinned document.'),
        ),
        collectionId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Identifier for the collection. Omit to retrieve the home screen pin.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PinSchema, policies: v.array(PolicySchema) }))),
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
      v.intersect([
        PaginationSchema,
        v.partial(
          v.object({
            collectionId: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.description('The collection to list pins for. Omit to list home screen pins.'),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(PinSchema),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the pin.'),
        ),
        index: v.pipe(v.string(), v.description('The fractional index to move the pin to.')),
      }),
    )
    .output(v.partial(v.object({ data: PinSchema, policies: v.array(PolicySchema) }))),
  postPinsDelete: oc
    .route({
      method: 'POST',
      path: '/pins.delete',
      tags: ['Pins'],
      summary: 'Delete a pin',
      description:
        'Remove a pin, un-pinning the document from its collection or the home screen. The document itself is not affected.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the pin.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.intersect([
        PaginationSchema,
        v.object({
          commentId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier for the comment to list reactions for.'),
          ),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(ReactionSchema),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the revision.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RevisionDetailSchema }))),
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
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            documentId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The document ID to retrieve revisions for'),
            ),
          }),
        ),
      ]),
    )
    .output(v.partial(v.object({ data: v.array(RevisionSchema), pagination: PaginationSchema }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the revision.'),
        ),
        name: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description('The name of the revision, or `null` to remove an existing name.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RevisionSchema }))),
  postRevisionsDelete: oc
    .route({
      method: 'POST',
      path: '/revisions.delete',
      tags: ['Revisions'],
      summary: 'Delete a revision',
      description:
        'Delete a specific revision of a document. The latest revision of a document cannot be deleted.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the revision.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the revision.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.partial(v.object({ fileOperation: FileOperationSchema })) })),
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
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
            ),
          ),
          documentId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Unique identifier for a document. One of id or documentId must be provided.',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: ShareSchema, policies: v.array(PolicySchema) }))),
  postSharesList: oc
    .route({
      method: 'POST',
      path: '/shares.list',
      tags: ['Shares'],
      summary: 'List all shares',
      description: 'List all share links in the workspace.',
    })
    .input(
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            query: v.pipe(
              v.string(),
              v.description('Filter to shared documents matching a search query'),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(ShareSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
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
    .input(v.union([v.any(), v.any()]))
    .output(v.partial(v.object({ data: ShareSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        published: v.boolean(),
        title: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description(
              'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
            ),
          ),
        ),
        iconUrl: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(4096))),
            v.description(
              'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
            ),
          ),
        ),
        expiresAt: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ShareSchema, policies: v.array(PolicySchema) }))),
  postSharesRevoke: oc
    .route({
      method: 'POST',
      path: '/shares.revoke',
      tags: ['Shares'],
      summary: 'Revoke a share',
      description:
        'Makes the share link inactive so that it can no longer be used to access the document.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.partial(
        v.object({
          documentId: v.pipe(
            v.string(),
            v.description(
              'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
            ),
          ),
          collectionId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          index: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ data: StarSchema, policies: v.array(PolicySchema) }))),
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
      v.partial(
        v.object({
          data: v.partial(
            v.object({ stars: v.array(StarSchema), documents: v.array(DocumentSchema) }),
          ),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        index: v.string(),
      }),
    )
    .output(v.partial(v.object({ data: StarSchema, policies: v.array(PolicySchema) }))),
  postStarsDelete: oc
    .route({
      method: 'POST',
      path: '/stars.delete',
      tags: ['Stars'],
      summary: 'Delete a star',
      description:
        "Remove a star from a document, removing it from the user's starred documents list in the sidebar.",
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.intersect([
        PaginationSchema,
        v.object({
          event: v.pipe(
            v.literal('documents'),
            v.description('The type of event that is subscribed to.'),
          ),
          documentId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
              ),
            ),
          ),
          collectionId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
              ),
            ),
          ),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(SubscriptionSchema),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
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
      v.object({
        event: v.pipe(
          v.literal('documents'),
          v.description('The type of event that is subscribed to.'),
        ),
        documentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
            ),
          ),
        ),
        collectionId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The subscribed collection. Provide exactly one of documentId or collectionId.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SubscriptionSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        event: v.pipe(v.literal('documents'), v.description('The type of event to subscribe to.')),
        documentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
            ),
          ),
        ),
        collectionId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SubscriptionSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the subscription.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.object({
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Optionally provide a specific UUID for the template.'),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The title of the template. Required when publishing.'),
          ),
        ),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The body of the template as a Prosemirror document. Required when publishing.',
            ),
          ),
        ),
        icon: v.optional(
          v.pipe(v.nullable(v.string()), v.description('An emoji to use as the template icon.')),
        ),
        color: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
            v.description('The color of the template icon in hex format.'),
          ),
        ),
        collectionId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier for the collection to which the template belongs.'),
          ),
        ),
        publish: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) }))),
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
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            collectionId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Optionally filter to a specific collection'),
            ),
            query: v.pipe(v.string(), v.description('Search query to filter templates by title')),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(TemplateSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) }))),
  postTemplatesUpdate: oc
    .route({
      method: 'POST',
      path: '/templates.update',
      tags: ['Templates'],
      summary: 'Update a template',
      description: 'Update an existing template by its unique identifier.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('The title of the template.'))),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description('The body of the template as a Prosemirror document.'),
          ),
        ),
        icon: v.optional(
          v.pipe(v.nullable(v.string()), v.description('An emoji to use as the template icon.')),
        ),
        color: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
            v.description('The color of the template icon in hex format.'),
          ),
        ),
        fullWidth: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the template should be displayed full width.'),
          ),
        ),
        collectionId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
            ),
          ),
        ),
        publish: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish a draft template so it becomes available to other members.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  postTemplatesRestore: oc
    .route({
      method: 'POST',
      path: '/templates.restore',
      tags: ['Templates'],
      summary: 'Restore a template',
      description: 'Restore a previously deleted template by its unique identifier.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
          ),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('Override the title of the duplicated template.')),
        ),
        collectionId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) }))),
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
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              memberships: v.array(MembershipSchema),
              documents: v.array(DocumentSchema),
            }),
          ),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the membership.'),
        ),
        index: v.pipe(
          v.string(),
          v.description('The fractional index to move the document to in the sidebar.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: MembershipSchema, policies: v.array(PolicySchema) }))),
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
      v.object({
        invites: v.array(InviteSchema),
        suppressEmail: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(v.object({ sent: v.array(InviteSchema), users: v.array(UserSchema) })),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the user.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) }))),
  postUsersList: oc
    .route({
      method: 'POST',
      path: '/users.list',
      tags: ['Users'],
      summary: 'List all users',
      description: 'List and filter all the users in the workspace',
    })
    .input(
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            query: v.pipe(v.string(), v.metadata({ examples: ['jane'] })),
            filters: v.pipe(
              v.array(UserFilterSchema),
              v.description(
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `emails`, `role` or `filter` parameters.',
              ),
            ),
            emails: v.pipe(
              v.array(v.string()),
              v.description(
                'Array of emails. Deprecated – prefer the `filters` parameter with an `email` field and the `in` operator.',
              ),
              v.metadata({
                examples: [['jane.crandall@mail.com', 'prudence.crandall@mail.com']],
                deprecated: true,
              }),
            ),
            filter: v.pipe(
              v.picklist(['all', 'invited', 'active', 'suspended']),
              v.description(
                'The status to filter by. Deprecated – prefer the `filters` parameter (for example filter on `suspendedAt` or `lastActiveAt`).',
              ),
              v.metadata({ deprecated: true }),
            ),
            role: v.pipe(
              UserRoleSchema,
              v.description(
                'The role to filter by. Deprecated – prefer the `filters` parameter with a `role` field.',
              ),
              v.metadata({ deprecated: true }),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(UserSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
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
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.maxCodePoints(255)),
          language: v.string(),
          avatarUrl: v.pipe(v.string(), v.url()),
          preferences: v.pipe(
            v.partial(
              v.object({
                sidebarSectionOrder: v.pipe(
                  v.array(v.picklist(['starred', 'shared', 'collections'])),
                  v.description(
                    'The order in which the top-level sections appear in the sidebar of the app UI.',
                  ),
                ),
              }),
            ),
            v.description(
              'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) }))),
  postUsersUpdateRole: oc
    .route({
      method: 'POST',
      path: '/users.update_role',
      tags: ['Users'],
      summary: 'Change a users role',
      description: 'Change the role of a user, only available to admin authorization.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the user.'),
        ),
        role: UserRoleSchema,
      }),
    )
    .output(v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) }))),
  postUsersSuspend: oc
    .route({
      method: 'POST',
      path: '/users.suspend',
      tags: ['Users'],
      summary: 'Suspend a user',
      description:
        'Suspending a user prevents the user from signing in. Users that are suspended are also not counted against billing totals in the hosted version.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the user.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) }))),
  postUsersActivate: oc
    .route({
      method: 'POST',
      path: '/users.activate',
      tags: ['Users'],
      summary: 'Activate a user',
      description:
        'Activating a previously suspended user allows them to signin again. Users that are activated will cause billing totals to be re-calculated in the hosted version.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the user.'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) }))),
  postUsersDelete: oc
    .route({
      method: 'POST',
      path: '/users.delete',
      tags: ['Users'],
      summary: 'Delete a user',
      description:
        'Deleting a user removes the object entirely. In almost every circumstance it is preferable to suspend a user, as a deleted user can be recreated by signing in with SSO again.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the user.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the invited user.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.partial(
        v.object({
          eventType: v.pipe(
            v.picklist([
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
            ]),
            v.description('The notification event type to subscribe to.'),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: UserSchema }))),
  postUsersNotificationsUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/users.notificationsUnsubscribe',
      tags: ['Users'],
      summary: 'Unsubscribe from a notification type',
      description: 'Disable a specific type of notification for the authenticated user.',
    })
    .input(
      v.partial(
        v.object({
          eventType: v.pipe(
            v.picklist([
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
            ]),
            v.description('The notification event type to unsubscribe from.'),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: UserSchema }))),
  postViewsList: oc
    .route({
      method: 'POST',
      path: '/views.list',
      tags: ['Views'],
      summary: 'List all views',
      description: 'List all users that have viewed a document and the overall view count.',
    })
    .input(
      v.intersect([
        PaginationSchema,
        v.object({
          documentId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The document ID to retrieve views for'),
          ),
          includeSuspended: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to include views from suspended users'),
          ),
        }),
      ]),
    )
    .output(v.partial(v.object({ data: v.array(ViewSchema), pagination: PaginationSchema }))),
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
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            query: v.pipe(
              v.string(),
              v.description('Search query to filter webhook subscriptions by name.'),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({ data: v.array(WebhookSubscriptionSchema), pagination: PaginationSchema }),
      ),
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
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('A descriptive name for the webhook subscription.'),
          v.metadata({ examples: ['Production webhook'] }),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url(), v.maxCodePoints(1024)),
          v.description(
            'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
          ),
          v.metadata({ examples: ['https://example.com/webhooks/outline'] }),
        ),
        secret: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional secret used to sign webhook requests.'),
            v.metadata({ examples: ['ol_whs_1234567890abcdef'] }),
          ),
        ),
        events: v.pipe(
          v.array(v.string()),
          v.description(
            'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
          ),
          v.metadata({ examples: [['documents.create', 'documents.update']] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: WebhookSubscriptionSchema }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the webhook subscription.'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('A descriptive name for the webhook subscription.'),
          v.metadata({ examples: ['Production webhook'] }),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url(), v.maxCodePoints(1024)),
          v.description(
            'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
          ),
          v.metadata({ examples: ['https://example.com/webhooks/outline'] }),
        ),
        secret: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional secret used to sign webhook requests.'),
            v.metadata({ examples: ['ol_whs_1234567890abcdef'] }),
          ),
        ),
        events: v.pipe(
          v.array(v.string()),
          v.description(
            'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
          ),
          v.metadata({ examples: [['documents.create', 'documents.update']] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: WebhookSubscriptionSchema }))),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the webhook subscription.'),
        ),
      }),
    )
    .output(
      v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
    ),
}

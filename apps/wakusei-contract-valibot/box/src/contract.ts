import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccessTokenSchema,
  AiAgentAllowedEntitySchema,
  AiAgentSchema,
  AiAskSchema,
  AiExtractSchema,
  AiExtractStructuredResponseSchema,
  AiExtractStructuredSchema,
  AiMultipleAgentResponseSchema,
  AiResponseFullSchema,
  AiResponseSchema,
  AiSingleAgentResponseFullSchema,
  AiStudioAgentAskSchema,
  AiStudioAgentExtractSchema,
  AiStudioAgentTextGenSchema,
  AiTextGenSchema,
  AppItemAssociationsSchema,
  AppItemSchema,
  ClassificationSchema,
  ClassificationTemplateSchema,
  CollaborationAllowlistEntriesSchema,
  CollaborationAllowlistEntrySchema,
  CollaborationAllowlistExemptTargetSchema,
  CollaborationAllowlistExemptTargetsSchema,
  CollaborationSchema,
  CollaborationsOffsetPaginatedSchema,
  CollaborationsSchema,
  CollectionSchema,
  CollectionsSchema,
  CommentFullSchema,
  CommentsSchema,
  CreateAiAgentSchema,
  DevicePinnerSchema,
  DevicePinnersSchema,
  EmailAliasSchema,
  EmailAliasesSchema,
  EnterpriseBaseSchema,
  EventsSchema,
  FileFullSchema,
  FileRequestSchema,
  FileVersionFullSchema,
  FileVersionLegalHoldSchema,
  FileVersionLegalHoldsSchema,
  FileVersionRetentionSchema,
  FileVersionRetentionsSchema,
  FileVersionsOnHoldSchema,
  FileVersionsSchema,
  FilesOnHoldSchema,
  FilesSchema,
  FilesUnderRetentionSchema,
  FolderFullSchema,
  FolderLockSchema,
  FolderLocksSchema,
  FolderReferenceSchema,
  GroupFullSchema,
  GroupMembershipSchema,
  GroupMembershipsSchema,
  GroupsSchema,
  IntegrationMappingBoxItemSlackSchema,
  IntegrationMappingSchema,
  IntegrationMappingSlackCreateRequestSchema,
  IntegrationMappingSlackOptionsSchema,
  IntegrationMappingTeamsCreateRequestSchema,
  IntegrationMappingTeamsSchema,
  IntegrationMappingsSchema,
  IntegrationMappingsTeamsSchema,
  InviteSchema,
  ItemsOffsetPaginatedSchema,
  ItemsSchema,
  LegalHoldPoliciesSchema,
  LegalHoldPolicyAssignmentFilterFieldSchema,
  LegalHoldPolicyAssignmentSchema,
  LegalHoldPolicyAssignmentsSchema,
  LegalHoldPolicySchema,
  MetadataCascadePoliciesSchema,
  MetadataCascadePolicySchema,
  MetadataFilterSchema,
  MetadataFullSchema,
  MetadataQueryResultsSchema,
  MetadataQuerySchema,
  MetadataTaxonomiesSchema,
  MetadataTaxonomyLevelSchema,
  MetadataTaxonomyLevelsSchema,
  MetadataTaxonomyNodeSchema,
  MetadataTaxonomyNodesSchema,
  MetadataTaxonomySchema,
  MetadataTemplateSchema,
  MetadataTemplatesSchema,
  MetadatasSchema,
  OutcomeSchema,
  RecentItemsSchema,
  RetentionPoliciesSchema,
  RetentionPolicyAssignmentSchema,
  RetentionPolicyAssignmentsSchema,
  RetentionPolicyMaxExtensionLengthRequestSchema,
  RetentionPolicySchema,
  SearchResultsResponseSchema,
  SessionTerminationMessageSchema,
  SharedLinkOtpWritableSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierReferenceSchema,
  ShieldInformationBarrierReportSchema,
  ShieldInformationBarrierReportsSchema,
  ShieldInformationBarrierSchema,
  ShieldInformationBarrierSegmentMemberSchema,
  ShieldInformationBarrierSegmentMembersSchema,
  ShieldInformationBarrierSegmentRestrictionSchema,
  ShieldInformationBarrierSegmentRestrictionsSchema,
  ShieldInformationBarrierSegmentSchema,
  ShieldInformationBarrierSegmentsSchema,
  ShieldInformationBarriersSchema,
  SignRequestCreateRequestSchema,
  SignRequestSchema,
  SignRequestsSchema,
  SignTemplateSchema,
  SignTemplatesSchema,
  SkillCardSchema,
  SkillCardsMetadataSchema,
  StoragePoliciesSchema,
  StoragePolicyAssignmentSchema,
  StoragePolicyAssignmentsSchema,
  StoragePolicySchema,
  TaskAssignmentSchema,
  TaskAssignmentsSchema,
  TaskSchema,
  TasksSchema,
  TermsOfServiceSchema,
  TermsOfServiceUserStatusSchema,
  TermsOfServiceUserStatusesSchema,
  TermsOfServicesSchema,
  TrackingCodeSchema,
  TrashFileRestoredSchema,
  TrashFileSchema,
  TrashFolderRestoredSchema,
  TrashFolderSchema,
  TrashWebLinkRestoredSchema,
  TrashWebLinkSchema,
  UploadPartPlanSchema,
  UploadPartSchema,
  UploadPartsSchema,
  UploadSessionPlanResponseSchema,
  UploadSessionSchema,
  UploadedPartSchema,
  UserAvatarSchema,
  UserBaseSchema,
  UserFullSchema,
  UserMiniSchema,
  UsersSchema,
  WatermarkSchema,
  WebLinkSchema,
  WebhookSchema,
  WebhooksSchema,
  WorkflowsSchema,
  ZipDownloadRequestSchema,
  ZipDownloadSchema,
  ZipDownloadStatusSchema,
} from './components'

export const contract = {
  getAuthorize: oc
    .route({
      method: 'GET',
      path: '/authorize',
      tags: ['Authorization'],
      summary: 'Authorize user',
      description:
        "Authorize a user by sending them through the [Box](https://box.com)\nwebsite and request their permission to act on their behalf.\n\nThis is the first step when authenticating a user using\nOAuth 2.0. To request a user's authorization to use the Box APIs\non their behalf you will need to send a user to the URL with this\nformat.",
      successDescription: 'Does not return any data, but rather should be used in the browser.',
    })
    .input(
      v.object({
        response_type: v.literal('code'),
        client_id: v.string(),
        redirect_uri: v.optional(v.pipe(v.string(), v.url())),
        state: v.optional(v.string()),
        scope: v.optional(v.string()),
      }),
    ),
  postOauth2Token: oc
    .route({
      method: 'POST',
      path: '/oauth2/token',
      tags: ['Authorization'],
      summary: 'Request access token',
      description:
        'Request an Access Token using either a client-side obtained OAuth 2.0\nauthorization code or a server-side JWT assertion.\n\nAn Access Token is a string that enables Box to verify that a\nrequest belongs to an authorized session. In the normal order of\noperations you will begin by requesting authentication from the\n[authorize](https://developer.box.com/reference/get-authorize) endpoint and Box will send you an\nauthorization code.\n\nYou will then send this code to this endpoint to exchange it for\nan Access Token. The returned Access Token can then be used to to make\nBox API calls.',
      successDescription:
        'Returns a new Access Token that can be used to make authenticated\nAPI calls by passing along the token in a authorization header as\nfollows `Authorization: Bearer <Token>`.',
    })
    .output(AccessTokenSchema),
  postOauth2TokenRefresh: oc
    .route({
      method: 'POST',
      path: '/oauth2/token#refresh',
      tags: ['Authorization'],
      summary: 'Refresh access token',
      description: 'Refresh an Access Token using its client ID, secret, and refresh token.',
      successDescription:
        'Returns a new Access Token that can be used to make authenticated\nAPI calls by passing along the token in a authorization header as\nfollows `Authorization: Bearer <Token>`.',
    })
    .output(AccessTokenSchema),
  postOauth2Revoke: oc.route({
    method: 'POST',
    path: '/oauth2/revoke',
    tags: ['Authorization'],
    summary: 'Revoke access token',
    description:
      'Revoke an active Access Token, effectively logging a user out\nthat has been previously authenticated.',
    successDescription: 'Returns an empty response when the token was successfully revoked.',
  }),
  getFilesFileId: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}',
      tags: ['Files'],
      summary: 'Get file information',
      description: 'Retrieves the details about a file.',
      successDescription:
        'Returns a file object.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
    })
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(FileFullSchema),
  postFilesFileId: oc
    .route({
      method: 'POST',
      path: '/files/{file_id}',
      tags: ['Trashed files'],
      summary: 'Restore file',
      description:
        'Restores a file that has been moved to the trash.\n\nAn optional new parent ID can be provided to restore the file to in case the\noriginal folder has been deleted.',
      successStatus: 201,
      successDescription: 'Returns a file object when the file has been restored.',
    })
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional new name for the file.'),
            v.metadata({ examples: ['Restored.docx'] }),
          ),
        ),
        parent: v.optional(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item.'),
                    v.metadata({ examples: ['123'] }),
                  ),
                }),
              ),
              v.description('The parent for this item.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'Specifies an optional ID of a folder to restore the file to\nwhen the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the file to if the original location\nhas been deleted.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(TrashFileRestoredSchema),
  putFilesFileId: oc
    .route({
      method: 'PUT',
      path: '/files/{file_id}',
      tags: ['Files'],
      summary: 'Update file',
      description:
        'Updates a file. This can be used to rename or move a file,\ncreate a shared link, or lock a file.',
      successDescription:
        'Returns a file object.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
    })
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional different name for the file. This can be used to\nrename the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
            ),
            v.metadata({ examples: ['NewFile.txt'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
            ),
            v.metadata({ examples: ['The latest reports. Automatically updated'] }),
          ),
        ),
        parent: v.optional(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item.'),
                    v.metadata({ examples: ['123'] }),
                  ),
                  user_id: v.pipe(
                    v.string(),
                    v.description(
                      'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
                    ),
                    v.metadata({ examples: ['12346930'] }),
                  ),
                }),
              ),
              v.description('The parent for this item.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
              ),
            ),
          ]),
        ),
        shared_link: v.optional(
          v.nullable(
            v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    access: v.pipe(
                      v.picklist(['open', 'company', 'collaborators']),
                      v.description(
                        'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                      ),
                      v.metadata({ examples: ['open'] }),
                    ),
                    password: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                      ),
                      v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                    ),
                    vanity_name: v.pipe(
                      v.string(),
                      v.description(
                        'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                      ),
                      v.metadata({ examples: ['my-shared-link'] }),
                    ),
                    unshared_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                      ),
                      v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                    ),
                    permissions: v.partial(
                      v.object({
                        can_download: v.pipe(
                          v.boolean(),
                          v.description(
                            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                      }),
                    ),
                    one_time_passcode: v.intersect([
                      SharedLinkOtpWritableSchema,
                      v.pipe(
                        v.any(),
                        v.description('One-time-passcode (OTP) settings for the shared link.'),
                      ),
                    ]),
                  }),
                ),
                v.description(
                  'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
                ),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'Defines a shared link for a file. Set this to `null` to remove\nthe shared link.',
                ),
              ),
            ]),
          ),
        ),
        lock: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.looseObject({
                  access: v.optional(
                    v.pipe(
                      v.literal('lock'),
                      v.description('The type of this object.'),
                      v.metadata({ examples: ['lock'] }),
                    ),
                  ),
                  expires_at: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Defines the time at which the lock expires.'),
                      v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                    ),
                  ),
                  is_download_prevented: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Defines if the file can be downloaded while it is locked.'),
                      v.metadata({ examples: [true] }),
                    ),
                  ),
                }),
                v.check((input) => ['type'].every((key) => key in input)),
              ),
            ),
            v.description(
              'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
            ),
          ),
        ),
        disposition_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                can_download: v.pipe(
                  v.picklist(['open', 'company']),
                  v.description(
                    "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
              }),
            ),
            v.description('Defines who can download a file.'),
          ),
        ),
        collections: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('The unique identifier for this object.'),
                        v.metadata({ examples: ['11446498'] }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('The type for this object.'),
                        v.metadata({ examples: ['file'] }),
                      ),
                    }),
                  ),
                  v.description('The bare basic reference for an object.'),
                ),
              ),
            ),
            v.description(
              'An array of collections to make this file\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe file from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
            v.description(
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
            ),
            v.metadata({ examples: [['approved']] }),
          ),
        ),
      }),
    )
    .output(FileFullSchema),
  deleteFilesFileId: oc
    .route({
      method: 'DELETE',
      path: '/files/{file_id}',
      tags: ['Files'],
      summary: 'Delete file',
      description:
        'Deletes a file, either permanently or by moving it to\nthe trash.\n\nThe enterprise settings determine whether the item will\nbe permanently deleted from Box or moved to the trash.',
      successStatus: 204,
      successDescription: 'Returns an empty response when the file has been successfully\ndeleted.',
    })
    .input(v.object({ file_id: v.string() })),
  getFilesFileIdAppItemAssociations: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/app_item_associations',
      tags: ['App item associations'],
      summary: 'List file app item associations',
      description:
        '**This is a beta feature, which means that its availability might be limited.**\nReturns all app items the file is associated with. This includes app items\nassociated with ancestors of the file. Assuming the context user has access\nto the file, the type/ids are revealed even if the context user does not\nhave **View** permission on the app item.',
      successDescription:
        'Returns a collection of app item objects. If there are no\napp items on this file, an empty collection will be returned.\nThis list includes app items on ancestors of this File.',
    })
    .input(
      v.object({
        file_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
        application_type: v.optional(v.string()),
      }),
    )
    .output(AppItemAssociationsSchema),
  getFilesFileIdContent: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/content',
      tags: ['Downloads'],
      summary: 'Download file',
      description: 'Returns the contents of a file in binary format.',
      successDescription:
        'Returns the requested file if the client has the **follow\nredirects** setting enabled to automatically\nfollow HTTP `3xx` responses as redirects. If not, the request\nwill return `302` instead.\nFor details, see\nthe [download file guide](https://developer.box.com/guides/downloads/file#download-url).',
    })
    .input(
      v.object({
        file_id: v.string(),
        version: v.optional(v.string()),
        access_token: v.optional(v.string()),
      }),
    ),
  postFilesFileIdContent: oc
    .route({
      method: 'POST',
      path: '/files/{file_id}/content',
      tags: ['Uploads'],
      summary: 'Upload file version',
      description:
        "Update a file's content. For file sizes over 50MB we recommend\nusing the Chunk Upload APIs.\n\nThe `attributes` part of the body must come **before** the\n`file` part. Requests that do not follow this format when\nuploading the file will receive a HTTP `400` error with a\n`metadata_after_file_contents` error code.",
      successDescription: 'Returns the new file object in a list.',
    })
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(FilesSchema),
  postFilesContent: oc
    .route({
      method: 'POST',
      path: '/files/content',
      tags: ['Uploads'],
      summary: 'Upload file',
      description:
        'Uploads a small file to Box. For file sizes over 50MB we recommend\nusing the Chunk Upload APIs.\n\nThe `attributes` part of the body must come **before** the\n`file` part. Requests that do not follow this format when\nuploading the file will receive a HTTP `400` error with a\n`metadata_after_file_contents` error code.',
      successStatus: 201,
      successDescription: 'Returns the new file object in a list.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(FilesSchema),
  postFilesUploadSessions: oc
    .route({
      method: 'POST',
      path: '/files/upload_sessions',
      tags: ['Uploads (Chunked)'],
      summary: 'Create upload session',
      description: 'Creates an upload session for a new file.',
      successStatus: 201,
      successDescription: 'Returns a new upload session.',
    })
    .input(
      v.object({
        folder_id: v.pipe(
          v.string(),
          v.description('The ID of the folder to upload the new file to.'),
          v.metadata({ examples: ['0'] }),
        ),
        file_size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The total number of bytes of the file to be uploaded.'),
          v.metadata({ examples: [104857600] }),
        ),
        file_name: v.pipe(
          v.string(),
          v.description('The name of new file.'),
          v.metadata({ examples: ['Project.mov'] }),
        ),
      }),
    )
    .output(UploadSessionSchema),
  postFilesFileIdUploadSessions: oc
    .route({
      method: 'POST',
      path: '/files/{file_id}/upload_sessions',
      tags: ['Uploads (Chunked)'],
      summary: 'Create upload session for existing file',
      description: 'Creates an upload session for an existing file.',
      successStatus: 201,
      successDescription: 'Returns a new upload session.',
    })
    .input(
      v.object({
        file_id: v.string(),
        file_size: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The total number of bytes of the file to be uploaded.'),
          v.metadata({ examples: [104857600] }),
        ),
        file_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The optional new name of new file.'),
            v.metadata({ examples: ['Project.mov'] }),
          ),
        ),
      }),
    )
    .output(UploadSessionSchema),
  getFilesUploadSessionsUploadSessionId: oc
    .route({
      method: 'GET',
      path: '/files/upload_sessions/{upload_session_id}',
      tags: ['Uploads (Chunked)'],
      summary: 'Get upload session',
      description:
        'Return information about an upload session.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions) endpoint.',
      successDescription: 'Returns an upload session object.',
    })
    .input(v.object({ upload_session_id: v.string() }))
    .output(UploadSessionSchema),
  putFilesUploadSessionsUploadSessionId: oc
    .route({
      method: 'PUT',
      path: '/files/upload_sessions/{upload_session_id}',
      tags: ['Uploads (Chunked)'],
      summary: 'Upload part of file',
      description:
        'Uploads a chunk of a file for an upload session.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      successDescription:
        'Chunk has been uploaded successfully.\n\nThe response always includes `sha512`. It also includes\n`sha1` if the `Digest` header used `SHA-1`.',
    })
    .input(v.object({ upload_session_id: v.string() }))
    .output(UploadedPartSchema),
  deleteFilesUploadSessionsUploadSessionId: oc
    .route({
      method: 'DELETE',
      path: '/files/upload_sessions/{upload_session_id}',
      tags: ['Uploads (Chunked)'],
      summary: 'Remove upload session',
      description:
        'Abort an upload session and discard all data uploaded.\n\nThis cannot be reversed.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      successStatus: 204,
      successDescription: 'A blank response is returned if the session was\nsuccessfully aborted.',
    })
    .input(v.object({ upload_session_id: v.string() })),
  getFilesUploadSessionsUploadSessionIdParts: oc
    .route({
      method: 'GET',
      path: '/files/upload_sessions/{upload_session_id}/parts',
      tags: ['Uploads (Chunked)'],
      summary: 'List parts',
      description:
        'Return a list of the chunks uploaded to the upload session so far.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      successDescription:
        "Returns a list of parts that have been uploaded.\n\nEach part includes the hash type used to upload it. Parts\nuploaded with a `SHA-512` `Digest` header don't include `sha1`.",
    })
    .input(
      v.object({
        upload_session_id: v.string(),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(UploadPartsSchema),
  postFilesUploadSessionsUploadSessionIdPlan: oc
    .route({
      method: 'POST',
      path: '/files/upload_sessions/{upload_session_id}/plan',
      tags: ['Uploads (Chunked)'],
      summary: 'Plan upload session',
      description:
        'Plan an upload session by checking which parts already exist on the server.\nThis endpoint allows clients to optimize uploads by skipping parts that\nhave already been uploaded (cache hits) and only uploading missing parts.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      successDescription:
        'Returns information about which parts already exist (hits)\nand which parts need to be uploaded (misses).',
    })
    .input(
      v.object({
        upload_session_id: v.string(),
        parts: v.pipe(
          v.pipe(v.array(UploadPartPlanSchema), v.minLength(1)),
          v.description('The list of parts to check for existence.'),
          v.metadata({
            examples: [
              [
                {
                  offset: 0,
                  size: 8388608,
                  sha512:
                    'ae78a0ca28abffe70ac9aba830556cd6eb3fcf1501dbd9b2d7a5f45992c00812cb07b51bbd0a9174e2295671c0e86f30354afa91d281d4fbee6a323a483d6383',
                },
                {
                  offset: 8388608,
                  size: 8388608,
                  sha512:
                    '588fde2156e1d8b23c9ca88ed3bed7bd1270e6ba0bb5b97b294ea1498952d7fd505e406097638514df92e9c5fecd0e73bd872499fcd7ea18eeb18567d0e09020',
                },
              ],
            ],
          }),
        ),
      }),
    )
    .output(UploadSessionPlanResponseSchema),
  postFilesUploadSessionsUploadSessionIdCommit: oc
    .route({
      method: 'POST',
      path: '/files/upload_sessions/{upload_session_id}/commit',
      tags: ['Uploads (Chunked)'],
      summary: 'Commit upload session',
      description:
        'Close an upload session and create a file from the uploaded chunks.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
      successStatus: 201,
      successDescription: 'Returns the file object in a list.',
    })
    .input(
      v.object({
        upload_session_id: v.string(),
        parts: v.pipe(
          v.array(UploadPartSchema),
          v.description(
            'The list details for the uploaded parts.\n\nEach entry can include `sha1` or `sha512`. Include `sha512`\non every entry or on none of them. A request where only\nsome entries include `sha512` is rejected.\n\nInclude parts that the server already has, returned as\n`hits` by the [`Plan upload session`](https://developer.box.com/reference/post-files-upload-sessions-id-plan)\nendpoint. Use the `part_id`, `offset`, and `size` from the\nplan response. If the other entries include `sha512`,\ninclude the `sha512` value from the plan response.\nOtherwise, leave the hash out of these entries.',
          ),
        ),
      }),
    )
    .output(FilesSchema),
  postFilesFileIdCopy: oc
    .route({
      method: 'POST',
      path: '/files/{file_id}/copy',
      tags: ['Files'],
      summary: 'Copy file',
      description: 'Creates a copy of a file.',
      successStatus: 201,
      successDescription:
        'Returns a new file object representing the copied file.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
    })
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'An optional new name for the copied file.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), and protected names like `.` and `..` are\nautomatically sanitized by removing the non-allowed\ncharacters.',
            ),
            v.metadata({ examples: ['FileCopy.txt'] }),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional ID of the specific file version to copy.'),
            v.metadata({ examples: ['0'] }),
          ),
        ),
        parent: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of folder to copy the file to.'),
              v.metadata({ examples: ['0'] }),
            ),
          }),
          v.description('The destination folder to copy the file to.'),
        ),
      }),
    )
    .output(FileFullSchema),
  getFilesFileIdThumbnailExtension: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/thumbnail.{extension}',
      tags: ['Files'],
      summary: 'Get file thumbnail',
      description:
        'Retrieves a thumbnail, or smaller image representation, of a file.\n\nSizes of `32x32`,`64x64`, `128x128`, and `256x256` can be returned in\nthe `.png` format and sizes of `32x32`, `160x160`, and `320x320`\ncan be returned in the `.jpg` format.\n\nThumbnails can be generated for the image and video file formats listed\n[found on our community site][1].\n\n[1]: https://community.box.com/t5/Migrating-and-Previewing-Content/File-Types-and-Fonts-Supported-in-Box-Content-Preview/ta-p/327',
      successDescription:
        'When a thumbnail can be created the thumbnail data will be\nreturned in the body of the response.',
    })
    .input(
      v.object({
        file_id: v.string(),
        extension: v.picklist(['png', 'jpg']),
        min_height: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 32, maximum: 320 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(32),
            v.maxValue(320),
          ),
        ),
        min_width: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 32, maximum: 320 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(32),
            v.maxValue(320),
          ),
        ),
        max_height: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 32, maximum: 320 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(32),
            v.maxValue(320),
          ),
        ),
        max_width: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 32, maximum: 320 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(32),
            v.maxValue(320),
          ),
        ),
      }),
    ),
  getFilesFileIdCollaborations: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/collaborations',
      tags: ['Collaborations (List)'],
      summary: 'List file collaborations',
      description:
        'Retrieves a list of pending and active collaborations for a\nfile. This returns all the users that have access to the file\nor have been invited to the file.',
      successDescription:
        'Returns a collection of collaboration objects. If there are no\ncollaborations on this file an empty collection will be returned.\n\nThis list includes pending collaborations, for which the `status`\nis set to `pending`, indicating invitations that have been sent but not\nyet accepted.',
    })
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    )
    .output(CollaborationsSchema),
  getFilesFileIdComments: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/comments',
      tags: ['Comments'],
      summary: 'List file comments',
      description: 'Retrieves a list of comments for a file.',
      successDescription:
        'Returns a collection of comment objects. If there are no\ncomments on this file an empty collection will be returned.',
    })
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
      }),
    )
    .output(CommentsSchema),
  getFilesFileIdTasks: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/tasks',
      tags: ['Tasks'],
      summary: 'List tasks on file',
      description:
        'Retrieves a list of all the tasks for a file. This\nendpoint does not support pagination.',
      successDescription:
        'Returns a list of tasks on a file.\n\nIf there are no tasks on this file an empty collection is returned\ninstead.',
    })
    .input(v.object({ file_id: v.string() }))
    .output(TasksSchema),
  getFilesFileIdTrash: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/trash',
      tags: ['Trashed files'],
      summary: 'Get trashed file',
      description:
        'Retrieves a file that has been moved to the trash.\n\nPlease note that only if the file itself has been moved to the\ntrash can it be retrieved with this API call. If instead one of\nits parent folders was moved to the trash, only that folder\ncan be inspected using the\n[`GET /folders/:id/trash`](https://developer.box.com/reference/get-folders-id-trash) API.\n\nTo list all items that have been moved to the trash, please\nuse the [`GET /folders/trash/items`](https://developer.box.com/reference/get-folders-trash-items/)\nAPI.',
      successDescription:
        'Returns the file that was trashed,\nincluding information about when the it\nwas moved to the trash.',
    })
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(TrashFileSchema),
  deleteFilesFileIdTrash: oc
    .route({
      method: 'DELETE',
      path: '/files/{file_id}/trash',
      tags: ['Trashed files'],
      summary: 'Permanently remove file',
      description:
        'Permanently deletes a file that is in the trash.\nThis action cannot be undone.',
      successStatus: 204,
      successDescription: 'Returns an empty response when the file was\npermanently deleted.',
    })
    .input(v.object({ file_id: v.string() })),
  getFilesFileIdVersions: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/versions',
      tags: ['File versions'],
      summary: 'List all file versions',
      description:
        'Retrieve a list of the past versions for a file.\n\nVersions are only tracked by Box users with premium accounts. To fetch the ID\nof the current version of a file, use the `GET /file/:id` API.',
      successDescription: 'Returns an array of past versions for this file.',
    })
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
      }),
    )
    .output(FileVersionsSchema),
  getFilesFileIdVersionsFileVersionId: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/versions/{file_version_id}',
      tags: ['File versions'],
      summary: 'Get file version',
      description:
        'Retrieve a specific version of a file.\n\nVersions are only tracked for Box users with premium accounts.',
      successDescription:
        'Returns a specific version of a file.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
    })
    .input(
      v.object({
        file_id: v.string(),
        file_version_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(FileVersionFullSchema),
  putFilesFileIdVersionsFileVersionId: oc
    .route({
      method: 'PUT',
      path: '/files/{file_id}/versions/{file_version_id}',
      tags: ['File versions'],
      summary: 'Restore file version',
      description:
        "Restores a specific version of a file after it was deleted.\nDon't use this endpoint to restore Box Notes,\nas it works with file formats such as PDF, DOC,\nPPTX or similar.",
      successDescription: 'Returns a restored file version object.',
    })
    .input(
      v.object({
        file_id: v.string(),
        file_version_id: v.string(),
        trashed_at: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Set this to `null` to clear\nthe date and restore the file.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(FileVersionFullSchema),
  deleteFilesFileIdVersionsFileVersionId: oc
    .route({
      method: 'DELETE',
      path: '/files/{file_id}/versions/{file_version_id}',
      tags: ['File versions'],
      summary: 'Remove file version',
      description:
        'Move a file version to the trash.\n\nVersions are only tracked for Box users with premium accounts.',
      successStatus: 204,
      successDescription: 'Returns an empty response when the file has been successfully\ndeleted.',
    })
    .input(v.object({ file_id: v.string(), file_version_id: v.string() })),
  postFilesFileIdVersionsCurrent: oc
    .route({
      method: 'POST',
      path: '/files/{file_id}/versions/current',
      tags: ['File versions'],
      summary: 'Promote file version',
      description:
        "Promote a specific version of a file.\n\nIf previous versions exist, this method can be used to\npromote one of the older versions to the top of the version history.\n\nThis creates a new copy of the old version and puts it at the\ntop of the versions history. The file will have the exact same contents\nas the older version, with the same hash digest, `etag`, and\nname as the original.\n\nOther properties such as comments do not get updated to their\nformer values.\n\nDon't use this endpoint to restore Box Notes,\nas it works with file formats such as PDF, DOC,\nPPTX or similar.",
      successStatus: 201,
      successDescription: 'Returns a newly created file version object.',
    })
    .input(
      v.object({
        file_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The file version ID.'),
            v.metadata({ examples: ['11446498'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.literal('file_version'),
            v.description('The type to promote.'),
            v.metadata({ examples: ['file_version'] }),
          ),
        ),
      }),
    )
    .output(FileVersionFullSchema),
  getFilesFileIdMetadata: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/metadata',
      tags: ['Metadata instances (Files)'],
      summary: 'List metadata instances on file',
      description: 'Retrieves all metadata for a given file.',
      successDescription:
        'Returns all the metadata associated with a file.\n\nThis API does not support pagination and will therefore always return\nall of the metadata associated to the file.',
    })
    .input(v.object({ file_id: v.string(), view: v.optional(v.string()) }))
    .output(MetadatasSchema),
  getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
      tags: ['Classifications on files'],
      summary: 'Get classification on file',
      description:
        'Retrieves the classification metadata instance that\nhas been applied to a file.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
      successDescription:
        'Returns an instance of the `securityClassification` metadata\ntemplate, which contains a `Box__Security__Classification__Key`\nfield that lists all the classifications available to this\nenterprise.',
    })
    .input(v.object({ file_id: v.string() }))
    .output(ClassificationSchema),
  postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: oc
    .route({
      method: 'POST',
      path: '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
      tags: ['Classifications on files'],
      summary: 'Add classification to file',
      description:
        'Adds a classification to a file by specifying the label of the\nclassification to add.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
      successStatus: 201,
      successDescription:
        'Returns the classification template instance\nthat was applied to the file.',
    })
    .input(
      v.object({
        file_id: v.string(),
        Box__Security__Classification__Key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
            ),
            v.metadata({ examples: ['Sensitive'] }),
          ),
        ),
      }),
    )
    .output(ClassificationSchema),
  putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: oc
    .route({
      method: 'PUT',
      path: '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
      tags: ['Classifications on files'],
      summary: 'Update classification on file',
      description:
        'Updates a classification on a file.\n\nThe classification can only be updated if a classification has already been\napplied to the file before. When editing classifications, only values are\ndefined for the enterprise will be accepted.',
      successDescription: 'Returns the updated classification metadata template instance.',
    })
    .input(v.object({ file_id: v.string() }))
    .output(ClassificationSchema),
  deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo: oc
    .route({
      method: 'DELETE',
      path: '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
      tags: ['Classifications on files'],
      summary: 'Remove classification from file',
      description:
        'Removes any classifications from a file.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when the classification is\nsuccessfully deleted.',
    })
    .input(v.object({ file_id: v.string() })),
  getFilesFileIdMetadataScopeTemplateKey: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/metadata/{scope}/{template_key}',
      tags: ['Metadata instances (Files)'],
      summary: 'Get metadata instance on file',
      description:
        'Retrieves the instance of a metadata template that has been applied to a\nfile.',
      successStatus: 201,
      successDescription:
        'An instance of the metadata template that includes\nadditional "key:value" pairs defined by the user or\nan application.',
    })
    .input(
      v.object({
        file_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
        view: v.optional(v.string()),
      }),
    )
    .output(MetadataFullSchema),
  postFilesFileIdMetadataScopeTemplateKey: oc
    .route({
      method: 'POST',
      path: '/files/{file_id}/metadata/{scope}/{template_key}',
      tags: ['Metadata instances (Files)'],
      summary: 'Create metadata instance on file',
      description:
        'Applies an instance of a metadata template to a file.\n\nIn most cases only values that are present in the metadata template\nwill be accepted, except for the `global.properties` template which accepts\nany key-value pair.',
      successStatus: 201,
      successDescription:
        'Returns the instance of the template that was applied to the file,\nincluding the data that was applied to the template.',
    })
    .input(
      v.object({
        file_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
      }),
    )
    .output(MetadataFullSchema),
  putFilesFileIdMetadataScopeTemplateKey: oc
    .route({
      method: 'PUT',
      path: '/files/{file_id}/metadata/{scope}/{template_key}',
      tags: ['Metadata instances (Files)'],
      summary: 'Update metadata instance on file',
      description:
        'Updates a piece of metadata on a file.\n\nThe metadata instance can only be updated if the template has already been\napplied to the file before. When editing metadata, only values that match\nthe metadata template schema will be accepted.\n\nThe update is applied atomically. If any errors occur during the\napplication of the operations, the metadata instance will not be changed.',
      successDescription:
        'Returns the updated metadata template instance, with the\ncustom template data included.',
    })
    .input(
      v.object({
        file_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
      }),
    )
    .output(MetadataFullSchema),
  deleteFilesFileIdMetadataScopeTemplateKey: oc
    .route({
      method: 'DELETE',
      path: '/files/{file_id}/metadata/{scope}/{template_key}',
      tags: ['Metadata instances (Files)'],
      summary: 'Remove metadata instance from file',
      description: 'Deletes a piece of file metadata.',
      successStatus: 204,
      successDescription: 'Returns an empty response when the metadata is\nsuccessfully deleted.',
    })
    .input(
      v.object({
        file_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
      }),
    ),
  getFilesFileIdMetadataGlobalBoxSkillsCards: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/metadata/global/boxSkillsCards',
      tags: ['Skills'],
      summary: 'List Box Skill cards on file',
      description: 'List the Box Skills metadata cards that are attached to a file.',
      successDescription:
        'Returns all the metadata associated with a file.\n\nThis API does not support pagination and will therefore always return\nall of the metadata associated to the file.',
    })
    .input(v.object({ file_id: v.string() }))
    .output(SkillCardsMetadataSchema),
  postFilesFileIdMetadataGlobalBoxSkillsCards: oc
    .route({
      method: 'POST',
      path: '/files/{file_id}/metadata/global/boxSkillsCards',
      tags: ['Skills'],
      summary: 'Create Box Skill cards on file',
      description: 'Applies one or more Box Skills metadata cards to a file.',
      successStatus: 201,
      successDescription:
        'Returns the instance of the template that was applied to the file,\nincluding the data that was applied to the template.',
    })
    .input(
      v.object({
        file_id: v.string(),
        cards: v.pipe(
          v.array(SkillCardSchema),
          v.description('A list of Box Skill cards to apply to this file.'),
        ),
      }),
    )
    .output(SkillCardsMetadataSchema),
  putFilesFileIdMetadataGlobalBoxSkillsCards: oc
    .route({
      method: 'PUT',
      path: '/files/{file_id}/metadata/global/boxSkillsCards',
      tags: ['Skills'],
      summary: 'Update Box Skill cards on file',
      description: 'Updates one or more Box Skills metadata cards to a file.',
      successDescription:
        'Returns the updated metadata template, with the\ncustom template data included.',
    })
    .input(v.object({ file_id: v.string() }))
    .output(SkillCardsMetadataSchema),
  deleteFilesFileIdMetadataGlobalBoxSkillsCards: oc
    .route({
      method: 'DELETE',
      path: '/files/{file_id}/metadata/global/boxSkillsCards',
      tags: ['Skills'],
      summary: 'Remove Box Skill cards from file',
      description: 'Removes any Box Skills cards metadata from a file.',
      successStatus: 204,
      successDescription: 'Returns an empty response when the cards are\nsuccessfully deleted.',
    })
    .input(v.object({ file_id: v.string() })),
  getFilesFileIdWatermark: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/watermark',
      tags: ['Watermarks (Files)'],
      summary: 'Get watermark on file',
      description: 'Retrieve the watermark for a file.',
      successDescription:
        'Returns an object containing information about the\nwatermark associated for to this file.',
    })
    .input(v.object({ file_id: v.string() }))
    .output(WatermarkSchema),
  putFilesFileIdWatermark: oc
    .route({
      method: 'PUT',
      path: '/files/{file_id}/watermark',
      tags: ['Watermarks (Files)'],
      summary: 'Apply watermark to file',
      description: 'Applies or update a watermark on a file.',
      successDescription:
        'Returns an updated watermark if a watermark already\nexisted on this file.',
    })
    .input(
      v.object({
        file_id: v.string(),
        watermark: v.pipe(
          v.object({
            imprint: v.pipe(
              v.literal('default'),
              v.description(
                'The type of watermark to apply.\n\nCurrently only supports one option.',
              ),
              v.metadata({ examples: ['default'] }),
            ),
          }),
          v.description('The watermark to imprint on the file.'),
        ),
      }),
    )
    .output(WatermarkSchema),
  deleteFilesFileIdWatermark: oc
    .route({
      method: 'DELETE',
      path: '/files/{file_id}/watermark',
      tags: ['Watermarks (Files)'],
      summary: 'Remove watermark from file',
      description: 'Removes the watermark from a file.',
      successStatus: 204,
      successDescription: 'Removes the watermark and returns an empty response.',
    })
    .input(v.object({ file_id: v.string() })),
  getFileRequestsFileRequestId: oc
    .route({
      method: 'GET',
      path: '/file_requests/{file_request_id}',
      tags: ['File requests'],
      summary: 'Get file request',
      description: 'Retrieves the information about a file request.',
      successDescription: 'Returns a file request object.',
    })
    .input(v.object({ file_request_id: v.string() }))
    .output(FileRequestSchema),
  putFileRequestsFileRequestId: oc
    .route({
      method: 'PUT',
      path: '/file_requests/{file_request_id}',
      tags: ['File requests'],
      summary: 'Update file request',
      description:
        'Updates a file request. This can be used to activate or\ndeactivate a file request.',
      successDescription: 'Returns the updated file request object.',
    })
    .input(
      v.object({
        file_request_id: v.string(),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional new title for the file request. This can be\nused to change the title of the file request.\n\nThis will default to the value on the existing file request.',
            ),
            v.metadata({ examples: ['Please upload required documents'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional new description for the file request. This can be\nused to change the description of the file request.\n\nThis will default to the value on the existing file request.',
            ),
            v.metadata({ examples: ['Please upload required documents'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'inactive']),
            v.description(
              'An optional new status of the file request.\n\nWhen the status is set to `inactive`, the file request\nwill no longer accept new submissions, and any visitor\nto the file request URL will receive a `HTTP 404` status\ncode.\n\nThis will default to the value on the existing file request.',
            ),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        is_email_required: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a file request submitter is required to provide\ntheir email address.\n\nWhen this setting is set to true, the Box UI will show\nan email field on the file request form.\n\nThis will default to the value on the existing file request.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_description_required: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a file request submitter is required to provide\na description of the files they are submitting.\n\nWhen this setting is set to true, the Box UI will show\na description field on the file request form.\n\nThis will default to the value on the existing file request.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date after which a file request will no longer accept new\nsubmissions.\n\nAfter this date, the `status` will automatically be set to\n`inactive`.\n\nThis will default to the value on the existing file request.',
            ),
            v.metadata({ examples: ['2020-09-28T10:53:43-08:00'] }),
          ),
        ),
      }),
    )
    .output(FileRequestSchema),
  deleteFileRequestsFileRequestId: oc
    .route({
      method: 'DELETE',
      path: '/file_requests/{file_request_id}',
      tags: ['File requests'],
      summary: 'Delete file request',
      description: 'Deletes a file request permanently.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when the file request has been successfully\ndeleted.',
    })
    .input(v.object({ file_request_id: v.string() })),
  postFileRequestsFileRequestIdCopy: oc
    .route({
      method: 'POST',
      path: '/file_requests/{file_request_id}/copy',
      tags: ['File requests'],
      summary: 'Copy file request',
      description:
        'Copies an existing file request that is already present on one folder,\nand applies it to another folder.',
      successDescription: 'Returns updated file request object.',
    })
    .input(v.object({ file_request_id: v.string() }))
    .output(FileRequestSchema),
  getFoldersFolderId: oc
    .route({
      method: 'GET',
      path: '/folders/{folder_id}',
      tags: ['Folders'],
      summary: 'Get folder information',
      description:
        'Retrieves details for a folder, including the first 100 entries\nin the folder.\n\nPassing `sort`, `direction`, `offset`, and `limit`\nparameters in query allows you to manage the\nlist of returned\n[folder items](https://developer.box.com/reference/resources/folder--full#param-item-collection).\n\nTo fetch more items within the folder, use the\n[Get items in a folder](https://developer.box.com/reference/get-folders-id-items) endpoint.',
      successDescription:
        'Returns a folder, including the first 100 entries in the folder.\nIf you used query parameters like\n`sort`, `direction`, `offset`, or `limit`\nthe *folder items list* will be affected accordingly.\n\nTo fetch more items within the folder, use the\n[Get items in a folder](https://developer.box.com/reference/get-folders-id-items)) endpoint.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(v.picklist(['id', 'name', 'date', 'size'])),
        direction: v.optional(v.picklist(['ASC', 'DESC'])),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(FolderFullSchema),
  postFoldersFolderId: oc
    .route({
      method: 'POST',
      path: '/folders/{folder_id}',
      tags: ['Trashed folders'],
      summary: 'Restore folder',
      description:
        'Restores a folder that has been moved to the trash.\n\nAn optional new parent ID can be provided to restore the folder to in case the\noriginal folder has been deleted.\n\nDuring this operation, part of the file tree will be locked, mainly\nthe source folder and all of its descendants, as well as the destination\nfolder.\n\nFor the duration of the operation, no other move, copy, delete, or restore\noperation can performed on any of the locked folders.',
      successStatus: 201,
      successDescription: 'Returns a folder object when the folder has been restored.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional new name for the folder.'),
            v.metadata({ examples: ['Restored Photos'] }),
          ),
        ),
        parent: v.optional(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item.'),
                    v.metadata({ examples: ['123'] }),
                  ),
                }),
              ),
              v.description('The parent for this item.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'Specifies an optional ID of a folder to restore the folder\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the folder to if the original location\nhas been deleted.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(TrashFolderRestoredSchema),
  putFoldersFolderId: oc
    .route({
      method: 'PUT',
      path: '/folders/{folder_id}',
      tags: ['Folders'],
      summary: 'Update folder',
      description:
        'Updates a folder. This can be also be used to move the folder,\ncreate shared links, update collaborations, and more.',
      successDescription:
        'Returns a folder object for the updated folder\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.\n\nIf the user is moving folders with a large number of items in all of\ntheir descendants, the call will be run asynchronously. If the\noperation is not completed within 10 minutes, the user will receive\na 200 OK response, and the operation will continue running.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The optional new name for this folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
            ),
            v.metadata({ examples: ['New Folder'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The optional description of this folder.'),
            v.metadata({ examples: ['Legal contracts for the new ACME deal'] }),
          ),
        ),
        sync_state: v.optional(
          v.pipe(
            v.picklist(['synced', 'not_synced', 'partially_synced']),
            v.description(
              "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
            ),
            v.metadata({ examples: ['synced'] }),
          ),
        ),
        can_non_owners_invite: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specifies if users who are not the owner\nof the folder can invite new collaborators to the folder.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        parent: v.optional(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item.'),
                    v.metadata({ examples: ['123'] }),
                  ),
                  user_id: v.pipe(
                    v.string(),
                    v.description(
                      'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
                    ),
                    v.metadata({ examples: ['12346930'] }),
                  ),
                }),
              ),
              v.description('The parent for this item.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'The parent folder for this folder. Use this to move\nthe folder or to restore it out of the trash.',
              ),
            ),
          ]),
        ),
        shared_link: v.optional(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  access: v.pipe(
                    v.picklist(['open', 'company', 'collaborators']),
                    v.description(
                      'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                    ),
                    v.metadata({ examples: ['open'] }),
                  ),
                  password: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                    ),
                    v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                  ),
                  vanity_name: v.pipe(
                    v.string(),
                    v.description(
                      'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
                    ),
                    v.metadata({ examples: ['my-shared-link'] }),
                  ),
                  unshared_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
                    ),
                    v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                  ),
                  permissions: v.partial(
                    v.object({
                      can_download: v.pipe(
                        v.boolean(),
                        v.description(
                          'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                        ),
                        v.metadata({ examples: [true] }),
                      ),
                    }),
                  ),
                  one_time_passcode: v.intersect([
                    SharedLinkOtpWritableSchema,
                    v.pipe(
                      v.any(),
                      v.description('One-time-passcode (OTP) settings for the shared link.'),
                    ),
                  ]),
                }),
              ),
              v.description(
                'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
              ),
            ),
            v.pipe(v.any(), v.description('Enables the creation of a shared link for a folder.')),
          ]),
        ),
        folder_upload_email: v.optional(
          v.nullable(
            v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    access: v.pipe(
                      v.picklist(['open', 'collaborators']),
                      v.description(
                        'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                      ),
                      v.metadata({ examples: ['open'] }),
                    ),
                  }),
                ),
                v.description('The Write Folder Upload Email object.'),
              ),
              v.pipe(
                v.any(),
                v.description(
                  'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.\n\nSetting the value to `null` will disable the email address.',
                ),
              ),
            ]),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
            v.description(
              "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
            ),
            v.metadata({ examples: [['approved']] }),
          ),
        ),
        is_collaboration_restricted_to_enterprise: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specifies if new invites to this folder are restricted to users\nwithin the enterprise. This does not affect existing\ncollaborations.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        collections: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('The unique identifier for this object.'),
                        v.metadata({ examples: ['11446498'] }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('The type for this object.'),
                        v.metadata({ examples: ['file'] }),
                      ),
                    }),
                  ),
                  v.description('The bare basic reference for an object.'),
                ),
              ),
            ),
            v.description(
              'An array of collections to make this folder\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe folder from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
            ),
          ),
        ),
        can_non_owners_view_collaborators: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Restricts collaborators who are not the owner of\nthis folder from viewing other collaborations on\nthis folder.\n\nIt also restricts non-owners from inviting new\ncollaborators.\n\nWhen setting this field to `false`, it is required\nto also set `can_non_owners_invite_collaborators` to\n`false` if it has not already been set.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(FolderFullSchema),
  deleteFoldersFolderId: oc
    .route({
      method: 'DELETE',
      path: '/folders/{folder_id}',
      tags: ['Folders'],
      summary: 'Delete folder',
      description: 'Deletes a folder, either permanently or by moving it to\nthe trash.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when the folder is successfully deleted\nor moved to the trash.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        recursive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getFoldersFolderIdAppItemAssociations: oc
    .route({
      method: 'GET',
      path: '/folders/{folder_id}/app_item_associations',
      tags: ['App item associations'],
      summary: 'List folder app item associations',
      description:
        '**This is a beta feature, which means that its availability might be limited.**\nReturns all app items the folder is associated with. This includes app items\nassociated with ancestors of the folder. Assuming the context user has access\nto the folder, the type/ids are revealed even if the context user does not\nhave **View** permission on the app item.',
      successDescription:
        'Returns a collection of app item objects. If there are no\napp items on this folder an empty collection will be returned.\nThis list includes app items on ancestors of this folder.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
        application_type: v.optional(v.string()),
      }),
    )
    .output(AppItemAssociationsSchema),
  getFoldersFolderIdItems: oc
    .route({
      method: 'GET',
      path: '/folders/{folder_id}/items',
      tags: ['Folders'],
      summary: 'List items in folder',
      description:
        'Retrieves a page of items in a folder. These items can be files,\nfolders, and web links.\n\nTo request more information about the folder itself, like its size,\nuse the [Get a folder](https://developer.box.com/reference/get-folders-id) endpoint instead.',
      successDescription:
        'Returns a collection of files, folders, and web links contained in a folder.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        usemarker: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        marker: v.optional(v.string()),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        sort: v.optional(v.picklist(['id', 'name', 'date', 'size'])),
        direction: v.optional(v.picklist(['ASC', 'DESC'])),
      }),
    )
    .output(ItemsSchema),
  postFolders: oc
    .route({
      method: 'POST',
      path: '/folders',
      tags: ['Folders'],
      summary: 'Create folder',
      description: 'Creates a new empty folder within the specified parent folder.',
      successStatus: 201,
      successDescription:
        'Returns a folder object.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The name for the new folder.\n\nThe following restrictions to folder names apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.\n\nFolder names must be unique within their parent folder. The name check is case-insensitive,\nso a folder named `New Folder` cannot be created in a parent folder that already contains\na folder named `new folder`.',
          ),
          v.metadata({ examples: ['New Folder'] }),
        ),
        parent: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of parent folder.'),
              v.metadata({ examples: ['0'] }),
            ),
          }),
          v.description('The parent folder to create the new folder within.'),
        ),
        folder_upload_email: v.optional(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  access: v.pipe(
                    v.picklist(['open', 'collaborators']),
                    v.description(
                      'When this parameter has been set, users can email files\nto the email address that has been automatically\ncreated for this folder.\n\nTo create an email address, set this property either when\ncreating or updating the folder.\n\nWhen set to `collaborators`, only emails from registered email\naddresses for collaborators will be accepted. This includes\nany email aliases a user might have registered.\n\nWhen set to `open` it will accept emails from any email\naddress.',
                    ),
                    v.metadata({ examples: ['open'] }),
                  ),
                }),
              ),
              v.description('The Write Folder Upload Email object.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'Setting this object enables the upload email address.\n\nThis email address can be used by users to directly\nupload files directly to the folder via email.',
              ),
            ),
          ]),
        ),
        sync_state: v.optional(
          v.pipe(
            v.picklist(['synced', 'not_synced', 'partially_synced']),
            v.description(
              "Specifies whether a folder should be synced to a\nuser's device or not. This is used by Box Sync\n(discontinued) and is not used by Box Drive.",
            ),
            v.metadata({ examples: ['synced'] }),
          ),
        ),
      }),
    )
    .output(FolderFullSchema),
  postFoldersFolderIdCopy: oc
    .route({
      method: 'POST',
      path: '/folders/{folder_id}/copy',
      tags: ['Folders'],
      summary: 'Copy folder',
      description:
        'Creates a copy of a folder within a destination folder.\n\nThe original folder will not be changed.',
      successStatus: 201,
      successDescription:
        'Returns a new folder object representing the copied folder.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'An optional new name for the copied folder.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), as well as names with trailing spaces are\nprohibited.\n\nAdditionally, the names `.` and `..` are\nnot allowed either.',
            ),
            v.metadata({ examples: ['New Folder'] }),
          ),
        ),
        parent: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of parent folder.'),
              v.metadata({ examples: ['0'] }),
            ),
          }),
          v.description('The destination folder to copy the folder to.'),
        ),
      }),
    )
    .output(FolderFullSchema),
  getFoldersFolderIdCollaborations: oc
    .route({
      method: 'GET',
      path: '/folders/{folder_id}/collaborations',
      tags: ['Collaborations (List)'],
      summary: 'List folder collaborations',
      description:
        'Retrieves a list of pending and active collaborations for a\nfolder. This returns all the users that have access to the folder\nor have been invited to the folder.',
      successDescription:
        'Returns a collection of collaboration objects. If there are no\ncollaborations on this folder an empty collection will be returned.\n\nThis list includes pending collaborations, for which the `status`\nis set to `pending`, indicating invitations that have been sent but not\nyet accepted.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    )
    .output(CollaborationsSchema),
  getFoldersFolderIdTrash: oc
    .route({
      method: 'GET',
      path: '/folders/{folder_id}/trash',
      tags: ['Trashed folders'],
      summary: 'Get trashed folder',
      description:
        'Retrieves a folder that has been moved to the trash.\n\nPlease note that only if the folder itself has been moved to the\ntrash can it be retrieved with this API call. If instead one of\nits parent folders was moved to the trash, only that folder\ncan be inspected using the\n[`GET /folders/:id/trash`](https://developer.box.com/reference/get-folders-id-trash) API.\n\nTo list all items that have been moved to the trash, please\nuse the [`GET /folders/trash/items`](https://developer.box.com/reference/get-folders-trash-items/)\nAPI.',
      successDescription:
        'Returns the folder that was trashed,\nincluding information about when the it\nwas moved to the trash.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(TrashFolderSchema),
  deleteFoldersFolderIdTrash: oc
    .route({
      method: 'DELETE',
      path: '/folders/{folder_id}/trash',
      tags: ['Trashed folders'],
      summary: 'Permanently remove folder',
      description:
        'Permanently deletes a folder that is in the trash.\nThis action cannot be undone.',
      successStatus: 204,
      successDescription: 'Returns an empty response when the folder was\npermanently deleted.',
    })
    .input(v.object({ folder_id: v.string() })),
  getFoldersFolderIdMetadata: oc
    .route({
      method: 'GET',
      path: '/folders/{folder_id}/metadata',
      tags: ['Metadata instances (Folders)'],
      summary: 'List metadata instances on folder',
      description:
        'Retrieves all metadata for a given folder. This can not be used on the root\nfolder with ID `0`.',
      successDescription:
        'Returns all the metadata associated with a folder.\n\nThis API does not support pagination and will therefore always return\nall of the metadata associated to the folder.',
    })
    .input(v.object({ folder_id: v.string(), view: v.optional(v.string()) }))
    .output(MetadatasSchema),
  getFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo: oc
    .route({
      method: 'GET',
      path: '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
      tags: ['Classifications on folders'],
      summary: 'Get classification on folder',
      description:
        'Retrieves the classification metadata instance that\nhas been applied to a folder.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/folders/:id/enterprise_12345/securityClassification-6VMVochwUWo`.',
      successDescription:
        'Returns an instance of the `securityClassification` metadata\ntemplate, which contains a `Box__Security__Classification__Key`\nfield that lists all the classifications available to this\nenterprise.',
    })
    .input(v.object({ folder_id: v.string() }))
    .output(ClassificationSchema),
  postFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo: oc
    .route({
      method: 'POST',
      path: '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
      tags: ['Classifications on folders'],
      summary: 'Add classification to folder',
      description:
        'Adds a classification to a folder by specifying the label of the\nclassification to add.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/folders/:id/enterprise_12345/securityClassification-6VMVochwUWo`.',
      successStatus: 201,
      successDescription:
        'Returns the classification template instance\nthat was applied to the folder.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        Box__Security__Classification__Key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the classification to apply to this folder.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
            ),
            v.metadata({ examples: ['Sensitive'] }),
          ),
        ),
      }),
    )
    .output(ClassificationSchema),
  putFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo: oc
    .route({
      method: 'PUT',
      path: '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
      tags: ['Classifications on folders'],
      summary: 'Update classification on folder',
      description:
        'Updates a classification on a folder.\n\nThe classification can only be updated if a classification has already been\napplied to the folder before. When editing classifications, only values are\ndefined for the enterprise will be accepted.',
      successDescription: 'Returns the updated classification metadata template instance.',
    })
    .input(v.object({ folder_id: v.string() }))
    .output(ClassificationSchema),
  deleteFoldersFolderIdMetadataEnterpriseSecurityClassification6VMVochwUWo: oc
    .route({
      method: 'DELETE',
      path: '/folders/{folder_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
      tags: ['Classifications on folders'],
      summary: 'Remove classification from folder',
      description:
        'Removes any classifications from a folder.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/folders/:id/enterprise_12345/securityClassification-6VMVochwUWo`.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when the classification is\nsuccessfully deleted.',
    })
    .input(v.object({ folder_id: v.string() })),
  getFoldersFolderIdMetadataScopeTemplateKey: oc
    .route({
      method: 'GET',
      path: '/folders/{folder_id}/metadata/{scope}/{template_key}',
      tags: ['Metadata instances (Folders)'],
      summary: 'Get metadata instance on folder',
      description:
        'Retrieves the instance of a metadata template that has been applied to a\nfolder. This can not be used on the root folder with ID `0`.',
      successStatus: 201,
      successDescription:
        'An instance of the metadata template that includes\nadditional "key:value" pairs defined by the user or\nan application.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
      }),
    )
    .output(MetadataFullSchema),
  postFoldersFolderIdMetadataScopeTemplateKey: oc
    .route({
      method: 'POST',
      path: '/folders/{folder_id}/metadata/{scope}/{template_key}',
      tags: ['Metadata instances (Folders)'],
      summary: 'Create metadata instance on folder',
      description:
        'Applies an instance of a metadata template to a folder.\n\nIn most cases only values that are present in the metadata template\nwill be accepted, except for the `global.properties` template which accepts\nany key-value pair.\n\nTo display the metadata template in the Box web app the enterprise needs to be\nconfigured to enable **Cascading Folder Level Metadata** for the user in the\nadmin console.',
      successStatus: 201,
      successDescription:
        'Returns the instance of the template that was applied to the folder,\nincluding the data that was applied to the template.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
      }),
    )
    .output(MetadataFullSchema),
  putFoldersFolderIdMetadataScopeTemplateKey: oc
    .route({
      method: 'PUT',
      path: '/folders/{folder_id}/metadata/{scope}/{template_key}',
      tags: ['Metadata instances (Folders)'],
      summary: 'Update metadata instance on folder',
      description:
        'Updates a piece of metadata on a folder.\n\nThe metadata instance can only be updated if the template has already been\napplied to the folder before. When editing metadata, only values that match\nthe metadata template schema will be accepted.\n\nThe update is applied atomically. If any errors occur during the\napplication of the operations, the metadata instance will not be changed.',
      successDescription:
        'Returns the updated metadata template instance, with the\ncustom template data included.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
      }),
    )
    .output(MetadataFullSchema),
  deleteFoldersFolderIdMetadataScopeTemplateKey: oc
    .route({
      method: 'DELETE',
      path: '/folders/{folder_id}/metadata/{scope}/{template_key}',
      tags: ['Metadata instances (Folders)'],
      summary: 'Remove metadata instance from folder',
      description: 'Deletes a piece of folder metadata.',
      successStatus: 204,
      successDescription: 'Returns an empty response when the metadata is\nsuccessfully deleted.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        scope: v.picklist(['global', 'enterprise']),
        template_key: v.string(),
      }),
    ),
  getFoldersTrashItems: oc
    .route({
      method: 'GET',
      path: '/folders/trash/items',
      tags: ['Trashed items'],
      summary: 'List trashed items',
      description:
        'Retrieves the files and folders that have been moved\nto the trash.\n\nAny attribute in the full files or folders objects can be passed\nin with the `fields` parameter to retrieve those specific\nattributes that are not returned by default.\n\nThis endpoint defaults to use offset-based pagination, yet also supports\nmarker-based pagination using the `marker` parameter.  \n\nThe number of entries returned may be less than `total_count`. For example, if a user deletes items from a shared folder and is later removed as a collaborator, those deleted items will no longer appear in this endpoint’s results, even though they are still included in `total_count`.',
      successDescription: 'Returns a list of items that have been deleted.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        usemarker: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        marker: v.optional(v.string()),
        direction: v.optional(v.picklist(['ASC', 'DESC'])),
        sort: v.optional(v.picklist(['name', 'date', 'size'])),
      }),
    )
    .output(ItemsSchema),
  getFoldersFolderIdWatermark: oc
    .route({
      method: 'GET',
      path: '/folders/{folder_id}/watermark',
      tags: ['Watermarks (Folders)'],
      summary: 'Get watermark for folder',
      description: 'Retrieve the watermark for a folder.',
      successDescription:
        'Returns an object containing information about the\nwatermark associated for to this folder.',
    })
    .input(v.object({ folder_id: v.string() }))
    .output(WatermarkSchema),
  putFoldersFolderIdWatermark: oc
    .route({
      method: 'PUT',
      path: '/folders/{folder_id}/watermark',
      tags: ['Watermarks (Folders)'],
      summary: 'Apply watermark to folder',
      description: 'Applies or update a watermark on a folder.',
      successDescription:
        'Returns an updated watermark if a watermark already\nexisted on this folder.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        watermark: v.pipe(
          v.object({
            imprint: v.pipe(
              v.literal('default'),
              v.description(
                'The type of watermark to apply.\n\nCurrently only supports one option.',
              ),
              v.metadata({ examples: ['default'] }),
            ),
          }),
          v.description('The watermark to imprint on the folder.'),
        ),
      }),
    )
    .output(WatermarkSchema),
  deleteFoldersFolderIdWatermark: oc
    .route({
      method: 'DELETE',
      path: '/folders/{folder_id}/watermark',
      tags: ['Watermarks (Folders)'],
      summary: 'Remove watermark from folder',
      description: 'Removes the watermark from a folder.',
      successStatus: 204,
      successDescription:
        'An empty response will be returned when the watermark\nwas successfully deleted.',
    })
    .input(v.object({ folder_id: v.string() })),
  getFolderLocks: oc
    .route({
      method: 'GET',
      path: '/folder_locks',
      tags: ['Folder Locks'],
      summary: 'List folder locks',
      description:
        'Retrieves folder lock details for a given folder.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
      successDescription:
        'Returns details for all folder locks applied to the folder, including the\nlock type and user that applied the lock.',
    })
    .input(v.object({ folder_id: v.string() }))
    .output(FolderLocksSchema),
  postFolderLocks: oc
    .route({
      method: 'POST',
      path: '/folder_locks',
      tags: ['Folder Locks'],
      summary: 'Create folder lock',
      description:
        'Creates a folder lock on a folder, preventing it from being moved and/or\ndeleted.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
      successDescription:
        'Returns the instance of the folder lock that was applied to the folder,\nincluding the user that applied the lock and the operations set.',
    })
    .input(
      v.object({
        locked_operations: v.optional(
          v.pipe(
            v.object({
              move: v.pipe(
                v.boolean(),
                v.description('Whether moving the folder should be locked.'),
                v.metadata({ examples: [true] }),
              ),
              delete: v.pipe(
                v.boolean(),
                v.description('Whether deleting the folder should be locked.'),
                v.metadata({ examples: [true] }),
              ),
            }),
            v.description(
              'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
            ),
          ),
        ),
        folder: v.pipe(
          v.object({
            type: v.pipe(
              v.string(),
              v.description(
                'The content type the lock is being applied to. Only `folder`\nis supported.',
              ),
              v.metadata({ examples: ['folder'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of the folder.'),
              v.metadata({ examples: ['1234567890'] }),
            ),
          }),
          v.description('The folder to apply the lock to.'),
        ),
      }),
    )
    .output(FolderLockSchema),
  deleteFolderLocksFolderLockId: oc
    .route({
      method: 'DELETE',
      path: '/folder_locks/{folder_lock_id}',
      tags: ['Folder Locks'],
      summary: 'Delete folder lock',
      description:
        'Deletes a folder lock on a given folder.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
      successStatus: 204,
      successDescription: 'Returns an empty response when the folder lock is successfully deleted.',
    })
    .input(v.object({ folder_lock_id: v.string() })),
  getMetadataTemplates: oc
    .route({
      method: 'GET',
      path: '/metadata_templates',
      tags: ['Metadata templates'],
      summary: 'Find metadata template by instance ID',
      description:
        'Finds a metadata template by searching for the ID of an instance of the\ntemplate.',
      successDescription:
        'Returns a list containing the 1 metadata template that matches the\ninstance ID.',
    })
    .input(
      v.object({
        metadata_instance_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(MetadataTemplatesSchema),
  getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchema: oc
    .route({
      method: 'GET',
      path: '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema',
      tags: ['Classifications'],
      summary: 'List all classifications',
      description:
        'Retrieves the classification metadata template and lists all the\nclassifications available to this enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
      successDescription:
        'Returns the `securityClassification` metadata template, which contains\na `Box__Security__Classification__Key` field that lists all the\nclassifications available to this enterprise.',
    })
    .output(ClassificationTemplateSchema),
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAdd: oc
    .route({
      method: 'PUT',
      path: '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#add',
      tags: ['Classifications'],
      summary: 'Add classification',
      description:
        'Adds one or more new classifications to the list of classifications\navailable to the enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
      successDescription:
        'Returns the updated `securityClassification` metadata template, which\ncontains a `Box__Security__Classification__Key` field that lists all\nthe classifications available to this enterprise.',
    })
    .input(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              op: v.pipe(
                v.literal('addEnumOption'),
                v.description('The type of change to perform on the classification\nobject.'),
                v.metadata({ examples: ['addEnumOption'] }),
              ),
              fieldKey: v.pipe(
                v.literal('Box__Security__Classification__Key'),
                v.description('Defines classifications \navailable in the enterprise.'),
                v.metadata({ examples: ['Box__Security__Classification__Key'] }),
              ),
              data: v.pipe(
                v.object({
                  key: v.pipe(
                    v.string(),
                    v.description(
                      'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
                    ),
                    v.metadata({ examples: ['Sensitive'] }),
                  ),
                  staticConfig: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          classification: v.pipe(
                            v.partial(
                              v.object({
                                classificationDefinition: v.pipe(
                                  v.string(),
                                  v.description('A longer description of the classification.'),
                                  v.metadata({
                                    examples: ['Sensitive information that must not be shared.'],
                                  }),
                                ),
                                colorID: v.pipe(
                                  v.pipe(
                                    v.union([
                                      v.bigint(),
                                      v.pipe(v.number(), v.integer()),
                                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                    ]),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  v.description(
                                    'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                                  ),
                                  v.metadata({ examples: [4] }),
                                ),
                              }),
                            ),
                            v.description('Additional details for the classification.'),
                          ),
                        }),
                      ),
                      v.description('A static configuration for the classification.'),
                    ),
                  ),
                }),
                v.description('The details of the classification to add.'),
              ),
            }),
            v.description('A single classification to add to the enterprise.'),
          ),
        ),
        v.description(
          "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
        ),
      ),
    )
    .output(ClassificationTemplateSchema),
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdate: oc
    .route({
      method: 'PUT',
      path: '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#update',
      tags: ['Classifications'],
      summary: 'Update classification',
      description:
        'Updates the labels and descriptions of one or more classifications\navailable to the enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
      successDescription:
        'Returns the updated `securityClassification` metadata template, which\ncontains a `Box__Security__Classification__Key` field that lists all\nthe classifications available to this enterprise.',
    })
    .output(ClassificationTemplateSchema),
  getMetadataTemplatesScopeTemplateKeySchema: oc
    .route({
      method: 'GET',
      path: '/metadata_templates/{scope}/{template_key}/schema',
      tags: ['Metadata templates'],
      summary: 'Get metadata template by name',
      description:
        'Retrieves a metadata template by its `scope` and `templateKey` values.\n\nTo find the `scope` and `templateKey` for a template, list all templates for\nan enterprise or globally, or list all templates applied to a file or folder.',
      successDescription:
        'Returns the metadata template matching the `scope`\nand `template` name.',
    })
    .input(v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() }))
    .output(MetadataTemplateSchema),
  putMetadataTemplatesScopeTemplateKeySchema: oc
    .route({
      method: 'PUT',
      path: '/metadata_templates/{scope}/{template_key}/schema',
      tags: ['Metadata templates'],
      summary: 'Update metadata template',
      description:
        'Updates a metadata template.\n\nThe metadata template can only be updated if the template\nalready exists.\n\nThe update is applied atomically. If any errors occur during the\napplication of the operations, the metadata template will not be changed.',
      successDescription:
        'Returns the updated metadata template, with the\ncustom template data included.',
    })
    .input(v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() }))
    .output(MetadataTemplateSchema),
  deleteMetadataTemplatesScopeTemplateKeySchema: oc
    .route({
      method: 'DELETE',
      path: '/metadata_templates/{scope}/{template_key}/schema',
      tags: ['Metadata templates'],
      summary: 'Remove metadata template',
      description:
        'Delete a metadata template and its instances.\nThis deletion is permanent and can not be reversed.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when the metadata\ntemplate is successfully deleted.',
    })
    .input(v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() })),
  getMetadataTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/metadata_templates/{template_id}',
      tags: ['Metadata templates'],
      summary: 'Get metadata template by ID',
      description: 'Retrieves a metadata template by its ID.',
      successDescription: 'Returns the metadata template that matches the ID.',
    })
    .input(v.object({ template_id: v.string() }))
    .output(MetadataTemplateSchema),
  getMetadataTemplatesGlobal: oc
    .route({
      method: 'GET',
      path: '/metadata_templates/global',
      tags: ['Metadata templates'],
      summary: 'List all global metadata templates',
      description:
        'Used to retrieve all generic, global metadata templates available to all\nenterprises using Box.',
      successDescription:
        'Returns all of the metadata templates available to all enterprises\nand their corresponding schema.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(MetadataTemplatesSchema),
  getMetadataTemplatesEnterprise: oc
    .route({
      method: 'GET',
      path: '/metadata_templates/enterprise',
      tags: ['Metadata templates'],
      summary: 'List all metadata templates for enterprise',
      description:
        "Used to retrieve all metadata templates created to be used specifically within\nthe user's enterprise.",
      successDescription:
        'Returns all of the metadata templates within an enterprise\nand their corresponding schema.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(MetadataTemplatesSchema),
  postMetadataTemplatesSchema: oc
    .route({
      method: 'POST',
      path: '/metadata_templates/schema',
      tags: ['Metadata templates'],
      summary: 'Create metadata template',
      description: 'Creates a new metadata template that can be applied to\nfiles and folders.',
      successStatus: 201,
      successDescription: 'The schema representing the metadata template created.',
    })
    .input(
      v.object({
        scope: v.pipe(
          v.string(),
          v.description(
            "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
          ),
          v.metadata({ examples: ['enterprise'] }),
        ),
        templateKey: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z_][-a-zA-Z0-9_]*$/), v.maxCodePoints(64)),
            v.description(
              'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
            ),
            v.metadata({ examples: ['productInfo'] }),
          ),
        ),
        displayName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The display name of the template.'),
          v.metadata({ examples: ['Product Info'] }),
        ),
        hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
          ),
          v.metadata({ examples: [true] }),
        ),
        fields: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  type: v.pipe(
                    v.picklist(['string', 'float', 'date', 'enum', 'multiSelect', 'taxonomy']),
                    v.description(
                      'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` field to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.',
                    ),
                    v.metadata({ examples: ['string'] }),
                  ),
                  key: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description(
                      'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                    ),
                    v.metadata({ examples: ['category'] }),
                  ),
                  displayName: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(4096)),
                    v.description(
                      'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                    ),
                    v.metadata({ examples: ['Category'] }),
                  ),
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(4096)),
                      v.description('A description of the field. This is not shown to the user.'),
                      v.metadata({ examples: ['The category'] }),
                    ),
                  ),
                  hidden: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  ),
                  options: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            key: v.pipe(
                              v.string(),
                              v.description(
                                'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                              ),
                              v.metadata({ examples: ['Category 1'] }),
                            ),
                          }),
                          v.description(
                            'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                          ),
                        ),
                      ),
                      v.description(
                        'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                      ),
                    ),
                  ),
                  taxonomyKey: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                      ),
                      v.metadata({ examples: ['locationTaxonomy'] }),
                    ),
                  ),
                  taxonomyId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                      ),
                      v.metadata({ examples: ['05ece6d7-fec4-4d3f-bfd2-36fd4dddea97'] }),
                    ),
                  ),
                  namespace: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                      ),
                      v.metadata({ examples: ['enterprise_123456'] }),
                    ),
                  ),
                  optionsRules: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          multiSelect: v.pipe(
                            v.boolean(),
                            v.description('Whether to allow users to select multiple values.'),
                            v.metadata({ examples: [true] }),
                          ),
                          selectableLevels: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'An array of integers defining which levels of the taxonomy are\nselectable by users.',
                            ),
                            v.metadata({ examples: [[1, 2]] }),
                          ),
                        }),
                      ),
                      v.description(
                        'An object defining additional rules for the options of the taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                      ),
                    ),
                  ),
                }),
                v.description(
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
                ),
              ),
            ),
            v.description(
              'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
            ),
          ),
        ),
        copyInstanceOnItemCopy: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(MetadataTemplateSchema),
  postMetadataTemplatesSchemaClassifications: oc
    .route({
      method: 'POST',
      path: '/metadata_templates/schema#classifications',
      tags: ['Classifications'],
      summary: 'Add initial classifications',
      description:
        'When an enterprise does not yet have any classifications, this API call\ninitializes the classification template with an initial set of\nclassifications.\n\nIf an enterprise already has a classification, the template will already\nexist and instead an API call should be made to add additional\nclassifications.',
      successDescription:
        'Returns a new `securityClassification` metadata template, which\ncontains a `Box__Security__Classification__Key` field that lists all\nthe classifications available to this enterprise.',
    })
    .input(
      v.object({
        scope: v.pipe(
          v.literal('enterprise'),
          v.description(
            'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
          ),
          v.metadata({ examples: ['enterprise'] }),
        ),
        templateKey: v.pipe(
          v.literal('securityClassification-6VMVochwUWo'),
          v.description('Defines the list of metadata templates.'),
          v.metadata({ examples: ['securityClassification-6VMVochwUWo'] }),
        ),
        displayName: v.pipe(
          v.literal('Classification'),
          v.description('The name of the\ntemplate as shown in web and mobile interfaces.'),
          v.metadata({ examples: ['Classification'] }),
        ),
        hidden: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if the classification template is\nhidden or available on web and mobile\ndevices.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        copyInstanceOnItemCopy: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if classifications are\ncopied along when the file or folder is\ncopied.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        fields: v.pipe(
          v.array(
            v.pipe(
              v.object({
                type: v.pipe(
                  v.literal('enum'),
                  v.description('The type of the field\nthat is always enum.'),
                  v.metadata({ examples: ['enum'] }),
                ),
                key: v.pipe(
                  v.literal('Box__Security__Classification__Key'),
                  v.description('Defines classifications \navailable in the enterprise.'),
                  v.metadata({ examples: ['Box__Security__Classification__Key'] }),
                ),
                displayName: v.pipe(
                  v.literal('Classification'),
                  v.description('A display name for the classification.'),
                  v.metadata({ examples: ['Classification'] }),
                ),
                hidden: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Determines if the classification\ntemplate is\nhidden or available on\nweb and mobile\ndevices.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                ),
                options: v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        key: v.pipe(
                          v.string(),
                          v.description(
                            'The display name and key this classification. This\nwill be show in the Box UI.',
                          ),
                          v.metadata({ examples: ['Sensitive'] }),
                        ),
                        staticConfig: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                classification: v.pipe(
                                  v.partial(
                                    v.object({
                                      classificationDefinition: v.pipe(
                                        v.string(),
                                        v.description(
                                          'A longer description of the classification.',
                                        ),
                                        v.metadata({ examples: ['Sensitive information'] }),
                                      ),
                                      colorID: v.pipe(
                                        v.pipe(
                                          v.union([
                                            v.bigint(),
                                            v.pipe(v.number(), v.integer()),
                                            v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                          ]),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        v.description(
                                          'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                                        ),
                                        v.metadata({ examples: [4] }),
                                      ),
                                    }),
                                  ),
                                  v.description('Additional information about the classification.'),
                                ),
                              }),
                            ),
                            v.description('Additional information about the classification.'),
                          ),
                        ),
                      }),
                      v.description('An individual classification.'),
                    ),
                  ),
                  v.description(
                    'The actual list of classifications that are present on\nthis template.',
                  ),
                ),
              }),
              v.description('The `enum` field which holds all the valid classification\nvalues.'),
            ),
          ),
          v.description(
            'The classification template requires exactly\none field, which holds\nall the valid classification values.',
          ),
        ),
      }),
    )
    .output(ClassificationTemplateSchema),
  getMetadataCascadePolicies: oc
    .route({
      method: 'GET',
      path: '/metadata_cascade_policies',
      tags: ['Metadata cascade policies'],
      summary: 'List metadata cascade policies',
      description:
        'Retrieves a list of all the metadata cascade policies\nthat are applied to a given folder. This can not be used on the root\nfolder with ID `0`.',
      successDescription: 'Returns a list of metadata cascade policies.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        owner_enterprise_id: v.optional(v.string()),
        marker: v.optional(v.string()),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
      }),
    )
    .output(MetadataCascadePoliciesSchema),
  postMetadataCascadePolicies: oc
    .route({
      method: 'POST',
      path: '/metadata_cascade_policies',
      tags: ['Metadata cascade policies'],
      summary: 'Create metadata cascade policy',
      description:
        'Creates a new metadata cascade policy that applies a given\nmetadata template to a given folder and automatically\ncascades it down to any files within that folder.\n\nIn order for the policy to be applied a metadata instance must first\nbe applied to the folder the policy is to be applied to.',
      successStatus: 201,
      successDescription: 'Returns a new of metadata cascade policy.',
    })
    .input(
      v.object({
        folder_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the folder to apply the policy to. This folder will\nneed to already have an instance of the targeted metadata\ntemplate applied to it.',
          ),
          v.metadata({ examples: ['1234567'] }),
        ),
        scope: v.pipe(
          v.picklist(['global', 'enterprise']),
          v.description(
            'The scope of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.',
          ),
          v.metadata({ examples: ['enterprise'] }),
        ),
        templateKey: v.pipe(
          v.string(),
          v.description(
            "The key of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
          ),
          v.metadata({ examples: ['productInfo'] }),
        ),
      }),
    )
    .output(MetadataCascadePolicySchema),
  getMetadataCascadePoliciesMetadataCascadePolicyId: oc
    .route({
      method: 'GET',
      path: '/metadata_cascade_policies/{metadata_cascade_policy_id}',
      tags: ['Metadata cascade policies'],
      summary: 'Get metadata cascade policy',
      description: 'Retrieve a specific metadata cascade policy assigned to a folder.',
      successDescription: 'Returns a metadata cascade policy.',
    })
    .input(v.object({ metadata_cascade_policy_id: v.string() }))
    .output(MetadataCascadePolicySchema),
  deleteMetadataCascadePoliciesMetadataCascadePolicyId: oc
    .route({
      method: 'DELETE',
      path: '/metadata_cascade_policies/{metadata_cascade_policy_id}',
      tags: ['Metadata cascade policies'],
      summary: 'Remove metadata cascade policy',
      description: 'Deletes a metadata cascade policy.',
      successStatus: 204,
      successDescription: 'Returns an empty response when the policy\nis successfully deleted.',
    })
    .input(v.object({ metadata_cascade_policy_id: v.string() })),
  postMetadataCascadePoliciesMetadataCascadePolicyIdApply: oc
    .route({
      method: 'POST',
      path: '/metadata_cascade_policies/{metadata_cascade_policy_id}/apply',
      tags: ['Metadata cascade policies'],
      summary: 'Force-apply metadata cascade policy to folder',
      description:
        'Force the metadata on a folder with a metadata cascade policy to be applied to\nall of its children. This can be used after creating a new cascade policy to\nenforce the metadata to be cascaded down to all existing files within that\nfolder.',
      successStatus: 202,
      successDescription:
        'Returns an empty response when the API call was successful. The metadata\ncascade operation will be performed asynchronously.\n\nThe API call will return directly, before the cascade operation\nis complete. There is currently no API to check for the status of this\noperation.',
    })
    .input(
      v.object({
        metadata_cascade_policy_id: v.string(),
        conflict_resolution: v.pipe(
          v.picklist(['none', 'overwrite']),
          v.description(
            'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
          ),
          v.metadata({ examples: ['none'] }),
        ),
      }),
    ),
  postMetadataQueriesExecuteRead: oc
    .route({
      method: 'POST',
      path: '/metadata_queries/execute_read',
      tags: ['Search'],
      summary: 'Query files/folders by metadata',
      description:
        'For new integrations, use the [v2026.0 Query API](https://developer.box.com/reference/v2026.0/query-resources).\nThis is the latest version of the Query API, with advanced capabilities including multi-template queries and\nQuery Insights, and is the API we will continue to enhance with new Query capabilities.\n\nCreate a search using SQL-like syntax to return items that match specific\nmetadata.\n\nBy default, this endpoint returns only the most basic info about the items for\nwhich the query matches. To get additional fields for each item, including any\nof the metadata, use the `fields` attribute in the query.',
      successDescription: 'Returns a list of files and folders that match this metadata query.',
    })
    .input(MetadataQuerySchema)
    .output(MetadataQueryResultsSchema),
  getCommentsCommentId: oc
    .route({
      method: 'GET',
      path: '/comments/{comment_id}',
      tags: ['Comments'],
      summary: 'Get comment',
      description:
        'Retrieves the message and metadata for a specific comment, as well\nas information on the user who created the comment.',
      successDescription: 'Returns a full comment object.',
    })
    .input(
      v.object({
        comment_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(CommentFullSchema),
  putCommentsCommentId: oc
    .route({
      method: 'PUT',
      path: '/comments/{comment_id}',
      tags: ['Comments'],
      summary: 'Update comment',
      description: 'Update the message of a comment.',
      successDescription: 'Returns the updated comment object.',
    })
    .input(
      v.object({
        comment_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description('The text of the comment to update.'),
            v.metadata({ examples: ['Review completed!'] }),
          ),
        ),
      }),
    )
    .output(CommentFullSchema),
  deleteCommentsCommentId: oc
    .route({
      method: 'DELETE',
      path: '/comments/{comment_id}',
      tags: ['Comments'],
      summary: 'Remove comment',
      description: 'Permanently deletes a comment.',
      successStatus: 204,
      successDescription: 'Returns an empty response when the comment has been deleted.',
    })
    .input(v.object({ comment_id: v.string() })),
  postComments: oc
    .route({
      method: 'POST',
      path: '/comments',
      tags: ['Comments'],
      summary: 'Create comment',
      description:
        'Adds a comment by the user to a specific file, or\nas a reply to an other comment.',
      successStatus: 201,
      successDescription:
        'Returns the newly created comment object.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'The text of the comment.\n\nTo mention a user, use the `tagged_message`\nparameter instead.',
          ),
          v.metadata({ examples: ['Review completed!'] }),
        ),
        tagged_message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The text of the comment, including `@[user_id:name]`\nsomewhere in the message to mention another user, which\nwill send them an email notification, letting them know\nthey have been mentioned.\n\nThe `user_id` is the target user's ID, where the `name`\ncan be any custom phrase. In the Box UI this name will\nlink to the user's profile.\n\nIf you are not mentioning another user, use `message`\ninstead.",
            ),
            v.metadata({ examples: ['@[1234:John] Review completed!'] }),
          ),
        ),
        item: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the item.'),
              v.metadata({ examples: ['11446498'] }),
            ),
            type: v.pipe(
              v.picklist(['file', 'comment']),
              v.description('The type of the item that this comment will be placed on.'),
              v.metadata({ examples: ['file'] }),
            ),
          }),
          v.description('The item to attach the comment to.'),
        ),
      }),
    )
    .output(CommentFullSchema),
  getCollaborationsCollaborationId: oc
    .route({
      method: 'GET',
      path: '/collaborations/{collaboration_id}',
      tags: ['Collaborations'],
      summary: 'Get collaboration',
      description: 'Retrieves a single collaboration.',
      successDescription: 'Returns a collaboration object.',
    })
    .input(
      v.object({
        collaboration_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(CollaborationSchema),
  putCollaborationsCollaborationId: oc
    .route({
      method: 'PUT',
      path: '/collaborations/{collaboration_id}',
      tags: ['Collaborations'],
      summary: 'Update collaboration',
      description:
        'Updates a collaboration.\nCan be used to change the owner of an item, or to\naccept collaboration invites. In case of accepting collaboration invite, role is not required.',
      successDescription: 'Returns an updated collaboration object unless the owner has changed.',
    })
    .input(
      v.object({
        collaboration_id: v.string(),
        role: v.optional(
          v.pipe(
            v.picklist([
              'editor',
              'viewer',
              'previewer',
              'uploader',
              'previewer uploader',
              'viewer uploader',
              'co-owner',
              'owner',
            ]),
            v.description('The level of access granted.'),
            v.metadata({ examples: ['editor'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['pending', 'accepted', 'rejected']),
            v.description(
              'Set the status of a `pending` collaboration invitation,\neffectively accepting, or rejecting the invite.',
            ),
            v.metadata({ examples: ['accepted'] }),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Update the expiration date for the collaboration. At this date,\nthe collaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.\n\nAdditionally, a collaboration can only be given an\nexpiration if it was created after the **Automatically remove\ninvited collaborator** setting was enabled.',
            ),
            v.metadata({ examples: ['2019-08-29T23:59:00-07:00'] }),
          ),
        ),
        can_view_path: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly an owner or co-owners can invite collaborators with a `can_view_path` of\n`true`. Only an owner can update `can_view_path` on existing collaborations.\n\n`can_view_path` can only be used for folder collaborations.\n\nWhen you delete a folder with `can_view_path=true`, collaborators may still see the parent path. \nFor instructions on how to remove this, see \n[Even though a folder invited via can_view_path is deleted, the path remains displayed](https://support.box.com/hc/en-us/articles/37472814319891-Even-though-a-folder-invited-via-can-view-path-is-deleted-the-path-remains-displayed).",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(CollaborationSchema),
  deleteCollaborationsCollaborationId: oc
    .route({
      method: 'DELETE',
      path: '/collaborations/{collaboration_id}',
      tags: ['Collaborations'],
      summary: 'Remove collaboration',
      description: 'Deletes a single collaboration.',
      successStatus: 204,
      successDescription:
        'A blank response is returned if the collaboration was\nsuccessfully deleted.',
    })
    .input(v.object({ collaboration_id: v.string() })),
  getCollaborations: oc
    .route({
      method: 'GET',
      path: '/collaborations',
      tags: ['Collaborations (List)'],
      summary: 'List pending collaborations',
      description: 'Retrieves all pending collaboration invites for this user.',
      successDescription:
        'Returns a collection of pending collaboration objects.\n\nIf the user has no pending collaborations, the collection\nwill be empty.',
    })
    .input(
      v.object({
        status: v.literal('pending'),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(CollaborationsOffsetPaginatedSchema),
  postCollaborations: oc
    .route({
      method: 'POST',
      path: '/collaborations',
      tags: ['Collaborations'],
      summary: 'Create collaboration',
      description:
        "Adds a collaboration for a single user or a single group to a file\nor folder.\n\nCollaborations can be created using email address, user IDs, or a\ngroup IDs.\n\nIf a collaboration is being created with a group, access to\nthis endpoint is dependent on the group's ability to be invited.\n\nIf collaboration is in `pending` status, field `name` is redacted when:\n- a collaboration was created using `user_id`,\n- a collaboration was created using `login`.",
      successStatus: 201,
      successDescription: 'Returns a new collaboration object.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        notify: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        item: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.picklist(['file', 'folder']),
                v.description(
                  'The type of the item that this collaboration will be\ngranted access to.',
                ),
                v.metadata({ examples: ['file'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('The ID of the item that will be granted access to.'),
                v.metadata({ examples: ['11446498'] }),
              ),
            }),
          ),
          v.description('The item to attach the comment to.'),
        ),
        accessible_by: v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['user', 'group']),
              v.description('The type of collaborator to invite.'),
              v.metadata({ examples: ['user'] }),
            ),
            id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
                ),
                v.metadata({ examples: ['23522323'] }),
              ),
            ),
            login: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The email address of the user to grant access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
                ),
                v.metadata({ examples: ['john@example.com'] }),
              ),
            ),
          }),
          v.description('The user or group to give access to the item.'),
        ),
        role: v.pipe(
          v.picklist([
            'editor',
            'viewer',
            'previewer',
            'uploader',
            'previewer uploader',
            'viewer uploader',
            'co-owner',
          ]),
          v.description('The level of access granted.'),
          v.metadata({ examples: ['editor'] }),
        ),
        is_access_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If set to `true`, collaborators have access to\nshared items, but such items won't be visible in the\nAll Files list. Additionally, collaborators won't\nsee the path to the root folder for the\nshared item.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        can_view_path: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Determines if the invited users can see the entire parent path to\nthe associated folder. The user will not gain privileges in any\nparent folder and therefore can not see content the user is not\ncollaborated on.\n\nBe aware that this meaningfully increases the time required to load the\ninvitee's **All Files** page. We recommend you limit the number of\ncollaborations with `can_view_path` enabled to 1,000 per user.\n\nOnly an owner or co-owners can invite collaborators with a `can_view_path` of\n`true`. Only an owner can update `can_view_path` on existing collaborations.\n\n`can_view_path` can only be used for folder collaborations.\n\nWhen you delete a folder with `can_view_path=true`, collaborators may still see the parent path. \nFor instructions on how to remove this, see \n[Even though a folder invited via can_view_path is deleted, the path remains displayed](https://support.box.com/hc/en-us/articles/37472814319891-Even-though-a-folder-invited-via-can-view-path-is-deleted-the-path-remains-displayed).",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Set the expiration date for the collaboration. At this date, the\ncollaboration will be automatically removed from the item.\n\nThis feature will only work if the **Automatically remove invited\ncollaborators: Allow folder owners to extend the expiry date**\nsetting has been enabled in the **Enterprise Settings**\nof the **Admin Console**. When the setting is not enabled,\ncollaborations can not have an expiry date and a value for this\nfield will be result in an error.',
            ),
            v.metadata({ examples: ['2019-08-29T23:59:00-07:00'] }),
          ),
        ),
      }),
    )
    .output(CollaborationSchema),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['Search'],
      summary: 'Search for content',
      description:
        'Searches for files, folders, web links, and shared files across the\nusers content or across the entire enterprise.',
      successDescription:
        'Returns a collection of search results. If there are no matching\nsearch results, the `entries` array will be empty.',
    })
    .input(
      v.object({
        query: v.optional(v.string()),
        scope: v.optional(
          v.optional(v.picklist(['user_content', 'enterprise_content']), 'user_content'),
        ),
        file_extensions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        created_at_range: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        updated_at_range: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        size_range: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        owner_user_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        recent_updater_user_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ancestor_folder_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        content_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['name', 'description', 'file_content', 'comments', 'tags'])),
          ),
        ),
        type: v.optional(v.picklist(['file', 'folder', 'web_link'])),
        trash_content: v.optional(
          v.optional(
            v.picklist(['non_trashed_only', 'trashed_only', 'all_items']),
            'non_trashed_only',
          ),
        ),
        mdfilters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MetadataFilterSchema),
            v.length(1),
          ),
        ),
        sort: v.optional(v.optional(v.picklist(['modified_at', 'relevance']), 'relevance')),
        direction: v.optional(v.optional(v.picklist(['DESC', 'ASC']), 'DESC')),
        limit: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.maxValue(200n),
            ),
            '30',
          ),
        ),
        include_recent_shared_links: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        deleter_user_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deleted_at_range: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(SearchResultsResponseSchema),
  postTasks: oc
    .route({
      method: 'POST',
      path: '/tasks',
      tags: ['Tasks'],
      summary: 'Create task',
      description:
        'Creates a single task on a file. This task is not assigned to any user and\nwill need to be assigned separately.',
      successStatus: 201,
      successDescription: 'Returns the newly created task.',
    })
    .input(
      v.object({
        item: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of the file.'),
                v.metadata({ examples: ['11446498'] }),
              ),
              type: v.pipe(
                v.literal('file'),
                v.description('The value will always be `file`.'),
                v.metadata({ examples: ['file'] }),
              ),
            }),
          ),
          v.description('The file to attach the task to.'),
        ),
        action: v.pipe(
          v.optional(v.picklist(['review', 'complete']), 'review'),
          v.description(
            'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or,\nrejected\n* `complete` defines a general task which can be completed.',
          ),
          v.metadata({ examples: ['review'] }),
        ),
        message: v.pipe(
          v.optional(v.string(), ''),
          v.description('An optional message to include with the task.'),
          v.metadata({ examples: ['Please review'] }),
        ),
        due_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Defines when the task is due. Defaults to `null` if not\nprovided.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        ),
        completion_rule: v.pipe(
          v.optional(v.picklist(['all_assignees', 'any_assignee']), 'all_assignees'),
          v.description(
            'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
          ),
          v.metadata({ examples: ['all_assignees'] }),
        ),
      }),
    )
    .output(TaskSchema),
  getTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_id}',
      tags: ['Tasks'],
      summary: 'Get task',
      description: 'Retrieves information about a specific task.',
      successDescription: 'Returns a task object.',
    })
    .input(v.object({ task_id: v.string() }))
    .output(TaskSchema),
  putTasksTaskId: oc
    .route({
      method: 'PUT',
      path: '/tasks/{task_id}',
      tags: ['Tasks'],
      summary: 'Update task',
      description:
        "Updates a task. This can be used to update a task's configuration, or to\nupdate its completion state.",
      successDescription: 'Returns the updated task object.',
    })
    .input(
      v.object({
        task_id: v.string(),
        action: v.optional(
          v.pipe(
            v.picklist(['review', 'complete']),
            v.description(
              'The action the task assignee will be prompted to do. Must be\n\n* `review` defines an approval task that can be approved or\nrejected,\n* `complete` defines a general task which can be completed.',
            ),
            v.metadata({ examples: ['review'] }),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description('The message included with the task.'),
            v.metadata({ examples: ['Please review'] }),
          ),
        ),
        due_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the task is due at.'),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        ),
        completion_rule: v.optional(
          v.pipe(
            v.picklist(['all_assignees', 'any_assignee']),
            v.description(
              'Defines which assignees need to complete this task before the task\nis considered completed.\n\n* `all_assignees` (default) requires all assignees to review or\napprove the task in order for it to be considered completed.\n* `any_assignee` accepts any one assignee to review or\napprove the task in order for it to be considered completed.',
            ),
            v.metadata({ examples: ['all_assignees'] }),
          ),
        ),
      }),
    )
    .output(TaskSchema),
  deleteTasksTaskId: oc
    .route({
      method: 'DELETE',
      path: '/tasks/{task_id}',
      tags: ['Tasks'],
      summary: 'Remove task',
      description: 'Removes a task from a file.',
      successStatus: 204,
      successDescription: 'Returns an empty response when the task was successfully deleted.',
    })
    .input(v.object({ task_id: v.string() })),
  getTasksTaskIdAssignments: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_id}/assignments',
      tags: ['Task assignments'],
      summary: 'List task assignments',
      description: 'Lists all of the assignments for a given task.',
      successDescription:
        'Returns a collection of task assignment defining what task on\na file has been assigned to which users and by who.',
    })
    .input(v.object({ task_id: v.string() }))
    .output(TaskAssignmentsSchema),
  postTaskAssignments: oc
    .route({
      method: 'POST',
      path: '/task_assignments',
      tags: ['Task assignments'],
      summary: 'Assign task',
      description:
        'Assigns a task to a user.\n\nA task can be assigned to more than one user by creating multiple\nassignments.',
      successStatus: 201,
      successDescription: 'Returns a new task assignment object.',
    })
    .input(
      v.object({
        task: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the task.'),
              v.metadata({ examples: ['11446498'] }),
            ),
            type: v.pipe(
              v.literal('task'),
              v.description('The type of the item to assign.'),
              v.metadata({ examples: ['task'] }),
            ),
          }),
          v.description('The task to assign to a user.'),
        ),
        assign_to: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the user to assign to the\ntask.\n\nTo specify a user by their email\naddress use the `login` parameter.',
                ),
                v.metadata({ examples: ['3242343'] }),
              ),
              login: v.pipe(
                v.string(),
                v.description(
                  'The email address of the user to assign to the task.\nTo specify a user by their user ID please use the `id` parameter.',
                ),
                v.metadata({ examples: ['john@example.com'] }),
              ),
            }),
          ),
          v.description('The user to assign the task to.'),
        ),
      }),
    )
    .output(TaskAssignmentSchema),
  getTaskAssignmentsTaskAssignmentId: oc
    .route({
      method: 'GET',
      path: '/task_assignments/{task_assignment_id}',
      tags: ['Task assignments'],
      summary: 'Get task assignment',
      description: 'Retrieves information about a task assignment.',
      successDescription:
        'Returns a task assignment, specifying who the task has been assigned to\nand by whom.',
    })
    .input(v.object({ task_assignment_id: v.string() }))
    .output(TaskAssignmentSchema),
  putTaskAssignmentsTaskAssignmentId: oc
    .route({
      method: 'PUT',
      path: '/task_assignments/{task_assignment_id}',
      tags: ['Task assignments'],
      summary: 'Update task assignment',
      description:
        'Updates a task assignment. This endpoint can be\nused to update the state of a task assigned to a user.',
      successDescription: 'Returns the updated task assignment object.',
    })
    .input(
      v.object({
        task_assignment_id: v.string(),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional message by the assignee that can be added to the task.'),
            v.metadata({ examples: ['Looks good to me'] }),
          ),
        ),
        resolution_state: v.optional(
          v.pipe(
            v.picklist(['completed', 'incomplete', 'approved', 'rejected']),
            v.description(
              'The state of the task assigned to the user.\n\n* For a task with an `action` value of `complete` this can be\n`incomplete` or `completed`.\n* For a task with an `action` of `review` this can be\n`incomplete`, `approved`, or `rejected`.',
            ),
            v.metadata({ examples: ['completed'] }),
          ),
        ),
      }),
    )
    .output(TaskAssignmentSchema),
  deleteTaskAssignmentsTaskAssignmentId: oc
    .route({
      method: 'DELETE',
      path: '/task_assignments/{task_assignment_id}',
      tags: ['Task assignments'],
      summary: 'Unassign task',
      description: 'Deletes a specific task assignment.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when the task\nassignment was successfully deleted.',
    })
    .input(v.object({ task_assignment_id: v.string() })),
  getSharedItems: oc
    .route({
      method: 'GET',
      path: '/shared_items',
      tags: ['Shared links (Files)'],
      summary: 'Find file for shared link',
      description:
        'Returns the file represented by a shared link.\n\nA shared file can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared file when only given a shared link.\n\nThe `shared_link_permission_options` array field can be returned\nby requesting it in the `fields` query parameter.',
      successDescription:
        'Returns a full file resource if the shared link is valid and\nthe user has access to it.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(FileFullSchema),
  getFilesFileIdGetSharedLink: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}#get_shared_link',
      tags: ['Shared links (Files)'],
      summary: 'Get shared link for file',
      description: 'Gets the information for a shared link on a file.',
      successDescription:
        'Returns the base representation of a file with the\nadditional shared link information.',
    })
    .input(v.object({ file_id: v.string(), fields: v.string() }))
    .output(FileFullSchema),
  putFilesFileIdAddSharedLink: oc
    .route({
      method: 'PUT',
      path: '/files/{file_id}#add_shared_link',
      tags: ['Shared links (Files)'],
      summary: 'Add shared link to file',
      description: 'Adds a shared link to a file.',
      successDescription:
        'Returns the base representation of a file with a new shared\nlink attached.',
    })
    .input(
      v.object({
        file_id: v.string(),
        fields: v.string(),
        shared_link: v.optional(
          v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                permissions: v.partial(
                  v.object({
                    can_download: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_preview: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_edit: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                ),
                one_time_passcode: v.intersect([
                  SharedLinkOtpWritableSchema,
                  v.pipe(
                    v.any(),
                    v.description('One-time-passcode (OTP) settings for the shared link.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
            ),
          ),
        ),
      }),
    )
    .output(FileFullSchema),
  putFilesFileIdUpdateSharedLink: oc
    .route({
      method: 'PUT',
      path: '/files/{file_id}#update_shared_link',
      tags: ['Shared links (Files)'],
      summary: 'Update shared link on file',
      description: 'Updates a shared link on a file.',
      successDescription:
        'Returns a basic representation of the file, with the updated shared\nlink attached.',
    })
    .input(
      v.object({
        file_id: v.string(),
        fields: v.string(),
        shared_link: v.optional(
          v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                permissions: v.partial(
                  v.object({
                    can_download: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_preview: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_edit: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                ),
                one_time_passcode: v.intersect([
                  SharedLinkOtpWritableSchema,
                  v.pipe(
                    v.any(),
                    v.description('One-time-passcode (OTP) settings for the shared link.'),
                  ),
                ]),
              }),
            ),
            v.description('The settings for the shared link to update.'),
          ),
        ),
      }),
    )
    .output(FileFullSchema),
  putFilesFileIdRemoveSharedLink: oc
    .route({
      method: 'PUT',
      path: '/files/{file_id}#remove_shared_link',
      tags: ['Shared links (Files)'],
      summary: 'Remove shared link from file',
      description: 'Removes a shared link from a file.',
      successDescription: 'Returns a basic representation of a file, with the shared link removed.',
    })
    .input(
      v.object({
        file_id: v.string(),
        fields: v.string(),
        shared_link: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'By setting this value to `null`, the shared link\nis removed from the file.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(FileFullSchema),
  getSharedItemsFolders: oc
    .route({
      method: 'GET',
      path: '/shared_items#folders',
      tags: ['Shared links (Folders)'],
      summary: 'Find folder for shared link',
      description:
        'Return the folder represented by a shared link.\n\nA shared folder can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared folder when only given a shared link.',
      successDescription:
        'Returns a full folder resource if the shared link is valid and\nthe user has access to it.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(FolderFullSchema),
  getFoldersFolderIdGetSharedLink: oc
    .route({
      method: 'GET',
      path: '/folders/{folder_id}#get_shared_link',
      tags: ['Shared links (Folders)'],
      summary: 'Get shared link for folder',
      description: 'Gets the information for a shared link on a folder.',
      successDescription:
        'Returns the base representation of a folder with the\nadditional shared link information.',
    })
    .input(v.object({ folder_id: v.string(), fields: v.string() }))
    .output(FolderFullSchema),
  putFoldersFolderIdAddSharedLink: oc
    .route({
      method: 'PUT',
      path: '/folders/{folder_id}#add_shared_link',
      tags: ['Shared links (Folders)'],
      summary: 'Add shared link to folder',
      description: 'Adds a shared link to a folder.',
      successDescription:
        'Returns the base representation of a folder with a new shared\nlink attached.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        fields: v.string(),
        shared_link: v.optional(
          v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                permissions: v.partial(
                  v.object({
                    can_download: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_preview: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_edit: v.pipe(
                      v.boolean(),
                      v.description(
                        'This value can only be `false` for items\nwith a `type` of `folder`.',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                  }),
                ),
                one_time_passcode: v.intersect([
                  SharedLinkOtpWritableSchema,
                  v.pipe(
                    v.any(),
                    v.description('One-time-passcode (OTP) settings for the shared link.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'The settings for the shared link to create on the folder.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
            ),
          ),
        ),
      }),
    )
    .output(FolderFullSchema),
  putFoldersFolderIdUpdateSharedLink: oc
    .route({
      method: 'PUT',
      path: '/folders/{folder_id}#update_shared_link',
      tags: ['Shared links (Folders)'],
      summary: 'Update shared link on folder',
      description: 'Updates a shared link on a folder.',
      successDescription:
        'Returns a basic representation of the folder, with the updated shared\nlink attached.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        fields: v.string(),
        shared_link: v.optional(
          v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.string(),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                permissions: v.partial(
                  v.object({
                    can_download: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_preview: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_edit: v.pipe(
                      v.boolean(),
                      v.description(
                        'This value can only be `false` for items\nwith a `type` of `folder`.',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                  }),
                ),
                one_time_passcode: v.intersect([
                  SharedLinkOtpWritableSchema,
                  v.pipe(
                    v.any(),
                    v.description('One-time-passcode (OTP) settings for the shared link.'),
                  ),
                ]),
              }),
            ),
            v.description('The settings for the shared link to update.'),
          ),
        ),
      }),
    )
    .output(FolderFullSchema),
  putFoldersFolderIdRemoveSharedLink: oc
    .route({
      method: 'PUT',
      path: '/folders/{folder_id}#remove_shared_link',
      tags: ['Shared links (Folders)'],
      summary: 'Remove shared link from folder',
      description: 'Removes a shared link from a folder.',
      successDescription:
        'Returns a basic representation of a folder, with the shared link removed.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        fields: v.string(),
        shared_link: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'By setting this value to `null`, the shared link\nis removed from the folder.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(FolderFullSchema),
  postWebLinks: oc
    .route({
      method: 'POST',
      path: '/web_links',
      tags: ['Web links'],
      summary: 'Create web link',
      description: 'Creates a web link object within a folder.',
      successDescription: 'Returns the newly created web link object.',
    })
    .input(
      v.object({
        url: v.pipe(
          v.string(),
          v.description(
            'The URL that this web link links to. Must start with\n`"http://"` or `"https://"`.',
          ),
          v.metadata({ examples: ['https://box.com'] }),
        ),
        parent: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of parent folder.'),
              v.metadata({ examples: ['0'] }),
            ),
          }),
          v.description('The parent folder to create the web link within.'),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the web link. Defaults to the URL if not set.'),
            v.metadata({ examples: ['Box Website'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the web link.'),
            v.metadata({ examples: ['Cloud Content Management'] }),
          ),
        ),
      }),
    )
    .output(WebLinkSchema),
  getWebLinksWebLinkId: oc
    .route({
      method: 'GET',
      path: '/web_links/{web_link_id}',
      tags: ['Web links'],
      summary: 'Get web link',
      description: 'Retrieve information about a web link.',
      successDescription: 'Returns the web link object.',
    })
    .input(v.object({ web_link_id: v.string() }))
    .output(WebLinkSchema),
  postWebLinksWebLinkId: oc
    .route({
      method: 'POST',
      path: '/web_links/{web_link_id}',
      tags: ['Trashed web links'],
      summary: 'Restore web link',
      description:
        'Restores a web link that has been moved to the trash.\n\nAn optional new parent ID can be provided to restore the  web link to in case\nthe original folder has been deleted.',
      successStatus: 201,
      successDescription: 'Returns a web link object when it has been restored.',
    })
    .input(
      v.object({
        web_link_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional new name for the web link.'),
            v.metadata({ examples: ['Restored.docx'] }),
          ),
        ),
        parent: v.optional(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item.'),
                    v.metadata({ examples: ['123'] }),
                  ),
                }),
              ),
              v.description('The parent for this item.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'Specifies an optional ID of a folder to restore the web link\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the web link to if the original location\nhas been deleted.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(TrashWebLinkRestoredSchema),
  putWebLinksWebLinkId: oc
    .route({
      method: 'PUT',
      path: '/web_links/{web_link_id}',
      tags: ['Web links'],
      summary: 'Update web link',
      description: 'Updates a web link object.',
      successDescription: 'Returns the updated web link object.',
    })
    .input(
      v.object({
        web_link_id: v.string(),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The new URL that the web link links to. Must start with\n`"http://"` or `"https://"`.',
            ),
            v.metadata({ examples: ['https://box.com'] }),
          ),
        ),
        parent: v.optional(
          v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of parent item.'),
                    v.metadata({ examples: ['123'] }),
                  ),
                  user_id: v.pipe(
                    v.string(),
                    v.description(
                      'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
                    ),
                    v.metadata({ examples: ['12346930'] }),
                  ),
                }),
              ),
              v.description('The parent for this item.'),
            ),
            v.pipe(
              v.any(),
              v.description(
                'The new parent folder to put the web link in.\nUse this to move the web link to a different folder.',
              ),
            ),
          ]),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A new name for the web link. Defaults to the URL if not set.'),
            v.metadata({ examples: ['Box Website'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A new description of the web link.'),
            v.metadata({ examples: ['Cloud Content Management'] }),
          ),
        ),
        shared_link: v.optional(
          v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-not-use-this-password'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                one_time_passcode: v.intersect([
                  SharedLinkOtpWritableSchema,
                  v.pipe(
                    v.any(),
                    v.description('One-time-passcode (OTP) settings for the shared link.'),
                  ),
                ]),
              }),
            ),
            v.description('The settings for the shared link to update.'),
          ),
        ),
      }),
    )
    .output(WebLinkSchema),
  deleteWebLinksWebLinkId: oc
    .route({
      method: 'DELETE',
      path: '/web_links/{web_link_id}',
      tags: ['Web links'],
      summary: 'Remove web link',
      description: 'Deletes a web link.',
      successStatus: 204,
      successDescription:
        'An empty response will be returned when the web link\nwas successfully deleted.',
    })
    .input(v.object({ web_link_id: v.string() })),
  getWebLinksWebLinkIdTrash: oc
    .route({
      method: 'GET',
      path: '/web_links/{web_link_id}/trash',
      tags: ['Trashed web links'],
      summary: 'Get trashed web link',
      description: 'Retrieves a web link that has been moved to the trash.',
      successDescription:
        'Returns the web link that was trashed,\nincluding information about when the it\nwas moved to the trash.',
    })
    .input(
      v.object({
        web_link_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(TrashWebLinkSchema),
  deleteWebLinksWebLinkIdTrash: oc
    .route({
      method: 'DELETE',
      path: '/web_links/{web_link_id}/trash',
      tags: ['Trashed web links'],
      summary: 'Permanently remove web link',
      description:
        'Permanently deletes a web link that is in the trash.\nThis action cannot be undone.',
      successStatus: 204,
      successDescription: 'Returns an empty response when the web link was\npermanently deleted.',
    })
    .input(v.object({ web_link_id: v.string() })),
  getSharedItemsWebLinks: oc
    .route({
      method: 'GET',
      path: '/shared_items#web_links',
      tags: ['Shared links (Web Links)'],
      summary: 'Find web link for shared link',
      description:
        'Returns the web link represented by a shared link.\n\nA shared web link can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared web link when only given a shared link.',
      successDescription:
        'Returns a full web link resource if the shared link is valid and\nthe user has access to it.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(WebLinkSchema),
  getWebLinksWebLinkIdGetSharedLink: oc
    .route({
      method: 'GET',
      path: '/web_links/{web_link_id}#get_shared_link',
      tags: ['Shared links (Web Links)'],
      summary: 'Get shared link for web link',
      description: 'Gets the information for a shared link on a web link.',
      successDescription:
        'Returns the base representation of a web link with the\nadditional shared link information.',
    })
    .input(v.object({ web_link_id: v.string(), fields: v.string() }))
    .output(WebLinkSchema),
  putWebLinksWebLinkIdAddSharedLink: oc
    .route({
      method: 'PUT',
      path: '/web_links/{web_link_id}#add_shared_link',
      tags: ['Shared links (Web Links)'],
      summary: 'Add shared link to web link',
      description: 'Adds a shared link to a web link.',
      successDescription:
        'Returns the base representation of a web link with a new shared\nlink attached.',
    })
    .input(
      v.object({
        web_link_id: v.string(),
        fields: v.string(),
        shared_link: v.optional(
          v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                permissions: v.partial(
                  v.object({
                    can_download: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_preview: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_edit: v.pipe(
                      v.boolean(),
                      v.description('This value can only be `true` is `type` is `file`.'),
                      v.metadata({ examples: [false] }),
                    ),
                  }),
                ),
                one_time_passcode: v.intersect([
                  SharedLinkOtpWritableSchema,
                  v.pipe(
                    v.any(),
                    v.description('One-time-passcode (OTP) settings for the shared link.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'The settings for the shared link to create on the web link.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
            ),
          ),
        ),
      }),
    )
    .output(WebLinkSchema),
  putWebLinksWebLinkIdUpdateSharedLink: oc
    .route({
      method: 'PUT',
      path: '/web_links/{web_link_id}#update_shared_link',
      tags: ['Shared links (Web Links)'],
      summary: 'Update shared link on web link',
      description: 'Updates a shared link on a web link.',
      successDescription:
        'Returns a basic representation of the web link, with the updated shared\nlink attached.',
    })
    .input(
      v.object({
        web_link_id: v.string(),
        fields: v.string(),
        shared_link: v.optional(
          v.pipe(
            v.partial(
              v.object({
                access: v.pipe(
                  v.picklist(['open', 'company', 'collaborators']),
                  v.description(
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  ),
                  v.metadata({ examples: ['open'] }),
                ),
                password: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  ),
                  v.metadata({ examples: ['do-n8t-use-this-Password'] }),
                ),
                vanity_name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(12)),
                  v.description(
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  ),
                  v.metadata({ examples: ['my-shared-link'] }),
                ),
                unshared_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  ),
                  v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
                ),
                permissions: v.partial(
                  v.object({
                    can_download: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_preview: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    can_edit: v.pipe(
                      v.boolean(),
                      v.description('This value can only be `true` is `type` is `file`.'),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                ),
                one_time_passcode: v.intersect([
                  SharedLinkOtpWritableSchema,
                  v.pipe(
                    v.any(),
                    v.description('One-time-passcode (OTP) settings for the shared link.'),
                  ),
                ]),
              }),
            ),
            v.description('The settings for the shared link to update.'),
          ),
        ),
      }),
    )
    .output(WebLinkSchema),
  putWebLinksWebLinkIdRemoveSharedLink: oc
    .route({
      method: 'PUT',
      path: '/web_links/{web_link_id}#remove_shared_link',
      tags: ['Shared links (Web Links)'],
      summary: 'Remove shared link from web link',
      description: 'Removes a shared link from a web link.',
      successDescription:
        'Returns a basic representation of a web link, with the\nshared link removed.',
    })
    .input(
      v.object({
        web_link_id: v.string(),
        fields: v.string(),
        shared_link: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'By setting this value to `null`, the shared link\nis removed from the web link.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(WebLinkSchema),
  getSharedItemsAppItems: oc
    .route({
      method: 'GET',
      path: '/shared_items#app_items',
      tags: ['Shared links (App Items)'],
      summary: 'Find app item for shared link',
      description:
        'Returns the app item represented by a shared link.\n\nThe link can originate from the current enterprise or another.',
      successDescription:
        'Returns a full app item resource if the shared link is valid and\nthe user has access to it.',
    })
    .output(AppItemSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'List enterprise users',
      description:
        'Returns a list of all users for the Enterprise along with their `user_id`,\n`public_name`, and `login`.\n\nThe application and the authenticated user need to\nhave the permission to look up users in the entire\nenterprise.',
      successDescription: 'Returns all of the users in the enterprise.',
    })
    .input(
      v.object({
        filter_term: v.optional(v.string()),
        user_type: v.optional(v.picklist(['all', 'managed', 'external'])),
        external_app_user_id: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        usemarker: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    )
    .output(UsersSchema),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['Users'],
      summary: 'Create user',
      description:
        'Creates a new managed user in an enterprise. This endpoint\nis only available to users and applications with the right\nadmin permissions.',
      successStatus: 201,
      successDescription: 'Returns a user object for the newly created user.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('The name of the user.'),
          v.metadata({ examples: ['Aaron Levie'] }),
        ),
        login: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address the user uses to log in\n\nRequired, unless `is_platform_access_only`\nis set to `true`.',
            ),
            v.metadata({ examples: ['boss@box.com'] }),
          ),
        ),
        is_platform_access_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Specifies that the user is an app user.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist(['coadmin', 'user']),
            v.description('The user’s enterprise role.'),
            v.metadata({ examples: ['user'] }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
            ),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        is_sync_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the user can use Box Sync.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        job_title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The user’s job title.'),
            v.metadata({ examples: ['CEO'] }),
          ),
        ),
        phone: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The user’s phone number.'),
            v.metadata({ examples: ['6509241374'] }),
          ),
        ),
        address: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The user’s address.'),
            v.metadata({ examples: ['900 Jefferson Ave, Redwood City, CA 94063'] }),
          ),
        ),
        space_amount: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
            ),
            v.metadata({ examples: [11345156112] }),
          ),
        ),
        tracking_codes: v.optional(
          v.pipe(
            v.array(TrackingCodeSchema),
            v.description(
              'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
            ),
          ),
        ),
        can_see_managed_users: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the user can see other enterprise users in their\ncontact list.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's timezone."),
            v.metadata({ examples: ['Africa/Bujumbura'] }),
          ),
        ),
        is_external_collab_restricted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_exempt_from_device_limits: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to exempt the user from enterprise device limits.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_exempt_from_login_verification: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the user must use two-factor authentication.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload']),
            v.description("The user's account status."),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        external_app_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.',
            ),
            v.metadata({ examples: ['my-user-1234'] }),
          ),
        ),
      }),
    )
    .output(UserFullSchema),
  getUsersMe: oc
    .route({
      method: 'GET',
      path: '/users/me',
      tags: ['Users'],
      summary: 'Get current user',
      description:
        'Retrieves information about the user who is currently authenticated.\n\nIn the case of a client-side authenticated OAuth 2.0 application\nthis will be the user who authorized the app.\n\nIn the case of a JWT, server-side authenticated application\nthis will be the service account that belongs to the application\nby default.\n\nUse the `As-User` header to change who this API call is made on behalf of.',
      successDescription: 'Returns a single user object.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(UserFullSchema),
  postUsersTerminateSessions: oc
    .route({
      method: 'POST',
      path: '/users/terminate_sessions',
      tags: ['Session termination'],
      summary: 'Create jobs to terminate users session',
      description:
        "Validates the roles and permissions of the user,\nand creates asynchronous jobs\nto terminate the user's sessions.\nReturns the status for the POST request.",
      successStatus: 202,
      successDescription: 'Returns a message about the request status.',
    })
    .input(
      v.object({
        user_ids: v.pipe(
          v.array(v.string()),
          v.description('A list of user IDs.'),
          v.metadata({ examples: [['123456', '456789']] }),
        ),
        user_logins: v.pipe(
          v.array(v.string()),
          v.description('A list of user logins.'),
          v.metadata({ examples: [['user@sample.com', 'user2@sample.com']] }),
        ),
      }),
    )
    .output(SessionTerminationMessageSchema),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}',
      tags: ['Users'],
      summary: 'Get user',
      description:
        'Retrieves information about a user in the enterprise.\n\nThe application and the authenticated user need to\nhave the permission to look up users in the entire\nenterprise.\n\nThis endpoint also returns a limited set of information\nfor external users who are collaborated on content\nowned by the enterprise for authenticated users with the\nright scopes. In this case, disallowed fields will return\nnull instead.',
      successDescription:
        'Returns a single user object.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields using the [fields](#parameter-fields)\nparameter.',
    })
    .input(
      v.object({
        user_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(UserFullSchema),
  putUsersUserId: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}',
      tags: ['Users'],
      summary: 'Update user',
      description:
        'Updates a managed or app user in an enterprise. This endpoint\nis only available to users and applications with the right\nadmin permissions.',
      successDescription: 'Returns the updated user object.',
    })
    .input(
      v.object({
        user_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        enterprise: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Set this to `null` to roll the user out of the enterprise\nand make them a free user.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        notify: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the user should receive an email when they\nare rolled out of an enterprise.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('The name of the user.'),
            v.metadata({ examples: ['Aaron Levie'] }),
          ),
        ),
        login: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The email address the user uses to log in\n\nNote: If the target user's email is not confirmed, then the\nprimary login address cannot be changed.",
            ),
            v.metadata({ examples: ['somename@box.com'] }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist(['coadmin', 'user']),
            v.description('The user’s enterprise role.'),
            v.metadata({ examples: ['user'] }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
            ),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        is_sync_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the user can use Box Sync.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        job_title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The user’s job title.'),
            v.metadata({ examples: ['CEO'] }),
          ),
        ),
        phone: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The user’s phone number.'),
            v.metadata({ examples: ['6509241374'] }),
          ),
        ),
        address: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The user’s address.'),
            v.metadata({ examples: ['900 Jefferson Ave, Redwood City, CA 94063'] }),
          ),
        ),
        tracking_codes: v.optional(
          v.pipe(
            v.array(TrackingCodeSchema),
            v.description(
              'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
            ),
          ),
        ),
        can_see_managed_users: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the user can see other enterprise users in their\ncontact list.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's timezone."),
            v.metadata({ examples: ['Africa/Bujumbura'] }),
          ),
        ),
        is_external_collab_restricted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_exempt_from_device_limits: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to exempt the user from enterprise device limits.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_exempt_from_login_verification: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the user must use two-factor authentication.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_password_reset_required: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the user is required to reset their password.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        is_collaborated_content_available_when_owner_inactive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether collaborators can access content owned by the user when\nthe user is inactive. This setting preserves existing\ncollaborator access and does not grant new permissions.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload']),
            v.description("The user's account status."),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        space_amount: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
            ),
            v.metadata({ examples: [11345156112] }),
          ),
        ),
        notification_email: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.string(),
                    v.description('The email address to send the notifications to.'),
                    v.metadata({ examples: ['notifications@example.com'] }),
                  ),
                }),
              ),
            ),
            v.description(
              "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.\n\nSet this value to `null` to remove the notification email.",
            ),
          ),
        ),
        external_app_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.\n\nNote: In order to update this field, you need to request a token\nusing the application that created the app user.',
            ),
            v.metadata({ examples: ['my-user-1234'] }),
          ),
        ),
      }),
    )
    .output(UserFullSchema),
  deleteUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}',
      tags: ['Users'],
      summary: 'Delete user',
      description:
        "Deletes a user. By default, this operation fails if the user\nstill owns any content. \nTo proceed, move their owned content first, or use the `force` parameter to delete\nthe user and their files.\n\nIf the enterprise has a retention policy, including a retired one, or a\nlegal hold that is not fully released, you can't delete a user who owns\ncontent, even with `force`. Transfer the user's content first by using the\n[Transfer owned folders](https://developer.box.com/reference/put-users-id-folders-0)\nendpoint.",
      successStatus: 204,
      successDescription: 'Removes the user and returns an empty response.',
    })
    .input(
      v.object({
        user_id: v.string(),
        notify: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getUsersUserIdAvatar: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/avatar',
      tags: ['User avatars'],
      summary: 'Get user avatar',
      description: "Retrieves an image of a the user's avatar.",
      successDescription:
        'When an avatar can be found for the user the\nimage data will be returned in the body of the\nresponse.',
    })
    .input(v.object({ user_id: v.string() })),
  postUsersUserIdAvatar: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/avatar',
      tags: ['User avatars'],
      summary: 'Add or update user avatar',
      description: 'Adds or updates a user avatar.',
      successDescription:
        '`ok`: Returns the `pic_urls` object with URLs to existing\nuser avatars that were updated.',
    })
    .input(v.object({ user_id: v.string() }))
    .output(UserAvatarSchema),
  deleteUsersUserIdAvatar: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/avatar',
      tags: ['User avatars'],
      summary: 'Delete user avatar',
      description: 'Removes an existing user avatar.\nYou cannot reverse this operation.',
      successStatus: 204,
      successDescription: '`no_content`: Removes the avatar and returns an empty response.',
    })
    .input(v.object({ user_id: v.string() })),
  putUsersUserIdFolders0: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/folders/0',
      tags: ['Transfer folders'],
      summary: 'Transfer owned folders',
      description:
        "Move all of the items (files, folders and workflows) owned by a user into\nanother user's account.\n\nOnly the root folder (`0`) can be transferred.\n\nFolders can only be moved across users by users with administrative\npermissions.\n\nAll existing shared links and folder-level collaborations are transferred\nduring the operation. Please note that while collaborations at the individual\nfile-level are transferred during the operation, the collaborations are\ndeleted when the original user is deleted.\n\nIf the user has a large number of items across all folders, the call will\nbe run asynchronously. If the operation is not completed within 10 minutes,\nthe user will receive a 200 OK response, and the operation will continue running.\n\nIf the destination path has a metadata cascade policy attached to any of\nthe parent folders, a metadata cascade operation will be kicked off\nasynchronously.\n\nThere is currently no way to check for when this operation is finished.\n\nThe destination folder's name will be in the format `{User}'s Files and\nFolders`, where `{User}` is the display name of the user.\n\nTo make this API call your application will need to have the \"Read and write\nall files and folders stored in Box\" scope enabled.\n\nPlease make sure the destination user has access to `Relay` or `Relay Lite`,\nand has access to the files and folders involved in the workflows being\ntransferred.\n\nAdmins will receive an email when the operation is completed.",
      successDescription: 'Returns the information for the newly created\ndestination folder.',
    })
    .input(
      v.object({
        user_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        notify: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        owned_by: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the user who the folder will be\ntransferred to.'),
              v.metadata({ examples: ['1232234'] }),
            ),
          }),
          v.description('The user who the folder will be transferred to.'),
        ),
      }),
    )
    .output(FolderFullSchema),
  getUsersUserIdEmailAliases: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/email_aliases',
      tags: ['Email aliases'],
      summary: "List user's email aliases",
      description:
        'Retrieves all email aliases for a user. The collection\ndoes not include the primary login for the user.',
      successDescription: 'Returns a collection of email aliases.',
    })
    .input(v.object({ user_id: v.string() }))
    .output(EmailAliasesSchema),
  postUsersUserIdEmailAliases: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/email_aliases',
      tags: ['Email aliases'],
      summary: 'Create email alias',
      description: 'Adds a new email alias to a user account..',
      successStatus: 201,
      successDescription: 'Returns the newly created email alias object.',
    })
    .input(
      v.object({
        user_id: v.string(),
        email: v.pipe(
          v.string(),
          v.description(
            'The email address to add to the account as an alias.\n\nNote: The domain of the email alias needs to be registered\n to your enterprise.\nSee the [domain verification guide](\n  https://support.box.com/hc/en-us/articles/4408619650579-Domain-Verification\n  ) for steps to add a new domain.',
          ),
          v.metadata({ examples: ['alias@example.com'] }),
        ),
      }),
    )
    .output(EmailAliasSchema),
  deleteUsersUserIdEmailAliasesEmailAliasId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/email_aliases/{email_alias_id}',
      tags: ['Email aliases'],
      summary: 'Remove email alias',
      description: 'Removes an email alias from a user.',
      successStatus: 204,
      successDescription: 'Removes the alias and returns an empty response.',
    })
    .input(v.object({ user_id: v.string(), email_alias_id: v.string() })),
  getUsersUserIdMemberships: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/memberships',
      tags: ['Group memberships'],
      summary: "List user's groups",
      description:
        'Retrieves all the groups for a user. Only members of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      successDescription:
        'Returns a collection of membership objects. If there are no\nmemberships, an empty collection will be returned.',
    })
    .input(
      v.object({
        user_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
      }),
    )
    .output(GroupMembershipsSchema),
  postInvites: oc
    .route({
      method: 'POST',
      path: '/invites',
      tags: ['Invites'],
      summary: 'Create user invite',
      description:
        'Invites an existing external user to join an enterprise.\n\nThe user must already have a Box account and cannot be\npart of another enterprise. Once invited, the user receives\nan email and is prompted to accept the invitation in\nthe Box web application.\n\nIf `is_auto_roll_in_enabled` is set to `true`, the user does not have to\naccept the invitation and is added to the enterprise automatically after\n14 days. Only unmanaged users can be invited this way. An unmanaged user\nis a free user whose email domain matches one of the enterprise\'s\ndomains. Availability depends on the enterprise\'s plan.\n\nThis method requires the "Manage An Enterprise" scope enabled for\nthe application, which can be enabled within the developer console.',
      successDescription: 'Returns a new invite object.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        enterprise: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the enterprise.'),
              v.metadata({ examples: ['1232234'] }),
            ),
          }),
          v.description('The enterprise to invite the user to.'),
        ),
        actionable_by: v.pipe(
          v.pipe(
            v.looseObject({
              login: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The login of the invited user.'),
                  v.metadata({ examples: ['john@example.com'] }),
                ),
              ),
            }),
            v.check((input) => ['id'].every((key) => key in input)),
          ),
          v.description('The user to invite.'),
        ),
        is_auto_roll_in_enabled: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "If set to `true`, the user is added to the enterprise\nautomatically after 14 days instead of having to accept the\ninvite. Only unmanaged users can be invited this way.\nAvailability depends on the enterprise's plan.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(InviteSchema),
  getInvitesInviteId: oc
    .route({
      method: 'GET',
      path: '/invites/{invite_id}',
      tags: ['Invites'],
      summary: 'Get user invite status',
      description: 'Returns the status of a user invite.',
      successDescription: 'Returns an invite object.',
    })
    .input(
      v.object({
        invite_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(InviteSchema),
  getGroups: oc
    .route({
      method: 'GET',
      path: '/groups',
      tags: ['Groups'],
      summary: 'List groups for enterprise',
      description:
        "Retrieves all of the groups for a given enterprise. The user\nmust have admin permissions to inspect enterprise's groups.",
      successDescription:
        "Returns a collection of group objects. The collection is empty\nif the enterprise has no groups or if the user doesn't have admin\npermissions, even if the user is a member of groups. To list a\nuser's groups, use\n[List user's groups](https://developer.box.com/reference/get-users-id-memberships).",
    })
    .input(
      v.object({
        filter_term: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
      }),
    )
    .output(GroupsSchema),
  postGroups: oc
    .route({
      method: 'POST',
      path: '/groups',
      tags: ['Groups'],
      summary: 'Create group',
      description:
        'Creates a new group of users in an enterprise. Only users with admin\npermissions can create new groups.',
      successStatus: 201,
      successDescription: 'Returns the new group object.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the new group to be created. This name must be unique\nwithin the enterprise.',
          ),
          v.metadata({ examples: ['Customer Support'] }),
        ),
        provenance: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
            ),
            v.metadata({ examples: ['Active Directory'] }),
          ),
        ),
        external_sync_identifier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            ),
            v.metadata({ examples: ['AD:123456'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A human readable description of the group.'),
            v.metadata({
              examples: ['"Customer Support Group - as imported from Active Directory"'],
            }),
          ),
        ),
        invitability_level: v.optional(
          v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        ),
        member_viewability_level: v.optional(
          v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        ),
      }),
    )
    .output(GroupFullSchema),
  postGroupsTerminateSessions: oc
    .route({
      method: 'POST',
      path: '/groups/terminate_sessions',
      tags: ['Session termination'],
      summary: 'Create jobs to terminate user group session',
      description:
        "Validates the roles and permissions of the group,\nand creates asynchronous jobs\nto terminate the group's sessions.\nReturns the status for the POST request.",
      successStatus: 202,
      successDescription: 'Returns a message about the request status.',
    })
    .input(
      v.object({
        group_ids: v.pipe(
          v.array(v.string()),
          v.description('A list of group IDs.'),
          v.metadata({ examples: [['123456', '456789']] }),
        ),
      }),
    )
    .output(SessionTerminationMessageSchema),
  getGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}',
      tags: ['Groups'],
      summary: 'Get group',
      description:
        'Retrieves information about a group. Only members of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      successDescription: 'Returns the group object.',
    })
    .input(
      v.object({
        group_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(GroupFullSchema),
  putGroupsGroupId: oc
    .route({
      method: 'PUT',
      path: '/groups/{group_id}',
      tags: ['Groups'],
      summary: 'Update group',
      description:
        'Updates a specific group. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      successDescription: 'Returns the updated group object.',
    })
    .input(
      v.object({
        group_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the new group to be created. Must be unique within the\nenterprise.',
            ),
            v.metadata({ examples: ['Customer Support'] }),
          ),
        ),
        provenance: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
            ),
            v.metadata({ examples: ['Active Directory'] }),
          ),
        ),
        external_sync_identifier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            ),
            v.metadata({ examples: ['AD:123456'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A human readable description of the group.'),
            v.metadata({
              examples: ['"Customer Support Group - as imported from Active Directory"'],
            }),
          ),
        ),
        invitability_level: v.optional(
          v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        ),
        member_viewability_level: v.optional(
          v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        ),
      }),
    )
    .output(GroupFullSchema),
  deleteGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/groups/{group_id}',
      tags: ['Groups'],
      summary: 'Remove group',
      description:
        'Permanently deletes a group. Only users with\nadmin-level permissions will be able to use this API.',
      successStatus: 204,
      successDescription: 'A blank response is returned if the group was\nsuccessfully deleted.',
    })
    .input(v.object({ group_id: v.string() })),
  getGroupsGroupIdMemberships: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}/memberships',
      tags: ['Group memberships'],
      summary: 'List members of group',
      description:
        'Retrieves all the members for a group. Only members of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      successDescription:
        'Returns a collection of membership objects. If there are no\nmemberships, an empty collection will be returned.',
    })
    .input(
      v.object({
        group_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
      }),
    )
    .output(GroupMembershipsSchema),
  getGroupsGroupIdCollaborations: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}/collaborations',
      tags: ['Collaborations (List)'],
      summary: 'List group collaborations',
      description:
        "Retrieves all the collaborations for a group. The user\nmust have admin permissions to inspect enterprise's groups.\n\nEach collaboration object has details on which files or\nfolders the group has access to and with what role.",
      successDescription:
        'Returns a collection of collaboration objects. If there are no\ncollaborations, an empty collection will be returned.',
    })
    .input(
      v.object({
        group_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
      }),
    )
    .output(CollaborationsOffsetPaginatedSchema),
  postGroupMemberships: oc
    .route({
      method: 'POST',
      path: '/group_memberships',
      tags: ['Group memberships'],
      summary: 'Add user to group',
      description:
        'Creates a group membership. Only users with\nadmin-level permissions will be able to use this API.',
      successStatus: 201,
      successDescription: 'Returns a new group membership object.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        user: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the user to add to the group.'),
              v.metadata({ examples: ['1434325'] }),
            ),
          }),
          v.description('The user to add to the group.'),
        ),
        group: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the group to add the user to.'),
              v.metadata({ examples: ['4545523'] }),
            ),
          }),
          v.description('The group to add the user to.'),
        ),
        role: v.optional(
          v.pipe(
            v.picklist(['member', 'admin']),
            v.description('The role of the user in the group.'),
            v.metadata({ examples: ['member'] }),
          ),
        ),
        configurable_permissions: v.optional(
          v.pipe(
            v.nullable(
              v.record(
                v.string(),
                v.pipe(
                  v.boolean(),
                  v.description('A key value pair of custom permissions.'),
                  v.metadata({ examples: [true] }),
                ),
              ),
            ),
            v.description(
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
            ),
            v.metadata({ examples: [{ can_run_reports: true }] }),
          ),
        ),
      }),
    )
    .output(GroupMembershipSchema),
  getGroupMembershipsGroupMembershipId: oc
    .route({
      method: 'GET',
      path: '/group_memberships/{group_membership_id}',
      tags: ['Group memberships'],
      summary: 'Get group membership',
      description:
        'Retrieves a specific group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      successDescription: 'Returns the group membership object.',
    })
    .input(
      v.object({
        group_membership_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(GroupMembershipSchema),
  putGroupMembershipsGroupMembershipId: oc
    .route({
      method: 'PUT',
      path: '/group_memberships/{group_membership_id}',
      tags: ['Group memberships'],
      summary: 'Update group membership',
      description:
        "Updates a user's group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.",
      successDescription: 'Returns a new group membership object.',
    })
    .input(
      v.object({
        group_membership_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist(['member', 'admin']),
            v.description('The role of the user in the group.'),
            v.metadata({ examples: ['member'] }),
          ),
        ),
        configurable_permissions: v.optional(
          v.pipe(
            v.nullable(
              v.record(
                v.string(),
                v.pipe(
                  v.boolean(),
                  v.description('A key value pair of custom permissions.'),
                  v.metadata({ examples: [true] }),
                ),
              ),
            ),
            v.description(
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
            ),
            v.metadata({ examples: [{ can_run_reports: true }] }),
          ),
        ),
      }),
    )
    .output(GroupMembershipSchema),
  deleteGroupMembershipsGroupMembershipId: oc
    .route({
      method: 'DELETE',
      path: '/group_memberships/{group_membership_id}',
      tags: ['Group memberships'],
      summary: 'Remove user from group',
      description:
        'Deletes a specific group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      successStatus: 204,
      successDescription:
        'A blank response is returned if the membership was\nsuccessfully deleted.',
    })
    .input(v.object({ group_membership_id: v.string() })),
  getWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'List all webhooks',
      description:
        'Returns all defined webhooks for the requesting application.\n\nThis API only returns webhooks that are applied to files or folders that are\nowned by the authenticated user. This means that an admin can not see webhooks\ncreated by a service account unless the admin has access to those folders, and\nvice versa.',
      successDescription: 'Returns a list of webhooks.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(WebhooksSchema),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Create webhook',
      description: 'Creates a webhook.',
      successStatus: 201,
      successDescription: 'Returns the new webhook object.',
    })
    .input(
      v.object({
        target: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of the item to trigger a webhook.'),
                v.metadata({ examples: ['1231232'] }),
              ),
              type: v.pipe(
                v.picklist(['file', 'folder']),
                v.description('The type of item to trigger a webhook.'),
                v.metadata({ examples: ['file'] }),
              ),
            }),
          ),
          v.description('The item that will trigger the webhook.'),
        ),
        address: v.pipe(
          v.string(),
          v.description('The URL that is notified by this webhook.'),
          v.metadata({ examples: ['https://example.com/webhooks'] }),
        ),
        triggers: v.pipe(
          v.array(
            v.pipe(
              v.picklist([
                'FILE.UPLOADED',
                'FILE.PREVIEWED',
                'FILE.DOWNLOADED',
                'FILE.TRASHED',
                'FILE.DELETED',
                'FILE.RESTORED',
                'FILE.COPIED',
                'FILE.MOVED',
                'FILE.LOCKED',
                'FILE.UNLOCKED',
                'FILE.RENAMED',
                'COMMENT.CREATED',
                'COMMENT.UPDATED',
                'COMMENT.DELETED',
                'TASK_ASSIGNMENT.CREATED',
                'TASK_ASSIGNMENT.UPDATED',
                'METADATA_INSTANCE.CREATED',
                'METADATA_INSTANCE.UPDATED',
                'METADATA_INSTANCE.DELETED',
                'FOLDER.CREATED',
                'FOLDER.RENAMED',
                'FOLDER.DOWNLOADED',
                'FOLDER.RESTORED',
                'FOLDER.DELETED',
                'FOLDER.COPIED',
                'FOLDER.MOVED',
                'FOLDER.TRASHED',
                'WEBHOOK.DELETED',
                'COLLABORATION.CREATED',
                'COLLABORATION.ACCEPTED',
                'COLLABORATION.REJECTED',
                'COLLABORATION.REMOVED',
                'COLLABORATION.UPDATED',
                'SHARED_LINK.DELETED',
                'SHARED_LINK.CREATED',
                'SHARED_LINK.UPDATED',
                'SIGN_REQUEST.COMPLETED',
                'SIGN_REQUEST.DECLINED',
                'SIGN_REQUEST.EXPIRED',
                'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED',
                'SIGN_REQUEST.SIGN_SIGNER_SIGNED',
                'SIGN_REQUEST.SIGN_DOCUMENT_CREATED',
                'SIGN_REQUEST.SIGN_ERROR_FINALIZING',
              ]),
              v.description('The event name that triggered this webhook.'),
              v.metadata({ examples: ['FILE.UPLOADED'] }),
            ),
          ),
          v.description('An array of event names that this webhook is\nto be triggered for.'),
          v.metadata({ examples: [['FILE.UPLOADED']] }),
        ),
      }),
    )
    .output(WebhookSchema),
  getWebhooksWebhookId: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Get webhook',
      description: 'Retrieves a specific webhook.',
      successDescription: 'Returns a webhook object.',
    })
    .input(v.object({ webhook_id: v.string() }))
    .output(WebhookSchema),
  putWebhooksWebhookId: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Update webhook',
      description: 'Updates a webhook.',
      successDescription: 'Returns the new webhook object.',
    })
    .input(
      v.object({
        webhook_id: v.string(),
        target: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The ID of the item to trigger a webhook.'),
                  v.metadata({ examples: ['1231232'] }),
                ),
                type: v.pipe(
                  v.picklist(['file', 'folder']),
                  v.description('The type of item to trigger a webhook.'),
                  v.metadata({ examples: ['file'] }),
                ),
              }),
            ),
            v.description('The item that will trigger the webhook.'),
          ),
        ),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL that is notified by this webhook.'),
            v.metadata({ examples: ['https://example.com/webhooks'] }),
          ),
        ),
        triggers: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
                  'FILE.UPLOADED',
                  'FILE.PREVIEWED',
                  'FILE.DOWNLOADED',
                  'FILE.TRASHED',
                  'FILE.DELETED',
                  'FILE.RESTORED',
                  'FILE.COPIED',
                  'FILE.MOVED',
                  'FILE.LOCKED',
                  'FILE.UNLOCKED',
                  'FILE.RENAMED',
                  'COMMENT.CREATED',
                  'COMMENT.UPDATED',
                  'COMMENT.DELETED',
                  'TASK_ASSIGNMENT.CREATED',
                  'TASK_ASSIGNMENT.UPDATED',
                  'METADATA_INSTANCE.CREATED',
                  'METADATA_INSTANCE.UPDATED',
                  'METADATA_INSTANCE.DELETED',
                  'FOLDER.CREATED',
                  'FOLDER.RENAMED',
                  'FOLDER.DOWNLOADED',
                  'FOLDER.RESTORED',
                  'FOLDER.DELETED',
                  'FOLDER.COPIED',
                  'FOLDER.MOVED',
                  'FOLDER.TRASHED',
                  'WEBHOOK.DELETED',
                  'COLLABORATION.CREATED',
                  'COLLABORATION.ACCEPTED',
                  'COLLABORATION.REJECTED',
                  'COLLABORATION.REMOVED',
                  'COLLABORATION.UPDATED',
                  'SHARED_LINK.DELETED',
                  'SHARED_LINK.CREATED',
                  'SHARED_LINK.UPDATED',
                  'SIGN_REQUEST.COMPLETED',
                  'SIGN_REQUEST.DECLINED',
                  'SIGN_REQUEST.EXPIRED',
                  'SIGN_REQUEST.SIGNER_EMAIL_BOUNCED',
                  'SIGN_REQUEST.SIGN_SIGNER_SIGNED',
                  'SIGN_REQUEST.SIGN_DOCUMENT_CREATED',
                  'SIGN_REQUEST.SIGN_ERROR_FINALIZING',
                ]),
                v.description('The event name that triggered this webhook.'),
                v.metadata({ examples: ['FILE.UPLOADED'] }),
              ),
            ),
            v.description('An array of event names that this webhook is\nto be triggered for.'),
            v.metadata({ examples: [['FILE.UPLOADED']] }),
          ),
        ),
      }),
    )
    .output(WebhookSchema),
  deleteWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Remove webhook',
      description: 'Deletes a webhook.',
      successStatus: 204,
      successDescription:
        'An empty response will be returned when the webhook\nwas successfully deleted.',
    })
    .input(v.object({ webhook_id: v.string() })),
  putSkillInvocationsSkillId: oc
    .route({
      method: 'PUT',
      path: '/skill_invocations/{skill_id}',
      tags: ['Skills'],
      summary: 'Update all Box Skill cards on file',
      description:
        'An alternative method that can be used to overwrite and update all Box Skill\nmetadata cards on a file.',
      successDescription: 'Returns an empty response when the card has been successfully updated.',
    })
    .input(
      v.object({
        skill_id: v.string(),
        status: v.pipe(
          v.picklist([
            'invoked',
            'processing',
            'success',
            'transient_failure',
            'permanent_failure',
          ]),
          v.description(
            'Defines the status of this invocation. Set this to `success` when setting Skill cards.',
          ),
          v.metadata({ examples: ['success'] }),
        ),
        metadata: v.pipe(
          v.partial(
            v.object({
              cards: v.pipe(
                v.array(SkillCardSchema),
                v.description('A list of Box Skill cards to apply to this file.'),
              ),
            }),
          ),
          v.description(
            'The metadata to set for this skill. This is a list of\nBox Skills cards. These cards will overwrite any existing Box\nskill cards on the file.',
          ),
        ),
        file: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.literal('file'),
                v.description('The value will always be `file`.'),
                v.metadata({ examples: ['file'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('The ID of the file.'),
                v.metadata({ examples: ['3243244'] }),
              ),
            }),
          ),
          v.description('The file to assign the cards to.'),
        ),
        file_version: v.optional(
          v.pipe(
            v.partial(
              v.object({
                type: v.pipe(
                  v.literal('file_version'),
                  v.description('The value will always be `file_version`.'),
                  v.metadata({ examples: ['file_version'] }),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('The ID of the file version.'),
                  v.metadata({ examples: ['731381601045'] }),
                ),
              }),
            ),
            v.description('The optional file version to assign the cards to.'),
          ),
        ),
        usage: v.optional(
          v.pipe(
            v.partial(
              v.object({
                unit: v.pipe(
                  v.string(),
                  v.description('The value will always be `file`.'),
                  v.metadata({ examples: ['file'] }),
                ),
                value: v.pipe(
                  v.number(),
                  v.description('Number of resources affected.'),
                  v.metadata({ examples: [1] }),
                ),
              }),
            ),
            v.description(
              'A descriptor that defines what items are affected by this call.\n\nSet this to the default values when setting a card to a `success`\nstate, and leave it out in most other situations.',
            ),
          ),
        ),
      }),
    ),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['Events'],
      summary: 'List user and enterprise events',
      description:
        'Returns up to a year of past events for a given user\nor for the entire enterprise.\n\nBy default this returns events for the authenticated user. To retrieve events\nfor the entire enterprise, set the `stream_type` to `admin_logs_streaming`\nfor live monitoring of new events, or `admin_logs` for querying across\nhistorical events. The user making the API call will\nneed to have admin privileges, and the application will need to have the\nscope `manage enterprise properties` checked.',
      successDescription:
        'Returns a list of event objects.\n\nEvents objects are returned in pages, with each page (chunk)\nincluding a list of event objects. The response includes a\n`chunk_size` parameter indicating how many events were returned in this\nchunk, as well as the next `stream_position` that can be\nqueried.',
    })
    .input(
      v.object({
        stream_type: v.optional(
          v.optional(
            v.picklist(['all', 'changes', 'sync', 'admin_logs', 'admin_logs_streaming']),
            'all',
          ),
        ),
        stream_position: v.optional(v.string()),
        limit: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.maxValue(500n),
            ),
            '100',
          ),
        ),
        event_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.picklist([
                  'ACCESS_GRANTED',
                  'ACCESS_REVOKED',
                  'ADD_DEVICE_ASSOCIATION',
                  'ADD_LOGIN_ACTIVITY_DEVICE',
                  'ADMIN_LOGIN',
                  'ADVANCED_FOLDER_SETTINGS_UPDATE',
                  'APPLICATION_CREATED',
                  'APPLICATION_PUBLIC_KEY_ADDED',
                  'APPLICATION_PUBLIC_KEY_DELETED',
                  'CHANGE_ADMIN_ROLE',
                  'CHANGE_FOLDER_PERMISSION',
                  'COLLABORATION_ACCEPT',
                  'COLLABORATION_EXPIRATION',
                  'COLLABORATION_INVITE',
                  'COLLABORATION_REMOVE',
                  'COLLABORATION_ROLE_CHANGE',
                  'COMMENT_CREATE',
                  'COMMENT_DELETE',
                  'COMMENT_EDIT',
                  'CONTENT_WORKFLOW_ABNORMAL_DOWNLOAD_ACTIVITY',
                  'CONTENT_WORKFLOW_AUTOMATION_ADD',
                  'CONTENT_WORKFLOW_AUTOMATION_DELETE',
                  'CONTENT_WORKFLOW_POLICY_ADD',
                  'CONTENT_WORKFLOW_SHARING_POLICY_VIOLATION',
                  'CONTENT_WORKFLOW_UPLOAD_POLICY_VIOLATION',
                  'COPY',
                  'DATA_RETENTION_CREATE_RETENTION',
                  'DATA_RETENTION_REMOVE_RETENTION',
                  'DELETE',
                  'DELETE_USER',
                  'DEVICE_TRUST_CHECK_FAILED',
                  'DOWNLOAD',
                  'EDIT',
                  'EDIT_USER',
                  'EMAIL_ALIAS_CONFIRM',
                  'EMAIL_ALIAS_PRIMARY',
                  'EMAIL_ALIAS_REMOVE',
                  'EMAIL_UPLOAD_DISABLED',
                  'EMAIL_UPLOAD_ENABLED',
                  'ENTERPRISE_APP_AUTHORIZATION_UPDATE',
                  'EXTERNAL_COLLAB_SECURITY_SETTINGS',
                  'FAILED_LOGIN',
                  'FAVORITE',
                  'FILE_MARKED_MALICIOUS',
                  'FILE_REQUEST_CREATE',
                  'FILE_REQUEST_DELETE',
                  'FILE_REQUEST_UPDATE',
                  'FILE_VERSION_RESTORE',
                  'FILE_WATERMARKED_DOWNLOAD',
                  'GROUP_ADD_ITEM',
                  'GROUP_ADD_USER',
                  'GROUP_CREATION',
                  'GROUP_DELETION',
                  'GROUP_EDITED',
                  'GROUP_REMOVE_ITEM',
                  'GROUP_REMOVE_USER',
                  'ILLEGAL_ITEM_OWNERSHIP_TRANSFER_BY_USER',
                  'ITEM_EMAIL_SEND',
                  'ITEM_MODIFY',
                  'ITEM_OPEN',
                  'ITEM_SHARED_UPDATE',
                  'ITEM_SYNC',
                  'ITEM_UNSYNC',
                  'LEGAL_HOLD_ASSIGNMENT_CREATE',
                  'LEGAL_HOLD_ASSIGNMENT_DELETE',
                  'LEGAL_HOLD_POLICY_CREATE',
                  'LEGAL_HOLD_POLICY_DELETE',
                  'LEGAL_HOLD_POLICY_UPDATE',
                  'LOCK',
                  'LOGIN',
                  'METADATA_CASCADE_POLICY_APPLY',
                  'METADATA_CASCADE_POLICY_CREATE',
                  'METADATA_INSTANCE_COPY',
                  'METADATA_INSTANCE_CREATE',
                  'METADATA_INSTANCE_DELETE',
                  'METADATA_INSTANCE_UPDATE',
                  'METADATA_TEMPLATE_CREATE',
                  'METADATA_TEMPLATE_DELETE',
                  'METADATA_TEMPLATE_UPDATE',
                  'MOVE',
                  'NEW_USER',
                  'OAUTH2_ACCESS_TOKEN_REVOKE',
                  'OAUTH2_REFRESH_TOKEN_REVOKE',
                  'PREVIEW',
                  'REMOVE_DEVICE_ASSOCIATION',
                  'REMOVE_LOGIN_ACTIVITY_DEVICE',
                  'RENAME',
                  'RETENTION_POLICY_ASSIGNMENT_ADD',
                  'SHARE',
                  'SHARED_LINK_ONE_TIME_PASSCODE_ACCESS',
                  'SHARED_LINK_ONE_TIME_PASSCODE_CHALLENGE',
                  'SHARED_LINK_SEND',
                  'SHARE_EXPIRATION',
                  'SHIELD_ALERT',
                  'SHIELD_DOWNLOAD_BLOCKED',
                  'SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED',
                  'SHIELD_EXTERNAL_COLLAB_ACCESS_BLOCKED_MISSING_JUSTIFICATION',
                  'SHIELD_EXTERNAL_COLLAB_ACCESS_JUSTIFIED',
                  'SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED',
                  'SHIELD_EXTERNAL_COLLAB_INVITE_BLOCKED_MISSING_JUSTIFICATION',
                  'SHIELD_EXTERNAL_COLLAB_INVITE_JUSTIFIED',
                  'SHIELD_JUSTIFICATION_APPROVAL',
                  'SHIELD_PREVIEW_BLOCKED',
                  'SHIELD_SHARED_LINK_ACCESS_BLOCKED',
                  'SHIELD_SHARED_LINK_STATUS_RESTRICTED_ON_CREATE',
                  'SHIELD_SHARED_LINK_STATUS_RESTRICTED_ON_UPDATE',
                  'SIGN_DOCUMENT_ASSIGNED',
                  'SIGN_DOCUMENT_CANCELLED',
                  'SIGN_DOCUMENT_COMPLETED',
                  'SIGN_DOCUMENT_CONVERTED',
                  'SIGN_DOCUMENT_CREATED',
                  'SIGN_DOCUMENT_DECLINED',
                  'SIGN_DOCUMENT_EXPIRED',
                  'SIGN_DOCUMENT_SIGNED',
                  'SIGN_DOCUMENT_VIEWED_BY_SIGNED',
                  'SIGNER_DOWNLOADED',
                  'SIGNER_FORWARDED',
                  'STORAGE_EXPIRATION',
                  'TASK_ASSIGNMENT_CREATE',
                  'TASK_ASSIGNMENT_DELETE',
                  'TASK_ASSIGNMENT_UPDATE',
                  'TASK_CREATE',
                  'TASK_UPDATE',
                  'TERMS_OF_SERVICE_ACCEPT',
                  'TERMS_OF_SERVICE_REJECT',
                  'UNDELETE',
                  'UNFAVORITE',
                  'UNLOCK',
                  'UNSHARE',
                  'UPDATE_COLLABORATION_EXPIRATION',
                  'UPDATE_SHARE_EXPIRATION',
                  'UPLOAD',
                  'USER_AUTHENTICATE_OAUTH2_ACCESS_TOKEN_CREATE',
                  'WATERMARK_LABEL_CREATE',
                  'WATERMARK_LABEL_DELETE',
                  'WORKFLOW_AUTOMATION_CREATE',
                  'WORKFLOW_AUTOMATION_DELETE',
                  'WORKFLOW_AUTOMATION_UPDATE',
                ]),
                v.description('An event type that can be filtered by.'),
              ),
            ),
          ),
        ),
        created_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(EventsSchema),
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      tags: ['Collections'],
      summary: 'List all collections',
      description:
        'Retrieves all collections for a given user.\n\nCurrently, only the `favorites` collection\nis supported.',
      successDescription: 'Returns all collections for the given user.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(CollectionsSchema),
  getCollectionsCollectionIdItems: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/items',
      tags: ['Collections'],
      summary: 'List collection items',
      description: 'Retrieves the files and/or folders contained within\nthis collection.',
      successDescription: 'Returns an array of items in the collection.',
    })
    .input(
      v.object({
        collection_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ItemsOffsetPaginatedSchema),
  getCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}',
      tags: ['Collections'],
      summary: 'Get collection by ID',
      description: 'Retrieves a collection by its ID.',
      successDescription: 'Returns an array of items in the collection.',
    })
    .input(v.object({ collection_id: v.string() }))
    .output(CollectionSchema),
  getRecentItems: oc
    .route({
      method: 'GET',
      path: '/recent_items',
      tags: ['Recent items'],
      summary: 'List recently accessed items',
      description:
        'Returns information about the recent items accessed\nby a user, either in the last 90 days or up to the last\n1000 items accessed.',
      successDescription: 'Returns a list recent items access by a user.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    )
    .output(RecentItemsSchema),
  getRetentionPolicies: oc
    .route({
      method: 'GET',
      path: '/retention_policies',
      tags: ['Retention policies'],
      summary: 'List retention policies',
      description: 'Retrieves all of the retention policies for an enterprise.',
      successDescription: 'Returns a list retention policies in the enterprise.',
    })
    .input(
      v.object({
        policy_name: v.optional(v.string()),
        policy_type: v.optional(v.picklist(['finite', 'indefinite'])),
        created_by_user_id: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    )
    .output(RetentionPoliciesSchema),
  postRetentionPolicies: oc
    .route({
      method: 'POST',
      path: '/retention_policies',
      tags: ['Retention policies'],
      summary: 'Create retention policy',
      description: 'Creates a retention policy.',
      successStatus: 201,
      successDescription: 'Returns a new retention policy object.',
    })
    .input(
      v.object({
        policy_name: v.pipe(
          v.string(),
          v.description('The name for the retention policy.'),
          v.metadata({ examples: ['Some Policy Name'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The additional text description of the retention policy.'),
            v.metadata({ examples: ['Policy to retain all reports for at least one month'] }),
          ),
        ),
        policy_type: v.pipe(
          v.picklist(['finite', 'indefinite']),
          v.description(
            'The type of the retention policy. A retention\npolicy type can either be `finite`, where a\nspecific amount of time to retain the content is known\nupfront, or `indefinite`, where the amount of time\nto retain the content is still unknown.',
          ),
          v.metadata({ examples: ['finite'] }),
        ),
        disposition_action: v.pipe(
          v.picklist(['permanently_delete', 'remove_retention']),
          v.description(
            'The disposition action of the retention policy.\n`permanently_delete` deletes the content\nretained by the policy permanently.\n`remove_retention` lifts retention policy\nfrom the content, allowing it to be deleted\nby users once the retention policy has expired.',
          ),
          v.metadata({ examples: ['permanently_delete'] }),
        ),
        retention_length: v.optional(
          v.pipe(
            v.union([v.nullable(v.string()), v.number()]),
            v.description(
              'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
            ),
            v.metadata({ examples: ['365'] }),
          ),
        ),
        retention_type: v.optional(
          v.pipe(
            v.picklist(['modifiable', 'non_modifiable']),
            v.description(
              'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n\n* `non_modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.',
            ),
            v.metadata({ examples: ['modifiable'] }),
          ),
        ),
        can_owner_extend_retention: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the owner of a file will be allowed to\nextend the retention.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        max_extension_length: v.optional(RetentionPolicyMaxExtensionLengthRequestSchema),
        are_owners_notified: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether owner and co-owners of a file are notified\nwhen the policy nears expiration.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        custom_notification_recipients: v.optional(
          v.pipe(
            v.array(UserMiniSchema),
            v.description(
              'A list of users notified when\nthe retention policy duration is about to end.',
            ),
          ),
        ),
      }),
    )
    .output(RetentionPolicySchema),
  getRetentionPoliciesRetentionPolicyId: oc
    .route({
      method: 'GET',
      path: '/retention_policies/{retention_policy_id}',
      tags: ['Retention policies'],
      summary: 'Get retention policy',
      description: 'Retrieves a retention policy.',
      successDescription: 'Returns the retention policy object.',
    })
    .input(
      v.object({
        retention_policy_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(RetentionPolicySchema),
  putRetentionPoliciesRetentionPolicyId: oc
    .route({
      method: 'PUT',
      path: '/retention_policies/{retention_policy_id}',
      tags: ['Retention policies'],
      summary: 'Update retention policy',
      description: 'Updates a retention policy.',
      successDescription: 'Returns the updated retention policy object.',
    })
    .input(
      v.object({
        retention_policy_id: v.string(),
        policy_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The name for the retention policy.'),
            v.metadata({ examples: ['Some Policy Name'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The additional text description of the retention policy.'),
            v.metadata({ examples: ['Policy to retain all reports for at least one month'] }),
          ),
        ),
        disposition_action: v.optional(
          v.pipe(
            v.union([
              v.picklist(['permanently_delete', 'remove_retention']),
              v.nullable(v.pipe(v.string(), v.regex(/.^/))),
            ]),
            v.description(
              "The disposition action of the retention policy.\nThis action can be `permanently_delete`, which\nwill cause the content retained by the policy\nto be permanently deleted, or `remove_retention`,\nwhich will lift the retention policy from the content,\nallowing it to be deleted by users,\nonce the retention policy has expired.\nYou can use `null` if you don't want to change `disposition_action`.",
            ),
            v.metadata({ examples: ['permanently_delete'] }),
          ),
        ),
        retention_type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Specifies the retention type:\n\n* `modifiable`: You can modify the retention policy. For example,\nyou can add or remove folders, shorten or lengthen\nthe policy duration, or delete the assignment.\nUse this type if your retention policy\nis not related to any regulatory purposes.\n* `non-modifiable`: You can modify the retention policy\nonly in a limited way: add a folder, lengthen the duration,\nretire the policy, change the disposition action\nor notification settings. You cannot perform other actions,\nsuch as deleting the assignment or shortening the\npolicy duration. Use this type to ensure\ncompliance with regulatory retention policies.\n\nWhen updating a retention policy, you can use\n`non-modifiable` type only. You can convert a\n`modifiable` policy to `non-modifiable`, but\nnot the other way around.',
            ),
            v.metadata({ examples: ['non-modifiable'] }),
          ),
        ),
        retention_length: v.optional(
          v.pipe(
            v.union([v.nullable(v.string()), v.number()]),
            v.description(
              'The length of the retention policy. This value\nspecifies the duration in days that the retention\npolicy will be active for after being assigned to\ncontent.  If the policy has a `policy_type` of\n`indefinite`, the `retention_length` will also be\n`indefinite`.',
            ),
            v.metadata({ examples: ['365'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Used to retire a retention policy.\n\nIf not retiring a policy, do not include this parameter\nor set it to `null`.',
            ),
            v.metadata({ examples: ['retired'] }),
          ),
        ),
        can_owner_extend_retention: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Determines if the owner of items under the policy\ncan extend the retention when the original retention\nduration is about to end.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        max_extension_length: v.optional(RetentionPolicyMaxExtensionLengthRequestSchema),
        are_owners_notified: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Determines if owners and co-owners of items\nunder the policy are notified when\nthe retention duration is about to end.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        custom_notification_recipients: v.optional(
          v.pipe(
            v.nullable(v.array(UserBaseSchema)),
            v.description('A list of users notified when the retention duration is about to end.'),
          ),
        ),
      }),
    )
    .output(RetentionPolicySchema),
  deleteRetentionPoliciesRetentionPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/retention_policies/{retention_policy_id}',
      tags: ['Retention policies'],
      summary: 'Delete retention policy',
      description: 'Permanently deletes a retention policy.',
      successStatus: 204,
      successDescription: 'Returns an empty response when the policy has been deleted.',
    })
    .input(v.object({ retention_policy_id: v.string() })),
  getRetentionPoliciesRetentionPolicyIdAssignments: oc
    .route({
      method: 'GET',
      path: '/retention_policies/{retention_policy_id}/assignments',
      tags: ['Retention policy assignments'],
      summary: 'List retention policy assignments',
      description:
        'Returns a list of all retention policy assignments associated with a specified\nretention policy.',
      successDescription:
        'Returns a list of the retention policy assignments associated with the\nspecified retention policy.',
    })
    .input(
      v.object({
        retention_policy_id: v.string(),
        type: v.optional(v.picklist(['folder', 'enterprise', 'metadata_template'])),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(RetentionPolicyAssignmentsSchema),
  postRetentionPolicyAssignments: oc
    .route({
      method: 'POST',
      path: '/retention_policy_assignments',
      tags: ['Retention policy assignments'],
      summary: 'Assign retention policy',
      description: 'Assigns a retention policy to an item.',
      successStatus: 201,
      successDescription: 'Returns a new retention policy assignment object.',
    })
    .input(
      v.object({
        policy_id: v.pipe(
          v.string(),
          v.description('The ID of the retention policy to assign.'),
          v.metadata({ examples: ['173463'] }),
        ),
        assign_to: v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['enterprise', 'folder', 'metadata_template']),
              v.description('The type of item to assign the policy to.'),
              v.metadata({ examples: ['metadata_template'] }),
            ),
            id: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
                ),
                v.metadata({ examples: ['6564564'] }),
              ),
            ),
          }),
          v.description('The item to assign the policy to.'),
        ),
        filter_fields: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  field: v.pipe(
                    v.string(),
                    v.description('The metadata attribute key id.'),
                    v.metadata({ examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description(
                      'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                    ),
                    v.metadata({ examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'] }),
                  ),
                }),
              ),
            ),
            v.description(
              'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
            ),
          ),
        ),
        start_date_field: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
            ),
            v.metadata({ examples: ['upload_date'] }),
          ),
        ),
      }),
    )
    .output(RetentionPolicyAssignmentSchema),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentId: oc
    .route({
      method: 'GET',
      path: '/retention_policy_assignments/{retention_policy_assignment_id}',
      tags: ['Retention policy assignments'],
      summary: 'Get retention policy assignment',
      description: 'Retrieves a retention policy assignment.',
      successDescription: 'Returns the retention policy assignment object.',
    })
    .input(
      v.object({
        retention_policy_assignment_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(RetentionPolicyAssignmentSchema),
  deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentId: oc
    .route({
      method: 'DELETE',
      path: '/retention_policy_assignments/{retention_policy_assignment_id}',
      tags: ['Retention policy assignments'],
      summary: 'Remove retention policy assignment',
      description: 'Removes a retention policy assignment\napplied to content.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when the policy assignment\nis successfully deleted.',
    })
    .input(v.object({ retention_policy_assignment_id: v.string() })),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetention: oc
    .route({
      method: 'GET',
      path: '/retention_policy_assignments/{retention_policy_assignment_id}/files_under_retention',
      tags: ['Retention policy assignments'],
      summary: 'Get files under retention',
      description: 'Returns a list of files under retention for a retention policy assignment.',
      successDescription:
        'Returns a list of files under retention that are associated with the\nspecified retention policy assignment.',
    })
    .input(
      v.object({
        retention_policy_assignment_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(FilesUnderRetentionSchema),
  getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetention: oc
    .route({
      method: 'GET',
      path: '/retention_policy_assignments/{retention_policy_assignment_id}/file_versions_under_retention',
      tags: ['Retention policy assignments'],
      summary: 'Get file versions under retention',
      description:
        'Returns a list of file versions under retention for a retention policy\nassignment.',
      successDescription:
        'Returns a list of file versions under retention that are associated with\nthe specified retention policy assignment.',
    })
    .input(
      v.object({
        retention_policy_assignment_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(FilesUnderRetentionSchema),
  getLegalHoldPolicies: oc
    .route({
      method: 'GET',
      path: '/legal_hold_policies',
      tags: ['Legal hold policies'],
      summary: 'List all legal hold policies',
      description: 'Retrieves a list of legal hold policies that belong to\nan enterprise.',
      successDescription: 'Returns a list of legal hold policies.',
    })
    .input(
      v.object({
        policy_name: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(LegalHoldPoliciesSchema),
  postLegalHoldPolicies: oc
    .route({
      method: 'POST',
      path: '/legal_hold_policies',
      tags: ['Legal hold policies'],
      summary: 'Create legal hold policy',
      description: 'Create a new legal hold policy.',
      successStatus: 201,
      successDescription: 'Returns a new legal hold policy object.',
    })
    .input(
      v.object({
        policy_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(254)),
          v.description('The name of the policy.'),
          v.metadata({ examples: ['Sales Policy'] }),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('A description for the policy.'),
            v.metadata({ examples: ['A custom policy for the sales team'] }),
          ),
        ),
        filter_started_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.maxCodePoints(500),
            ),
            v.description(
              'The filter start date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        ),
        filter_ended_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.maxCodePoints(500),
            ),
            v.description(
              'The filter end date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
            ),
            v.metadata({ examples: ['2012-12-18T10:53:43-08:00'] }),
          ),
        ),
        is_ongoing: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether new assignments under this policy should\ncontinue applying to files even after initialization.\n\nWhen this policy is applied using a legal hold assignment,\nit will continue applying the policy to any new file versions\neven after it has been applied.\n\nFor example, if a legal hold assignment is placed on a user\ntoday, and that user uploads a file tomorrow, that file will\nget held. This will continue until the policy is retired.\n\nRequired if no filter dates are set.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(LegalHoldPolicySchema),
  getLegalHoldPoliciesLegalHoldPolicyId: oc
    .route({
      method: 'GET',
      path: '/legal_hold_policies/{legal_hold_policy_id}',
      tags: ['Legal hold policies'],
      summary: 'Get legal hold policy',
      description: 'Retrieve a legal hold policy.',
      successDescription: 'Returns a legal hold policy object.',
    })
    .input(v.object({ legal_hold_policy_id: v.string() }))
    .output(LegalHoldPolicySchema),
  putLegalHoldPoliciesLegalHoldPolicyId: oc
    .route({
      method: 'PUT',
      path: '/legal_hold_policies/{legal_hold_policy_id}',
      tags: ['Legal hold policies'],
      summary: 'Update legal hold policy',
      description: 'Update legal hold policy.',
      successDescription: 'Returns a new legal hold policy object.',
    })
    .input(
      v.object({
        legal_hold_policy_id: v.string(),
        policy_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(254)),
            v.description('The name of the policy.'),
            v.metadata({ examples: ['Sales Policy'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('A description for the policy.'),
            v.metadata({ examples: ['A custom policy for the sales team'] }),
          ),
        ),
        release_notes: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('Notes around why the policy was released.'),
            v.metadata({ examples: ['Required for GDPR'] }),
          ),
        ),
      }),
    )
    .output(LegalHoldPolicySchema),
  deleteLegalHoldPoliciesLegalHoldPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/legal_hold_policies/{legal_hold_policy_id}',
      tags: ['Legal hold policies'],
      summary: 'Remove legal hold policy',
      description:
        'Delete an existing legal hold policy.\n\nThis is an asynchronous process. The policy will not be\nfully deleted yet when the response returns.',
      successStatus: 202,
      successDescription: 'A blank response is returned if the policy was\nsuccessfully deleted.',
    })
    .input(v.object({ legal_hold_policy_id: v.string() })),
  getLegalHoldPolicyAssignments: oc
    .route({
      method: 'GET',
      path: '/legal_hold_policy_assignments',
      tags: ['Legal hold policy assignments'],
      summary: 'List legal hold policy assignments',
      description: 'Retrieves a list of items a legal hold policy has been assigned to.',
      successDescription: 'Returns a list of legal hold policy assignments.',
    })
    .input(
      v.object({
        policy_id: v.string(),
        assign_to_type: v.optional(
          v.picklist([
            'file',
            'file_version',
            'folder',
            'user',
            'ownership',
            'interactions',
            'metadata_template',
          ]),
        ),
        assign_to_id: v.optional(v.string()),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(LegalHoldPolicyAssignmentsSchema),
  postLegalHoldPolicyAssignments: oc
    .route({
      method: 'POST',
      path: '/legal_hold_policy_assignments',
      tags: ['Legal hold policy assignments'],
      summary: 'Assign legal hold policy',
      description:
        'Assign a legal hold to an item type of: file, file version, folder, user, ownership, interactions, or metadata template.',
      successStatus: 201,
      successDescription: 'Returns a new legal hold policy assignment.',
    })
    .input(
      v.object({
        policy_id: v.pipe(
          v.string(),
          v.description('The ID of the policy to assign.'),
          v.metadata({ examples: ['123244'] }),
        ),
        assign_to: v.pipe(
          v.object({
            type: v.pipe(
              v.picklist([
                'file',
                'file_version',
                'folder',
                'user',
                'ownership',
                'interactions',
                'metadata_template',
              ]),
              v.description('The type of item to assign the policy to.'),
              v.metadata({ examples: ['folder'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of item to assign the policy to.'),
              v.metadata({ examples: ['6564564'] }),
            ),
          }),
          v.description('The item to assign the policy to.'),
        ),
        filter_fields: v.optional(
          v.pipe(
            v.array(LegalHoldPolicyAssignmentFilterFieldSchema),
            v.description(
              'List of metadata template field filters. Only required when `assign_to.type` is `metadata_template`.',
            ),
          ),
        ),
      }),
    )
    .output(LegalHoldPolicyAssignmentSchema),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId: oc
    .route({
      method: 'GET',
      path: '/legal_hold_policy_assignments/{legal_hold_policy_assignment_id}',
      tags: ['Legal hold policy assignments'],
      summary: 'Get legal hold policy assignment',
      description: 'Retrieve a legal hold policy assignment.',
      successDescription: 'Returns a legal hold policy object.',
    })
    .input(v.object({ legal_hold_policy_assignment_id: v.string() }))
    .output(LegalHoldPolicyAssignmentSchema),
  deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId: oc
    .route({
      method: 'DELETE',
      path: '/legal_hold_policy_assignments/{legal_hold_policy_assignment_id}',
      tags: ['Legal hold policy assignments'],
      summary: 'Unassign legal hold policy',
      description:
        'Remove a legal hold from an item.\n\nThis is an asynchronous process. The policy will not be\nfully removed yet when the response returns.',
      successStatus: 202,
      successDescription:
        'A blank response is returned if the assignment was\nsuccessfully deleted.',
    })
    .input(v.object({ legal_hold_policy_assignment_id: v.string() })),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHold: oc
    .route({
      method: 'GET',
      path: '/legal_hold_policy_assignments/{legal_hold_policy_assignment_id}/files_on_hold',
      tags: ['Legal hold policy assignments'],
      summary: 'List files with current file versions for legal hold policy assignment',
      description:
        'Get a list of files with current file versions for a legal hold\nassignment.\n\nIn some cases you may want to get previous file versions instead. In these\ncases, use the `GET  /legal_hold_policy_assignments/:id/file_versions_on_hold`\nAPI instead to return any previous versions of a file for this legal hold\npolicy assignment.\n\nDue to ongoing re-architecture efforts this API might not return all file\nversions held for this policy ID. Instead, this API will only return the\nlatest file version held in the newly developed architecture. The `GET\n/file_version_legal_holds` API can be used to fetch current and past versions\nof files held within the legacy architecture.\n\nThis endpoint does not support returning any content that is on hold due to\na Custodian collaborating on a Hub.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.',
      successDescription:
        'Returns the list of current file versions held under legal hold for a\nspecific legal hold policy assignment.',
    })
    .input(
      v.object({
        legal_hold_policy_assignment_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(FilesOnHoldSchema),
  getFileVersionRetentions: oc
    .route({
      method: 'GET',
      path: '/file_version_retentions',
      tags: ['File version retentions'],
      summary: 'List file version retentions',
      description:
        'Retrieves all file version retentions for the given enterprise.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
      successDescription: 'Returns a list of all file version retentions for the enterprise.',
    })
    .input(
      v.object({
        file_id: v.optional(v.string()),
        file_version_id: v.optional(v.string()),
        policy_id: v.optional(v.string()),
        disposition_action: v.optional(v.picklist(['permanently_delete', 'remove_retention'])),
        disposition_before: v.optional(v.string()),
        disposition_after: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    )
    .output(FileVersionRetentionsSchema),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHold: oc
    .route({
      method: 'GET',
      path: '/legal_hold_policy_assignments/{legal_hold_policy_assignment_id}/file_versions_on_hold',
      tags: ['Legal hold policy assignments'],
      summary: 'List previous file versions for legal hold policy assignment',
      description:
        'Get a list of previous file versions for a legal hold\nassignment.\n\nIn some cases you may only need the latest file versions instead. In these\ncases, use the `GET  /legal_hold_policy_assignments/:id/files_on_hold` API\ninstead to return any current (latest) versions of a file for this legal hold\npolicy assignment.\n\nDue to ongoing re-architecture efforts this API might not return all files\nheld for this policy ID. Instead, this API will only return past file versions\nheld in the newly developed architecture. The `GET /file_version_legal_holds`\nAPI can be used to fetch current and past versions of files held within the\nlegacy architecture.\n\nThis endpoint does not support returning any content that is on hold due to\na Custodian collaborating on a Hub.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.',
      successDescription:
        'Returns the list of previous file versions held under legal hold for a\nspecific legal hold policy assignment.',
    })
    .input(
      v.object({
        legal_hold_policy_assignment_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(FileVersionsOnHoldSchema),
  getFileVersionRetentionsFileVersionRetentionId: oc
    .route({
      method: 'GET',
      path: '/file_version_retentions/{file_version_retention_id}',
      tags: ['File version retentions'],
      summary: 'Get retention on file',
      description:
        'Returns information about a file version retention.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
      successDescription: 'Returns a file version retention object.',
    })
    .input(v.object({ file_version_retention_id: v.string() }))
    .output(FileVersionRetentionSchema),
  getFileVersionLegalHoldsFileVersionLegalHoldId: oc
    .route({
      method: 'GET',
      path: '/file_version_legal_holds/{file_version_legal_hold_id}',
      tags: ['File version legal holds'],
      summary: 'Get file version legal hold',
      description:
        'Retrieves information about the legal hold policies\nassigned to a file version.',
      successDescription: 'Returns the legal hold policy assignments for the file version.',
    })
    .input(v.object({ file_version_legal_hold_id: v.string() }))
    .output(FileVersionLegalHoldSchema),
  getFileVersionLegalHolds: oc
    .route({
      method: 'GET',
      path: '/file_version_legal_holds',
      tags: ['File version legal holds'],
      summary: 'List file version legal holds',
      description:
        'Get a list of file versions on legal hold for a legal hold\nassignment.\n\nDue to ongoing re-architecture efforts this API might not return all file\nversions for this policy ID.\n\nInstead, this API will only return file versions held in the legacy\narchitecture. Two new endpoints will available to request any file versions\nheld in the new architecture.\n\nFor file versions held in the new architecture, the `GET\n/legal_hold_policy_assignments/:id/file_versions_on_hold` API can be used to\nreturn all past file versions available for this policy assignment, and the\n`GET /legal_hold_policy_assignments/:id/files_on_hold` API can be used to\nreturn any current (latest) versions of a file under legal hold.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.\n\nOnce the re-architecture is completed this API will be deprecated.',
      successDescription:
        'Returns the list of file version legal holds for a specific legal\nhold policy.',
    })
    .input(
      v.object({
        policy_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(FileVersionLegalHoldsSchema),
  getShieldInformationBarriersShieldInformationBarrierId: oc
    .route({
      method: 'GET',
      path: '/shield_information_barriers/{shield_information_barrier_id}',
      tags: ['Shield information barriers'],
      summary: 'Get shield information barrier with specified ID',
      description: 'Get shield information barrier based on provided ID.',
      successDescription: 'Returns the shield information barrier object.',
    })
    .input(v.object({ shield_information_barrier_id: v.string() }))
    .output(ShieldInformationBarrierSchema),
  postShieldInformationBarriersChangeStatus: oc
    .route({
      method: 'POST',
      path: '/shield_information_barriers/change_status',
      tags: ['Shield information barriers'],
      summary: 'Add changed status of shield information barrier with specified ID',
      description: 'Change status of shield information barrier with the specified ID.',
      successDescription: 'Returns the updated shield information barrier object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the shield information barrier.'),
          v.metadata({ examples: ['1910967'] }),
        ),
        status: v.pipe(
          v.picklist(['pending', 'disabled']),
          v.description('The desired status for the shield information barrier.'),
          v.metadata({ examples: ['pending'] }),
        ),
      }),
    )
    .output(ShieldInformationBarrierSchema),
  getShieldInformationBarriers: oc
    .route({
      method: 'GET',
      path: '/shield_information_barriers',
      tags: ['Shield information barriers'],
      summary: 'List shield information barriers',
      description:
        'Retrieves a list of shield information barrier objects\nfor the enterprise of JWT.',
      successDescription:
        'Returns a paginated list of\nshield information barrier objects,\nempty list if currently no barrier.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShieldInformationBarriersSchema),
  postShieldInformationBarriers: oc
    .route({
      method: 'POST',
      path: '/shield_information_barriers',
      tags: ['Shield information barriers'],
      summary: 'Create shield information barrier',
      description:
        'Creates a shield information barrier to\nseparate individuals/groups within the same\nfirm and prevents confidential information passing between them.',
      successStatus: 201,
      successDescription: 'Returns a new shield information barrier object.',
    })
    .input(
      v.object({
        enterprise: v.pipe(
          EnterpriseBaseSchema,
          v.description('The `type` and `id` of enterprise this barrier is under.'),
        ),
      }),
    )
    .output(ShieldInformationBarrierSchema),
  getShieldInformationBarrierReports: oc
    .route({
      method: 'GET',
      path: '/shield_information_barrier_reports',
      tags: ['Shield information barrier reports'],
      summary: 'List shield information barrier reports',
      description: 'Lists shield information barrier reports.',
      successDescription: 'Returns a paginated list of shield information barrier report objects.',
    })
    .input(
      v.object({
        shield_information_barrier_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShieldInformationBarrierReportsSchema),
  postShieldInformationBarrierReports: oc
    .route({
      method: 'POST',
      path: '/shield_information_barrier_reports',
      tags: ['Shield information barrier reports'],
      summary: 'Create shield information barrier report',
      description: 'Creates a shield information barrier report for a given barrier.',
      successStatus: 201,
      successDescription: 'Returns the shield information barrier report information object.',
    })
    .input(ShieldInformationBarrierReferenceSchema)
    .output(ShieldInformationBarrierReportSchema),
  getShieldInformationBarrierReportsShieldInformationBarrierReportId: oc
    .route({
      method: 'GET',
      path: '/shield_information_barrier_reports/{shield_information_barrier_report_id}',
      tags: ['Shield information barrier reports'],
      summary: 'Get shield information barrier report by ID',
      description: 'Retrieves a shield information barrier report by its ID.',
      successDescription: 'Returns the  shield information barrier report object.',
    })
    .input(v.object({ shield_information_barrier_report_id: v.string() }))
    .output(ShieldInformationBarrierReportSchema),
  getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: oc
    .route({
      method: 'GET',
      path: '/shield_information_barrier_segments/{shield_information_barrier_segment_id}',
      tags: ['Shield information barrier segments'],
      summary: 'Get shield information barrier segment with specified ID',
      description: 'Retrieves shield information barrier segment based on provided ID..',
      successDescription: 'Returns the shield information barrier segment object.',
    })
    .input(v.object({ shield_information_barrier_segment_id: v.string() }))
    .output(ShieldInformationBarrierSegmentSchema),
  putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: oc
    .route({
      method: 'PUT',
      path: '/shield_information_barrier_segments/{shield_information_barrier_segment_id}',
      tags: ['Shield information barrier segments'],
      summary: 'Update shield information barrier segment with specified ID',
      description: 'Updates the shield information barrier segment based on provided ID..',
      successDescription: 'Returns the updated shield information barrier segment object.',
    })
    .input(
      v.object({
        shield_information_barrier_segment_id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S+/)),
            v.description('The updated name for the shield information barrier segment.'),
            v.metadata({ examples: ['Investment Banking'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The updated description for\nthe shield information barrier segment.'),
            v.metadata({
              examples: [
                "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
              ],
            }),
          ),
        ),
      }),
    )
    .output(ShieldInformationBarrierSegmentSchema),
  deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: oc
    .route({
      method: 'DELETE',
      path: '/shield_information_barrier_segments/{shield_information_barrier_segment_id}',
      tags: ['Shield information barrier segments'],
      summary: 'Delete shield information barrier segment',
      description: 'Deletes the shield information barrier segment\nbased on provided ID.',
      successStatus: 204,
      successDescription: 'Empty body in response.',
    })
    .input(v.object({ shield_information_barrier_segment_id: v.string() })),
  getShieldInformationBarrierSegments: oc
    .route({
      method: 'GET',
      path: '/shield_information_barrier_segments',
      tags: ['Shield information barrier segments'],
      summary: 'List shield information barrier segments',
      description:
        'Retrieves a list of shield information barrier segment objects\nfor the specified Information Barrier ID.',
      successDescription: 'Returns a paginated list of shield information barrier segment objects.',
    })
    .input(
      v.object({
        shield_information_barrier_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShieldInformationBarrierSegmentsSchema),
  postShieldInformationBarrierSegments: oc
    .route({
      method: 'POST',
      path: '/shield_information_barrier_segments',
      tags: ['Shield information barrier segments'],
      summary: 'Create shield information barrier segment',
      description: 'Creates a shield information barrier segment.',
      successStatus: 201,
      successDescription: 'Returns a new shield information barrier segment object.',
    })
    .input(
      v.object({
        shield_information_barrier: ShieldInformationBarrierBaseSchema,
        name: v.pipe(
          v.string(),
          v.description('Name of the shield information barrier segment.'),
          v.metadata({ examples: ['Investment Banking'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the shield information barrier segment.'),
            v.metadata({
              examples: [
                "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
              ],
            }),
          ),
        ),
      }),
    )
    .output(ShieldInformationBarrierSegmentSchema),
  getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId: oc
    .route({
      method: 'GET',
      path: '/shield_information_barrier_segment_members/{shield_information_barrier_segment_member_id}',
      tags: ['Shield information barrier segment members'],
      summary: 'Get shield information barrier segment member by ID',
      description: 'Retrieves a shield information barrier\nsegment member by its ID.',
      successDescription: 'Returns the shield information barrier segment member object.',
    })
    .input(v.object({ shield_information_barrier_segment_member_id: v.string() }))
    .output(ShieldInformationBarrierSegmentMemberSchema),
  deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId: oc
    .route({
      method: 'DELETE',
      path: '/shield_information_barrier_segment_members/{shield_information_barrier_segment_member_id}',
      tags: ['Shield information barrier segment members'],
      summary: 'Delete shield information barrier segment member by ID',
      description: 'Deletes a shield information barrier\nsegment member based on provided ID.',
      successStatus: 204,
      successDescription:
        'Returns an empty response if the\nsegment member was deleted successfully.',
    })
    .input(v.object({ shield_information_barrier_segment_member_id: v.string() })),
  getShieldInformationBarrierSegmentMembers: oc
    .route({
      method: 'GET',
      path: '/shield_information_barrier_segment_members',
      tags: ['Shield information barrier segment members'],
      summary: 'List shield information barrier segment members',
      description:
        'Lists shield information barrier segment members\nbased on provided segment IDs.',
      successDescription:
        'Returns a paginated list of\nshield information barrier segment member objects.',
    })
    .input(
      v.object({
        shield_information_barrier_segment_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShieldInformationBarrierSegmentMembersSchema),
  postShieldInformationBarrierSegmentMembers: oc
    .route({
      method: 'POST',
      path: '/shield_information_barrier_segment_members',
      tags: ['Shield information barrier segment members'],
      summary: 'Create shield information barrier segment member',
      description: 'Creates a new shield information barrier segment member.',
      successStatus: 201,
      successDescription: 'Returns a new shield information barrier segment member object.',
    })
    .input(
      v.object({
        type: v.optional(
          v.pipe(
            v.literal('shield_information_barrier_segment_member'),
            v.description('A type of the shield barrier segment member.'),
            v.metadata({ examples: ['shield_information_barrier_segment_member'] }),
          ),
        ),
        shield_information_barrier: v.optional(ShieldInformationBarrierBaseSchema),
        shield_information_barrier_segment: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID reference of the\nrequesting shield information barrier segment.',
                ),
                v.metadata({ examples: ['432554'] }),
              ),
              type: v.pipe(
                v.literal('shield_information_barrier_segment'),
                v.description('The type of the shield barrier segment for this member.'),
                v.metadata({ examples: ['shield_information_barrier_segment'] }),
              ),
            }),
          ),
          v.description(
            'The `type` and `id` of the\nrequested shield information barrier segment.',
          ),
        ),
        user: v.pipe(UserBaseSchema, v.description('User to which restriction will be applied.')),
      }),
    )
    .output(ShieldInformationBarrierSegmentMemberSchema),
  getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId: oc
    .route({
      method: 'GET',
      path: '/shield_information_barrier_segment_restrictions/{shield_information_barrier_segment_restriction_id}',
      tags: ['Shield information barrier segment restrictions'],
      summary: 'Get shield information barrier segment restriction by ID',
      description:
        'Retrieves a shield information barrier segment\nrestriction based on provided ID.',
      successDescription: 'Returns the shield information barrier segment\nrestriction object.',
    })
    .input(v.object({ shield_information_barrier_segment_restriction_id: v.string() }))
    .output(ShieldInformationBarrierSegmentRestrictionSchema),
  deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId: oc
    .route({
      method: 'DELETE',
      path: '/shield_information_barrier_segment_restrictions/{shield_information_barrier_segment_restriction_id}',
      tags: ['Shield information barrier segment restrictions'],
      summary: 'Delete shield information barrier segment restriction by ID',
      description: 'Delete shield information barrier segment restriction\nbased on provided ID.',
      successStatus: 204,
      successDescription: 'Empty body in response.',
    })
    .input(v.object({ shield_information_barrier_segment_restriction_id: v.string() })),
  getShieldInformationBarrierSegmentRestrictions: oc
    .route({
      method: 'GET',
      path: '/shield_information_barrier_segment_restrictions',
      tags: ['Shield information barrier segment restrictions'],
      summary: 'List shield information barrier segment restrictions',
      description:
        'Lists shield information barrier segment restrictions\nbased on provided segment ID.',
      successDescription:
        'Returns a paginated list of\nshield information barrier segment restriction objects.',
    })
    .input(
      v.object({
        shield_information_barrier_segment_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShieldInformationBarrierSegmentRestrictionsSchema),
  postShieldInformationBarrierSegmentRestrictions: oc
    .route({
      method: 'POST',
      path: '/shield_information_barrier_segment_restrictions',
      tags: ['Shield information barrier segment restrictions'],
      summary: 'Create shield information barrier segment restriction',
      description: 'Creates a shield information barrier\nsegment restriction object.',
      successStatus: 201,
      successDescription:
        'Returns the newly created Shield\nInformation Barrier Segment Restriction object.',
    })
    .input(
      v.object({
        type: v.pipe(
          v.literal('shield_information_barrier_segment_restriction'),
          v.description('The type of the shield barrier segment\nrestriction for this member.'),
          v.metadata({ examples: ['shield_information_barrier_segment_restriction'] }),
        ),
        shield_information_barrier: v.optional(ShieldInformationBarrierBaseSchema),
        shield_information_barrier_segment: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID reference of the requesting\nshield information barrier segment.',
                ),
                v.metadata({ examples: ['1910967'] }),
              ),
              type: v.pipe(
                v.literal('shield_information_barrier_segment'),
                v.description('The type of the shield barrier segment for this member.'),
                v.metadata({ examples: ['shield_information_barrier_segment'] }),
              ),
            }),
          ),
          v.description(
            'The `type` and `id` of the requested\nshield information barrier segment.',
          ),
        ),
        restricted_segment: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID reference of the restricted\nshield information barrier segment.',
                ),
                v.metadata({ examples: ['1910967'] }),
              ),
              type: v.pipe(
                v.literal('shield_information_barrier_segment'),
                v.description('The type of the restricted shield\ninformation barrier segment.'),
                v.metadata({ examples: ['shield_information_barrier_segment'] }),
              ),
            }),
          ),
          v.description(
            'The `type` and `id` of the restricted\nshield information barrier segment.',
          ),
        ),
      }),
    )
    .output(ShieldInformationBarrierSegmentRestrictionSchema),
  getDevicePinnersDevicePinnerId: oc
    .route({
      method: 'GET',
      path: '/device_pinners/{device_pinner_id}',
      tags: ['Device pinners'],
      summary: 'Get device pin',
      description: 'Retrieves information about an individual device pin.',
      successDescription: 'Returns information about a single device pin.',
    })
    .input(v.object({ device_pinner_id: v.string() }))
    .output(DevicePinnerSchema),
  deleteDevicePinnersDevicePinnerId: oc
    .route({
      method: 'DELETE',
      path: '/device_pinners/{device_pinner_id}',
      tags: ['Device pinners'],
      summary: 'Remove device pin',
      description: 'Deletes an individual device pin.',
      successStatus: 204,
      successDescription: 'Returns an empty response when the pin has been deleted.',
    })
    .input(v.object({ device_pinner_id: v.string() })),
  getEnterprisesEnterpriseIdDevicePinners: oc
    .route({
      method: 'GET',
      path: '/enterprises/{enterprise_id}/device_pinners',
      tags: ['Device pinners'],
      summary: 'List enterprise device pins',
      description:
        'Retrieves all the device pins within an enterprise.\n\nThe user must have admin privileges, and the application\nneeds the "manage enterprise" scope to make this call.',
      successDescription: 'Returns a list of device pins for a given enterprise.',
    })
    .input(
      v.object({
        enterprise_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        direction: v.optional(v.picklist(['ASC', 'DESC'])),
      }),
    )
    .output(DevicePinnersSchema),
  getTermsOfServices: oc
    .route({
      method: 'GET',
      path: '/terms_of_services',
      tags: ['Terms of service'],
      summary: 'List terms of services',
      description: 'Returns the current terms of service text and settings\nfor the enterprise.',
      successDescription:
        'Returns a collection of terms of service text and settings for the\nenterprise.',
    })
    .input(v.object({ tos_type: v.optional(v.picklist(['external', 'managed'])) }))
    .output(TermsOfServicesSchema),
  postTermsOfServices: oc
    .route({
      method: 'POST',
      path: '/terms_of_services',
      tags: ['Terms of service'],
      summary: 'Create terms of service',
      description: 'Creates a terms of service for a given enterprise\nand type of user.',
      successDescription: 'Returns a new task object.',
    })
    .input(
      v.object({
        status: v.pipe(
          v.picklist(['enabled', 'disabled']),
          v.description('Whether this terms of service is active.'),
          v.metadata({ examples: ['enabled'] }),
        ),
        tos_type: v.optional(
          v.pipe(
            v.picklist(['external', 'managed']),
            v.description('The type of user to set the terms of\nservice for.'),
            v.metadata({ examples: ['managed'] }),
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
          ),
          v.metadata({ examples: ['By collaborating on this file you are accepting...'] }),
        ),
      }),
    )
    .output(TermsOfServiceSchema),
  getTermsOfServicesTermsOfServiceId: oc
    .route({
      method: 'GET',
      path: '/terms_of_services/{terms_of_service_id}',
      tags: ['Terms of service'],
      summary: 'Get terms of service',
      description: 'Fetches a specific terms of service.',
      successDescription: 'Returns a terms of service object.',
    })
    .input(v.object({ terms_of_service_id: v.string() }))
    .output(TermsOfServiceSchema),
  putTermsOfServicesTermsOfServiceId: oc
    .route({
      method: 'PUT',
      path: '/terms_of_services/{terms_of_service_id}',
      tags: ['Terms of service'],
      summary: 'Update terms of service',
      description: 'Updates a specific terms of service.',
      successDescription: 'Returns an updated terms of service object.',
    })
    .input(
      v.object({
        terms_of_service_id: v.string(),
        status: v.pipe(
          v.picklist(['enabled', 'disabled']),
          v.description('Whether this terms of service is active.'),
          v.metadata({ examples: ['enabled'] }),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
          ),
          v.metadata({ examples: ['By collaborating on this file you are accepting...'] }),
        ),
      }),
    )
    .output(TermsOfServiceSchema),
  getTermsOfServiceUserStatuses: oc
    .route({
      method: 'GET',
      path: '/terms_of_service_user_statuses',
      tags: ['Terms of service user statuses'],
      summary: 'List terms of service user statuses',
      description:
        'Retrieves an overview of users and their status for a\nterms of service, including Whether they have accepted\nthe terms and when.',
      successDescription: 'Returns a list of terms of service statuses.',
    })
    .input(v.object({ tos_id: v.string(), user_id: v.optional(v.string()) }))
    .output(TermsOfServiceUserStatusesSchema),
  postTermsOfServiceUserStatuses: oc
    .route({
      method: 'POST',
      path: '/terms_of_service_user_statuses',
      tags: ['Terms of service user statuses'],
      summary: 'Create terms of service status for new user',
      description: 'Sets the status for a terms of service for a user.',
      successStatus: 201,
      successDescription: 'Returns a terms of service status object.',
    })
    .input(
      v.object({
        tos: v.pipe(
          v.object({
            type: v.pipe(
              v.literal('terms_of_service'),
              v.description('The type of object.'),
              v.metadata({ examples: ['terms_of_service'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of terms of service.'),
              v.metadata({ examples: ['1232132'] }),
            ),
          }),
          v.description('The terms of service to set the status for.'),
        ),
        user: v.pipe(
          v.object({
            type: v.pipe(
              v.literal('user'),
              v.description('The type of object.'),
              v.metadata({ examples: ['user'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of user.'),
              v.metadata({ examples: ['3423423'] }),
            ),
          }),
          v.description('The user to set the status for.'),
        ),
        is_accepted: v.pipe(
          v.boolean(),
          v.description('Whether the user has accepted the terms.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(TermsOfServiceUserStatusSchema),
  putTermsOfServiceUserStatusesTermsOfServiceUserStatusId: oc
    .route({
      method: 'PUT',
      path: '/terms_of_service_user_statuses/{terms_of_service_user_status_id}',
      tags: ['Terms of service user statuses'],
      summary: 'Update terms of service status for existing user',
      description: 'Updates the status for a terms of service for a user.',
      successDescription: 'Returns the updated terms of service status object.',
    })
    .input(
      v.object({
        terms_of_service_user_status_id: v.string(),
        is_accepted: v.pipe(
          v.boolean(),
          v.description('Whether the user has accepted the terms.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(TermsOfServiceUserStatusSchema),
  getCollaborationWhitelistEntries: oc
    .route({
      method: 'GET',
      path: '/collaboration_whitelist_entries',
      tags: ['Domain restrictions for collaborations'],
      summary: 'List allowed collaboration domains',
      description:
        'Returns the list domains that have been deemed safe to create collaborations\nfor within the current enterprise.',
      successDescription: 'Returns a collection of domains that are allowed for collaboration.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(CollaborationAllowlistEntriesSchema),
  postCollaborationWhitelistEntries: oc
    .route({
      method: 'POST',
      path: '/collaboration_whitelist_entries',
      tags: ['Domain restrictions for collaborations'],
      summary: 'Add domain to list of allowed collaboration domains',
      description:
        'Creates a new entry in the list of allowed domains to allow\ncollaboration for.',
      successDescription: 'Returns a new entry on the list of allowed domains.',
    })
    .input(
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The domain to add to the list of allowed domains.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        direction: v.pipe(
          v.picklist(['inbound', 'outbound', 'both']),
          v.description('The direction in which to allow collaborations.'),
          v.metadata({ examples: ['inbound'] }),
        ),
      }),
    )
    .output(CollaborationAllowlistEntrySchema),
  getCollaborationWhitelistEntriesCollaborationWhitelistEntryId: oc
    .route({
      method: 'GET',
      path: '/collaboration_whitelist_entries/{collaboration_whitelist_entry_id}',
      tags: ['Domain restrictions for collaborations'],
      summary: 'Get allowed collaboration domain',
      description:
        'Returns a domain that has been deemed safe to create collaborations\nfor within the current enterprise.',
      successDescription: 'Returns an entry on the list of allowed domains.',
    })
    .input(v.object({ collaboration_whitelist_entry_id: v.string() }))
    .output(CollaborationAllowlistEntrySchema),
  deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryId: oc
    .route({
      method: 'DELETE',
      path: '/collaboration_whitelist_entries/{collaboration_whitelist_entry_id}',
      tags: ['Domain restrictions for collaborations'],
      summary: 'Remove domain from list of allowed collaboration domains',
      description:
        'Removes a domain from the list of domains that have been deemed safe to create\ncollaborations for within the current enterprise.',
      successStatus: 204,
      successDescription: 'A blank response is returned if the entry was\nsuccessfully deleted.',
    })
    .input(v.object({ collaboration_whitelist_entry_id: v.string() })),
  getCollaborationWhitelistExemptTargets: oc
    .route({
      method: 'GET',
      path: '/collaboration_whitelist_exempt_targets',
      tags: ['Domain restrictions (User exemptions)'],
      summary: 'List users exempt from collaboration domain restrictions',
      description:
        'Returns a list of users who have been exempt from the collaboration\ndomain restrictions.',
      successDescription: 'Returns a collection of user exemptions.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(CollaborationAllowlistExemptTargetsSchema),
  postCollaborationWhitelistExemptTargets: oc
    .route({
      method: 'POST',
      path: '/collaboration_whitelist_exempt_targets',
      tags: ['Domain restrictions (User exemptions)'],
      summary: 'Create user exemption from collaboration domain restrictions',
      description:
        'Exempts a user from the restrictions set out by the allowed list of domains\nfor collaborations.',
      successDescription: 'Returns a new exemption entry.',
    })
    .input(
      v.object({
        user: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the user to exempt.'),
              v.metadata({ examples: ['23522323'] }),
            ),
          }),
          v.description('The user to exempt.'),
        ),
      }),
    )
    .output(CollaborationAllowlistExemptTargetSchema),
  getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId: oc
    .route({
      method: 'GET',
      path: '/collaboration_whitelist_exempt_targets/{collaboration_whitelist_exempt_target_id}',
      tags: ['Domain restrictions (User exemptions)'],
      summary: 'Get user exempt from collaboration domain restrictions',
      description:
        'Returns a users who has been exempt from the collaboration\ndomain restrictions.',
      successDescription: "Returns the user's exempted from the list of collaboration domains.",
    })
    .input(v.object({ collaboration_whitelist_exempt_target_id: v.string() }))
    .output(CollaborationAllowlistExemptTargetSchema),
  deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId: oc
    .route({
      method: 'DELETE',
      path: '/collaboration_whitelist_exempt_targets/{collaboration_whitelist_exempt_target_id}',
      tags: ['Domain restrictions (User exemptions)'],
      summary: 'Remove user from list of users exempt from domain restrictions',
      description:
        "Removes a user's exemption from the restrictions set out by the allowed list\nof domains for collaborations.",
      successStatus: 204,
      successDescription:
        'A blank response is returned if the exemption was\nsuccessfully deleted.',
    })
    .input(v.object({ collaboration_whitelist_exempt_target_id: v.string() })),
  getStoragePolicies: oc
    .route({
      method: 'GET',
      path: '/storage_policies',
      tags: ['Standard and Zones Storage Policies'],
      summary: 'List storage policies',
      description: 'Fetches all the storage policies in the enterprise.',
      successDescription: 'Returns a collection of storage policies.',
    })
    .input(
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(StoragePoliciesSchema),
  getStoragePoliciesStoragePolicyId: oc
    .route({
      method: 'GET',
      path: '/storage_policies/{storage_policy_id}',
      tags: ['Standard and Zones Storage Policies'],
      summary: 'Get storage policy',
      description: 'Fetches a specific storage policy.',
      successDescription: 'Returns a storage policy object.',
    })
    .input(v.object({ storage_policy_id: v.string() }))
    .output(StoragePolicySchema),
  getStoragePolicyAssignments: oc
    .route({
      method: 'GET',
      path: '/storage_policy_assignments',
      tags: ['Standard and Zones Storage Policy Assignments'],
      summary: 'List storage policy assignments',
      description: 'Fetches all the storage policy assignment for an enterprise or user.',
      successDescription: 'Returns a collection of storage policies for\nthe enterprise or user.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        resolved_for_type: v.picklist(['user', 'enterprise']),
        resolved_for_id: v.string(),
      }),
    )
    .output(StoragePolicyAssignmentsSchema),
  postStoragePolicyAssignments: oc
    .route({
      method: 'POST',
      path: '/storage_policy_assignments',
      tags: ['Standard and Zones Storage Policy Assignments'],
      summary: 'Assign storage policy',
      description: 'Creates a storage policy assignment for an enterprise or user.',
      successDescription: 'Returns the new storage policy assignment created.',
    })
    .input(
      v.object({
        storage_policy: v.pipe(
          v.object({
            type: v.pipe(
              v.literal('storage_policy'),
              v.description('The type to assign.'),
              v.metadata({ examples: ['storage_policy'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of the storage policy to assign.'),
              v.metadata({ examples: ['1434325'] }),
            ),
          }),
          v.description('The storage policy to assign to the user or\nenterprise.'),
        ),
        assigned_to: v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['user', 'enterprise']),
              v.description('The type to assign the policy to.'),
              v.metadata({ examples: ['user'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of the user or enterprise.'),
              v.metadata({ examples: ['9987987'] }),
            ),
          }),
          v.description('The user or enterprise to assign the storage\npolicy to.'),
        ),
      }),
    )
    .output(StoragePolicyAssignmentSchema),
  getStoragePolicyAssignmentsStoragePolicyAssignmentId: oc
    .route({
      method: 'GET',
      path: '/storage_policy_assignments/{storage_policy_assignment_id}',
      tags: ['Standard and Zones Storage Policy Assignments'],
      summary: 'Get storage policy assignment',
      description: 'Fetches a specific storage policy assignment.',
      successDescription: 'Returns a storage policy assignment object.',
    })
    .input(v.object({ storage_policy_assignment_id: v.string() }))
    .output(StoragePolicyAssignmentSchema),
  putStoragePolicyAssignmentsStoragePolicyAssignmentId: oc
    .route({
      method: 'PUT',
      path: '/storage_policy_assignments/{storage_policy_assignment_id}',
      tags: ['Standard and Zones Storage Policy Assignments'],
      summary: 'Update storage policy assignment',
      description: 'Updates a specific storage policy assignment.',
      successDescription: 'Returns an updated storage policy assignment object.',
    })
    .input(
      v.object({
        storage_policy_assignment_id: v.string(),
        storage_policy: v.pipe(
          v.object({
            type: v.pipe(
              v.literal('storage_policy'),
              v.description('The type to assign.'),
              v.metadata({ examples: ['storage_policy'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of the storage policy to assign.'),
              v.metadata({ examples: ['1434325'] }),
            ),
          }),
          v.description('The storage policy to assign to the user or\nenterprise.'),
        ),
      }),
    )
    .output(StoragePolicyAssignmentSchema),
  deleteStoragePolicyAssignmentsStoragePolicyAssignmentId: oc
    .route({
      method: 'DELETE',
      path: '/storage_policy_assignments/{storage_policy_assignment_id}',
      tags: ['Standard and Zones Storage Policy Assignments'],
      summary: 'Unassign storage policy',
      description:
        "Delete a storage policy assignment.\n\nDeleting a storage policy assignment on a user\nwill have the user inherit the enterprise's default\nstorage policy.\n\nThere is a rate limit for calling this endpoint of only\ntwice per user in a 24 hour time frame.",
      successStatus: 204,
      successDescription:
        'Returns an empty response when the storage policy\nassignment is successfully deleted.',
    })
    .input(v.object({ storage_policy_assignment_id: v.string() })),
  postZipDownloads: oc
    .route({
      method: 'POST',
      path: '/zip_downloads',
      tags: ['Zip Downloads'],
      summary: 'Create zip download',
      description:
        "Creates a request to download multiple files and folders as a single `zip`\narchive file. This API does not return the archive but instead performs all\nthe checks to ensure that the user has access to all the items, and then\nreturns a `download_url` and a `status_url` that can be used to download the\narchive.\n\nThe limit for an archive is either the Account's upload limit or\n10,000 files, whichever is met first.\n\n**Note**: Downloading a large file can be\naffected by various\nfactors such as distance, network latency,\nbandwidth, and congestion, as well as packet loss\nratio and current server load.\nFor these reasons we recommend that a maximum ZIP archive\ntotal size does not exceed 25GB.",
      successStatus: 202,
      successDescription:
        'If the `zip` archive is ready to be downloaded, the API will return a\nresponse that will include a `download_url`, a `status_url`, as well as\nany conflicts that might have occurred when creating the request.',
    })
    .input(ZipDownloadRequestSchema)
    .output(ZipDownloadSchema),
  getZipDownloadsZipDownloadIdContent: oc
    .route({
      method: 'GET',
      path: '/zip_downloads/{zip_download_id}/content',
      tags: ['Zip Downloads'],
      summary: 'Download zip archive',
      description:
        "Returns the contents of a `zip` archive in binary format. This URL does not\nrequire any form of authentication and could be used in a user's browser to\ndownload the archive to a user's device.\n\nBy default, this URL is only valid for a few seconds from the creation of\nthe request for this archive. Once a download has started it can not be\nstopped and resumed, instead a new request for a zip archive would need to\nbe created.\n\nThe URL of this endpoint should not be considered as fixed. Instead, use\nthe [Create zip download](https://developer.box.com/reference/post-zip-downloads) API to request to create a\n`zip` archive, and then follow the `download_url` field in the response to\nthis endpoint.",
      successDescription:
        'Returns the content of the items requested for this download, formatted as\na stream of files and folders in a `zip` archive.',
    })
    .input(v.object({ zip_download_id: v.string() })),
  getZipDownloadsZipDownloadIdStatus: oc
    .route({
      method: 'GET',
      path: '/zip_downloads/{zip_download_id}/status',
      tags: ['Zip Downloads'],
      summary: 'Get zip download status',
      description:
        'Returns the download status of a `zip` archive, allowing an application to\ninspect the progress of the download as well as the number of items that\nmight have been skipped.\n\nThis endpoint can only be accessed once the download has started.\nSubsequently this endpoint is valid for 12 hours from the start of the\ndownload.\n\nThe URL of this endpoint should not be considered as fixed. Instead, use\nthe [Create zip download](https://developer.box.com/reference/post-zip-downloads) API to request to create a\n`zip` archive, and then follow the `status_url` field in the response to\nthis endpoint.',
      successDescription: 'Returns the status of the `zip` archive that is being downloaded.',
    })
    .input(v.object({ zip_download_id: v.string() }))
    .output(ZipDownloadStatusSchema),
  postSignRequestsSignRequestIdCancel: oc
    .route({
      method: 'POST',
      path: '/sign_requests/{sign_request_id}/cancel',
      tags: ['Box Sign requests'],
      summary: 'Cancel Box Sign request',
      description: 'Cancels a sign request.',
      successDescription: 'Returns a Sign Request object.',
    })
    .input(
      v.object({
        sign_request_id: v.string(),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional reason for cancelling the sign request.'),
            v.metadata({ examples: ['Project cancelled'] }),
          ),
        ),
      }),
    )
    .output(SignRequestSchema),
  postSignRequestsSignRequestIdResend: oc
    .route({
      method: 'POST',
      path: '/sign_requests/{sign_request_id}/resend',
      tags: ['Box Sign requests'],
      summary: 'Resend Box Sign request',
      description: 'Resends a signature request email to all outstanding signers.',
      successStatus: 202,
      successDescription:
        'Returns an empty response when the API call was successful.\nThe email notifications will be sent asynchronously.',
    })
    .input(v.object({ sign_request_id: v.string() })),
  getSignRequestsSignRequestId: oc
    .route({
      method: 'GET',
      path: '/sign_requests/{sign_request_id}',
      tags: ['Box Sign requests'],
      summary: 'Get Box Sign request by ID',
      description: 'Gets a sign request by ID.',
      successDescription: 'Returns a signature request.',
    })
    .input(v.object({ sign_request_id: v.string() }))
    .output(SignRequestSchema),
  getSignRequests: oc
    .route({
      method: 'GET',
      path: '/sign_requests',
      tags: ['Box Sign requests'],
      summary: 'List Box Sign requests',
      description:
        'Gets signature requests created by a user. If the `sign_files` and/or\n`parent_folder` are deleted, the signature request will not return in the list.',
      successDescription: 'Returns a collection of sign requests.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        senders: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        shared_requests: v.optional(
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
    .output(SignRequestsSchema),
  postSignRequests: oc
    .route({
      method: 'POST',
      path: '/sign_requests',
      tags: ['Box Sign requests'],
      summary: 'Create Box Sign request',
      description:
        'Creates a signature request. This involves preparing a document for signing and\nsending the signature request to signers.',
      successStatus: 201,
      successDescription: 'Returns a Box Sign request object.',
    })
    .input(SignRequestCreateRequestSchema)
    .output(SignRequestSchema),
  getWorkflows: oc
    .route({
      method: 'GET',
      path: '/workflows',
      tags: ['Workflows'],
      summary: 'List workflows',
      description:
        'Returns list of workflows that act on a given `folder ID`, and\nhave a flow with a trigger type of `WORKFLOW_MANUAL_START`.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in to use this endpoint.',
      successDescription: 'Returns the workflow.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        trigger_type: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    )
    .output(WorkflowsSchema),
  postWorkflowsWorkflowIdStart: oc
    .route({
      method: 'POST',
      path: '/workflows/{workflow_id}/start',
      tags: ['Workflows'],
      summary: 'Starts workflow based on request body',
      description:
        'Initiates a flow with a trigger type of `WORKFLOW_MANUAL_START`.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console.',
      successStatus: 204,
      successDescription: 'Starts the workflow.',
    })
    .input(
      v.object({
        workflow_id: v.string(),
        type: v.optional(
          v.pipe(
            v.literal('workflow_parameters'),
            v.description('The type of the parameters object.'),
            v.metadata({ examples: ['workflow_parameters'] }),
          ),
        ),
        flow: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.string(),
                v.description('The type of the flow object.'),
                v.metadata({ examples: ['flow'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('The id of the flow.'),
                v.metadata({ examples: ['123456789'] }),
              ),
            }),
          ),
          v.description('The flow that will be triggered.'),
        ),
        files: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.literal('file'),
                    v.description('The type of the file object.'),
                    v.metadata({ examples: ['file'] }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The id of the file.'),
                    v.metadata({ examples: ['12345678'] }),
                  ),
                }),
              ),
              v.description('A file the workflow should start for.'),
            ),
          ),
          v.description(
            "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
          ),
        ),
        folder: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.literal('folder'),
                v.description('The type of the folder object.'),
                v.metadata({ examples: ['folder'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('The id of the folder.'),
                v.metadata({ examples: ['87654321'] }),
              ),
            }),
          ),
          v.description('The folder object for which the workflow is configured.'),
        ),
        outcomes: v.optional(
          v.pipe(
            v.array(OutcomeSchema),
            v.description('A configurable outcome the workflow should complete.'),
          ),
        ),
      }),
    ),
  getSignTemplates: oc
    .route({
      method: 'GET',
      path: '/sign_templates',
      tags: ['Box Sign templates'],
      summary: 'List Box Sign templates',
      description: 'Gets Box Sign templates created by a user.',
      successDescription: 'Returns a collection of templates.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(SignTemplatesSchema),
  getSignTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/sign_templates/{template_id}',
      tags: ['Box Sign templates'],
      summary: 'Get Box Sign template by ID',
      description: 'Fetches details of a specific Box Sign template.',
      successDescription: 'Returns details of a template.',
    })
    .input(v.object({ template_id: v.string() }))
    .output(SignTemplateSchema),
  getIntegrationMappingsSlack: oc
    .route({
      method: 'GET',
      path: '/integration_mappings/slack',
      tags: ['Integration mappings'],
      summary: 'List Slack integration mappings',
      description:
        "Lists [Slack integration mappings](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack) in a users' enterprise.\n\nYou need Admin or Co-Admin role to\nuse this endpoint.",
      successDescription: 'Returns a collection of integration mappings.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        partner_item_type: v.optional(v.literal('channel')),
        partner_item_id: v.optional(v.string()),
        box_item_id: v.optional(v.string()),
        box_item_type: v.optional(v.literal('folder')),
        is_manually_created: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(IntegrationMappingsSchema),
  postIntegrationMappingsSlack: oc
    .route({
      method: 'POST',
      path: '/integration_mappings/slack',
      tags: ['Integration mappings'],
      summary: 'Create Slack integration mapping',
      description:
        'Creates a [Slack integration mapping](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack)\nby mapping a Slack channel to a Box item.\n\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      successStatus: 201,
      successDescription: 'Returns the created integration mapping.',
    })
    .input(IntegrationMappingSlackCreateRequestSchema)
    .output(IntegrationMappingSchema),
  putIntegrationMappingsSlackIntegrationMappingId: oc
    .route({
      method: 'PUT',
      path: '/integration_mappings/slack/{integration_mapping_id}',
      tags: ['Integration mappings'],
      summary: 'Update Slack integration mapping',
      description:
        'Updates a [Slack integration mapping](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack).\nSupports updating the Box folder ID and options.\n\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      successDescription: 'Returns the updated integration mapping object.',
    })
    .input(
      v.object({
        integration_mapping_id: v.string(),
        box_item: v.optional(IntegrationMappingBoxItemSlackSchema),
        options: v.optional(IntegrationMappingSlackOptionsSchema),
      }),
    )
    .output(IntegrationMappingSchema),
  deleteIntegrationMappingsSlackIntegrationMappingId: oc
    .route({
      method: 'DELETE',
      path: '/integration_mappings/slack/{integration_mapping_id}',
      tags: ['Integration mappings'],
      summary: 'Delete Slack integration mapping',
      description:
        'Deletes a [Slack integration mapping](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack).\n\n\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      successStatus: 204,
      successDescription: 'Empty body in response.',
    })
    .input(v.object({ integration_mapping_id: v.string() })),
  getIntegrationMappingsTeams: oc
    .route({
      method: 'GET',
      path: '/integration_mappings/teams',
      tags: ['Integration mappings'],
      summary: 'List Teams integration mappings',
      description:
        "Lists [Teams integration mappings](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams) in a users' enterprise.\nYou need Admin or Co-Admin role to\nuse this endpoint.",
      successDescription: 'Returns a collection of integration mappings.',
    })
    .input(
      v.object({
        partner_item_type: v.optional(v.picklist(['channel', 'team'])),
        partner_item_id: v.optional(v.string()),
        box_item_id: v.optional(v.string()),
        box_item_type: v.optional(v.literal('folder')),
      }),
    )
    .output(IntegrationMappingsTeamsSchema),
  postIntegrationMappingsTeams: oc
    .route({
      method: 'POST',
      path: '/integration_mappings/teams',
      tags: ['Integration mappings'],
      summary: 'Create Teams integration mapping',
      description:
        'Creates a [Teams integration mapping](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams)\nby mapping a Teams channel to a Box item.\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      successStatus: 201,
      successDescription: 'Returns the created integration mapping.',
    })
    .input(IntegrationMappingTeamsCreateRequestSchema)
    .output(IntegrationMappingTeamsSchema),
  putIntegrationMappingsTeamsIntegrationMappingId: oc
    .route({
      method: 'PUT',
      path: '/integration_mappings/teams/{integration_mapping_id}',
      tags: ['Integration mappings'],
      summary: 'Update Teams integration mapping',
      description:
        'Updates a [Teams integration mapping](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams).\nSupports updating the Box folder ID and options.\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      successDescription: 'Returns the updated integration mapping object.',
    })
    .input(
      v.object({
        integration_mapping_id: v.string(),
        box_item: v.optional(
          v.intersect([
            FolderReferenceSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Box folder, to which the object from the partner app domain is mapped.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(IntegrationMappingTeamsSchema),
  deleteIntegrationMappingsTeamsIntegrationMappingId: oc
    .route({
      method: 'DELETE',
      path: '/integration_mappings/teams/{integration_mapping_id}',
      tags: ['Integration mappings'],
      summary: 'Delete Teams integration mapping',
      description:
        'Deletes a [Teams integration mapping](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams).\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      successStatus: 204,
      successDescription: 'Empty body in response.',
    })
    .input(v.object({ integration_mapping_id: v.string() })),
  postAiAsk: oc
    .route({
      method: 'POST',
      path: '/ai/ask',
      tags: ['AI'],
      summary: 'Ask question',
      description:
        "Sends an AI request to supported LLMs and returns an answer specifically focused on the user's question given the provided context.\n\nYou can ask a question about a single file, several files, or the entire contents of a Box Hub. To search across and ask questions about everything in a Box Hub, send a single item with `type` set to `hubs` and the Hub's ID as the `id`. Box AI answers the question using the indexed content of all files in that Hub.\n\nAsking questions about a Box Hub requires Box AI for Hubs to be enabled in the Admin Console before the Hub is created, so that its content is indexed.",
      successDescription: 'A successful response including the answer from the LLM.',
    })
    .input(AiAskSchema)
    .output(AiResponseFullSchema),
  postAiTextGen: oc
    .route({
      method: 'POST',
      path: '/ai/text_gen',
      tags: ['AI'],
      summary: 'Generate text',
      description:
        'Sends an AI request to supported Large Language Models (LLMs) and returns generated text based on the provided prompt.',
      successDescription: 'A successful response including the answer from the LLM.',
    })
    .input(AiTextGenSchema)
    .output(AiResponseSchema),
  getAiAgentDefault: oc
    .route({
      method: 'GET',
      path: '/ai_agent_default',
      tags: ['AI'],
      summary: 'Get AI agent default configuration',
      description: 'Get the AI agent default config.',
      successDescription:
        'A successful response including the default agent configuration.\nThis response can be one of the following four objects:\n* AI agent for questions\n* AI agent for text generation\n* AI agent for freeform metadata extraction\n* AI agent for structured metadata extraction.\nThe response depends on the agent configuration requested in this endpoint.',
    })
    .input(
      v.object({
        mode: v.picklist(['ask', 'text_gen', 'extract', 'extract_structured']),
        language: v.optional(v.string()),
        model: v.optional(v.string()),
      }),
    )
    .output(AiAgentSchema),
  postAiExtract: oc
    .route({
      method: 'POST',
      path: '/ai/extract',
      tags: ['AI'],
      summary: 'Extract metadata (freeform)',
      description:
        'Sends an AI request to supported Large Language Models (LLMs) and extracts metadata in form of key-value pairs.\nIn this request, both the prompt and the output can be freeform.\nMetadata template setup before sending the request is not required.',
      successDescription: 'A response including the answer from the LLM.',
    })
    .input(AiExtractSchema)
    .output(AiResponseSchema),
  postAiExtractStructured: oc
    .route({
      method: 'POST',
      path: '/ai/extract_structured',
      tags: ['AI'],
      summary: 'Extract metadata (structured)',
      description:
        'Sends an AI request to supported Large Language Models (LLMs) and returns extracted metadata as a set of key-value pairs.\n\nTo define the extraction structure, provide either a metadata template or a list of fields. To learn more about creating templates, see [Creating metadata templates in the Admin Console](https://support.box.com/hc/en-us/articles/360044194033-Customizing-Metadata-Templates)\nor use the [metadata template API](https://developer.box.com/guides/metadata/templates/create).\n\nThis endpoint also supports [Enhanced Extract Agent](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured#enhanced-extract-agent).\n\nFor information about supported file formats and languages, see the [Extract metadata from file (structured)](https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured) API guide.',
      successDescription: 'A successful response including the answer from the LLM.',
    })
    .input(AiExtractStructuredSchema)
    .output(AiExtractStructuredResponseSchema),
  getAiAgents: oc
    .route({
      method: 'GET',
      path: '/ai_agents',
      tags: ['AI Studio'],
      summary: 'List AI agents',
      description: 'Lists AI agents based on the provided parameters.',
      successDescription: 'A successful response including the agents list.',
    })
    .input(
      v.object({
        mode: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        agent_state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include_box_default: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(AiMultipleAgentResponseSchema),
  postAiAgents: oc
    .route({
      method: 'POST',
      path: '/ai_agents',
      tags: ['AI Studio'],
      summary: 'Create AI agent',
      description:
        'Creates an AI agent. At least one of the following capabilities must be provided: `ask`, `text_gen`, `extract`.',
      successDescription: 'Definition of created AI agent.',
    })
    .input(CreateAiAgentSchema)
    .output(AiSingleAgentResponseFullSchema),
  getAiAgentsAgentId: oc
    .route({
      method: 'GET',
      path: '/ai_agents/{agent_id}',
      tags: ['AI Studio'],
      summary: 'Get AI agent by agent ID',
      description: 'Gets an AI Agent using the `agent_id` parameter.',
      successDescription: 'A successful response including the agent.',
    })
    .input(
      v.object({
        agent_id: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(AiSingleAgentResponseFullSchema),
  putAiAgentsAgentId: oc
    .route({
      method: 'PUT',
      path: '/ai_agents/{agent_id}',
      tags: ['AI Studio'],
      summary: 'Update AI agent',
      description: 'Updates an AI agent.',
      successDescription: 'Definition of created AI agent.',
    })
    .input(
      v.object({
        agent_id: v.string(),
        type: v.pipe(
          v.literal('ai_agent'),
          v.description('The type of agent used to handle queries.'),
          v.metadata({ examples: ['ai_agent'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the AI Agent.'),
          v.metadata({ examples: ['My AI Agent'] }),
        ),
        access_state: v.pipe(
          v.string(),
          v.description(
            'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
          ),
          v.metadata({ examples: ['enabled'] }),
        ),
        icon_reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'The icon reference of the AI Agent. It should have format of the URL `https://cdn01.boxcdn.net/app-assets/aistudio/avatars/<file_name>`\nwhere possible values of `file_name` are: `logo_boxAi.png`,`logo_stamp.png`,`logo_legal.png`,`logo_finance.png`,`logo_config.png`,`logo_handshake.png`,`logo_analytics.png`,`logo_classification.png`.',
            ),
            v.metadata({
              examples: ['https://cdn01.boxcdn.net/app-assets/aistudio/avatars/logo_analytics.svg'],
            }),
          ),
        ),
        allowed_entities: v.optional(
          v.pipe(
            v.array(AiAgentAllowedEntitySchema),
            v.description('List of allowed users or groups.'),
          ),
        ),
        ask: v.optional(AiStudioAgentAskSchema),
        text_gen: v.optional(AiStudioAgentTextGenSchema),
        extract: v.optional(AiStudioAgentExtractSchema),
      }),
    )
    .output(AiSingleAgentResponseFullSchema),
  deleteAiAgentsAgentId: oc
    .route({
      method: 'DELETE',
      path: '/ai_agents/{agent_id}',
      tags: ['AI Studio'],
      summary: 'Delete AI agent',
      description: 'Deletes an AI agent using the provided parameters.',
      successStatus: 204,
      successDescription: 'A successful response with no content.',
    })
    .input(v.object({ agent_id: v.string() })),
  postMetadataTaxonomies: oc
    .route({
      method: 'POST',
      path: '/metadata_taxonomies',
      tags: ['Metadata taxonomies'],
      summary: 'Create metadata taxonomy',
      description: 'Creates a new metadata taxonomy that can be used in\nmetadata templates.',
      successStatus: 201,
      successDescription: 'The schema representing the metadata taxonomy created.',
    })
    .input(
      v.object({
        key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
            ),
            v.metadata({ examples: ['geography'] }),
          ),
        ),
        displayName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The display name of the taxonomy.'),
          v.metadata({ examples: ['Geography'] }),
        ),
        namespace: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The namespace of the metadata taxonomy to create.'),
          v.metadata({ examples: ['enterprise_123456'] }),
        ),
      }),
    )
    .output(MetadataTaxonomySchema),
  getMetadataTaxonomiesNamespace: oc
    .route({
      method: 'GET',
      path: '/metadata_taxonomies/{namespace}',
      tags: ['Metadata taxonomies'],
      summary: 'Get metadata taxonomies for namespace',
      description: 'Used to retrieve all metadata taxonomies in a namespace.',
      successDescription:
        'Returns all of the metadata taxonomies within a namespace\nand their corresponding schema.',
    })
    .input(
      v.object({
        namespace: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(MetadataTaxonomiesSchema),
  getMetadataTaxonomiesNamespaceTaxonomyKey: oc
    .route({
      method: 'GET',
      path: '/metadata_taxonomies/{namespace}/{taxonomy_key}',
      tags: ['Metadata taxonomies'],
      summary: 'Get metadata taxonomy by taxonomy key',
      description: 'Used to retrieve a metadata taxonomy by taxonomy key.',
      successDescription: 'Returns the metadata taxonomy identified by the taxonomy key.',
    })
    .input(v.object({ namespace: v.string(), taxonomy_key: v.string() }))
    .output(MetadataTaxonomySchema),
  deleteMetadataTaxonomiesNamespaceTaxonomyKey: oc
    .route({
      method: 'DELETE',
      path: '/metadata_taxonomies/{namespace}/{taxonomy_key}',
      tags: ['Metadata taxonomies'],
      summary: 'Remove metadata taxonomy',
      description:
        'Delete a metadata taxonomy.\nThis deletion is permanent and cannot be reverted.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when the metadata taxonomy is successfully deleted.',
    })
    .input(v.object({ namespace: v.string(), taxonomy_key: v.string() })),
  patchMetadataTaxonomiesNamespaceTaxonomyKey: oc
    .route({
      method: 'PATCH',
      path: '/metadata_taxonomies/{namespace}/{taxonomy_key}',
      tags: ['Metadata taxonomies'],
      summary: 'Update metadata taxonomy',
      description: 'Updates an existing metadata taxonomy.',
      successDescription: 'The schema representing the updated metadata taxonomy.',
    })
    .input(
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        displayName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The display name of the taxonomy.'),
          v.metadata({ examples: ['Geography'] }),
        ),
      }),
    )
    .output(MetadataTaxonomySchema),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevels: oc
    .route({
      method: 'POST',
      path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels',
      tags: ['Metadata taxonomies'],
      summary: 'Create metadata taxonomy levels',
      description: 'Creates new metadata taxonomy levels.',
      successStatus: 201,
      successDescription: 'Returns an array of all taxonomy levels.',
    })
    .input(v.object({ namespace: v.string(), taxonomy_key: v.string() }))
    .output(MetadataTaxonomyLevelsSchema),
  patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndex: oc
    .route({
      method: 'PATCH',
      path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels/{level_index}',
      tags: ['Metadata taxonomies'],
      summary: 'Update metadata taxonomy level',
      description: 'Updates an existing metadata taxonomy level.',
      successDescription: 'The updated taxonomy level.',
    })
    .input(
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        level_index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the taxonomy level.'),
          v.metadata({ examples: ['France'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the taxonomy level.'),
            v.metadata({ examples: ['French Republic'] }),
          ),
        ),
      }),
    )
    .output(MetadataTaxonomyLevelSchema),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppend: oc
    .route({
      method: 'POST',
      path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels:append',
      tags: ['Metadata taxonomies'],
      summary: 'Add metadata taxonomy level',
      description:
        'Creates a new metadata taxonomy level and appends it to the existing levels.\nIf there are no levels defined yet, this will create the first level.',
      successStatus: 201,
      successDescription: 'Returns an array of all taxonomy levels.',
    })
    .input(
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the taxonomy level.'),
          v.metadata({ examples: ['France'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the taxonomy level.'),
            v.metadata({ examples: ['French Republic'] }),
          ),
        ),
      }),
    )
    .output(MetadataTaxonomyLevelsSchema),
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrim: oc
    .route({
      method: 'POST',
      path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/levels:trim',
      tags: ['Metadata taxonomies'],
      summary: 'Delete metadata taxonomy level',
      description: 'Deletes the last level of the metadata taxonomy.',
      successDescription: 'Returns an array of all taxonomy levels.',
    })
    .input(v.object({ namespace: v.string(), taxonomy_key: v.string() }))
    .output(MetadataTaxonomyLevelsSchema),
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodes: oc
    .route({
      method: 'GET',
      path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes',
      tags: ['Metadata taxonomies'],
      summary: 'List metadata taxonomy nodes',
      description:
        'Used to retrieve metadata taxonomy nodes based on the parameters specified. \nResults are sorted in lexicographic order unless a `query` parameter is passed. \nWith a `query` parameter specified, results are sorted in order of relevance.',
      successDescription:
        'Returns a list of the taxonomy nodes that match the specified parameters.',
    })
    .input(
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        level: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ancestor: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        query: v.optional(v.string()),
        'include-total-result-count': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(MetadataTaxonomyNodesSchema),
  postMetadataTaxonomiesNamespaceTaxonomyKeyNodes: oc
    .route({
      method: 'POST',
      path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes',
      tags: ['Metadata taxonomies'],
      summary: 'Create metadata taxonomy node',
      description: 'Creates a new metadata taxonomy node.',
      successStatus: 201,
      successDescription: 'The schema representing the taxonomy node created.',
    })
    .input(
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the taxonomy node.'),
          v.metadata({ examples: ['France'] }),
        ),
        level: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The level of the taxonomy node.'),
          v.metadata({ examples: [1] }),
        ),
        parentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
            ),
            v.metadata({ examples: ['99df4513-7102-4896-8228-94635ee9d330'] }),
          ),
        ),
      }),
    )
    .output(MetadataTaxonomyNodeSchema),
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: oc
    .route({
      method: 'GET',
      path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes/{node_id}',
      tags: ['Metadata taxonomies'],
      summary: 'Get metadata taxonomy node by ID',
      description: 'Retrieves a metadata taxonomy node by its identifier.',
      successDescription: 'Returns the metadata taxonomy node that matches the identifier.',
    })
    .input(v.object({ namespace: v.string(), taxonomy_key: v.string(), node_id: v.string() }))
    .output(MetadataTaxonomyNodeSchema),
  deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: oc
    .route({
      method: 'DELETE',
      path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes/{node_id}',
      tags: ['Metadata taxonomies'],
      summary: 'Remove metadata taxonomy node',
      description:
        'Delete a metadata taxonomy node.\nThis deletion is permanent and cannot be reverted.\nOnly metadata taxonomy nodes without any children can be deleted.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when the metadata taxonomy node is successfully deleted.',
    })
    .input(v.object({ namespace: v.string(), taxonomy_key: v.string(), node_id: v.string() })),
  patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeId: oc
    .route({
      method: 'PATCH',
      path: '/metadata_taxonomies/{namespace}/{taxonomy_key}/nodes/{node_id}',
      tags: ['Metadata taxonomies'],
      summary: 'Update metadata taxonomy node',
      description: 'Updates an existing metadata taxonomy node.',
      successDescription: 'The schema representing the updated taxonomy node.',
    })
    .input(
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        node_id: v.string(),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('The display name of the taxonomy node.'),
            v.metadata({ examples: ['France'] }),
          ),
        ),
      }),
    )
    .output(MetadataTaxonomyNodeSchema),
  getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptions: oc
    .route({
      method: 'GET',
      path: '/metadata_templates/{namespace}/{template_key}/fields/{field_key}/options',
      tags: ['Metadata taxonomies'],
      summary: "List metadata template's options for taxonomy field",
      description:
        'Used to retrieve metadata taxonomy nodes which are available for the taxonomy field based \non its configuration and the parameters specified. \nResults are sorted in lexicographic order unless a `query` parameter is passed. \nWith a `query` parameter specified, results are sorted in order of relevance.',
      successDescription:
        'Returns a list of the taxonomy nodes that match the specified parameters.',
    })
    .input(
      v.object({
        namespace: v.string(),
        template_key: v.string(),
        field_key: v.string(),
        level: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ancestor: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        query: v.optional(v.string()),
        'include-total-result-count': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'only-selectable-options': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(MetadataTaxonomyNodesSchema),
}

import * as v from 'valibot'

export const EntityNotExistsExceptionSchema = v.any()

export type EntityNotExistsExceptionSchema = v.InferOutput<typeof EntityNotExistsExceptionSchema>

export const ProhibitedStateExceptionSchema = v.any()

export type ProhibitedStateExceptionSchema = v.InferOutput<typeof ProhibitedStateExceptionSchema>

export const UnauthorizedOperationExceptionSchema = v.any()

export type UnauthorizedOperationExceptionSchema = v.InferOutput<
  typeof UnauthorizedOperationExceptionSchema
>

export const UnauthorizedResourceAccessExceptionSchema = v.any()

export type UnauthorizedResourceAccessExceptionSchema = v.InferOutput<
  typeof UnauthorizedResourceAccessExceptionSchema
>

export const FailedDependencyExceptionSchema = v.any()

export type FailedDependencyExceptionSchema = v.InferOutput<typeof FailedDependencyExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableExceptionSchema = v.InferOutput<
  typeof ServiceUnavailableExceptionSchema
>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationExceptionSchema = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const IdTypeSchema = v.pipe(
  v.string(),
  v.regex(/[&\w+-.@]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type IdTypeSchema = v.InferOutput<typeof IdTypeSchema>

export const UsernameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w\-+.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z]+)?/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type UsernameTypeSchema = v.InferOutput<typeof UsernameTypeSchema>

export const EmailAddressTypeSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type EmailAddressTypeSchema = v.InferOutput<typeof EmailAddressTypeSchema>

export const UserAttributeValueTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type UserAttributeValueTypeSchema = v.InferOutput<typeof UserAttributeValueTypeSchema>

export const ResourceIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+-.@]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ResourceIdTypeSchema = v.InferOutput<typeof ResourceIdTypeSchema>

export const UserStatusTypeSchema = v.picklist(['ACTIVE', 'INACTIVE', 'PENDING'])

export type UserStatusTypeSchema = v.InferOutput<typeof UserStatusTypeSchema>

export const UserTypeSchema = v.picklist([
  'USER',
  'ADMIN',
  'POWERUSER',
  'MINIMALUSER',
  'WORKSPACESUSER',
])

export type UserTypeSchema = v.InferOutput<typeof UserTypeSchema>

export const TimestampTypeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampTypeSchema = v.InferOutput<typeof TimestampTypeSchema>

export const TimeZoneIdTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type TimeZoneIdTypeSchema = v.InferOutput<typeof TimeZoneIdTypeSchema>

export const LocaleTypeSchema = v.picklist([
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
])

export type LocaleTypeSchema = v.InferOutput<typeof LocaleTypeSchema>

export const SizeTypeSchema = v.pipe(v.number(), v.integer())

export type SizeTypeSchema = v.InferOutput<typeof SizeTypeSchema>

export const PositiveSizeTypeSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type PositiveSizeTypeSchema = v.InferOutput<typeof PositiveSizeTypeSchema>

export const StorageTypeSchema = v.picklist(['UNLIMITED', 'QUOTA'])

export type StorageTypeSchema = v.InferOutput<typeof StorageTypeSchema>

export const StorageRuleTypeSchema = v.pipe(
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
)

export type StorageRuleTypeSchema = v.InferOutput<typeof StorageRuleTypeSchema>

export const UserStorageMetadataSchema = v.pipe(
  v.partial(
    v.object({
      StorageUtilizedInBytes: v.intersect([
        SizeTypeSchema,
        v.pipe(v.any(), v.description('The amount of storage used, in bytes.')),
      ]),
      StorageRule: v.intersect([
        StorageRuleTypeSchema,
        v.pipe(v.any(), v.description('The storage for a user.')),
      ]),
    }),
  ),
  v.description('Describes the storage for a user.'),
)

export type UserStorageMetadataSchema = v.InferOutput<typeof UserStorageMetadataSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([IdTypeSchema, v.pipe(v.any(), v.description('The ID of the user.'))]),
      Username: v.intersect([
        UsernameTypeSchema,
        v.pipe(v.any(), v.description('The login name of the user.')),
      ]),
      EmailAddress: v.intersect([
        EmailAddressTypeSchema,
        v.pipe(v.any(), v.description('The email address of the user.')),
      ]),
      GivenName: v.intersect([
        UserAttributeValueTypeSchema,
        v.pipe(v.any(), v.description('The given name of the user.')),
      ]),
      Surname: v.intersect([
        UserAttributeValueTypeSchema,
        v.pipe(v.any(), v.description('The surname of the user.')),
      ]),
      OrganizationId: v.intersect([
        IdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the organization.')),
      ]),
      RootFolderId: v.intersect([
        ResourceIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the root folder.')),
      ]),
      RecycleBinFolderId: v.intersect([
        ResourceIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the recycle bin folder.')),
      ]),
      Status: v.intersect([
        UserStatusTypeSchema,
        v.pipe(v.any(), v.description('The status of the user.')),
      ]),
      Type: v.intersect([UserTypeSchema, v.pipe(v.any(), v.description('The type of user.'))]),
      CreatedTimestamp: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The time when the user was created.')),
      ]),
      ModifiedTimestamp: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The time when the user was modified.')),
      ]),
      TimeZoneId: v.intersect([
        TimeZoneIdTypeSchema,
        v.pipe(v.any(), v.description('The time zone ID of the user.')),
      ]),
      Locale: v.intersect([
        LocaleTypeSchema,
        v.pipe(v.any(), v.description('The locale of the user.')),
      ]),
      Storage: v.intersect([
        UserStorageMetadataSchema,
        v.pipe(v.any(), v.description('The storage for the user.')),
      ]),
    }),
  ),
  v.description('Describes a user.'),
)

export type UserSchema = v.InferOutput<typeof UserSchema>

export const ActivateUserResponseSchema = v.partial(
  v.object({
    User: v.intersect([UserSchema, v.pipe(v.any(), v.description('The user information.'))]),
  }),
)

export type ActivateUserResponseSchema = v.InferOutput<typeof ActivateUserResponseSchema>

export const RoleTypeSchema = v.picklist(['VIEWER', 'CONTRIBUTOR', 'OWNER', 'COOWNER'])

export type RoleTypeSchema = v.InferOutput<typeof RoleTypeSchema>

export const ShareStatusTypeSchema = v.picklist(['SUCCESS', 'FAILURE'])

export type ShareStatusTypeSchema = v.InferOutput<typeof ShareStatusTypeSchema>

export const MessageTypeSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))

export type MessageTypeSchema = v.InferOutput<typeof MessageTypeSchema>

export const ShareResultSchema = v.pipe(
  v.partial(
    v.object({
      PrincipalId: v.intersect([
        IdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the principal.')),
      ]),
      InviteePrincipalId: v.intersect([
        IdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the invited user.')),
      ]),
      Role: v.intersect([RoleTypeSchema, v.pipe(v.any(), v.description('The role.'))]),
      Status: v.intersect([ShareStatusTypeSchema, v.pipe(v.any(), v.description('The status.'))]),
      ShareId: v.intersect([
        ResourceIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the resource that was shared.')),
      ]),
      StatusMessage: v.intersect([
        MessageTypeSchema,
        v.pipe(v.any(), v.description('The status message.')),
      ]),
    }),
  ),
  v.description('Describes the share results of a resource.'),
)

export type ShareResultSchema = v.InferOutput<typeof ShareResultSchema>

export const ShareResultsListSchema = v.array(ShareResultSchema)

export type ShareResultsListSchema = v.InferOutput<typeof ShareResultsListSchema>

export const AddResourcePermissionsResponseSchema = v.partial(
  v.object({
    ShareResults: v.intersect([
      ShareResultsListSchema,
      v.pipe(v.any(), v.description('The share results.')),
    ]),
  }),
)

export type AddResourcePermissionsResponseSchema = v.InferOutput<
  typeof AddResourcePermissionsResponseSchema
>

export const PrincipalTypeSchema = v.picklist([
  'USER',
  'GROUP',
  'INVITE',
  'ANONYMOUS',
  'ORGANIZATION',
])

export type PrincipalTypeSchema = v.InferOutput<typeof PrincipalTypeSchema>

export const SharePrincipalSchema = v.pipe(
  v.object({
    Id: v.intersect([IdTypeSchema, v.pipe(v.any(), v.description('The ID of the recipient.'))]),
    Type: v.intersect([
      PrincipalTypeSchema,
      v.pipe(v.any(), v.description('The type of the recipient.')),
    ]),
    Role: v.intersect([
      RoleTypeSchema,
      v.pipe(v.any(), v.description('The role of the recipient.')),
    ]),
  }),
  v.description('Describes the recipient type and ID, if available.'),
)

export type SharePrincipalSchema = v.InferOutput<typeof SharePrincipalSchema>

export const BooleanTypeSchema = v.boolean()

export type BooleanTypeSchema = v.InferOutput<typeof BooleanTypeSchema>

export const CommentIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+-.@]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CommentIdTypeSchema = v.InferOutput<typeof CommentIdTypeSchema>

export const CommentTextTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type CommentTextTypeSchema = v.InferOutput<typeof CommentTextTypeSchema>

export const CommentStatusTypeSchema = v.picklist(['DRAFT', 'PUBLISHED', 'DELETED'])

export type CommentStatusTypeSchema = v.InferOutput<typeof CommentStatusTypeSchema>

export const CommentVisibilityTypeSchema = v.picklist(['PUBLIC', 'PRIVATE'])

export type CommentVisibilityTypeSchema = v.InferOutput<typeof CommentVisibilityTypeSchema>

export const CommentSchema = v.pipe(
  v.object({
    CommentId: v.intersect([
      CommentIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the comment.')),
    ]),
    ParentId: v.optional(
      v.intersect([
        CommentIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the parent comment.')),
      ]),
    ),
    ThreadId: v.optional(
      v.intersect([
        CommentIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the root comment in the thread.')),
      ]),
    ),
    Text: v.optional(
      v.intersect([
        CommentTextTypeSchema,
        v.pipe(v.any(), v.description('The text of the comment.')),
      ]),
    ),
    Contributor: v.optional(
      v.intersect([
        UserSchema,
        v.pipe(v.any(), v.description('The details of the user who made the comment.')),
      ]),
    ),
    CreatedTimestamp: v.optional(
      v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The time that the comment was created.')),
      ]),
    ),
    Status: v.optional(
      v.intersect([
        CommentStatusTypeSchema,
        v.pipe(v.any(), v.description('The status of the comment.')),
      ]),
    ),
    Visibility: v.optional(
      v.intersect([
        CommentVisibilityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
          ),
        ),
      ]),
    ),
    RecipientId: v.optional(
      v.intersect([
        IdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the comment is a reply to another user's comment, this field contains the user ID of the user being replied to.",
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes a comment.'),
)

export type CommentSchema = v.InferOutput<typeof CommentSchema>

export const CreateCommentResponseSchema = v.partial(
  v.object({
    Comment: v.intersect([
      CommentSchema,
      v.pipe(v.any(), v.description('The comment that has been created.')),
    ]),
  }),
)

export type CreateCommentResponseSchema = v.InferOutput<typeof CreateCommentResponseSchema>

export const DocumentLockedForCommentsExceptionSchema = v.any()

export type DocumentLockedForCommentsExceptionSchema = v.InferOutput<
  typeof DocumentLockedForCommentsExceptionSchema
>

export const InvalidCommentOperationExceptionSchema = v.any()

export type InvalidCommentOperationExceptionSchema = v.InferOutput<
  typeof InvalidCommentOperationExceptionSchema
>

export const CreateCustomMetadataResponseSchema = v.partial(v.object({}))

export type CreateCustomMetadataResponseSchema = v.InferOutput<
  typeof CreateCustomMetadataResponseSchema
>

export const CustomMetadataValueTypeSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type CustomMetadataValueTypeSchema = v.InferOutput<typeof CustomMetadataValueTypeSchema>

export const CustomMetadataLimitExceededExceptionSchema = v.any()

export type CustomMetadataLimitExceededExceptionSchema = v.InferOutput<
  typeof CustomMetadataLimitExceededExceptionSchema
>

export const ResourceNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u202D\u202F-\uFFFF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ResourceNameTypeSchema = v.InferOutput<typeof ResourceNameTypeSchema>

export const ResourceStateTypeSchema = v.picklist(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED'])

export type ResourceStateTypeSchema = v.InferOutput<typeof ResourceStateTypeSchema>

export const HashTypeSchema = v.pipe(
  v.string(),
  v.regex(/[&\w+-.@]+/),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type HashTypeSchema = v.InferOutput<typeof HashTypeSchema>

export const SharedLabelSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type SharedLabelSchema = v.InferOutput<typeof SharedLabelSchema>

export const SharedLabelsSchema = v.pipe(v.array(SharedLabelSchema), v.maxLength(20))

export type SharedLabelsSchema = v.InferOutput<typeof SharedLabelsSchema>

export const FolderMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the folder.')),
      ]),
      Name: v.intersect([
        ResourceNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the folder.')),
      ]),
      CreatorId: v.intersect([
        IdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the creator.')),
      ]),
      ParentFolderId: v.intersect([
        ResourceIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the parent folder.')),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The time when the folder was created.')),
      ]),
      ModifiedTimestamp: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The time when the folder was updated.')),
      ]),
      ResourceState: v.intersect([
        ResourceStateTypeSchema,
        v.pipe(v.any(), v.description('The resource state of the folder.')),
      ]),
      Signature: v.intersect([
        HashTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier created from the subfolders and documents of the folder.',
          ),
        ),
      ]),
      Labels: v.intersect([
        SharedLabelsSchema,
        v.pipe(v.any(), v.description('List of labels on the folder.')),
      ]),
      Size: v.intersect([
        SizeTypeSchema,
        v.pipe(v.any(), v.description('The size of the folder metadata.')),
      ]),
      LatestVersionSize: v.intersect([
        SizeTypeSchema,
        v.pipe(v.any(), v.description('The size of the latest version of the folder metadata.')),
      ]),
    }),
  ),
  v.description('Describes a folder.'),
)

export type FolderMetadataSchema = v.InferOutput<typeof FolderMetadataSchema>

export const CreateFolderResponseSchema = v.partial(
  v.object({
    Metadata: v.intersect([
      FolderMetadataSchema,
      v.pipe(v.any(), v.description('The metadata of the folder.')),
    ]),
  }),
)

export type CreateFolderResponseSchema = v.InferOutput<typeof CreateFolderResponseSchema>

export const EntityAlreadyExistsExceptionSchema = v.any()

export type EntityAlreadyExistsExceptionSchema = v.InferOutput<
  typeof EntityAlreadyExistsExceptionSchema
>

export const ConflictingOperationExceptionSchema = v.any()

export type ConflictingOperationExceptionSchema = v.InferOutput<
  typeof ConflictingOperationExceptionSchema
>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededExceptionSchema = v.InferOutput<typeof LimitExceededExceptionSchema>

export const CreateLabelsResponseSchema = v.partial(v.object({}))

export type CreateLabelsResponseSchema = v.InferOutput<typeof CreateLabelsResponseSchema>

export const TooManyLabelsExceptionSchema = v.any()

export type TooManyLabelsExceptionSchema = v.InferOutput<typeof TooManyLabelsExceptionSchema>

export const SubscriptionEndPointTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type SubscriptionEndPointTypeSchema = v.InferOutput<typeof SubscriptionEndPointTypeSchema>

export const SubscriptionProtocolTypeSchema = v.picklist(['HTTPS', 'SQS'])

export type SubscriptionProtocolTypeSchema = v.InferOutput<typeof SubscriptionProtocolTypeSchema>

export const SubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      SubscriptionId: v.intersect([
        IdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the subscription.')),
      ]),
      EndPoint: v.intersect([
        SubscriptionEndPointTypeSchema,
        v.pipe(v.any(), v.description('The endpoint of the subscription.')),
      ]),
      Protocol: v.intersect([
        SubscriptionProtocolTypeSchema,
        v.pipe(v.any(), v.description('The protocol of the subscription.')),
      ]),
    }),
  ),
  v.description('Describes a subscription.'),
)

export type SubscriptionSchema = v.InferOutput<typeof SubscriptionSchema>

export const CreateNotificationSubscriptionResponseSchema = v.partial(
  v.object({
    Subscription: v.intersect([
      SubscriptionSchema,
      v.pipe(v.any(), v.description('The subscription.')),
    ]),
  }),
)

export type CreateNotificationSubscriptionResponseSchema = v.InferOutput<
  typeof CreateNotificationSubscriptionResponseSchema
>

export const TooManySubscriptionsExceptionSchema = v.any()

export type TooManySubscriptionsExceptionSchema = v.InferOutput<
  typeof TooManySubscriptionsExceptionSchema
>

export const InvalidArgumentExceptionSchema = v.any()

export type InvalidArgumentExceptionSchema = v.InferOutput<typeof InvalidArgumentExceptionSchema>

export const CreateUserResponseSchema = v.partial(
  v.object({
    User: v.intersect([UserSchema, v.pipe(v.any(), v.description('The user information.'))]),
  }),
)

export type CreateUserResponseSchema = v.InferOutput<typeof CreateUserResponseSchema>

export const DeleteCustomMetadataResponseSchema = v.partial(v.object({}))

export type DeleteCustomMetadataResponseSchema = v.InferOutput<
  typeof DeleteCustomMetadataResponseSchema
>

export const CustomMetadataKeyTypeSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/),
  v.minCodePoints(1),
  v.maxCodePoints(56),
)

export type CustomMetadataKeyTypeSchema = v.InferOutput<typeof CustomMetadataKeyTypeSchema>

export const InvalidOperationExceptionSchema = v.any()

export type InvalidOperationExceptionSchema = v.InferOutput<typeof InvalidOperationExceptionSchema>

export const DeleteLabelsResponseSchema = v.partial(v.object({}))

export type DeleteLabelsResponseSchema = v.InferOutput<typeof DeleteLabelsResponseSchema>

export const ActivityTypeSchema = v.picklist([
  'DOCUMENT_CHECKED_IN',
  'DOCUMENT_CHECKED_OUT',
  'DOCUMENT_RENAMED',
  'DOCUMENT_VERSION_UPLOADED',
  'DOCUMENT_VERSION_DELETED',
  'DOCUMENT_VERSION_VIEWED',
  'DOCUMENT_VERSION_DOWNLOADED',
  'DOCUMENT_RECYCLED',
  'DOCUMENT_RESTORED',
  'DOCUMENT_REVERTED',
  'DOCUMENT_SHARED',
  'DOCUMENT_UNSHARED',
  'DOCUMENT_SHARE_PERMISSION_CHANGED',
  'DOCUMENT_SHAREABLE_LINK_CREATED',
  'DOCUMENT_SHAREABLE_LINK_REMOVED',
  'DOCUMENT_SHAREABLE_LINK_PERMISSION_CHANGED',
  'DOCUMENT_MOVED',
  'DOCUMENT_COMMENT_ADDED',
  'DOCUMENT_COMMENT_DELETED',
  'DOCUMENT_ANNOTATION_ADDED',
  'DOCUMENT_ANNOTATION_DELETED',
  'FOLDER_CREATED',
  'FOLDER_DELETED',
  'FOLDER_RENAMED',
  'FOLDER_RECYCLED',
  'FOLDER_RESTORED',
  'FOLDER_SHARED',
  'FOLDER_UNSHARED',
  'FOLDER_SHARE_PERMISSION_CHANGED',
  'FOLDER_SHAREABLE_LINK_CREATED',
  'FOLDER_SHAREABLE_LINK_REMOVED',
  'FOLDER_SHAREABLE_LINK_PERMISSION_CHANGED',
  'FOLDER_MOVED',
])

export type ActivityTypeSchema = v.InferOutput<typeof ActivityTypeSchema>

export const UserMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([IdTypeSchema, v.pipe(v.any(), v.description('The ID of the user.'))]),
      Username: v.intersect([
        UsernameTypeSchema,
        v.pipe(v.any(), v.description('The name of the user.')),
      ]),
      GivenName: v.intersect([
        UserAttributeValueTypeSchema,
        v.pipe(v.any(), v.description('The given name of the user before a rename operation.')),
      ]),
      Surname: v.intersect([
        UserAttributeValueTypeSchema,
        v.pipe(v.any(), v.description('The surname of the user.')),
      ]),
      EmailAddress: v.intersect([
        EmailAddressTypeSchema,
        v.pipe(v.any(), v.description('The email address of the user.')),
      ]),
    }),
  ),
  v.description('Describes the metadata of the user.'),
)

export type UserMetadataSchema = v.InferOutput<typeof UserMetadataSchema>

export const UserMetadataListSchema = v.array(UserMetadataSchema)

export type UserMetadataListSchema = v.InferOutput<typeof UserMetadataListSchema>

export const GroupNameTypeSchema = v.string()

export type GroupNameTypeSchema = v.InferOutput<typeof GroupNameTypeSchema>

export const GroupMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([IdTypeSchema, v.pipe(v.any(), v.description('The ID of the user group.'))]),
      Name: v.intersect([
        GroupNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the group.')),
      ]),
    }),
  ),
  v.description('Describes the metadata of a user group.'),
)

export type GroupMetadataSchema = v.InferOutput<typeof GroupMetadataSchema>

export const GroupMetadataListSchema = v.array(GroupMetadataSchema)

export type GroupMetadataListSchema = v.InferOutput<typeof GroupMetadataListSchema>

export const ParticipantsSchema = v.pipe(
  v.partial(
    v.object({
      Users: v.intersect([
        UserMetadataListSchema,
        v.pipe(v.any(), v.description('The list of users.')),
      ]),
      Groups: v.intersect([
        GroupMetadataListSchema,
        v.pipe(v.any(), v.description('The list of user groups.')),
      ]),
    }),
  ),
  v.description('Describes the users or user groups.'),
)

export type ParticipantsSchema = v.InferOutput<typeof ParticipantsSchema>

export const ResourceTypeSchema = v.picklist(['FOLDER', 'DOCUMENT'])

export type ResourceTypeSchema = v.InferOutput<typeof ResourceTypeSchema>

export const DocumentVersionIdTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w+-.@]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DocumentVersionIdTypeSchema = v.InferOutput<typeof DocumentVersionIdTypeSchema>

export const ResourceMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The type of resource.')),
      ]),
      Name: v.intersect([
        ResourceNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the resource.')),
      ]),
      OriginalName: v.intersect([
        ResourceNameTypeSchema,
        v.pipe(
          v.any(),
          v.description('The original name of the resource before a rename operation.'),
        ),
      ]),
      Id: v.intersect([
        ResourceIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the resource.')),
      ]),
      VersionId: v.intersect([
        DocumentVersionIdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version ID of the resource. This is an optional field and is filled for action on document version.',
          ),
        ),
      ]),
      Owner: v.intersect([
        UserMetadataSchema,
        v.pipe(v.any(), v.description('The owner of the resource.')),
      ]),
      ParentId: v.intersect([
        ResourceIdTypeSchema,
        v.pipe(v.any(), v.description('The parent ID of the resource before a rename operation.')),
      ]),
    }),
  ),
  v.description('Describes the metadata of a resource.'),
)

export type ResourceMetadataSchema = v.InferOutput<typeof ResourceMetadataSchema>

export const CommentMetadataSchema = v.pipe(
  v.partial(
    v.object({
      CommentId: v.intersect([
        CommentIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the comment.')),
      ]),
      Contributor: v.intersect([
        UserSchema,
        v.pipe(v.any(), v.description('The user who made the comment.')),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The timestamp that the comment was created.')),
      ]),
      CommentStatus: v.intersect([
        CommentStatusTypeSchema,
        v.pipe(v.any(), v.description('The status of the comment.')),
      ]),
      RecipientId: v.intersect([
        IdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the user being replied to.')),
      ]),
      ContributorId: v.intersect([
        IdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the user who made the comment.')),
      ]),
    }),
  ),
  v.description('Describes the metadata of a comment.'),
)

export type CommentMetadataSchema = v.InferOutput<typeof CommentMetadataSchema>

export const ActivitySchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([ActivityTypeSchema, v.pipe(v.any(), v.description('The activity type.'))]),
      TimeStamp: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The timestamp when the action was performed.')),
      ]),
      IsIndirectActivity: v.intersect([
        BooleanTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether an activity is indirect or direct. An indirect activity results from a direct activity performed on a parent resource. For example, sharing a parent folder (the direct activity) shares all of the subfolders and documents within the parent folder (the indirect activity).',
          ),
        ),
      ]),
      OrganizationId: v.intersect([
        IdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the organization.')),
      ]),
      Initiator: v.intersect([
        UserMetadataSchema,
        v.pipe(v.any(), v.description('The user who performed the action.')),
      ]),
      Participants: v.intersect([
        ParticipantsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of users or groups impacted by this action. This is an optional field and is filled for the following sharing activities: DOCUMENT_SHARED, DOCUMENT_SHARED, DOCUMENT_UNSHARED, FOLDER_SHARED, FOLDER_UNSHARED.',
          ),
        ),
      ]),
      ResourceMetadata: v.intersect([
        ResourceMetadataSchema,
        v.pipe(v.any(), v.description('The metadata of the resource involved in the user action.')),
      ]),
      OriginalParent: v.intersect([
        ResourceMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The original parent of the resource. This is an optional field and is filled for move activities.',
          ),
        ),
      ]),
      CommentMetadata: v.intersect([
        CommentMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Metadata of the commenting activity. This is an optional field and is filled for commenting activities.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the activity information.'),
)

export type ActivitySchema = v.InferOutput<typeof ActivitySchema>

export const UserActivitiesSchema = v.array(ActivitySchema)

export type UserActivitiesSchema = v.InferOutput<typeof UserActivitiesSchema>

export const SearchMarkerTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0000-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(12288),
)

export type SearchMarkerTypeSchema = v.InferOutput<typeof SearchMarkerTypeSchema>

export const DescribeActivitiesResponseSchema = v.partial(
  v.object({
    UserActivities: v.intersect([
      UserActivitiesSchema,
      v.pipe(
        v.any(),
        v.description('The list of activities for the specified user and time period.'),
      ),
    ]),
    Marker: v.intersect([
      SearchMarkerTypeSchema,
      v.pipe(v.any(), v.description('The marker for the next set of results.')),
    ]),
  }),
)

export type DescribeActivitiesResponseSchema = v.InferOutput<
  typeof DescribeActivitiesResponseSchema
>

export const CommentListSchema = v.array(CommentSchema)

export type CommentListSchema = v.InferOutput<typeof CommentListSchema>

export const MarkerTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0000-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type MarkerTypeSchema = v.InferOutput<typeof MarkerTypeSchema>

export const DescribeCommentsResponseSchema = v.partial(
  v.object({
    Comments: v.intersect([
      CommentListSchema,
      v.pipe(v.any(), v.description('The list of comments for the specified document version.')),
    ]),
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker for the next set of results. This marker was received from a previous call.',
        ),
      ),
    ]),
  }),
)

export type DescribeCommentsResponseSchema = v.InferOutput<typeof DescribeCommentsResponseSchema>

export const DocumentContentTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DocumentContentTypeSchema = v.InferOutput<typeof DocumentContentTypeSchema>

export const DocumentStatusTypeSchema = v.picklist(['INITIALIZED', 'ACTIVE'])

export type DocumentStatusTypeSchema = v.InferOutput<typeof DocumentStatusTypeSchema>

export const UrlTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type UrlTypeSchema = v.InferOutput<typeof UrlTypeSchema>

export const DocumentThumbnailUrlMapSchema = v.record(v.string(), UrlTypeSchema)

export type DocumentThumbnailUrlMapSchema = v.InferOutput<typeof DocumentThumbnailUrlMapSchema>

export const DocumentSourceUrlMapSchema = v.record(v.string(), UrlTypeSchema)

export type DocumentSourceUrlMapSchema = v.InferOutput<typeof DocumentSourceUrlMapSchema>

export const DocumentVersionMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        DocumentVersionIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the version.')),
      ]),
      Name: v.intersect([
        ResourceNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the version.')),
      ]),
      ContentType: v.intersect([
        DocumentContentTypeSchema,
        v.pipe(v.any(), v.description('The content type of the document.')),
      ]),
      Size: v.intersect([
        SizeTypeSchema,
        v.pipe(v.any(), v.description('The size of the document, in bytes.')),
      ]),
      Signature: v.intersect([
        HashTypeSchema,
        v.pipe(v.any(), v.description('The signature of the document.')),
      ]),
      Status: v.intersect([
        DocumentStatusTypeSchema,
        v.pipe(v.any(), v.description('The status of the document.')),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The timestamp when the document was first uploaded.')),
      ]),
      ModifiedTimestamp: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The timestamp when the document was last uploaded.')),
      ]),
      ContentCreatedTimestamp: v.intersect([
        TimestampTypeSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when the content of the document was originally created.'),
        ),
      ]),
      ContentModifiedTimestamp: v.intersect([
        TimestampTypeSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when the content of the document was modified.'),
        ),
      ]),
      CreatorId: v.intersect([
        IdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the creator.')),
      ]),
      Thumbnail: v.intersect([
        DocumentThumbnailUrlMapSchema,
        v.pipe(v.any(), v.description('The thumbnail of the document.')),
      ]),
      Source: v.intersect([
        DocumentSourceUrlMapSchema,
        v.pipe(v.any(), v.description('The source of the document.')),
      ]),
    }),
  ),
  v.description('Describes a version of a document.'),
)

export type DocumentVersionMetadataSchema = v.InferOutput<typeof DocumentVersionMetadataSchema>

export const DocumentVersionMetadataListSchema = v.array(DocumentVersionMetadataSchema)

export type DocumentVersionMetadataListSchema = v.InferOutput<
  typeof DocumentVersionMetadataListSchema
>

export const PageMarkerTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type PageMarkerTypeSchema = v.InferOutput<typeof PageMarkerTypeSchema>

export const DescribeDocumentVersionsResponseSchema = v.partial(
  v.object({
    DocumentVersions: v.intersect([
      DocumentVersionMetadataListSchema,
      v.pipe(v.any(), v.description('The document versions.')),
    ]),
    Marker: v.intersect([
      PageMarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeDocumentVersionsResponseSchema = v.InferOutput<
  typeof DescribeDocumentVersionsResponseSchema
>

export const InvalidPasswordExceptionSchema = v.any()

export type InvalidPasswordExceptionSchema = v.InferOutput<typeof InvalidPasswordExceptionSchema>

export const FolderMetadataListSchema = v.array(FolderMetadataSchema)

export type FolderMetadataListSchema = v.InferOutput<typeof FolderMetadataListSchema>

export const DocumentMetadataSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        ResourceIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the document.')),
      ]),
      CreatorId: v.intersect([
        IdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the creator.')),
      ]),
      ParentFolderId: v.intersect([
        ResourceIdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the parent folder.')),
      ]),
      CreatedTimestamp: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The time when the document was created.')),
      ]),
      ModifiedTimestamp: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('The time when the document was updated.')),
      ]),
      LatestVersionMetadata: v.intersect([
        DocumentVersionMetadataSchema,
        v.pipe(v.any(), v.description('The latest version of the document.')),
      ]),
      ResourceState: v.intersect([
        ResourceStateTypeSchema,
        v.pipe(v.any(), v.description('The resource state.')),
      ]),
      Labels: v.intersect([
        SharedLabelsSchema,
        v.pipe(v.any(), v.description('List of labels on the document.')),
      ]),
    }),
  ),
  v.description('Describes the document.'),
)

export type DocumentMetadataSchema = v.InferOutput<typeof DocumentMetadataSchema>

export const DocumentMetadataListSchema = v.array(DocumentMetadataSchema)

export type DocumentMetadataListSchema = v.InferOutput<typeof DocumentMetadataListSchema>

export const DescribeFolderContentsResponseSchema = v.partial(
  v.object({
    Folders: v.intersect([
      FolderMetadataListSchema,
      v.pipe(v.any(), v.description('The subfolders in the specified folder.')),
    ]),
    Documents: v.intersect([
      DocumentMetadataListSchema,
      v.pipe(v.any(), v.description('The documents in the specified folder.')),
    ]),
    Marker: v.intersect([
      PageMarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeFolderContentsResponseSchema = v.InferOutput<
  typeof DescribeFolderContentsResponseSchema
>

export const DescribeGroupsResponseSchema = v.partial(
  v.object({
    Groups: v.intersect([
      GroupMetadataListSchema,
      v.pipe(v.any(), v.description('The list of groups.')),
    ]),
    Marker: v.intersect([
      MarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeGroupsResponseSchema = v.InferOutput<typeof DescribeGroupsResponseSchema>

export const SubscriptionListSchema = v.pipe(v.array(SubscriptionSchema), v.maxLength(256))

export type SubscriptionListSchema = v.InferOutput<typeof SubscriptionListSchema>

export const DescribeNotificationSubscriptionsResponseSchema = v.partial(
  v.object({
    Subscriptions: v.intersect([
      SubscriptionListSchema,
      v.pipe(v.any(), v.description('The subscriptions.')),
    ]),
    Marker: v.intersect([
      PageMarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeNotificationSubscriptionsResponseSchema = v.InferOutput<
  typeof DescribeNotificationSubscriptionsResponseSchema
>

export const RolePermissionTypeSchema = v.picklist(['DIRECT', 'INHERITED'])

export type RolePermissionTypeSchema = v.InferOutput<typeof RolePermissionTypeSchema>

export const PermissionInfoSchema = v.pipe(
  v.partial(
    v.object({
      Role: v.intersect([RoleTypeSchema, v.pipe(v.any(), v.description('The role of the user.'))]),
      Type: v.intersect([
        RolePermissionTypeSchema,
        v.pipe(v.any(), v.description('The type of permissions.')),
      ]),
    }),
  ),
  v.description('Describes the permissions.'),
)

export type PermissionInfoSchema = v.InferOutput<typeof PermissionInfoSchema>

export const PermissionInfoListSchema = v.array(PermissionInfoSchema)

export type PermissionInfoListSchema = v.InferOutput<typeof PermissionInfoListSchema>

export const PrincipalSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([IdTypeSchema, v.pipe(v.any(), v.description('The ID of the resource.'))]),
      Type: v.intersect([
        PrincipalTypeSchema,
        v.pipe(v.any(), v.description('The type of resource.')),
      ]),
      Roles: v.intersect([
        PermissionInfoListSchema,
        v.pipe(v.any(), v.description('The permission information for the resource.')),
      ]),
    }),
  ),
  v.description('Describes a resource.'),
)

export type PrincipalSchema = v.InferOutput<typeof PrincipalSchema>

export const PrincipalListSchema = v.array(PrincipalSchema)

export type PrincipalListSchema = v.InferOutput<typeof PrincipalListSchema>

export const DescribeResourcePermissionsResponseSchema = v.partial(
  v.object({
    Principals: v.intersect([
      PrincipalListSchema,
      v.pipe(v.any(), v.description('The principals.')),
    ]),
    Marker: v.intersect([
      PageMarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeResourcePermissionsResponseSchema = v.InferOutput<
  typeof DescribeResourcePermissionsResponseSchema
>

export const DescribeRootFoldersResponseSchema = v.partial(
  v.object({
    Folders: v.intersect([
      FolderMetadataListSchema,
      v.pipe(v.any(), v.description("The user's special folders.")),
    ]),
    Marker: v.intersect([
      PageMarkerTypeSchema,
      v.pipe(v.any(), v.description('The marker for the next set of results.')),
    ]),
  }),
)

export type DescribeRootFoldersResponseSchema = v.InferOutput<
  typeof DescribeRootFoldersResponseSchema
>

export const OrganizationUserListSchema = v.array(UserSchema)

export type OrganizationUserListSchema = v.InferOutput<typeof OrganizationUserListSchema>

export const DescribeUsersResponseSchema = v.partial(
  v.object({
    Users: v.intersect([OrganizationUserListSchema, v.pipe(v.any(), v.description('The users.'))]),
    TotalNumberOfUsers: v.intersect([
      SizeTypeSchema,
      v.pipe(
        v.any(),
        v.description('The total number of users included in the results.'),
        v.metadata({ deprecated: true }),
      ),
    ]),
    Marker: v.intersect([
      PageMarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type DescribeUsersResponseSchema = v.InferOutput<typeof DescribeUsersResponseSchema>

export const RequestedEntityTooLargeExceptionSchema = v.any()

export type RequestedEntityTooLargeExceptionSchema = v.InferOutput<
  typeof RequestedEntityTooLargeExceptionSchema
>

export const GetCurrentUserResponseSchema = v.partial(
  v.object({
    User: v.intersect([UserSchema, v.pipe(v.any(), v.description('Metadata of the user.'))]),
  }),
)

export type GetCurrentUserResponseSchema = v.InferOutput<typeof GetCurrentUserResponseSchema>

export const CustomMetadataMapSchema = v.record(v.string(), CustomMetadataValueTypeSchema)

export type CustomMetadataMapSchema = v.InferOutput<typeof CustomMetadataMapSchema>

export const GetDocumentResponseSchema = v.partial(
  v.object({
    Metadata: v.intersect([
      DocumentMetadataSchema,
      v.pipe(v.any(), v.description('The metadata details of the document.')),
    ]),
    CustomMetadata: v.intersect([
      CustomMetadataMapSchema,
      v.pipe(v.any(), v.description('The custom metadata on the document.')),
    ]),
  }),
)

export type GetDocumentResponseSchema = v.InferOutput<typeof GetDocumentResponseSchema>

export const ResourcePathComponentSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        IdTypeSchema,
        v.pipe(v.any(), v.description('The ID of the resource path.')),
      ]),
      Name: v.intersect([
        ResourceNameTypeSchema,
        v.pipe(v.any(), v.description('The name of the resource path.')),
      ]),
    }),
  ),
  v.description('Describes the resource path.'),
)

export type ResourcePathComponentSchema = v.InferOutput<typeof ResourcePathComponentSchema>

export const ResourcePathComponentListSchema = v.array(ResourcePathComponentSchema)

export type ResourcePathComponentListSchema = v.InferOutput<typeof ResourcePathComponentListSchema>

export const ResourcePathSchema = v.pipe(
  v.partial(
    v.object({
      Components: v.intersect([
        ResourcePathComponentListSchema,
        v.pipe(v.any(), v.description('The components of the resource path.')),
      ]),
    }),
  ),
  v.description('Describes the path information of a resource.'),
)

export type ResourcePathSchema = v.InferOutput<typeof ResourcePathSchema>

export const GetDocumentPathResponseSchema = v.partial(
  v.object({
    Path: v.intersect([
      ResourcePathSchema,
      v.pipe(v.any(), v.description('The path information.')),
    ]),
  }),
)

export type GetDocumentPathResponseSchema = v.InferOutput<typeof GetDocumentPathResponseSchema>

export const GetDocumentVersionResponseSchema = v.partial(
  v.object({
    Metadata: v.intersect([
      DocumentVersionMetadataSchema,
      v.pipe(v.any(), v.description('The version metadata.')),
    ]),
    CustomMetadata: v.intersect([
      CustomMetadataMapSchema,
      v.pipe(v.any(), v.description('The custom metadata on the document version.')),
    ]),
  }),
)

export type GetDocumentVersionResponseSchema = v.InferOutput<
  typeof GetDocumentVersionResponseSchema
>

export const GetFolderResponseSchema = v.partial(
  v.object({
    Metadata: v.intersect([
      FolderMetadataSchema,
      v.pipe(v.any(), v.description('The metadata of the folder.')),
    ]),
    CustomMetadata: v.intersect([
      CustomMetadataMapSchema,
      v.pipe(v.any(), v.description('The custom metadata on the folder.')),
    ]),
  }),
)

export type GetFolderResponseSchema = v.InferOutput<typeof GetFolderResponseSchema>

export const GetFolderPathResponseSchema = v.partial(
  v.object({
    Path: v.intersect([
      ResourcePathSchema,
      v.pipe(v.any(), v.description('The path information.')),
    ]),
  }),
)

export type GetFolderPathResponseSchema = v.InferOutput<typeof GetFolderPathResponseSchema>

export const GetResourcesResponseSchema = v.partial(
  v.object({
    Folders: v.intersect([
      FolderMetadataListSchema,
      v.pipe(v.any(), v.description('The folders in the specified folder.')),
    ]),
    Documents: v.intersect([
      DocumentMetadataListSchema,
      v.pipe(v.any(), v.description('The documents in the specified collection.')),
    ]),
    Marker: v.intersect([
      PageMarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type GetResourcesResponseSchema = v.InferOutput<typeof GetResourcesResponseSchema>

export const HeaderValueTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type HeaderValueTypeSchema = v.InferOutput<typeof HeaderValueTypeSchema>

export const SignedHeaderMapSchema = v.record(v.string(), HeaderValueTypeSchema)

export type SignedHeaderMapSchema = v.InferOutput<typeof SignedHeaderMapSchema>

export const UploadMetadataSchema = v.pipe(
  v.partial(
    v.object({
      UploadUrl: v.intersect([
        UrlTypeSchema,
        v.pipe(v.any(), v.description('The URL of the upload.')),
      ]),
      SignedHeaders: v.intersect([
        SignedHeaderMapSchema,
        v.pipe(v.any(), v.description('The signed headers.')),
      ]),
    }),
  ),
  v.description('Describes the upload.'),
)

export type UploadMetadataSchema = v.InferOutput<typeof UploadMetadataSchema>

export const InitiateDocumentVersionUploadResponseSchema = v.partial(
  v.object({
    Metadata: v.intersect([
      DocumentMetadataSchema,
      v.pipe(v.any(), v.description('The document metadata.')),
    ]),
    UploadMetadata: v.intersect([
      UploadMetadataSchema,
      v.pipe(v.any(), v.description('The upload metadata.')),
    ]),
  }),
)

export type InitiateDocumentVersionUploadResponseSchema = v.InferOutput<
  typeof InitiateDocumentVersionUploadResponseSchema
>

export const StorageLimitExceededExceptionSchema = v.any()

export type StorageLimitExceededExceptionSchema = v.InferOutput<
  typeof StorageLimitExceededExceptionSchema
>

export const StorageLimitWillExceedExceptionSchema = v.any()

export type StorageLimitWillExceedExceptionSchema = v.InferOutput<
  typeof StorageLimitWillExceedExceptionSchema
>

export const DraftUploadOutOfSyncExceptionSchema = v.any()

export type DraftUploadOutOfSyncExceptionSchema = v.InferOutput<
  typeof DraftUploadOutOfSyncExceptionSchema
>

export const ResourceAlreadyCheckedOutExceptionSchema = v.any()

export type ResourceAlreadyCheckedOutExceptionSchema = v.InferOutput<
  typeof ResourceAlreadyCheckedOutExceptionSchema
>

export const ResponseItemTypeSchema = v.picklist([
  'DOCUMENT',
  'FOLDER',
  'COMMENT',
  'DOCUMENT_VERSION',
])

export type ResponseItemTypeSchema = v.InferOutput<typeof ResponseItemTypeSchema>

export const ResponseItemWebUrlSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\uFFFF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type ResponseItemWebUrlSchema = v.InferOutput<typeof ResponseItemWebUrlSchema>

export const ResponseItemSchema = v.pipe(
  v.partial(
    v.object({
      ResourceType: v.intersect([
        ResponseItemTypeSchema,
        v.pipe(v.any(), v.description('The type of item being returned.')),
      ]),
      WebUrl: v.intersect([
        ResponseItemWebUrlSchema,
        v.pipe(v.any(), v.description('The webUrl of the item being returned.')),
      ]),
      DocumentMetadata: v.intersect([
        DocumentMetadataSchema,
        v.pipe(v.any(), v.description('The document that matches the query.')),
      ]),
      FolderMetadata: v.intersect([
        FolderMetadataSchema,
        v.pipe(v.any(), v.description('The folder that matches the query.')),
      ]),
      CommentMetadata: v.intersect([
        CommentMetadataSchema,
        v.pipe(v.any(), v.description('The comment that matches the query.')),
      ]),
      DocumentVersionMetadata: v.intersect([
        DocumentVersionMetadataSchema,
        v.pipe(v.any(), v.description('The document version that matches the metadata.')),
      ]),
    }),
  ),
  v.description('List of Documents, Folders, Comments, and Document Versions matching the query.'),
)

export type ResponseItemSchema = v.InferOutput<typeof ResponseItemSchema>

export const ResponseItemsListSchema = v.pipe(v.array(ResponseItemSchema), v.maxLength(100))

export type ResponseItemsListSchema = v.InferOutput<typeof ResponseItemsListSchema>

export const NextMarkerTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\d]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type NextMarkerTypeSchema = v.InferOutput<typeof NextMarkerTypeSchema>

export const SearchResourcesResponseSchema = v.partial(
  v.object({
    Items: v.intersect([
      ResponseItemsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of Documents, Folders, Comments, and Document Versions matching the query.',
        ),
      ),
    ]),
    Marker: v.intersect([
      NextMarkerTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        ),
      ),
    ]),
  }),
)

export type SearchResourcesResponseSchema = v.InferOutput<typeof SearchResourcesResponseSchema>

export const SearchQueryScopeTypeSchema = v.picklist(['NAME', 'CONTENT'])

export type SearchQueryScopeTypeSchema = v.InferOutput<typeof SearchQueryScopeTypeSchema>

export const AdditionalResponseFieldTypeSchema = v.literal('WEBURL')

export type AdditionalResponseFieldTypeSchema = v.InferOutput<
  typeof AdditionalResponseFieldTypeSchema
>

export const LanguageCodeTypeSchema = v.picklist([
  'AR',
  'BG',
  'BN',
  'DA',
  'DE',
  'CS',
  'EL',
  'EN',
  'ES',
  'FA',
  'FI',
  'FR',
  'HI',
  'HU',
  'ID',
  'IT',
  'JA',
  'KO',
  'LT',
  'LV',
  'NL',
  'NO',
  'PT',
  'RO',
  'RU',
  'SV',
  'SW',
  'TH',
  'TR',
  'ZH',
  'DEFAULT',
])

export type LanguageCodeTypeSchema = v.InferOutput<typeof LanguageCodeTypeSchema>

export const TextLocaleTypeListSchema = v.pipe(v.array(LanguageCodeTypeSchema), v.maxLength(1))

export type TextLocaleTypeListSchema = v.InferOutput<typeof TextLocaleTypeListSchema>

export const ContentCategoryTypeSchema = v.picklist([
  'IMAGE',
  'DOCUMENT',
  'PDF',
  'SPREADSHEET',
  'PRESENTATION',
  'AUDIO',
  'VIDEO',
  'SOURCE_CODE',
  'OTHER',
])

export type ContentCategoryTypeSchema = v.InferOutput<typeof ContentCategoryTypeSchema>

export const SearchContentCategoryTypeListSchema = v.pipe(
  v.array(ContentCategoryTypeSchema),
  v.maxLength(9),
)

export type SearchContentCategoryTypeListSchema = v.InferOutput<
  typeof SearchContentCategoryTypeListSchema
>

export const SearchResourceTypeSchema = v.picklist([
  'FOLDER',
  'DOCUMENT',
  'COMMENT',
  'DOCUMENT_VERSION',
])

export type SearchResourceTypeSchema = v.InferOutput<typeof SearchResourceTypeSchema>

export const SearchResourceTypeListSchema = v.pipe(
  v.array(SearchResourceTypeSchema),
  v.maxLength(4),
)

export type SearchResourceTypeListSchema = v.InferOutput<typeof SearchResourceTypeListSchema>

export const SearchLabelSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type SearchLabelSchema = v.InferOutput<typeof SearchLabelSchema>

export const SearchLabelListSchema = v.pipe(v.array(SearchLabelSchema), v.maxLength(10))

export type SearchLabelListSchema = v.InferOutput<typeof SearchLabelListSchema>

export const PrincipalRoleTypeSchema = v.picklist(['VIEWER', 'CONTRIBUTOR', 'OWNER', 'COOWNER'])

export type PrincipalRoleTypeSchema = v.InferOutput<typeof PrincipalRoleTypeSchema>

export const SearchPrincipalRoleListSchema = v.pipe(
  v.array(PrincipalRoleTypeSchema),
  v.maxLength(4),
)

export type SearchPrincipalRoleListSchema = v.InferOutput<typeof SearchPrincipalRoleListSchema>

export const SearchPrincipalTypeSchema = v.pipe(
  v.object({
    Id: v.intersect([IdTypeSchema, v.pipe(v.any(), v.description('UserIds or GroupIds.'))]),
    Roles: v.optional(
      v.intersect([
        SearchPrincipalRoleListSchema,
        v.pipe(v.any(), v.description('The Role of a User or Group.')),
      ]),
    ),
  }),
  v.description('Filter based on UserIds or GroupIds.'),
)

export type SearchPrincipalTypeSchema = v.InferOutput<typeof SearchPrincipalTypeSchema>

export const SearchPrincipalTypeListSchema = v.pipe(
  v.array(SearchPrincipalTypeSchema),
  v.maxLength(10),
)

export type SearchPrincipalTypeListSchema = v.InferOutput<typeof SearchPrincipalTypeListSchema>

export const SearchAncestorIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type SearchAncestorIdSchema = v.InferOutput<typeof SearchAncestorIdSchema>

export const SearchAncestorIdListSchema = v.pipe(v.array(SearchAncestorIdSchema), v.maxLength(10))

export type SearchAncestorIdListSchema = v.InferOutput<typeof SearchAncestorIdListSchema>

export const SearchCollectionTypeSchema = v.picklist(['OWNED', 'SHARED_WITH_ME'])

export type SearchCollectionTypeSchema = v.InferOutput<typeof SearchCollectionTypeSchema>

export const SearchCollectionTypeListSchema = v.pipe(
  v.array(SearchCollectionTypeSchema),
  v.maxLength(2),
)

export type SearchCollectionTypeListSchema = v.InferOutput<typeof SearchCollectionTypeListSchema>

export const LongTypeSchema = v.pipe(v.number(), v.integer())

export type LongTypeSchema = v.InferOutput<typeof LongTypeSchema>

export const LongRangeTypeSchema = v.pipe(
  v.partial(
    v.object({
      StartValue: v.intersect([
        LongTypeSchema,
        v.pipe(v.any(), v.description('The size start range (in bytes).')),
      ]),
      EndValue: v.intersect([
        LongTypeSchema,
        v.pipe(v.any(), v.description('The size end range (in bytes).')),
      ]),
    }),
  ),
  v.description('Filter based on size (in bytes).'),
)

export type LongRangeTypeSchema = v.InferOutput<typeof LongRangeTypeSchema>

export const DateRangeTypeSchema = v.pipe(
  v.partial(
    v.object({
      StartValue: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('Timestamp range start value (in epochs)')),
      ]),
      EndValue: v.intersect([
        TimestampTypeSchema,
        v.pipe(v.any(), v.description('Timestamp range end value (in epochs).')),
      ]),
    }),
  ),
  v.description('Filters results based on timestamp range (in epochs).'),
)

export type DateRangeTypeSchema = v.InferOutput<typeof DateRangeTypeSchema>

export const OrderByFieldTypeSchema = v.picklist([
  'RELEVANCE',
  'NAME',
  'SIZE',
  'CREATED_TIMESTAMP',
  'MODIFIED_TIMESTAMP',
])

export type OrderByFieldTypeSchema = v.InferOutput<typeof OrderByFieldTypeSchema>

export const SortOrderSchema = v.picklist(['ASC', 'DESC'])

export type SortOrderSchema = v.InferOutput<typeof SortOrderSchema>

export const SearchSortResultSchema = v.pipe(
  v.partial(
    v.object({
      Field: v.intersect([
        OrderByFieldTypeSchema,
        v.pipe(v.any(), v.description('Sort search results based on this field name.')),
      ]),
      Order: v.intersect([SortOrderSchema, v.pipe(v.any(), v.description('Sort direction.'))]),
    }),
  ),
  v.description('The result of the sort operation.'),
)

export type SearchSortResultSchema = v.InferOutput<typeof SearchSortResultSchema>

export const UpdateUserResponseSchema = v.partial(
  v.object({
    User: v.intersect([UserSchema, v.pipe(v.any(), v.description('The user information.'))]),
  }),
)

export type UpdateUserResponseSchema = v.InferOutput<typeof UpdateUserResponseSchema>

export const IllegalUserStateExceptionSchema = v.any()

export type IllegalUserStateExceptionSchema = v.InferOutput<typeof IllegalUserStateExceptionSchema>

export const DeactivatingLastSystemUserExceptionSchema = v.any()

export type DeactivatingLastSystemUserExceptionSchema = v.InferOutput<
  typeof DeactivatingLastSystemUserExceptionSchema
>

export const AuthenticationHeaderTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(8199),
)

export type AuthenticationHeaderTypeSchema = v.InferOutput<typeof AuthenticationHeaderTypeSchema>

export const AbortDocumentVersionUploadRequestSchema = v.partial(v.object({}))

export type AbortDocumentVersionUploadRequestSchema = v.InferOutput<
  typeof AbortDocumentVersionUploadRequestSchema
>

export const ActivateUserRequestSchema = v.partial(v.object({}))

export type ActivateUserRequestSchema = v.InferOutput<typeof ActivateUserRequestSchema>

export const ActivityNamesFilterTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w,]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ActivityNamesFilterTypeSchema = v.InferOutput<typeof ActivityNamesFilterTypeSchema>

export const SharePrincipalListSchema = v.array(SharePrincipalSchema)

export type SharePrincipalListSchema = v.InferOutput<typeof SharePrincipalListSchema>

export const NotificationOptionsSchema = v.pipe(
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
)

export type NotificationOptionsSchema = v.InferOutput<typeof NotificationOptionsSchema>

export const AddResourcePermissionsRequestSchema = v.object({
  Principals: v.intersect([
    SharePrincipalListSchema,
    v.pipe(v.any(), v.description('The users, groups, or organization being granted permission.')),
  ]),
  NotificationOptions: v.optional(
    v.intersect([
      NotificationOptionsSchema,
      v.pipe(v.any(), v.description('The notification options.')),
    ]),
  ),
})

export type AddResourcePermissionsRequestSchema = v.InferOutput<
  typeof AddResourcePermissionsRequestSchema
>

export const AdditionalResponseFieldsListSchema = v.array(AdditionalResponseFieldTypeSchema)

export type AdditionalResponseFieldsListSchema = v.InferOutput<
  typeof AdditionalResponseFieldsListSchema
>

export const BooleanEnumTypeSchema = v.picklist(['TRUE', 'FALSE'])

export type BooleanEnumTypeSchema = v.InferOutput<typeof BooleanEnumTypeSchema>

export const CreateCommentRequestSchema = v.object({
  ParentId: v.optional(
    v.intersect([
      CommentIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the parent comment.')),
    ]),
  ),
  ThreadId: v.optional(
    v.intersect([
      CommentIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the root comment in the thread.')),
    ]),
  ),
  Text: v.intersect([
    CommentTextTypeSchema,
    v.pipe(v.any(), v.description('The text of the comment.')),
  ]),
  Visibility: v.optional(
    v.intersect([
      CommentVisibilityTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
        ),
      ),
    ]),
  ),
  NotifyCollaborators: v.optional(
    v.intersect([
      BooleanTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
        ),
      ),
    ]),
  ),
})

export type CreateCommentRequestSchema = v.InferOutput<typeof CreateCommentRequestSchema>

export const CreateCustomMetadataRequestSchema = v.object({
  CustomMetadata: v.intersect([
    CustomMetadataMapSchema,
    v.pipe(v.any(), v.description('Custom metadata in the form of name-value pairs.')),
  ]),
})

export type CreateCustomMetadataRequestSchema = v.InferOutput<
  typeof CreateCustomMetadataRequestSchema
>

export const CreateFolderRequestSchema = v.object({
  Name: v.optional(
    v.intersect([
      ResourceNameTypeSchema,
      v.pipe(v.any(), v.description('The name of the new folder.')),
    ]),
  ),
  ParentFolderId: v.intersect([
    ResourceIdTypeSchema,
    v.pipe(v.any(), v.description('The ID of the parent folder.')),
  ]),
})

export type CreateFolderRequestSchema = v.InferOutput<typeof CreateFolderRequestSchema>

export const CreateLabelsRequestSchema = v.object({
  Labels: v.intersect([
    SharedLabelsSchema,
    v.pipe(v.any(), v.description('List of labels to add to the resource.')),
  ]),
})

export type CreateLabelsRequestSchema = v.InferOutput<typeof CreateLabelsRequestSchema>

export const SubscriptionTypeSchema = v.literal('ALL')

export type SubscriptionTypeSchema = v.InferOutput<typeof SubscriptionTypeSchema>

export const CreateNotificationSubscriptionRequestSchema = v.object({
  Endpoint: v.intersect([
    SubscriptionEndPointTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
      ),
    ),
  ]),
  Protocol: v.intersect([
    SubscriptionProtocolTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
      ),
    ),
  ]),
  SubscriptionType: v.intersect([
    SubscriptionTypeSchema,
    v.pipe(v.any(), v.description('The notification type.')),
  ]),
})

export type CreateNotificationSubscriptionRequestSchema = v.InferOutput<
  typeof CreateNotificationSubscriptionRequestSchema
>

export const PasswordTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u00FF]+/),
  v.minCodePoints(4),
  v.maxCodePoints(32),
)

export type PasswordTypeSchema = v.InferOutput<typeof PasswordTypeSchema>

export const CreateUserRequestSchema = v.object({
  OrganizationId: v.optional(
    v.intersect([IdTypeSchema, v.pipe(v.any(), v.description('The ID of the organization.'))]),
  ),
  Username: v.intersect([
    UsernameTypeSchema,
    v.pipe(v.any(), v.description('The login name of the user.')),
  ]),
  EmailAddress: v.optional(
    v.intersect([
      EmailAddressTypeSchema,
      v.pipe(v.any(), v.description('The email address of the user.')),
    ]),
  ),
  GivenName: v.intersect([
    UserAttributeValueTypeSchema,
    v.pipe(v.any(), v.description('The given name of the user.')),
  ]),
  Surname: v.intersect([
    UserAttributeValueTypeSchema,
    v.pipe(v.any(), v.description('The surname of the user.')),
  ]),
  Password: v.intersect([
    PasswordTypeSchema,
    v.pipe(v.any(), v.description('The password of the user.')),
  ]),
  TimeZoneId: v.optional(
    v.intersect([
      TimeZoneIdTypeSchema,
      v.pipe(v.any(), v.description('The time zone ID of the user.')),
    ]),
  ),
  StorageRule: v.optional(
    v.intersect([
      StorageRuleTypeSchema,
      v.pipe(v.any(), v.description('The amount of storage for the user.')),
    ]),
  ),
})

export type CreateUserRequestSchema = v.InferOutput<typeof CreateUserRequestSchema>

export const CustomMetadataKeyListSchema = v.pipe(
  v.array(CustomMetadataKeyTypeSchema),
  v.maxLength(8),
)

export type CustomMetadataKeyListSchema = v.InferOutput<typeof CustomMetadataKeyListSchema>

export const DeactivateUserRequestSchema = v.partial(v.object({}))

export type DeactivateUserRequestSchema = v.InferOutput<typeof DeactivateUserRequestSchema>

export const DeleteCommentRequestSchema = v.partial(v.object({}))

export type DeleteCommentRequestSchema = v.InferOutput<typeof DeleteCommentRequestSchema>

export const DeleteCustomMetadataRequestSchema = v.partial(v.object({}))

export type DeleteCustomMetadataRequestSchema = v.InferOutput<
  typeof DeleteCustomMetadataRequestSchema
>

export const DeleteDocumentRequestSchema = v.partial(v.object({}))

export type DeleteDocumentRequestSchema = v.InferOutput<typeof DeleteDocumentRequestSchema>

export const DeleteDocumentVersionRequestSchema = v.partial(v.object({}))

export type DeleteDocumentVersionRequestSchema = v.InferOutput<
  typeof DeleteDocumentVersionRequestSchema
>

export const DeleteFolderContentsRequestSchema = v.partial(v.object({}))

export type DeleteFolderContentsRequestSchema = v.InferOutput<
  typeof DeleteFolderContentsRequestSchema
>

export const DeleteFolderRequestSchema = v.partial(v.object({}))

export type DeleteFolderRequestSchema = v.InferOutput<typeof DeleteFolderRequestSchema>

export const DeleteLabelsRequestSchema = v.partial(v.object({}))

export type DeleteLabelsRequestSchema = v.InferOutput<typeof DeleteLabelsRequestSchema>

export const DeleteNotificationSubscriptionRequestSchema = v.partial(v.object({}))

export type DeleteNotificationSubscriptionRequestSchema = v.InferOutput<
  typeof DeleteNotificationSubscriptionRequestSchema
>

export const DeleteUserRequestSchema = v.partial(v.object({}))

export type DeleteUserRequestSchema = v.InferOutput<typeof DeleteUserRequestSchema>

export const LimitTypeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999))

export type LimitTypeSchema = v.InferOutput<typeof LimitTypeSchema>

export const DescribeActivitiesRequestSchema = v.partial(v.object({}))

export type DescribeActivitiesRequestSchema = v.InferOutput<typeof DescribeActivitiesRequestSchema>

export const DescribeCommentsRequestSchema = v.partial(v.object({}))

export type DescribeCommentsRequestSchema = v.InferOutput<typeof DescribeCommentsRequestSchema>

export const FieldNamesTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w,]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type FieldNamesTypeSchema = v.InferOutput<typeof FieldNamesTypeSchema>

export const DescribeDocumentVersionsRequestSchema = v.partial(v.object({}))

export type DescribeDocumentVersionsRequestSchema = v.InferOutput<
  typeof DescribeDocumentVersionsRequestSchema
>

export const ResourceSortTypeSchema = v.picklist(['DATE', 'NAME'])

export type ResourceSortTypeSchema = v.InferOutput<typeof ResourceSortTypeSchema>

export const OrderTypeSchema = v.picklist(['ASCENDING', 'DESCENDING'])

export type OrderTypeSchema = v.InferOutput<typeof OrderTypeSchema>

export const FolderContentTypeSchema = v.picklist(['ALL', 'DOCUMENT', 'FOLDER'])

export type FolderContentTypeSchema = v.InferOutput<typeof FolderContentTypeSchema>

export const DescribeFolderContentsRequestSchema = v.partial(v.object({}))

export type DescribeFolderContentsRequestSchema = v.InferOutput<
  typeof DescribeFolderContentsRequestSchema
>

export const SearchQueryTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\uFFFF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type SearchQueryTypeSchema = v.InferOutput<typeof SearchQueryTypeSchema>

export const PositiveIntegerTypeSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PositiveIntegerTypeSchema = v.InferOutput<typeof PositiveIntegerTypeSchema>

export const DescribeGroupsRequestSchema = v.partial(v.object({}))

export type DescribeGroupsRequestSchema = v.InferOutput<typeof DescribeGroupsRequestSchema>

export const DescribeNotificationSubscriptionsRequestSchema = v.partial(v.object({}))

export type DescribeNotificationSubscriptionsRequestSchema = v.InferOutput<
  typeof DescribeNotificationSubscriptionsRequestSchema
>

export const DescribeResourcePermissionsRequestSchema = v.partial(v.object({}))

export type DescribeResourcePermissionsRequestSchema = v.InferOutput<
  typeof DescribeResourcePermissionsRequestSchema
>

export const DescribeRootFoldersRequestSchema = v.partial(v.object({}))

export type DescribeRootFoldersRequestSchema = v.InferOutput<
  typeof DescribeRootFoldersRequestSchema
>

export const UserIdsTypeSchema = v.pipe(
  v.string(),
  v.regex(/[&\w+-.@, ]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2000),
)

export type UserIdsTypeSchema = v.InferOutput<typeof UserIdsTypeSchema>

export const UserFilterTypeSchema = v.picklist(['ALL', 'ACTIVE_PENDING'])

export type UserFilterTypeSchema = v.InferOutput<typeof UserFilterTypeSchema>

export const UserSortTypeSchema = v.picklist([
  'USER_NAME',
  'FULL_NAME',
  'STORAGE_LIMIT',
  'USER_STATUS',
  'STORAGE_USED',
])

export type UserSortTypeSchema = v.InferOutput<typeof UserSortTypeSchema>

export const DescribeUsersRequestSchema = v.partial(v.object({}))

export type DescribeUsersRequestSchema = v.InferOutput<typeof DescribeUsersRequestSchema>

export const DocumentSourceTypeSchema = v.picklist(['ORIGINAL', 'WITH_COMMENTS'])

export type DocumentSourceTypeSchema = v.InferOutput<typeof DocumentSourceTypeSchema>

export const DocumentThumbnailTypeSchema = v.picklist(['SMALL', 'SMALL_HQ', 'LARGE'])

export type DocumentThumbnailTypeSchema = v.InferOutput<typeof DocumentThumbnailTypeSchema>

export const DocumentVersionStatusSchema = v.literal('ACTIVE')

export type DocumentVersionStatusSchema = v.InferOutput<typeof DocumentVersionStatusSchema>

export const FiltersSchema = v.pipe(
  v.partial(
    v.object({
      TextLocales: v.intersect([
        TextLocaleTypeListSchema,
        v.pipe(v.any(), v.description('Filters by the locale of the content or comment.')),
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
)

export type FiltersSchema = v.InferOutput<typeof FiltersSchema>

export const GetCurrentUserRequestSchema = v.partial(v.object({}))

export type GetCurrentUserRequestSchema = v.InferOutput<typeof GetCurrentUserRequestSchema>

export const GetDocumentPathRequestSchema = v.partial(v.object({}))

export type GetDocumentPathRequestSchema = v.InferOutput<typeof GetDocumentPathRequestSchema>

export const GetDocumentRequestSchema = v.partial(v.object({}))

export type GetDocumentRequestSchema = v.InferOutput<typeof GetDocumentRequestSchema>

export const GetDocumentVersionRequestSchema = v.partial(v.object({}))

export type GetDocumentVersionRequestSchema = v.InferOutput<typeof GetDocumentVersionRequestSchema>

export const GetFolderPathRequestSchema = v.partial(v.object({}))

export type GetFolderPathRequestSchema = v.InferOutput<typeof GetFolderPathRequestSchema>

export const GetFolderRequestSchema = v.partial(v.object({}))

export type GetFolderRequestSchema = v.InferOutput<typeof GetFolderRequestSchema>

export const ResourceCollectionTypeSchema = v.literal('SHARED_WITH_ME')

export type ResourceCollectionTypeSchema = v.InferOutput<typeof ResourceCollectionTypeSchema>

export const GetResourcesRequestSchema = v.partial(v.object({}))

export type GetResourcesRequestSchema = v.InferOutput<typeof GetResourcesRequestSchema>

export const HeaderNameTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\w-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type HeaderNameTypeSchema = v.InferOutput<typeof HeaderNameTypeSchema>

export const InitiateDocumentVersionUploadRequestSchema = v.partial(
  v.object({
    Id: v.intersect([
      ResourceIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the document.')),
    ]),
    Name: v.intersect([
      ResourceNameTypeSchema,
      v.pipe(v.any(), v.description('The name of the document.')),
    ]),
    ContentCreatedTimestamp: v.intersect([
      TimestampTypeSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp when the content of the document was originally created.'),
      ),
    ]),
    ContentModifiedTimestamp: v.intersect([
      TimestampTypeSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp when the content of the document was modified.'),
      ),
    ]),
    ContentType: v.intersect([
      DocumentContentTypeSchema,
      v.pipe(v.any(), v.description('The content type of the document.')),
    ]),
    DocumentSizeInBytes: v.intersect([
      SizeTypeSchema,
      v.pipe(v.any(), v.description('The size of the document, in bytes.')),
    ]),
    ParentFolderId: v.intersect([
      ResourceIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the parent folder.')),
    ]),
  }),
)

export type InitiateDocumentVersionUploadRequestSchema = v.InferOutput<
  typeof InitiateDocumentVersionUploadRequestSchema
>

export const RemoveAllResourcePermissionsRequestSchema = v.partial(v.object({}))

export type RemoveAllResourcePermissionsRequestSchema = v.InferOutput<
  typeof RemoveAllResourcePermissionsRequestSchema
>

export const RemoveResourcePermissionRequestSchema = v.partial(v.object({}))

export type RemoveResourcePermissionRequestSchema = v.InferOutput<
  typeof RemoveResourcePermissionRequestSchema
>

export const RestoreDocumentVersionsRequestSchema = v.partial(v.object({}))

export type RestoreDocumentVersionsRequestSchema = v.InferOutput<
  typeof RestoreDocumentVersionsRequestSchema
>

export const SearchQueryScopeTypeListSchema = v.pipe(
  v.array(SearchQueryScopeTypeSchema),
  v.maxLength(2),
)

export type SearchQueryScopeTypeListSchema = v.InferOutput<typeof SearchQueryScopeTypeListSchema>

export const SearchResultSortListSchema = v.pipe(v.array(SearchSortResultSchema), v.maxLength(1))

export type SearchResultSortListSchema = v.InferOutput<typeof SearchResultSortListSchema>

export const SearchResultsLimitTypeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type SearchResultsLimitTypeSchema = v.InferOutput<typeof SearchResultsLimitTypeSchema>

export const SearchResourcesRequestSchema = v.partial(
  v.object({
    QueryText: v.intersect([
      SearchQueryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
        ),
      ),
    ]),
    QueryScopes: v.intersect([
      SearchQueryScopeTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
        ),
      ),
    ]),
    OrganizationId: v.intersect([
      IdTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
        ),
      ),
    ]),
    AdditionalResponseFields: v.intersect([
      AdditionalResponseFieldsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
        ),
      ),
    ]),
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(v.any(), v.description('Filters results based on entity metadata.')),
    ]),
    OrderBy: v.intersect([
      SearchResultSortListSchema,
      v.pipe(v.any(), v.description('Order by results in one or more categories.')),
    ]),
    Limit: v.intersect([
      SearchResultsLimitTypeSchema,
      v.pipe(v.any(), v.description('Max results count per page.')),
    ]),
    Marker: v.intersect([
      NextMarkerTypeSchema,
      v.pipe(v.any(), v.description('The marker for the next set of results.')),
    ]),
  }),
)

export type SearchResourcesRequestSchema = v.InferOutput<typeof SearchResourcesRequestSchema>

export const UpdateDocumentRequestSchema = v.partial(
  v.object({
    Name: v.intersect([
      ResourceNameTypeSchema,
      v.pipe(v.any(), v.description('The name of the document.')),
    ]),
    ParentFolderId: v.intersect([
      ResourceIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the parent folder.')),
    ]),
    ResourceState: v.intersect([
      ResourceStateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
        ),
      ),
    ]),
  }),
)

export type UpdateDocumentRequestSchema = v.InferOutput<typeof UpdateDocumentRequestSchema>

export const UpdateDocumentVersionRequestSchema = v.partial(
  v.object({
    VersionStatus: v.intersect([
      DocumentVersionStatusSchema,
      v.pipe(v.any(), v.description('The status of the version.')),
    ]),
  }),
)

export type UpdateDocumentVersionRequestSchema = v.InferOutput<
  typeof UpdateDocumentVersionRequestSchema
>

export const UpdateFolderRequestSchema = v.partial(
  v.object({
    Name: v.intersect([
      ResourceNameTypeSchema,
      v.pipe(v.any(), v.description('The name of the folder.')),
    ]),
    ParentFolderId: v.intersect([
      ResourceIdTypeSchema,
      v.pipe(v.any(), v.description('The ID of the parent folder.')),
    ]),
    ResourceState: v.intersect([
      ResourceStateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
        ),
      ),
    ]),
  }),
)

export type UpdateFolderRequestSchema = v.InferOutput<typeof UpdateFolderRequestSchema>

export const UpdateUserRequestSchema = v.partial(
  v.object({
    GivenName: v.intersect([
      UserAttributeValueTypeSchema,
      v.pipe(v.any(), v.description('The given name of the user.')),
    ]),
    Surname: v.intersect([
      UserAttributeValueTypeSchema,
      v.pipe(v.any(), v.description('The surname of the user.')),
    ]),
    Type: v.intersect([UserTypeSchema, v.pipe(v.any(), v.description('The type of the user.'))]),
    StorageRule: v.intersect([
      StorageRuleTypeSchema,
      v.pipe(v.any(), v.description('The amount of storage for the user.')),
    ]),
    TimeZoneId: v.intersect([
      TimeZoneIdTypeSchema,
      v.pipe(v.any(), v.description('The time zone ID of the user.')),
    ]),
    Locale: v.intersect([
      LocaleTypeSchema,
      v.pipe(v.any(), v.description('The locale of the user.')),
    ]),
    GrantPoweruserPrivileges: v.intersect([
      BooleanEnumTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Boolean value to determine whether the user is granted Power user privileges.',
        ),
      ),
    ]),
  }),
)

export type UpdateUserRequestSchema = v.InferOutput<typeof UpdateUserRequestSchema>

import * as z from 'zod'

export const EntityNotExistsExceptionSchema = z.any()

export type EntityNotExistsExceptionSchema = z.infer<typeof EntityNotExistsExceptionSchema>

export const ProhibitedStateExceptionSchema = z.any()

export type ProhibitedStateExceptionSchema = z.infer<typeof ProhibitedStateExceptionSchema>

export const UnauthorizedOperationExceptionSchema = z.any()

export type UnauthorizedOperationExceptionSchema = z.infer<
  typeof UnauthorizedOperationExceptionSchema
>

export const UnauthorizedResourceAccessExceptionSchema = z.any()

export type UnauthorizedResourceAccessExceptionSchema = z.infer<
  typeof UnauthorizedResourceAccessExceptionSchema
>

export const FailedDependencyExceptionSchema = z.any()

export type FailedDependencyExceptionSchema = z.infer<typeof FailedDependencyExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableExceptionSchema = z.infer<typeof ServiceUnavailableExceptionSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationExceptionSchema = z.infer<
  typeof ConcurrentModificationExceptionSchema
>

export const IdTypeSchema = z
  .string()
  .regex(/[&\w+-.@]+/)
  .min(1)
  .max(256)

export type IdTypeSchema = z.infer<typeof IdTypeSchema>

export const UsernameTypeSchema = z
  .string()
  .regex(/[\w\-+.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z]+)?/)
  .min(1)
  .max(256)

export type UsernameTypeSchema = z.infer<typeof UsernameTypeSchema>

export const EmailAddressTypeSchema = z
  .string()
  .regex(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)
  .min(1)
  .max(256)

export type EmailAddressTypeSchema = z.infer<typeof EmailAddressTypeSchema>

export const UserAttributeValueTypeSchema = z.string().min(1).max(64)

export type UserAttributeValueTypeSchema = z.infer<typeof UserAttributeValueTypeSchema>

export const ResourceIdTypeSchema = z
  .string()
  .regex(/[\w+-.@]+/)
  .min(1)
  .max(128)

export type ResourceIdTypeSchema = z.infer<typeof ResourceIdTypeSchema>

export const UserStatusTypeSchema = z.enum(['ACTIVE', 'INACTIVE', 'PENDING'])

export type UserStatusTypeSchema = z.infer<typeof UserStatusTypeSchema>

export const UserTypeSchema = z.enum([
  'USER',
  'ADMIN',
  'POWERUSER',
  'MINIMALUSER',
  'WORKSPACESUSER',
])

export type UserTypeSchema = z.infer<typeof UserTypeSchema>

export const TimestampTypeSchema = z.iso.datetime({ offset: true })

export type TimestampTypeSchema = z.infer<typeof TimestampTypeSchema>

export const TimeZoneIdTypeSchema = z.string().min(1).max(256)

export type TimeZoneIdTypeSchema = z.infer<typeof TimeZoneIdTypeSchema>

export const LocaleTypeSchema = z.enum([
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

export type LocaleTypeSchema = z.infer<typeof LocaleTypeSchema>

export const SizeTypeSchema = z.int()

export type SizeTypeSchema = z.infer<typeof SizeTypeSchema>

export const PositiveSizeTypeSchema = z.int().min(0)

export type PositiveSizeTypeSchema = z.infer<typeof PositiveSizeTypeSchema>

export const StorageTypeSchema = z.enum(['UNLIMITED', 'QUOTA'])

export type StorageTypeSchema = z.infer<typeof StorageTypeSchema>

export const StorageRuleTypeSchema = z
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

export type StorageRuleTypeSchema = z.infer<typeof StorageRuleTypeSchema>

export const UserStorageMetadataSchema = z
  .object({
    StorageUtilizedInBytes: z
      .intersection(
        SizeTypeSchema,
        z.any().meta({ description: 'The amount of storage used, in bytes.' }),
      )
      .exactOptional(),
    StorageRule: z
      .intersection(StorageRuleTypeSchema, z.any().meta({ description: 'The storage for a user.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the storage for a user.' })

export type UserStorageMetadataSchema = z.infer<typeof UserStorageMetadataSchema>

export const UserSchema = z
  .object({
    Id: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the user.' }))
      .exactOptional(),
    Username: z
      .intersection(
        UsernameTypeSchema,
        z.any().meta({ description: 'The login name of the user.' }),
      )
      .exactOptional(),
    EmailAddress: z
      .intersection(
        EmailAddressTypeSchema,
        z.any().meta({ description: 'The email address of the user.' }),
      )
      .exactOptional(),
    GivenName: z
      .intersection(
        UserAttributeValueTypeSchema,
        z.any().meta({ description: 'The given name of the user.' }),
      )
      .exactOptional(),
    Surname: z
      .intersection(
        UserAttributeValueTypeSchema,
        z.any().meta({ description: 'The surname of the user.' }),
      )
      .exactOptional(),
    OrganizationId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the organization.' }))
      .exactOptional(),
    RootFolderId: z
      .intersection(
        ResourceIdTypeSchema,
        z.any().meta({ description: 'The ID of the root folder.' }),
      )
      .exactOptional(),
    RecycleBinFolderId: z
      .intersection(
        ResourceIdTypeSchema,
        z.any().meta({ description: 'The ID of the recycle bin folder.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(UserStatusTypeSchema, z.any().meta({ description: 'The status of the user.' }))
      .exactOptional(),
    Type: z
      .intersection(UserTypeSchema, z.any().meta({ description: 'The type of user.' }))
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time when the user was created.' }),
      )
      .exactOptional(),
    ModifiedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time when the user was modified.' }),
      )
      .exactOptional(),
    TimeZoneId: z
      .intersection(
        TimeZoneIdTypeSchema,
        z.any().meta({ description: 'The time zone ID of the user.' }),
      )
      .exactOptional(),
    Locale: z
      .intersection(LocaleTypeSchema, z.any().meta({ description: 'The locale of the user.' }))
      .exactOptional(),
    Storage: z
      .intersection(
        UserStorageMetadataSchema,
        z.any().meta({ description: 'The storage for the user.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a user.' })

export type UserSchema = z.infer<typeof UserSchema>

export const ActivateUserResponseSchema = z.object({
  User: z
    .intersection(UserSchema, z.any().meta({ description: 'The user information.' }))
    .exactOptional(),
})

export type ActivateUserResponseSchema = z.infer<typeof ActivateUserResponseSchema>

export const RoleTypeSchema = z.enum(['VIEWER', 'CONTRIBUTOR', 'OWNER', 'COOWNER'])

export type RoleTypeSchema = z.infer<typeof RoleTypeSchema>

export const ShareStatusTypeSchema = z.enum(['SUCCESS', 'FAILURE'])

export type ShareStatusTypeSchema = z.infer<typeof ShareStatusTypeSchema>

export const MessageTypeSchema = z.string().min(0).max(2048)

export type MessageTypeSchema = z.infer<typeof MessageTypeSchema>

export const ShareResultSchema = z
  .object({
    PrincipalId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the principal.' }))
      .exactOptional(),
    InviteePrincipalId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the invited user.' }))
      .exactOptional(),
    Role: z
      .intersection(RoleTypeSchema, z.any().meta({ description: 'The role.' }))
      .exactOptional(),
    Status: z
      .intersection(ShareStatusTypeSchema, z.any().meta({ description: 'The status.' }))
      .exactOptional(),
    ShareId: z
      .intersection(
        ResourceIdTypeSchema,
        z.any().meta({ description: 'The ID of the resource that was shared.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(MessageTypeSchema, z.any().meta({ description: 'The status message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the share results of a resource.' })

export type ShareResultSchema = z.infer<typeof ShareResultSchema>

export const ShareResultsListSchema = z.array(ShareResultSchema)

export type ShareResultsListSchema = z.infer<typeof ShareResultsListSchema>

export const AddResourcePermissionsResponseSchema = z.object({
  ShareResults: z
    .intersection(ShareResultsListSchema, z.any().meta({ description: 'The share results.' }))
    .exactOptional(),
})

export type AddResourcePermissionsResponseSchema = z.infer<
  typeof AddResourcePermissionsResponseSchema
>

export const PrincipalTypeSchema = z.enum(['USER', 'GROUP', 'INVITE', 'ANONYMOUS', 'ORGANIZATION'])

export type PrincipalTypeSchema = z.infer<typeof PrincipalTypeSchema>

export const SharePrincipalSchema = z
  .object({
    Id: z.intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the recipient.' })),
    Type: z.intersection(
      PrincipalTypeSchema,
      z.any().meta({ description: 'The type of the recipient.' }),
    ),
    Role: z.intersection(
      RoleTypeSchema,
      z.any().meta({ description: 'The role of the recipient.' }),
    ),
  })
  .meta({ description: 'Describes the recipient type and ID, if available.' })

export type SharePrincipalSchema = z.infer<typeof SharePrincipalSchema>

export const BooleanTypeSchema = z.boolean()

export type BooleanTypeSchema = z.infer<typeof BooleanTypeSchema>

export const CommentIdTypeSchema = z
  .string()
  .regex(/[\w+-.@]+/)
  .min(1)
  .max(128)

export type CommentIdTypeSchema = z.infer<typeof CommentIdTypeSchema>

export const CommentTextTypeSchema = z.string().min(1).max(2048)

export type CommentTextTypeSchema = z.infer<typeof CommentTextTypeSchema>

export const CommentStatusTypeSchema = z.enum(['DRAFT', 'PUBLISHED', 'DELETED'])

export type CommentStatusTypeSchema = z.infer<typeof CommentStatusTypeSchema>

export const CommentVisibilityTypeSchema = z.enum(['PUBLIC', 'PRIVATE'])

export type CommentVisibilityTypeSchema = z.infer<typeof CommentVisibilityTypeSchema>

export const CommentSchema = z
  .object({
    CommentId: z.intersection(
      CommentIdTypeSchema,
      z.any().meta({ description: 'The ID of the comment.' }),
    ),
    ParentId: z
      .intersection(
        CommentIdTypeSchema,
        z.any().meta({ description: 'The ID of the parent comment.' }),
      )
      .exactOptional(),
    ThreadId: z
      .intersection(
        CommentIdTypeSchema,
        z.any().meta({ description: 'The ID of the root comment in the thread.' }),
      )
      .exactOptional(),
    Text: z
      .intersection(
        CommentTextTypeSchema,
        z.any().meta({ description: 'The text of the comment.' }),
      )
      .exactOptional(),
    Contributor: z
      .intersection(
        UserSchema,
        z.any().meta({ description: 'The details of the user who made the comment.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time that the comment was created.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CommentStatusTypeSchema,
        z.any().meta({ description: 'The status of the comment.' }),
      )
      .exactOptional(),
    Visibility: z
      .intersection(
        CommentVisibilityTypeSchema,
        z
          .any()
          .meta({
            description:
              'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
          }),
      )
      .exactOptional(),
    RecipientId: z
      .intersection(
        IdTypeSchema,
        z
          .any()
          .meta({
            description:
              "If the comment is a reply to another user's comment, this field contains the user ID of the user being replied to.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a comment.' })

export type CommentSchema = z.infer<typeof CommentSchema>

export const CreateCommentResponseSchema = z.object({
  Comment: z
    .intersection(
      CommentSchema,
      z.any().meta({ description: 'The comment that has been created.' }),
    )
    .exactOptional(),
})

export type CreateCommentResponseSchema = z.infer<typeof CreateCommentResponseSchema>

export const DocumentLockedForCommentsExceptionSchema = z.any()

export type DocumentLockedForCommentsExceptionSchema = z.infer<
  typeof DocumentLockedForCommentsExceptionSchema
>

export const InvalidCommentOperationExceptionSchema = z.any()

export type InvalidCommentOperationExceptionSchema = z.infer<
  typeof InvalidCommentOperationExceptionSchema
>

export const CreateCustomMetadataResponseSchema = z.object({})

export type CreateCustomMetadataResponseSchema = z.infer<typeof CreateCustomMetadataResponseSchema>

export const CustomMetadataValueTypeSchema = z
  .string()
  .regex(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/)
  .min(1)
  .max(256)

export type CustomMetadataValueTypeSchema = z.infer<typeof CustomMetadataValueTypeSchema>

export const CustomMetadataLimitExceededExceptionSchema = z.any()

export type CustomMetadataLimitExceededExceptionSchema = z.infer<
  typeof CustomMetadataLimitExceededExceptionSchema
>

export const ResourceNameTypeSchema = z
  .string()
  .regex(/[\u0020-\u202D\u202F-\uFFFF]+/)
  .min(1)
  .max(255)

export type ResourceNameTypeSchema = z.infer<typeof ResourceNameTypeSchema>

export const ResourceStateTypeSchema = z.enum(['ACTIVE', 'RESTORING', 'RECYCLING', 'RECYCLED'])

export type ResourceStateTypeSchema = z.infer<typeof ResourceStateTypeSchema>

export const HashTypeSchema = z
  .string()
  .regex(/[&\w+-.@]+/)
  .min(0)
  .max(128)

export type HashTypeSchema = z.infer<typeof HashTypeSchema>

export const SharedLabelSchema = z
  .string()
  .regex(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/)
  .min(1)
  .max(32)

export type SharedLabelSchema = z.infer<typeof SharedLabelSchema>

export const SharedLabelsSchema = z.array(SharedLabelSchema).max(20)

export type SharedLabelsSchema = z.infer<typeof SharedLabelsSchema>

export const FolderMetadataSchema = z
  .object({
    Id: z
      .intersection(ResourceIdTypeSchema, z.any().meta({ description: 'The ID of the folder.' }))
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameTypeSchema,
        z.any().meta({ description: 'The name of the folder.' }),
      )
      .exactOptional(),
    CreatorId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the creator.' }))
      .exactOptional(),
    ParentFolderId: z
      .intersection(
        ResourceIdTypeSchema,
        z.any().meta({ description: 'The ID of the parent folder.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time when the folder was created.' }),
      )
      .exactOptional(),
    ModifiedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time when the folder was updated.' }),
      )
      .exactOptional(),
    ResourceState: z
      .intersection(
        ResourceStateTypeSchema,
        z.any().meta({ description: 'The resource state of the folder.' }),
      )
      .exactOptional(),
    Signature: z
      .intersection(
        HashTypeSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier created from the subfolders and documents of the folder.',
          }),
      )
      .exactOptional(),
    Labels: z
      .intersection(
        SharedLabelsSchema,
        z.any().meta({ description: 'List of labels on the folder.' }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        SizeTypeSchema,
        z.any().meta({ description: 'The size of the folder metadata.' }),
      )
      .exactOptional(),
    LatestVersionSize: z
      .intersection(
        SizeTypeSchema,
        z.any().meta({ description: 'The size of the latest version of the folder metadata.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a folder.' })

export type FolderMetadataSchema = z.infer<typeof FolderMetadataSchema>

export const CreateFolderResponseSchema = z.object({
  Metadata: z
    .intersection(
      FolderMetadataSchema,
      z.any().meta({ description: 'The metadata of the folder.' }),
    )
    .exactOptional(),
})

export type CreateFolderResponseSchema = z.infer<typeof CreateFolderResponseSchema>

export const EntityAlreadyExistsExceptionSchema = z.any()

export type EntityAlreadyExistsExceptionSchema = z.infer<typeof EntityAlreadyExistsExceptionSchema>

export const ConflictingOperationExceptionSchema = z.any()

export type ConflictingOperationExceptionSchema = z.infer<
  typeof ConflictingOperationExceptionSchema
>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededExceptionSchema = z.infer<typeof LimitExceededExceptionSchema>

export const CreateLabelsResponseSchema = z.object({})

export type CreateLabelsResponseSchema = z.infer<typeof CreateLabelsResponseSchema>

export const TooManyLabelsExceptionSchema = z.any()

export type TooManyLabelsExceptionSchema = z.infer<typeof TooManyLabelsExceptionSchema>

export const SubscriptionEndPointTypeSchema = z.string().min(1).max(256)

export type SubscriptionEndPointTypeSchema = z.infer<typeof SubscriptionEndPointTypeSchema>

export const SubscriptionProtocolTypeSchema = z.enum(['HTTPS', 'SQS'])

export type SubscriptionProtocolTypeSchema = z.infer<typeof SubscriptionProtocolTypeSchema>

export const SubscriptionSchema = z
  .object({
    SubscriptionId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the subscription.' }))
      .exactOptional(),
    EndPoint: z
      .intersection(
        SubscriptionEndPointTypeSchema,
        z.any().meta({ description: 'The endpoint of the subscription.' }),
      )
      .exactOptional(),
    Protocol: z
      .intersection(
        SubscriptionProtocolTypeSchema,
        z.any().meta({ description: 'The protocol of the subscription.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a subscription.' })

export type SubscriptionSchema = z.infer<typeof SubscriptionSchema>

export const CreateNotificationSubscriptionResponseSchema = z.object({
  Subscription: z
    .intersection(SubscriptionSchema, z.any().meta({ description: 'The subscription.' }))
    .exactOptional(),
})

export type CreateNotificationSubscriptionResponseSchema = z.infer<
  typeof CreateNotificationSubscriptionResponseSchema
>

export const TooManySubscriptionsExceptionSchema = z.any()

export type TooManySubscriptionsExceptionSchema = z.infer<
  typeof TooManySubscriptionsExceptionSchema
>

export const InvalidArgumentExceptionSchema = z.any()

export type InvalidArgumentExceptionSchema = z.infer<typeof InvalidArgumentExceptionSchema>

export const CreateUserResponseSchema = z.object({
  User: z
    .intersection(UserSchema, z.any().meta({ description: 'The user information.' }))
    .exactOptional(),
})

export type CreateUserResponseSchema = z.infer<typeof CreateUserResponseSchema>

export const DeleteCustomMetadataResponseSchema = z.object({})

export type DeleteCustomMetadataResponseSchema = z.infer<typeof DeleteCustomMetadataResponseSchema>

export const CustomMetadataKeyTypeSchema = z
  .string()
  .regex(/[a-zA-Z0-9._+-\/=][a-zA-Z0-9 ._+-\/=]*/)
  .min(1)
  .max(56)

export type CustomMetadataKeyTypeSchema = z.infer<typeof CustomMetadataKeyTypeSchema>

export const InvalidOperationExceptionSchema = z.any()

export type InvalidOperationExceptionSchema = z.infer<typeof InvalidOperationExceptionSchema>

export const DeleteLabelsResponseSchema = z.object({})

export type DeleteLabelsResponseSchema = z.infer<typeof DeleteLabelsResponseSchema>

export const ActivityTypeSchema = z.enum([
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

export type ActivityTypeSchema = z.infer<typeof ActivityTypeSchema>

export const UserMetadataSchema = z
  .object({
    Id: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the user.' }))
      .exactOptional(),
    Username: z
      .intersection(UsernameTypeSchema, z.any().meta({ description: 'The name of the user.' }))
      .exactOptional(),
    GivenName: z
      .intersection(
        UserAttributeValueTypeSchema,
        z.any().meta({ description: 'The given name of the user before a rename operation.' }),
      )
      .exactOptional(),
    Surname: z
      .intersection(
        UserAttributeValueTypeSchema,
        z.any().meta({ description: 'The surname of the user.' }),
      )
      .exactOptional(),
    EmailAddress: z
      .intersection(
        EmailAddressTypeSchema,
        z.any().meta({ description: 'The email address of the user.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the metadata of the user.' })

export type UserMetadataSchema = z.infer<typeof UserMetadataSchema>

export const UserMetadataListSchema = z.array(UserMetadataSchema)

export type UserMetadataListSchema = z.infer<typeof UserMetadataListSchema>

export const GroupNameTypeSchema = z.string()

export type GroupNameTypeSchema = z.infer<typeof GroupNameTypeSchema>

export const GroupMetadataSchema = z
  .object({
    Id: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the user group.' }))
      .exactOptional(),
    Name: z
      .intersection(GroupNameTypeSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the metadata of a user group.' })

export type GroupMetadataSchema = z.infer<typeof GroupMetadataSchema>

export const GroupMetadataListSchema = z.array(GroupMetadataSchema)

export type GroupMetadataListSchema = z.infer<typeof GroupMetadataListSchema>

export const ParticipantsSchema = z
  .object({
    Users: z
      .intersection(UserMetadataListSchema, z.any().meta({ description: 'The list of users.' }))
      .exactOptional(),
    Groups: z
      .intersection(
        GroupMetadataListSchema,
        z.any().meta({ description: 'The list of user groups.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the users or user groups.' })

export type ParticipantsSchema = z.infer<typeof ParticipantsSchema>

export const ResourceTypeSchema = z.enum(['FOLDER', 'DOCUMENT'])

export type ResourceTypeSchema = z.infer<typeof ResourceTypeSchema>

export const DocumentVersionIdTypeSchema = z
  .string()
  .regex(/[\w+-.@]+/)
  .min(1)
  .max(128)

export type DocumentVersionIdTypeSchema = z.infer<typeof DocumentVersionIdTypeSchema>

export const ResourceMetadataSchema = z
  .object({
    Type: z
      .intersection(ResourceTypeSchema, z.any().meta({ description: 'The type of resource.' }))
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameTypeSchema,
        z.any().meta({ description: 'The name of the resource.' }),
      )
      .exactOptional(),
    OriginalName: z
      .intersection(
        ResourceNameTypeSchema,
        z
          .any()
          .meta({ description: 'The original name of the resource before a rename operation.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(ResourceIdTypeSchema, z.any().meta({ description: 'The ID of the resource.' }))
      .exactOptional(),
    VersionId: z
      .intersection(
        DocumentVersionIdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The version ID of the resource. This is an optional field and is filled for action on document version.',
          }),
      )
      .exactOptional(),
    Owner: z
      .intersection(UserMetadataSchema, z.any().meta({ description: 'The owner of the resource.' }))
      .exactOptional(),
    ParentId: z
      .intersection(
        ResourceIdTypeSchema,
        z.any().meta({ description: 'The parent ID of the resource before a rename operation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the metadata of a resource.' })

export type ResourceMetadataSchema = z.infer<typeof ResourceMetadataSchema>

export const CommentMetadataSchema = z
  .object({
    CommentId: z
      .intersection(CommentIdTypeSchema, z.any().meta({ description: 'The ID of the comment.' }))
      .exactOptional(),
    Contributor: z
      .intersection(UserSchema, z.any().meta({ description: 'The user who made the comment.' }))
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The timestamp that the comment was created.' }),
      )
      .exactOptional(),
    CommentStatus: z
      .intersection(
        CommentStatusTypeSchema,
        z.any().meta({ description: 'The status of the comment.' }),
      )
      .exactOptional(),
    RecipientId: z
      .intersection(
        IdTypeSchema,
        z.any().meta({ description: 'The ID of the user being replied to.' }),
      )
      .exactOptional(),
    ContributorId: z
      .intersection(
        IdTypeSchema,
        z.any().meta({ description: 'The ID of the user who made the comment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the metadata of a comment.' })

export type CommentMetadataSchema = z.infer<typeof CommentMetadataSchema>

export const ActivitySchema = z
  .object({
    Type: z
      .intersection(ActivityTypeSchema, z.any().meta({ description: 'The activity type.' }))
      .exactOptional(),
    TimeStamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The timestamp when the action was performed.' }),
      )
      .exactOptional(),
    IsIndirectActivity: z
      .intersection(
        BooleanTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether an activity is indirect or direct. An indirect activity results from a direct activity performed on a parent resource. For example, sharing a parent folder (the direct activity) shares all of the subfolders and documents within the parent folder (the indirect activity).',
          }),
      )
      .exactOptional(),
    OrganizationId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the organization.' }))
      .exactOptional(),
    Initiator: z
      .intersection(
        UserMetadataSchema,
        z.any().meta({ description: 'The user who performed the action.' }),
      )
      .exactOptional(),
    Participants: z
      .intersection(
        ParticipantsSchema,
        z
          .any()
          .meta({
            description:
              'The list of users or groups impacted by this action. This is an optional field and is filled for the following sharing activities: DOCUMENT_SHARED, DOCUMENT_SHARED, DOCUMENT_UNSHARED, FOLDER_SHARED, FOLDER_UNSHARED.',
          }),
      )
      .exactOptional(),
    ResourceMetadata: z
      .intersection(
        ResourceMetadataSchema,
        z.any().meta({ description: 'The metadata of the resource involved in the user action.' }),
      )
      .exactOptional(),
    OriginalParent: z
      .intersection(
        ResourceMetadataSchema,
        z
          .any()
          .meta({
            description:
              'The original parent of the resource. This is an optional field and is filled for move activities.',
          }),
      )
      .exactOptional(),
    CommentMetadata: z
      .intersection(
        CommentMetadataSchema,
        z
          .any()
          .meta({
            description:
              'Metadata of the commenting activity. This is an optional field and is filled for commenting activities.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the activity information.' })

export type ActivitySchema = z.infer<typeof ActivitySchema>

export const UserActivitiesSchema = z.array(ActivitySchema)

export type UserActivitiesSchema = z.infer<typeof UserActivitiesSchema>

export const SearchMarkerTypeSchema = z
  .string()
  .regex(/[\u0000-\u00FF]+/)
  .min(1)
  .max(12288)

export type SearchMarkerTypeSchema = z.infer<typeof SearchMarkerTypeSchema>

export const DescribeActivitiesResponseSchema = z.object({
  UserActivities: z
    .intersection(
      UserActivitiesSchema,
      z
        .any()
        .meta({ description: 'The list of activities for the specified user and time period.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      SearchMarkerTypeSchema,
      z.any().meta({ description: 'The marker for the next set of results.' }),
    )
    .exactOptional(),
})

export type DescribeActivitiesResponseSchema = z.infer<typeof DescribeActivitiesResponseSchema>

export const CommentListSchema = z.array(CommentSchema)

export type CommentListSchema = z.infer<typeof CommentListSchema>

export const MarkerTypeSchema = z
  .string()
  .regex(/[\u0000-\u00FF]+/)
  .min(1)
  .max(2048)

export type MarkerTypeSchema = z.infer<typeof MarkerTypeSchema>

export const DescribeCommentsResponseSchema = z.object({
  Comments: z
    .intersection(
      CommentListSchema,
      z.any().meta({ description: 'The list of comments for the specified document version.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker for the next set of results. This marker was received from a previous call.',
        }),
    )
    .exactOptional(),
})

export type DescribeCommentsResponseSchema = z.infer<typeof DescribeCommentsResponseSchema>

export const DocumentContentTypeSchema = z.string().min(1).max(128)

export type DocumentContentTypeSchema = z.infer<typeof DocumentContentTypeSchema>

export const DocumentStatusTypeSchema = z.enum(['INITIALIZED', 'ACTIVE'])

export type DocumentStatusTypeSchema = z.infer<typeof DocumentStatusTypeSchema>

export const UrlTypeSchema = z.string().min(1).max(1024)

export type UrlTypeSchema = z.infer<typeof UrlTypeSchema>

export const DocumentThumbnailUrlMapSchema = z.record(z.string(), UrlTypeSchema)

export type DocumentThumbnailUrlMapSchema = z.infer<typeof DocumentThumbnailUrlMapSchema>

export const DocumentSourceUrlMapSchema = z.record(z.string(), UrlTypeSchema)

export type DocumentSourceUrlMapSchema = z.infer<typeof DocumentSourceUrlMapSchema>

export const DocumentVersionMetadataSchema = z
  .object({
    Id: z
      .intersection(
        DocumentVersionIdTypeSchema,
        z.any().meta({ description: 'The ID of the version.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameTypeSchema,
        z.any().meta({ description: 'The name of the version.' }),
      )
      .exactOptional(),
    ContentType: z
      .intersection(
        DocumentContentTypeSchema,
        z.any().meta({ description: 'The content type of the document.' }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        SizeTypeSchema,
        z.any().meta({ description: 'The size of the document, in bytes.' }),
      )
      .exactOptional(),
    Signature: z
      .intersection(HashTypeSchema, z.any().meta({ description: 'The signature of the document.' }))
      .exactOptional(),
    Status: z
      .intersection(
        DocumentStatusTypeSchema,
        z.any().meta({ description: 'The status of the document.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The timestamp when the document was first uploaded.' }),
      )
      .exactOptional(),
    ModifiedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The timestamp when the document was last uploaded.' }),
      )
      .exactOptional(),
    ContentCreatedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z
          .any()
          .meta({
            description: 'The timestamp when the content of the document was originally created.',
          }),
      )
      .exactOptional(),
    ContentModifiedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z
          .any()
          .meta({ description: 'The timestamp when the content of the document was modified.' }),
      )
      .exactOptional(),
    CreatorId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the creator.' }))
      .exactOptional(),
    Thumbnail: z
      .intersection(
        DocumentThumbnailUrlMapSchema,
        z.any().meta({ description: 'The thumbnail of the document.' }),
      )
      .exactOptional(),
    Source: z
      .intersection(
        DocumentSourceUrlMapSchema,
        z.any().meta({ description: 'The source of the document.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a version of a document.' })

export type DocumentVersionMetadataSchema = z.infer<typeof DocumentVersionMetadataSchema>

export const DocumentVersionMetadataListSchema = z.array(DocumentVersionMetadataSchema)

export type DocumentVersionMetadataListSchema = z.infer<typeof DocumentVersionMetadataListSchema>

export const PageMarkerTypeSchema = z.string().min(1).max(2048)

export type PageMarkerTypeSchema = z.infer<typeof PageMarkerTypeSchema>

export const DescribeDocumentVersionsResponseSchema = z.object({
  DocumentVersions: z
    .intersection(
      DocumentVersionMetadataListSchema,
      z.any().meta({ description: 'The document versions.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeDocumentVersionsResponseSchema = z.infer<
  typeof DescribeDocumentVersionsResponseSchema
>

export const InvalidPasswordExceptionSchema = z.any()

export type InvalidPasswordExceptionSchema = z.infer<typeof InvalidPasswordExceptionSchema>

export const FolderMetadataListSchema = z.array(FolderMetadataSchema)

export type FolderMetadataListSchema = z.infer<typeof FolderMetadataListSchema>

export const DocumentMetadataSchema = z
  .object({
    Id: z
      .intersection(ResourceIdTypeSchema, z.any().meta({ description: 'The ID of the document.' }))
      .exactOptional(),
    CreatorId: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the creator.' }))
      .exactOptional(),
    ParentFolderId: z
      .intersection(
        ResourceIdTypeSchema,
        z.any().meta({ description: 'The ID of the parent folder.' }),
      )
      .exactOptional(),
    CreatedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time when the document was created.' }),
      )
      .exactOptional(),
    ModifiedTimestamp: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'The time when the document was updated.' }),
      )
      .exactOptional(),
    LatestVersionMetadata: z
      .intersection(
        DocumentVersionMetadataSchema,
        z.any().meta({ description: 'The latest version of the document.' }),
      )
      .exactOptional(),
    ResourceState: z
      .intersection(ResourceStateTypeSchema, z.any().meta({ description: 'The resource state.' }))
      .exactOptional(),
    Labels: z
      .intersection(
        SharedLabelsSchema,
        z.any().meta({ description: 'List of labels on the document.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the document.' })

export type DocumentMetadataSchema = z.infer<typeof DocumentMetadataSchema>

export const DocumentMetadataListSchema = z.array(DocumentMetadataSchema)

export type DocumentMetadataListSchema = z.infer<typeof DocumentMetadataListSchema>

export const DescribeFolderContentsResponseSchema = z.object({
  Folders: z
    .intersection(
      FolderMetadataListSchema,
      z.any().meta({ description: 'The subfolders in the specified folder.' }),
    )
    .exactOptional(),
  Documents: z
    .intersection(
      DocumentMetadataListSchema,
      z.any().meta({ description: 'The documents in the specified folder.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeFolderContentsResponseSchema = z.infer<
  typeof DescribeFolderContentsResponseSchema
>

export const DescribeGroupsResponseSchema = z.object({
  Groups: z
    .intersection(GroupMetadataListSchema, z.any().meta({ description: 'The list of groups.' }))
    .exactOptional(),
  Marker: z
    .intersection(
      MarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeGroupsResponseSchema = z.infer<typeof DescribeGroupsResponseSchema>

export const SubscriptionListSchema = z.array(SubscriptionSchema).max(256)

export type SubscriptionListSchema = z.infer<typeof SubscriptionListSchema>

export const DescribeNotificationSubscriptionsResponseSchema = z.object({
  Subscriptions: z
    .intersection(SubscriptionListSchema, z.any().meta({ description: 'The subscriptions.' }))
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeNotificationSubscriptionsResponseSchema = z.infer<
  typeof DescribeNotificationSubscriptionsResponseSchema
>

export const RolePermissionTypeSchema = z.enum(['DIRECT', 'INHERITED'])

export type RolePermissionTypeSchema = z.infer<typeof RolePermissionTypeSchema>

export const PermissionInfoSchema = z
  .object({
    Role: z
      .intersection(RoleTypeSchema, z.any().meta({ description: 'The role of the user.' }))
      .exactOptional(),
    Type: z
      .intersection(
        RolePermissionTypeSchema,
        z.any().meta({ description: 'The type of permissions.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the permissions.' })

export type PermissionInfoSchema = z.infer<typeof PermissionInfoSchema>

export const PermissionInfoListSchema = z.array(PermissionInfoSchema)

export type PermissionInfoListSchema = z.infer<typeof PermissionInfoListSchema>

export const PrincipalSchema = z
  .object({
    Id: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the resource.' }))
      .exactOptional(),
    Type: z
      .intersection(PrincipalTypeSchema, z.any().meta({ description: 'The type of resource.' }))
      .exactOptional(),
    Roles: z
      .intersection(
        PermissionInfoListSchema,
        z.any().meta({ description: 'The permission information for the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a resource.' })

export type PrincipalSchema = z.infer<typeof PrincipalSchema>

export const PrincipalListSchema = z.array(PrincipalSchema)

export type PrincipalListSchema = z.infer<typeof PrincipalListSchema>

export const DescribeResourcePermissionsResponseSchema = z.object({
  Principals: z
    .intersection(PrincipalListSchema, z.any().meta({ description: 'The principals.' }))
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeResourcePermissionsResponseSchema = z.infer<
  typeof DescribeResourcePermissionsResponseSchema
>

export const DescribeRootFoldersResponseSchema = z.object({
  Folders: z
    .intersection(
      FolderMetadataListSchema,
      z.any().meta({ description: "The user's special folders." }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerTypeSchema,
      z.any().meta({ description: 'The marker for the next set of results.' }),
    )
    .exactOptional(),
})

export type DescribeRootFoldersResponseSchema = z.infer<typeof DescribeRootFoldersResponseSchema>

export const OrganizationUserListSchema = z.array(UserSchema)

export type OrganizationUserListSchema = z.infer<typeof OrganizationUserListSchema>

export const DescribeUsersResponseSchema = z.object({
  Users: z
    .intersection(OrganizationUserListSchema, z.any().meta({ description: 'The users.' }))
    .exactOptional(),
  TotalNumberOfUsers: z
    .intersection(
      SizeTypeSchema,
      z
        .any()
        .meta({
          description: 'The total number of users included in the results.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type DescribeUsersResponseSchema = z.infer<typeof DescribeUsersResponseSchema>

export const RequestedEntityTooLargeExceptionSchema = z.any()

export type RequestedEntityTooLargeExceptionSchema = z.infer<
  typeof RequestedEntityTooLargeExceptionSchema
>

export const GetCurrentUserResponseSchema = z.object({
  User: z
    .intersection(UserSchema, z.any().meta({ description: 'Metadata of the user.' }))
    .exactOptional(),
})

export type GetCurrentUserResponseSchema = z.infer<typeof GetCurrentUserResponseSchema>

export const CustomMetadataMapSchema = z.record(z.string(), CustomMetadataValueTypeSchema)

export type CustomMetadataMapSchema = z.infer<typeof CustomMetadataMapSchema>

export const GetDocumentResponseSchema = z.object({
  Metadata: z
    .intersection(
      DocumentMetadataSchema,
      z.any().meta({ description: 'The metadata details of the document.' }),
    )
    .exactOptional(),
  CustomMetadata: z
    .intersection(
      CustomMetadataMapSchema,
      z.any().meta({ description: 'The custom metadata on the document.' }),
    )
    .exactOptional(),
})

export type GetDocumentResponseSchema = z.infer<typeof GetDocumentResponseSchema>

export const ResourcePathComponentSchema = z
  .object({
    Id: z
      .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the resource path.' }))
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameTypeSchema,
        z.any().meta({ description: 'The name of the resource path.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the resource path.' })

export type ResourcePathComponentSchema = z.infer<typeof ResourcePathComponentSchema>

export const ResourcePathComponentListSchema = z.array(ResourcePathComponentSchema)

export type ResourcePathComponentListSchema = z.infer<typeof ResourcePathComponentListSchema>

export const ResourcePathSchema = z
  .object({
    Components: z
      .intersection(
        ResourcePathComponentListSchema,
        z.any().meta({ description: 'The components of the resource path.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the path information of a resource.' })

export type ResourcePathSchema = z.infer<typeof ResourcePathSchema>

export const GetDocumentPathResponseSchema = z.object({
  Path: z
    .intersection(ResourcePathSchema, z.any().meta({ description: 'The path information.' }))
    .exactOptional(),
})

export type GetDocumentPathResponseSchema = z.infer<typeof GetDocumentPathResponseSchema>

export const GetDocumentVersionResponseSchema = z.object({
  Metadata: z
    .intersection(
      DocumentVersionMetadataSchema,
      z.any().meta({ description: 'The version metadata.' }),
    )
    .exactOptional(),
  CustomMetadata: z
    .intersection(
      CustomMetadataMapSchema,
      z.any().meta({ description: 'The custom metadata on the document version.' }),
    )
    .exactOptional(),
})

export type GetDocumentVersionResponseSchema = z.infer<typeof GetDocumentVersionResponseSchema>

export const GetFolderResponseSchema = z.object({
  Metadata: z
    .intersection(
      FolderMetadataSchema,
      z.any().meta({ description: 'The metadata of the folder.' }),
    )
    .exactOptional(),
  CustomMetadata: z
    .intersection(
      CustomMetadataMapSchema,
      z.any().meta({ description: 'The custom metadata on the folder.' }),
    )
    .exactOptional(),
})

export type GetFolderResponseSchema = z.infer<typeof GetFolderResponseSchema>

export const GetFolderPathResponseSchema = z.object({
  Path: z
    .intersection(ResourcePathSchema, z.any().meta({ description: 'The path information.' }))
    .exactOptional(),
})

export type GetFolderPathResponseSchema = z.infer<typeof GetFolderPathResponseSchema>

export const GetResourcesResponseSchema = z.object({
  Folders: z
    .intersection(
      FolderMetadataListSchema,
      z.any().meta({ description: 'The folders in the specified folder.' }),
    )
    .exactOptional(),
  Documents: z
    .intersection(
      DocumentMetadataListSchema,
      z.any().meta({ description: 'The documents in the specified collection.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type GetResourcesResponseSchema = z.infer<typeof GetResourcesResponseSchema>

export const HeaderValueTypeSchema = z.string().min(1).max(1024)

export type HeaderValueTypeSchema = z.infer<typeof HeaderValueTypeSchema>

export const SignedHeaderMapSchema = z.record(z.string(), HeaderValueTypeSchema)

export type SignedHeaderMapSchema = z.infer<typeof SignedHeaderMapSchema>

export const UploadMetadataSchema = z
  .object({
    UploadUrl: z
      .intersection(UrlTypeSchema, z.any().meta({ description: 'The URL of the upload.' }))
      .exactOptional(),
    SignedHeaders: z
      .intersection(SignedHeaderMapSchema, z.any().meta({ description: 'The signed headers.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the upload.' })

export type UploadMetadataSchema = z.infer<typeof UploadMetadataSchema>

export const InitiateDocumentVersionUploadResponseSchema = z.object({
  Metadata: z
    .intersection(DocumentMetadataSchema, z.any().meta({ description: 'The document metadata.' }))
    .exactOptional(),
  UploadMetadata: z
    .intersection(UploadMetadataSchema, z.any().meta({ description: 'The upload metadata.' }))
    .exactOptional(),
})

export type InitiateDocumentVersionUploadResponseSchema = z.infer<
  typeof InitiateDocumentVersionUploadResponseSchema
>

export const StorageLimitExceededExceptionSchema = z.any()

export type StorageLimitExceededExceptionSchema = z.infer<
  typeof StorageLimitExceededExceptionSchema
>

export const StorageLimitWillExceedExceptionSchema = z.any()

export type StorageLimitWillExceedExceptionSchema = z.infer<
  typeof StorageLimitWillExceedExceptionSchema
>

export const DraftUploadOutOfSyncExceptionSchema = z.any()

export type DraftUploadOutOfSyncExceptionSchema = z.infer<
  typeof DraftUploadOutOfSyncExceptionSchema
>

export const ResourceAlreadyCheckedOutExceptionSchema = z.any()

export type ResourceAlreadyCheckedOutExceptionSchema = z.infer<
  typeof ResourceAlreadyCheckedOutExceptionSchema
>

export const ResponseItemTypeSchema = z.enum(['DOCUMENT', 'FOLDER', 'COMMENT', 'DOCUMENT_VERSION'])

export type ResponseItemTypeSchema = z.infer<typeof ResponseItemTypeSchema>

export const ResponseItemWebUrlSchema = z
  .string()
  .regex(/[\u0020-\uFFFF]+/)
  .min(1)
  .max(512)

export type ResponseItemWebUrlSchema = z.infer<typeof ResponseItemWebUrlSchema>

export const ResponseItemSchema = z
  .object({
    ResourceType: z
      .intersection(
        ResponseItemTypeSchema,
        z.any().meta({ description: 'The type of item being returned.' }),
      )
      .exactOptional(),
    WebUrl: z
      .intersection(
        ResponseItemWebUrlSchema,
        z.any().meta({ description: 'The webUrl of the item being returned.' }),
      )
      .exactOptional(),
    DocumentMetadata: z
      .intersection(
        DocumentMetadataSchema,
        z.any().meta({ description: 'The document that matches the query.' }),
      )
      .exactOptional(),
    FolderMetadata: z
      .intersection(
        FolderMetadataSchema,
        z.any().meta({ description: 'The folder that matches the query.' }),
      )
      .exactOptional(),
    CommentMetadata: z
      .intersection(
        CommentMetadataSchema,
        z.any().meta({ description: 'The comment that matches the query.' }),
      )
      .exactOptional(),
    DocumentVersionMetadata: z
      .intersection(
        DocumentVersionMetadataSchema,
        z.any().meta({ description: 'The document version that matches the metadata.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'List of Documents, Folders, Comments, and Document Versions matching the query.',
  })

export type ResponseItemSchema = z.infer<typeof ResponseItemSchema>

export const ResponseItemsListSchema = z.array(ResponseItemSchema).max(100)

export type ResponseItemsListSchema = z.infer<typeof ResponseItemsListSchema>

export const NextMarkerTypeSchema = z.string().regex(/[\d]+/).min(1).max(2048)

export type NextMarkerTypeSchema = z.infer<typeof NextMarkerTypeSchema>

export const SearchResourcesResponseSchema = z.object({
  Items: z
    .intersection(
      ResponseItemsListSchema,
      z
        .any()
        .meta({
          description:
            'List of Documents, Folders, Comments, and Document Versions matching the query.',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      NextMarkerTypeSchema,
      z
        .any()
        .meta({
          description:
            'The marker to use when requesting the next set of results. If there are no additional results, the string is empty.',
        }),
    )
    .exactOptional(),
})

export type SearchResourcesResponseSchema = z.infer<typeof SearchResourcesResponseSchema>

export const SearchQueryScopeTypeSchema = z.enum(['NAME', 'CONTENT'])

export type SearchQueryScopeTypeSchema = z.infer<typeof SearchQueryScopeTypeSchema>

export const AdditionalResponseFieldTypeSchema = z.literal('WEBURL')

export type AdditionalResponseFieldTypeSchema = z.infer<typeof AdditionalResponseFieldTypeSchema>

export const LanguageCodeTypeSchema = z.enum([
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

export type LanguageCodeTypeSchema = z.infer<typeof LanguageCodeTypeSchema>

export const TextLocaleTypeListSchema = z.array(LanguageCodeTypeSchema).max(1)

export type TextLocaleTypeListSchema = z.infer<typeof TextLocaleTypeListSchema>

export const ContentCategoryTypeSchema = z.enum([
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

export type ContentCategoryTypeSchema = z.infer<typeof ContentCategoryTypeSchema>

export const SearchContentCategoryTypeListSchema = z.array(ContentCategoryTypeSchema).max(9)

export type SearchContentCategoryTypeListSchema = z.infer<
  typeof SearchContentCategoryTypeListSchema
>

export const SearchResourceTypeSchema = z.enum([
  'FOLDER',
  'DOCUMENT',
  'COMMENT',
  'DOCUMENT_VERSION',
])

export type SearchResourceTypeSchema = z.infer<typeof SearchResourceTypeSchema>

export const SearchResourceTypeListSchema = z.array(SearchResourceTypeSchema).max(4)

export type SearchResourceTypeListSchema = z.infer<typeof SearchResourceTypeListSchema>

export const SearchLabelSchema = z.string().min(1).max(128)

export type SearchLabelSchema = z.infer<typeof SearchLabelSchema>

export const SearchLabelListSchema = z.array(SearchLabelSchema).max(10)

export type SearchLabelListSchema = z.infer<typeof SearchLabelListSchema>

export const PrincipalRoleTypeSchema = z.enum(['VIEWER', 'CONTRIBUTOR', 'OWNER', 'COOWNER'])

export type PrincipalRoleTypeSchema = z.infer<typeof PrincipalRoleTypeSchema>

export const SearchPrincipalRoleListSchema = z.array(PrincipalRoleTypeSchema).max(4)

export type SearchPrincipalRoleListSchema = z.infer<typeof SearchPrincipalRoleListSchema>

export const SearchPrincipalTypeSchema = z
  .object({
    Id: z.intersection(IdTypeSchema, z.any().meta({ description: 'UserIds or GroupIds.' })),
    Roles: z
      .intersection(
        SearchPrincipalRoleListSchema,
        z.any().meta({ description: 'The Role of a User or Group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filter based on UserIds or GroupIds.' })

export type SearchPrincipalTypeSchema = z.infer<typeof SearchPrincipalTypeSchema>

export const SearchPrincipalTypeListSchema = z.array(SearchPrincipalTypeSchema).max(10)

export type SearchPrincipalTypeListSchema = z.infer<typeof SearchPrincipalTypeListSchema>

export const SearchAncestorIdSchema = z.string().min(1).max(128)

export type SearchAncestorIdSchema = z.infer<typeof SearchAncestorIdSchema>

export const SearchAncestorIdListSchema = z.array(SearchAncestorIdSchema).max(10)

export type SearchAncestorIdListSchema = z.infer<typeof SearchAncestorIdListSchema>

export const SearchCollectionTypeSchema = z.enum(['OWNED', 'SHARED_WITH_ME'])

export type SearchCollectionTypeSchema = z.infer<typeof SearchCollectionTypeSchema>

export const SearchCollectionTypeListSchema = z.array(SearchCollectionTypeSchema).max(2)

export type SearchCollectionTypeListSchema = z.infer<typeof SearchCollectionTypeListSchema>

export const LongTypeSchema = z.int()

export type LongTypeSchema = z.infer<typeof LongTypeSchema>

export const LongRangeTypeSchema = z
  .object({
    StartValue: z
      .intersection(
        LongTypeSchema,
        z.any().meta({ description: 'The size start range (in bytes).' }),
      )
      .exactOptional(),
    EndValue: z
      .intersection(LongTypeSchema, z.any().meta({ description: 'The size end range (in bytes).' }))
      .exactOptional(),
  })
  .meta({ description: 'Filter based on size (in bytes).' })

export type LongRangeTypeSchema = z.infer<typeof LongRangeTypeSchema>

export const DateRangeTypeSchema = z
  .object({
    StartValue: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'Timestamp range start value (in epochs)' }),
      )
      .exactOptional(),
    EndValue: z
      .intersection(
        TimestampTypeSchema,
        z.any().meta({ description: 'Timestamp range end value (in epochs).' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filters results based on timestamp range (in epochs).' })

export type DateRangeTypeSchema = z.infer<typeof DateRangeTypeSchema>

export const OrderByFieldTypeSchema = z.enum([
  'RELEVANCE',
  'NAME',
  'SIZE',
  'CREATED_TIMESTAMP',
  'MODIFIED_TIMESTAMP',
])

export type OrderByFieldTypeSchema = z.infer<typeof OrderByFieldTypeSchema>

export const SortOrderSchema = z.enum(['ASC', 'DESC'])

export type SortOrderSchema = z.infer<typeof SortOrderSchema>

export const SearchSortResultSchema = z
  .object({
    Field: z
      .intersection(
        OrderByFieldTypeSchema,
        z.any().meta({ description: 'Sort search results based on this field name.' }),
      )
      .exactOptional(),
    Order: z
      .intersection(SortOrderSchema, z.any().meta({ description: 'Sort direction.' }))
      .exactOptional(),
  })
  .meta({ description: 'The result of the sort operation.' })

export type SearchSortResultSchema = z.infer<typeof SearchSortResultSchema>

export const UpdateUserResponseSchema = z.object({
  User: z
    .intersection(UserSchema, z.any().meta({ description: 'The user information.' }))
    .exactOptional(),
})

export type UpdateUserResponseSchema = z.infer<typeof UpdateUserResponseSchema>

export const IllegalUserStateExceptionSchema = z.any()

export type IllegalUserStateExceptionSchema = z.infer<typeof IllegalUserStateExceptionSchema>

export const DeactivatingLastSystemUserExceptionSchema = z.any()

export type DeactivatingLastSystemUserExceptionSchema = z.infer<
  typeof DeactivatingLastSystemUserExceptionSchema
>

export const AuthenticationHeaderTypeSchema = z.string().min(1).max(8199)

export type AuthenticationHeaderTypeSchema = z.infer<typeof AuthenticationHeaderTypeSchema>

export const AbortDocumentVersionUploadRequestSchema = z.object({})

export type AbortDocumentVersionUploadRequestSchema = z.infer<
  typeof AbortDocumentVersionUploadRequestSchema
>

export const ActivateUserRequestSchema = z.object({})

export type ActivateUserRequestSchema = z.infer<typeof ActivateUserRequestSchema>

export const ActivityNamesFilterTypeSchema = z
  .string()
  .regex(/[\w,]+/)
  .min(1)
  .max(1024)

export type ActivityNamesFilterTypeSchema = z.infer<typeof ActivityNamesFilterTypeSchema>

export const SharePrincipalListSchema = z.array(SharePrincipalSchema)

export type SharePrincipalListSchema = z.infer<typeof SharePrincipalListSchema>

export const NotificationOptionsSchema = z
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
  .meta({ description: 'Set of options which defines notification preferences of given action.' })

export type NotificationOptionsSchema = z.infer<typeof NotificationOptionsSchema>

export const AddResourcePermissionsRequestSchema = z.object({
  Principals: z.intersection(
    SharePrincipalListSchema,
    z.any().meta({ description: 'The users, groups, or organization being granted permission.' }),
  ),
  NotificationOptions: z
    .intersection(
      NotificationOptionsSchema,
      z.any().meta({ description: 'The notification options.' }),
    )
    .exactOptional(),
})

export type AddResourcePermissionsRequestSchema = z.infer<
  typeof AddResourcePermissionsRequestSchema
>

export const AdditionalResponseFieldsListSchema = z.array(AdditionalResponseFieldTypeSchema)

export type AdditionalResponseFieldsListSchema = z.infer<typeof AdditionalResponseFieldsListSchema>

export const BooleanEnumTypeSchema = z.enum(['TRUE', 'FALSE'])

export type BooleanEnumTypeSchema = z.infer<typeof BooleanEnumTypeSchema>

export const CreateCommentRequestSchema = z.object({
  ParentId: z
    .intersection(
      CommentIdTypeSchema,
      z.any().meta({ description: 'The ID of the parent comment.' }),
    )
    .exactOptional(),
  ThreadId: z
    .intersection(
      CommentIdTypeSchema,
      z.any().meta({ description: 'The ID of the root comment in the thread.' }),
    )
    .exactOptional(),
  Text: z.intersection(
    CommentTextTypeSchema,
    z.any().meta({ description: 'The text of the comment.' }),
  ),
  Visibility: z
    .intersection(
      CommentVisibilityTypeSchema,
      z
        .any()
        .meta({
          description:
            'The visibility of the comment. Options are either PRIVATE, where the comment is visible only to the comment author and document owner and co-owners, or PUBLIC, where the comment is visible to document owners, co-owners, and contributors.',
        }),
    )
    .exactOptional(),
  NotifyCollaborators: z
    .intersection(
      BooleanTypeSchema,
      z
        .any()
        .meta({
          description:
            'Set this parameter to TRUE to send an email out to the document collaborators after the comment is created.',
        }),
    )
    .exactOptional(),
})

export type CreateCommentRequestSchema = z.infer<typeof CreateCommentRequestSchema>

export const CreateCustomMetadataRequestSchema = z.object({
  CustomMetadata: z.intersection(
    CustomMetadataMapSchema,
    z.any().meta({ description: 'Custom metadata in the form of name-value pairs.' }),
  ),
})

export type CreateCustomMetadataRequestSchema = z.infer<typeof CreateCustomMetadataRequestSchema>

export const CreateFolderRequestSchema = z.object({
  Name: z
    .intersection(
      ResourceNameTypeSchema,
      z.any().meta({ description: 'The name of the new folder.' }),
    )
    .exactOptional(),
  ParentFolderId: z.intersection(
    ResourceIdTypeSchema,
    z.any().meta({ description: 'The ID of the parent folder.' }),
  ),
})

export type CreateFolderRequestSchema = z.infer<typeof CreateFolderRequestSchema>

export const CreateLabelsRequestSchema = z.object({
  Labels: z.intersection(
    SharedLabelsSchema,
    z.any().meta({ description: 'List of labels to add to the resource.' }),
  ),
})

export type CreateLabelsRequestSchema = z.infer<typeof CreateLabelsRequestSchema>

export const SubscriptionTypeSchema = z.literal('ALL')

export type SubscriptionTypeSchema = z.infer<typeof SubscriptionTypeSchema>

export const CreateNotificationSubscriptionRequestSchema = z.object({
  Endpoint: z.intersection(
    SubscriptionEndPointTypeSchema,
    z
      .any()
      .meta({
        description:
          'The endpoint to receive the notifications. If the protocol is HTTPS, the endpoint is a URL that begins with <code>https</code>.',
      }),
  ),
  Protocol: z.intersection(
    SubscriptionProtocolTypeSchema,
    z
      .any()
      .meta({
        description:
          'The protocol to use. The supported value is https, which delivers JSON-encoded messages using HTTPS POST.',
      }),
  ),
  SubscriptionType: z.intersection(
    SubscriptionTypeSchema,
    z.any().meta({ description: 'The notification type.' }),
  ),
})

export type CreateNotificationSubscriptionRequestSchema = z.infer<
  typeof CreateNotificationSubscriptionRequestSchema
>

export const PasswordTypeSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(4)
  .max(32)

export type PasswordTypeSchema = z.infer<typeof PasswordTypeSchema>

export const CreateUserRequestSchema = z.object({
  OrganizationId: z
    .intersection(IdTypeSchema, z.any().meta({ description: 'The ID of the organization.' }))
    .exactOptional(),
  Username: z.intersection(
    UsernameTypeSchema,
    z.any().meta({ description: 'The login name of the user.' }),
  ),
  EmailAddress: z
    .intersection(
      EmailAddressTypeSchema,
      z.any().meta({ description: 'The email address of the user.' }),
    )
    .exactOptional(),
  GivenName: z.intersection(
    UserAttributeValueTypeSchema,
    z.any().meta({ description: 'The given name of the user.' }),
  ),
  Surname: z.intersection(
    UserAttributeValueTypeSchema,
    z.any().meta({ description: 'The surname of the user.' }),
  ),
  Password: z.intersection(
    PasswordTypeSchema,
    z.any().meta({ description: 'The password of the user.' }),
  ),
  TimeZoneId: z
    .intersection(
      TimeZoneIdTypeSchema,
      z.any().meta({ description: 'The time zone ID of the user.' }),
    )
    .exactOptional(),
  StorageRule: z
    .intersection(
      StorageRuleTypeSchema,
      z.any().meta({ description: 'The amount of storage for the user.' }),
    )
    .exactOptional(),
})

export type CreateUserRequestSchema = z.infer<typeof CreateUserRequestSchema>

export const CustomMetadataKeyListSchema = z.array(CustomMetadataKeyTypeSchema).max(8)

export type CustomMetadataKeyListSchema = z.infer<typeof CustomMetadataKeyListSchema>

export const DeactivateUserRequestSchema = z.object({})

export type DeactivateUserRequestSchema = z.infer<typeof DeactivateUserRequestSchema>

export const DeleteCommentRequestSchema = z.object({})

export type DeleteCommentRequestSchema = z.infer<typeof DeleteCommentRequestSchema>

export const DeleteCustomMetadataRequestSchema = z.object({})

export type DeleteCustomMetadataRequestSchema = z.infer<typeof DeleteCustomMetadataRequestSchema>

export const DeleteDocumentRequestSchema = z.object({})

export type DeleteDocumentRequestSchema = z.infer<typeof DeleteDocumentRequestSchema>

export const DeleteDocumentVersionRequestSchema = z.object({})

export type DeleteDocumentVersionRequestSchema = z.infer<typeof DeleteDocumentVersionRequestSchema>

export const DeleteFolderContentsRequestSchema = z.object({})

export type DeleteFolderContentsRequestSchema = z.infer<typeof DeleteFolderContentsRequestSchema>

export const DeleteFolderRequestSchema = z.object({})

export type DeleteFolderRequestSchema = z.infer<typeof DeleteFolderRequestSchema>

export const DeleteLabelsRequestSchema = z.object({})

export type DeleteLabelsRequestSchema = z.infer<typeof DeleteLabelsRequestSchema>

export const DeleteNotificationSubscriptionRequestSchema = z.object({})

export type DeleteNotificationSubscriptionRequestSchema = z.infer<
  typeof DeleteNotificationSubscriptionRequestSchema
>

export const DeleteUserRequestSchema = z.object({})

export type DeleteUserRequestSchema = z.infer<typeof DeleteUserRequestSchema>

export const LimitTypeSchema = z.int().min(1).max(999)

export type LimitTypeSchema = z.infer<typeof LimitTypeSchema>

export const DescribeActivitiesRequestSchema = z.object({})

export type DescribeActivitiesRequestSchema = z.infer<typeof DescribeActivitiesRequestSchema>

export const DescribeCommentsRequestSchema = z.object({})

export type DescribeCommentsRequestSchema = z.infer<typeof DescribeCommentsRequestSchema>

export const FieldNamesTypeSchema = z
  .string()
  .regex(/[\w,]+/)
  .min(1)
  .max(256)

export type FieldNamesTypeSchema = z.infer<typeof FieldNamesTypeSchema>

export const DescribeDocumentVersionsRequestSchema = z.object({})

export type DescribeDocumentVersionsRequestSchema = z.infer<
  typeof DescribeDocumentVersionsRequestSchema
>

export const ResourceSortTypeSchema = z.enum(['DATE', 'NAME'])

export type ResourceSortTypeSchema = z.infer<typeof ResourceSortTypeSchema>

export const OrderTypeSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type OrderTypeSchema = z.infer<typeof OrderTypeSchema>

export const FolderContentTypeSchema = z.enum(['ALL', 'DOCUMENT', 'FOLDER'])

export type FolderContentTypeSchema = z.infer<typeof FolderContentTypeSchema>

export const DescribeFolderContentsRequestSchema = z.object({})

export type DescribeFolderContentsRequestSchema = z.infer<
  typeof DescribeFolderContentsRequestSchema
>

export const SearchQueryTypeSchema = z
  .string()
  .regex(/[\u0020-\uFFFF]+/)
  .min(1)
  .max(512)

export type SearchQueryTypeSchema = z.infer<typeof SearchQueryTypeSchema>

export const PositiveIntegerTypeSchema = z.int().min(1)

export type PositiveIntegerTypeSchema = z.infer<typeof PositiveIntegerTypeSchema>

export const DescribeGroupsRequestSchema = z.object({})

export type DescribeGroupsRequestSchema = z.infer<typeof DescribeGroupsRequestSchema>

export const DescribeNotificationSubscriptionsRequestSchema = z.object({})

export type DescribeNotificationSubscriptionsRequestSchema = z.infer<
  typeof DescribeNotificationSubscriptionsRequestSchema
>

export const DescribeResourcePermissionsRequestSchema = z.object({})

export type DescribeResourcePermissionsRequestSchema = z.infer<
  typeof DescribeResourcePermissionsRequestSchema
>

export const DescribeRootFoldersRequestSchema = z.object({})

export type DescribeRootFoldersRequestSchema = z.infer<typeof DescribeRootFoldersRequestSchema>

export const UserIdsTypeSchema = z
  .string()
  .regex(/[&\w+-.@, ]+/)
  .min(1)
  .max(2000)

export type UserIdsTypeSchema = z.infer<typeof UserIdsTypeSchema>

export const UserFilterTypeSchema = z.enum(['ALL', 'ACTIVE_PENDING'])

export type UserFilterTypeSchema = z.infer<typeof UserFilterTypeSchema>

export const UserSortTypeSchema = z.enum([
  'USER_NAME',
  'FULL_NAME',
  'STORAGE_LIMIT',
  'USER_STATUS',
  'STORAGE_USED',
])

export type UserSortTypeSchema = z.infer<typeof UserSortTypeSchema>

export const DescribeUsersRequestSchema = z.object({})

export type DescribeUsersRequestSchema = z.infer<typeof DescribeUsersRequestSchema>

export const DocumentSourceTypeSchema = z.enum(['ORIGINAL', 'WITH_COMMENTS'])

export type DocumentSourceTypeSchema = z.infer<typeof DocumentSourceTypeSchema>

export const DocumentThumbnailTypeSchema = z.enum(['SMALL', 'SMALL_HQ', 'LARGE'])

export type DocumentThumbnailTypeSchema = z.infer<typeof DocumentThumbnailTypeSchema>

export const DocumentVersionStatusSchema = z.literal('ACTIVE')

export type DocumentVersionStatusSchema = z.infer<typeof DocumentVersionStatusSchema>

export const FiltersSchema = z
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

export type FiltersSchema = z.infer<typeof FiltersSchema>

export const GetCurrentUserRequestSchema = z.object({})

export type GetCurrentUserRequestSchema = z.infer<typeof GetCurrentUserRequestSchema>

export const GetDocumentPathRequestSchema = z.object({})

export type GetDocumentPathRequestSchema = z.infer<typeof GetDocumentPathRequestSchema>

export const GetDocumentRequestSchema = z.object({})

export type GetDocumentRequestSchema = z.infer<typeof GetDocumentRequestSchema>

export const GetDocumentVersionRequestSchema = z.object({})

export type GetDocumentVersionRequestSchema = z.infer<typeof GetDocumentVersionRequestSchema>

export const GetFolderPathRequestSchema = z.object({})

export type GetFolderPathRequestSchema = z.infer<typeof GetFolderPathRequestSchema>

export const GetFolderRequestSchema = z.object({})

export type GetFolderRequestSchema = z.infer<typeof GetFolderRequestSchema>

export const ResourceCollectionTypeSchema = z.literal('SHARED_WITH_ME')

export type ResourceCollectionTypeSchema = z.infer<typeof ResourceCollectionTypeSchema>

export const GetResourcesRequestSchema = z.object({})

export type GetResourcesRequestSchema = z.infer<typeof GetResourcesRequestSchema>

export const HeaderNameTypeSchema = z
  .string()
  .regex(/[\w-]+/)
  .min(1)
  .max(256)

export type HeaderNameTypeSchema = z.infer<typeof HeaderNameTypeSchema>

export const InitiateDocumentVersionUploadRequestSchema = z.object({
  Id: z
    .intersection(ResourceIdTypeSchema, z.any().meta({ description: 'The ID of the document.' }))
    .exactOptional(),
  Name: z
    .intersection(
      ResourceNameTypeSchema,
      z.any().meta({ description: 'The name of the document.' }),
    )
    .exactOptional(),
  ContentCreatedTimestamp: z
    .intersection(
      TimestampTypeSchema,
      z
        .any()
        .meta({
          description: 'The timestamp when the content of the document was originally created.',
        }),
    )
    .exactOptional(),
  ContentModifiedTimestamp: z
    .intersection(
      TimestampTypeSchema,
      z.any().meta({ description: 'The timestamp when the content of the document was modified.' }),
    )
    .exactOptional(),
  ContentType: z
    .intersection(
      DocumentContentTypeSchema,
      z.any().meta({ description: 'The content type of the document.' }),
    )
    .exactOptional(),
  DocumentSizeInBytes: z
    .intersection(
      SizeTypeSchema,
      z.any().meta({ description: 'The size of the document, in bytes.' }),
    )
    .exactOptional(),
  ParentFolderId: z
    .intersection(
      ResourceIdTypeSchema,
      z.any().meta({ description: 'The ID of the parent folder.' }),
    )
    .exactOptional(),
})

export type InitiateDocumentVersionUploadRequestSchema = z.infer<
  typeof InitiateDocumentVersionUploadRequestSchema
>

export const RemoveAllResourcePermissionsRequestSchema = z.object({})

export type RemoveAllResourcePermissionsRequestSchema = z.infer<
  typeof RemoveAllResourcePermissionsRequestSchema
>

export const RemoveResourcePermissionRequestSchema = z.object({})

export type RemoveResourcePermissionRequestSchema = z.infer<
  typeof RemoveResourcePermissionRequestSchema
>

export const RestoreDocumentVersionsRequestSchema = z.object({})

export type RestoreDocumentVersionsRequestSchema = z.infer<
  typeof RestoreDocumentVersionsRequestSchema
>

export const SearchQueryScopeTypeListSchema = z.array(SearchQueryScopeTypeSchema).max(2)

export type SearchQueryScopeTypeListSchema = z.infer<typeof SearchQueryScopeTypeListSchema>

export const SearchResultSortListSchema = z.array(SearchSortResultSchema).max(1)

export type SearchResultSortListSchema = z.infer<typeof SearchResultSortListSchema>

export const SearchResultsLimitTypeSchema = z.int().min(1).max(100)

export type SearchResultsLimitTypeSchema = z.infer<typeof SearchResultsLimitTypeSchema>

export const SearchResourcesRequestSchema = z.object({
  QueryText: z
    .intersection(
      SearchQueryTypeSchema,
      z
        .any()
        .meta({
          description:
            'The String to search for. Searches across different text fields based on request parameters. Use double quotes around the query string for exact phrase matches.',
        }),
    )
    .exactOptional(),
  QueryScopes: z
    .intersection(
      SearchQueryScopeTypeListSchema,
      z
        .any()
        .meta({
          description:
            'Filter based on the text field type. A Folder has only a name and no content. A Comment has only content and no name. A Document or Document Version has a name and content',
        }),
    )
    .exactOptional(),
  OrganizationId: z
    .intersection(
      IdTypeSchema,
      z
        .any()
        .meta({
          description:
            'Filters based on the resource owner OrgId. This is a mandatory parameter when using Admin SigV4 credentials.',
        }),
    )
    .exactOptional(),
  AdditionalResponseFields: z
    .intersection(
      AdditionalResponseFieldsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of attributes to include in the response. Used to request fields that are not normally returned in a standard response.',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      FiltersSchema,
      z.any().meta({ description: 'Filters results based on entity metadata.' }),
    )
    .exactOptional(),
  OrderBy: z
    .intersection(
      SearchResultSortListSchema,
      z.any().meta({ description: 'Order by results in one or more categories.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      SearchResultsLimitTypeSchema,
      z.any().meta({ description: 'Max results count per page.' }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      NextMarkerTypeSchema,
      z.any().meta({ description: 'The marker for the next set of results.' }),
    )
    .exactOptional(),
})

export type SearchResourcesRequestSchema = z.infer<typeof SearchResourcesRequestSchema>

export const UpdateDocumentRequestSchema = z.object({
  Name: z
    .intersection(
      ResourceNameTypeSchema,
      z.any().meta({ description: 'The name of the document.' }),
    )
    .exactOptional(),
  ParentFolderId: z
    .intersection(
      ResourceIdTypeSchema,
      z.any().meta({ description: 'The ID of the parent folder.' }),
    )
    .exactOptional(),
  ResourceState: z
    .intersection(
      ResourceStateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The resource state of the document. Only ACTIVE and RECYCLED are supported.',
        }),
    )
    .exactOptional(),
})

export type UpdateDocumentRequestSchema = z.infer<typeof UpdateDocumentRequestSchema>

export const UpdateDocumentVersionRequestSchema = z.object({
  VersionStatus: z
    .intersection(
      DocumentVersionStatusSchema,
      z.any().meta({ description: 'The status of the version.' }),
    )
    .exactOptional(),
})

export type UpdateDocumentVersionRequestSchema = z.infer<typeof UpdateDocumentVersionRequestSchema>

export const UpdateFolderRequestSchema = z.object({
  Name: z
    .intersection(ResourceNameTypeSchema, z.any().meta({ description: 'The name of the folder.' }))
    .exactOptional(),
  ParentFolderId: z
    .intersection(
      ResourceIdTypeSchema,
      z.any().meta({ description: 'The ID of the parent folder.' }),
    )
    .exactOptional(),
  ResourceState: z
    .intersection(
      ResourceStateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The resource state of the folder. Only ACTIVE and RECYCLED are accepted values from the API.',
        }),
    )
    .exactOptional(),
})

export type UpdateFolderRequestSchema = z.infer<typeof UpdateFolderRequestSchema>

export const UpdateUserRequestSchema = z.object({
  GivenName: z
    .intersection(
      UserAttributeValueTypeSchema,
      z.any().meta({ description: 'The given name of the user.' }),
    )
    .exactOptional(),
  Surname: z
    .intersection(
      UserAttributeValueTypeSchema,
      z.any().meta({ description: 'The surname of the user.' }),
    )
    .exactOptional(),
  Type: z
    .intersection(UserTypeSchema, z.any().meta({ description: 'The type of the user.' }))
    .exactOptional(),
  StorageRule: z
    .intersection(
      StorageRuleTypeSchema,
      z.any().meta({ description: 'The amount of storage for the user.' }),
    )
    .exactOptional(),
  TimeZoneId: z
    .intersection(
      TimeZoneIdTypeSchema,
      z.any().meta({ description: 'The time zone ID of the user.' }),
    )
    .exactOptional(),
  Locale: z
    .intersection(LocaleTypeSchema, z.any().meta({ description: 'The locale of the user.' }))
    .exactOptional(),
  GrantPoweruserPrivileges: z
    .intersection(
      BooleanEnumTypeSchema,
      z
        .any()
        .meta({
          description:
            'Boolean value to determine whether the user is granted Power user privileges.',
        }),
    )
    .exactOptional(),
})

export type UpdateUserRequestSchema = z.infer<typeof UpdateUserRequestSchema>

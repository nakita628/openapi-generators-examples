import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1DocumentsDocumentIdVersionsVersionId: t.procedure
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
        includeCustomMetadata: z.boolean().exactOptional(),
      }),
    )
    .output(GetDocumentVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsDocumentIdVersionsVersionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1DocumentsDocumentIdVersionsVersionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdActivation: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdActivation: t.procedure
    .input(
      z.object({
        UserId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ResourcesResourceIdPermissions: t.procedure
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
        limit: z.int().min(1).max(999).exactOptional(),
        marker: z.string().min(1).max(2048).exactOptional(),
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
      }),
    )
    .output(DescribeResourcePermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ResourcesResourceIdPermissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ResourcesResourceIdPermissions: t.procedure
    .input(
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DocumentsDocumentIdVersionsVersionIdComment: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ResourcesResourceIdCustomMetadata: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ResourcesResourceIdCustomMetadata: t.procedure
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
        keys: z.array(CustomMetadataKeyTypeSchema).max(8).exactOptional(),
        deleteAll: z.boolean().exactOptional(),
      }),
    )
    .output(DeleteCustomMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Folders: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ResourcesResourceIdLabels: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ResourcesResourceIdLabels: t.procedure
    .input(
      z.object({
        ResourceId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
        labels: z.array(SharedLabelSchema).max(20).exactOptional(),
        deleteAll: z.boolean().exactOptional(),
      }),
    )
    .output(DeleteLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdSubscriptions: t.procedure
    .input(
      z.object({
        OrganizationId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
        marker: z.string().min(1).max(2048).exactOptional(),
        limit: z.int().min(1).max(999).exactOptional(),
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
      }),
    )
    .output(DescribeNotificationSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdSubscriptions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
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
        limit: z.int().min(1).max(999).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users: t.procedure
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
              .intersection(
                StorageTypeSchema,
                z.any().meta({ description: 'The type of storage.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the storage for a user.' })
          .exactOptional(),
      }),
    )
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsDocumentIdVersionsVersionIdCommentCommentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentId: t.procedure
    .input(
      z.object({
        DocumentId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
        includeCustomMetadata: z.boolean().exactOptional(),
      }),
    )
    .output(GetDocumentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsDocumentId: t.procedure
    .input(
      z.object({
        DocumentId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1DocumentsDocumentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentVersionsDocumentIdVersionsVersionIdDeletePriorVersions: t.procedure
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
        deletePriorVersions: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FoldersFolderId: t.procedure
    .input(
      z.object({
        FolderId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
        includeCustomMetadata: z.boolean().exactOptional(),
      }),
    )
    .output(GetFolderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1FoldersFolderId: t.procedure
    .input(
      z.object({
        FolderId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1FoldersFolderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FoldersFolderIdContents: t.procedure
    .input(
      z.object({
        FolderId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
        sort: z.enum(['DATE', 'NAME']).exactOptional(),
        order: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        limit: z.int().min(1).max(999).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1FoldersFolderIdContents: t.procedure
    .input(
      z.object({
        FolderId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdSubscriptionsSubscriptionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserId: t.procedure
    .input(
      z.object({
        UserId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1UsersUserId: t.procedure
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
              .intersection(
                StorageTypeSchema,
                z.any().meta({ description: 'The type of storage.' }),
              )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Activities: t.procedure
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
        includeIndirectActivities: z.boolean().exactOptional(),
        limit: z.int().min(1).max(999).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentIdVersionsVersionIdComments: t.procedure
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
        limit: z.int().min(1).max(999).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsDocumentIdVersions: t.procedure
    .input(
      z.object({
        DocumentId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
        marker: z.string().min(1).max(2048).exactOptional(),
        limit: z.int().min(1).max(999).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsSearchQuery: t.procedure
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
        limit: z.int().min(1).exactOptional(),
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
      }),
    )
    .output(DescribeGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MeRootAuthentication: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(999).exactOptional(),
        marker: z.string().min(1).max(2048).exactOptional(),
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
      }),
    )
    .output(DescribeRootFoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MeAuthentication: t.procedure.output(GetCurrentUserResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DocumentsDocumentIdPath: t.procedure
    .input(
      z.object({
        DocumentId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
        limit: z.int().min(1).max(999).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FoldersFolderIdPath: t.procedure
    .input(
      z.object({
        FolderId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256),
        limit: z.int().min(1).max(999).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Resources: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .regex(/[&\w+-.@]+/)
          .min(1)
          .max(256)
          .exactOptional(),
        collectionType: z.literal('SHARED_WITH_ME').exactOptional(),
        limit: z.int().min(1).max(999).exactOptional(),
        marker: z.string().min(1).max(2048).exactOptional(),
      }),
    )
    .output(GetResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Documents: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ResourcesResourceIdPermissionsPrincipalId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DocumentVersionsRestoreDocumentId: t.procedure
    .input(
      z.object({
        DocumentId: z
          .string()
          .regex(/[\w+-.@]+/)
          .min(1)
          .max(128),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Search: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

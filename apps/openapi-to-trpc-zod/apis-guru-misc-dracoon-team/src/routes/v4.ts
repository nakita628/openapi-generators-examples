import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActiveDirectoryAuthInfoSchema,
  ActiveDirectoryConfigListSchema,
  ActiveDirectoryConfigSchema,
  AlgorithmVersionInfoListSchema,
  AttributesResponseSchema,
  AuditNodeInfoResponseSchema,
  AuditNodeResponseSchema,
  AuthConfigSchema,
  AvatarSchema,
  ChangeUserPasswordRequestSchema,
  ChunkUploadResponseSchema,
  ClassificationPoliciesConfigSchema,
  CommentListSchema,
  CommentSchema,
  ConfigOptionListSchema,
  CopyNodeSchema,
  CreateActiveDirectoryConfigRequestSchema,
  CreateDownloadShareRequestSchema,
  CreateFileUploadRequestSchema,
  CreateFileUploadResponseSchema,
  CreateFolderRequestSchema,
  CreateGroupRequestSchema,
  CreateKeyPairRequestSchema,
  CreateOAuthClientRequestSchema,
  CreateOpenIdIdpConfigRequestSchema,
  CreateRoomRequestSchema,
  CreateShareUploadChannelResponseSchema,
  CreateUploadShareRequestSchema,
  CreateUserRequestSchema,
  CreateWebhookRequestSchema,
  CustomerDataSchema,
  CustomerListSchema,
  CustomerSchema,
  CustomerSettingsRequestSchema,
  CustomerSettingsResponseSchema,
  DeleteDeletedNodesRequestSchema,
  DeleteDownloadSharesRequestSchema,
  DeleteNodesRequestSchema,
  DeleteUploadSharesRequestSchema,
  DeletedNodeSchema,
  DeletedNodeSummaryListSchema,
  DeletedNodeVersionsListSchema,
  DownloadShareListSchema,
  DownloadShareSchema,
  DownloadTokenGenerateResponseSchema,
  EmergencyMfaCodeResponseSchema,
  EnableCustomerEncryptionRequestSchema,
  EventTypeListSchema,
  EventlogConfigSchema,
  FileKeySchema,
  FileVersionListSchema,
  GeneralSettingsInfoSchema,
  GeneralSettingsSchema,
  GroupListSchema,
  GroupSchema,
  GroupUserListSchema,
  GuestUsersPoliciesConfigSchema,
  InfrastructurePropertiesSchema,
  KeyValueEntrySchema,
  LastAdminGroupRoomListSchema,
  LastAdminUserRoomListSchema,
  LogEventListSchema,
  LogOperationListSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  MfaConfigSchema,
  MfaPoliciesConfigSchema,
  MfaTotpConfirmationRequestSchema,
  MissingKeysResponseSchema,
  MoveNodeSchema,
  NewCustomerRequestSchema,
  NewCustomerResponseSchema,
  NodeListSchema,
  NodeParentListSchema,
  NodeSchema,
  NotificationChannelActivationRequestSchema,
  NotificationChannelListSchema,
  NotificationConfigListSchema,
  NotificationConfigSchema,
  NotificationScopeListSchema,
  OAuthApprovalSchema,
  OAuthAuthorizationSchema,
  OAuthClientSchema,
  ObjectExpirationSchema,
  OpenIdAuthInfoSchema,
  OpenIdIdpConfigSchema,
  PasswordPoliciesConfigSchema,
  PendingAssignmentListSchema,
  PendingAssignmentsRequestSchema,
  PresignedUrlListSchema,
  PrivateKeyContainerSchema,
  ProductPackageResponseListSchema,
  ProfileAttributesRequestSchema,
  ProfileAttributesSchema,
  PublicDownloadShareSchema,
  PublicDownloadTokenGenerateResponseSchema,
  PublicKeyContainerSchema,
  PublicUploadShareSchema,
  PublicUploadedFileDataSchema,
  RadiusConfigCreateRequestSchema,
  RadiusConfigSchema,
  RadiusConfigUpdateRequestSchema,
  RecoverUserNameRequestSchema,
  ResetPasswordRequestSchema,
  ResetPasswordTokenValidateResponseSchema,
  RestoreDeletedNodesRequestSchema,
  RoleGroupListSchema,
  RoleListSchema,
  RoleUserListSchema,
  RoomGroupListSchema,
  RoomGroupsAddBatchRequestItemSchema,
  RoomGuestUserInvitationSchema,
  RoomPoliciesSchema,
  RoomTreeDataListSchema,
  RoomUserListSchema,
  RoomUsersAddBatchRequestItemSchema,
  RoomWebhookAssignmentSchema,
  RoomWebhookListSchema,
  S3ConfigCreateRequestSchema,
  S3ConfigSchema,
  S3ConfigUpdateRequestSchema,
  S3FileUploadPartSchema,
  S3FileUploadStatusSchema,
  S3ShareUploadStatusSchema,
  S3TagCreateRequestSchema,
  S3TagListSchema,
  S3TagSchema,
  SdsServerTimeSchema,
  SoftwareVersionDataSchema,
  SubscribedDownloadShareListSchema,
  SubscribedDownloadShareSchema,
  SubscribedNodeListSchema,
  SubscribedNodeSchema,
  SubscribedUploadShareListSchema,
  SubscribedUploadShareSchema,
  SubscriptionPlanRequestSchema,
  SubscriptionPlanResponseSchema,
  SyslogConfigSchema,
  SystemDefaultsSchema,
  SystemInfoSchema,
  TestActiveDirectoryConfigRequestSchema,
  TestActiveDirectoryConfigResponseSchema,
  ThirdPartyDependenciesDataSchema,
  TotpSetupResponseSchema,
  UpdateClassificationPoliciesConfigSchema,
  UpdateCustomerResponseSchema,
  UpdateDownloadSharesBulkRequestSchema,
  UpdateEventlogConfigSchema,
  UpdateFavoritesBulkRequestSchema,
  UpdateFilesBulkRequestSchema,
  UpdateGeneralSettingsSchema,
  UpdateGuestUsersPoliciesConfigSchema,
  UpdateMfaPoliciesConfigSchema,
  UpdatePasswordPoliciesConfigSchema,
  UpdateSubscriptionsBulkRequestSchema,
  UpdateSyslogConfigSchema,
  UpdateSystemDefaultsSchema,
  UpdateUploadSharesBulkRequestSchema,
  UpdateUserAccountRequestSchema,
  UploadShareListSchema,
  UploadShareSchema,
  UserAccountSchema,
  UserAuthDataUpdateRequestSchema,
  UserAuthMethodSchema,
  UserDataSchema,
  UserFileKeyListSchema,
  UserFileKeySchema,
  UserFileKeySetBatchRequestSchema,
  UserGroupListSchema,
  UserKeyPairContainerSchema,
  UserListSchema,
  UserMfaStatusResponseSchema,
  WebhookListSchema,
  WebhookSchema,
  ZipDownloadRequestSchema,
} from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  postV4AuthLogin: t.procedure
    .input(LoginRequestSchema)
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AuthOpenidLogin: t.procedure
    .input(
      z.object({
        issuer: z.string(),
        redirect_uri: z.string(),
        language: z.string(),
        test: z.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4AuthOpenidLogin: t.procedure
    .input(z.object({ code: z.string(), id_token: z.string().exactOptional(), state: z.string() }))
    .output(LoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4AuthPing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4AuthRecoverUsername: t.procedure.input(RecoverUserNameRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4AuthResetPassword: t.procedure.input(ResetPasswordRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4AuthResetPasswordToken: t.procedure
    .input(z.object({ token: z.string() }))
    .output(ResetPasswordTokenValidateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4AuthResetPasswordToken: t.procedure
    .input(
      z.object({ token: z.string(), password: z.string().meta({ description: 'New password' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ConfigInfoDefaults: t.procedure.output(SystemDefaultsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ConfigInfoGeneral: t.procedure.output(GeneralSettingsInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ConfigInfoInfrastructure: t.procedure.output(InfrastructurePropertiesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ConfigInfoNotificationsChannels: t.procedure
    .output(NotificationChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ConfigInfoPoliciesAlgorithms: t.procedure
    .output(AlgorithmVersionInfoListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ConfigInfoPoliciesClassifications: t.procedure
    .output(ClassificationPoliciesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ConfigInfoPoliciesGuestUsers: t.procedure
    .output(GuestUsersPoliciesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ConfigInfoPoliciesPasswords: t.procedure.output(PasswordPoliciesConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ConfigInfoProductPackages: t.procedure.output(ProductPackageResponseListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ConfigInfoProductPackagesCurrent: t.procedure
    .output(ProductPackageResponseListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ConfigInfoS3Tags: t.procedure.output(S3TagListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ConfigSettings: t.procedure.output(ConfigOptionListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4ConfigSettings: t.procedure.input(ConfigOptionListSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4DownloadsAvatarUserIdUuid: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        uuid: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4DownloadsZipToken: t.procedure.input(z.object({ token: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4DownloadsToken: t.procedure
    .input(
      z.object({
        token: z.string(),
        generic_mimetype: z.boolean().exactOptional(),
        inline: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV4DownloadsToken: t.procedure
    .input(
      z.object({
        token: z.string(),
        generic_mimetype: z.boolean().exactOptional(),
        inline: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EventlogAuditsNodeInfo: t.procedure
    .input(
      z.object({
        parent_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(AuditNodeInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EventlogAuditsNodes: t.procedure
    .input(
      z.object({
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(z.array(AuditNodeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EventlogEvents: t.procedure
    .input(
      z.object({
        sort: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        date_start: z.string().exactOptional(),
        date_end: z.string().exactOptional(),
        type: z.int32().exactOptional(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        status: z.enum(['0', '2']).exactOptional(),
        user_client: z.string().exactOptional(),
      }),
    )
    .output(LogEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EventlogOperations: t.procedure
    .input(z.object({ is_deprecated: z.boolean().exactOptional() }))
    .output(LogOperationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Groups: t.procedure
    .input(
      z.object({
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(GroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4Groups: t.procedure
    .input(CreateGroupRequestSchema)
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4GroupsGroupId: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4GroupsGroupId: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        expiration: ObjectExpirationSchema.exactOptional(),
        name: z.string().meta({ description: 'Group name' }).exactOptional(),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4GroupsGroupId: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4GroupsGroupIdLastAdminRooms: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(LastAdminGroupRoomListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4GroupsGroupIdRoles: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(RoleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4GroupsGroupIdRooms: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(RoomTreeDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4GroupsGroupIdUsers: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(GroupUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4GroupsGroupIdUsers: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'List of user IDs' }),
          )
          .meta({ description: 'List of user IDs' }),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4GroupsGroupIdUsers: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'List of user IDs' }),
          )
          .meta({ description: 'List of user IDs' }),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4InternalTenantSubscriptionPlan: t.procedure
    .output(SubscriptionPlanResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4InternalTenantSubscriptionPlan: t.procedure
    .input(SubscriptionPlanRequestSchema)
    .output(SubscriptionPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Nodes: t.procedure
    .input(
      z.object({
        depth_level: z.int32().exactOptional(),
        parent_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        room_manager: z.boolean().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(NodeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4Nodes: t.procedure.input(DeleteNodesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4NodesCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        text: z.string().meta({ description: 'Comment text' }),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesCommentsCommentId: t.procedure
    .input(
      z.object({
        comment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesDeletedNodes: t.procedure.input(DeleteDeletedNodesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4NodesDeletedNodesActionsRestore: t.procedure
    .input(RestoreDeletedNodesRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesDeletedNodesDeletedNodeId: t.procedure
    .input(
      z.object({
        deleted_node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(DeletedNodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesFavorites: t.procedure.input(UpdateFavoritesBulkRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4NodesFiles: t.procedure.input(UpdateFilesBulkRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4NodesFilesKeys: t.procedure.input(UserFileKeySetBatchRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4NodesFilesUploads: t.procedure
    .input(CreateFileUploadRequestSchema)
    .output(CreateFileUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesFilesUploadsUploadId: t.procedure
    .input(z.object({ upload_id: z.string() }))
    .output(S3FileUploadStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesFilesUploadsUploadId: t.procedure
    .input(
      z.object({
        upload_id: z.string(),
        fileKey: FileKeySchema.exactOptional(),
        fileName: z.string().meta({ description: 'New file name to store with' }).exactOptional(),
        keepShareLinks: z
          .boolean()
          .default(false)
          .meta({ description: 'Preserve Download Share Links and point them to the new node.' })
          .exactOptional(),
        resolutionStrategy: z
          .enum(['autorename', 'overwrite', 'fail'])
          .default('autorename')
          .meta({
            description:
              'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
          })
          .exactOptional(),
        userFileKeyList: UserFileKeyListSchema.exactOptional(),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesFilesUploadsUploadId: t.procedure
    .input(z.object({ upload_id: z.string() }))
    .output(ChunkUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesFilesUploadsUploadId: t.procedure
    .input(z.object({ upload_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesFilesUploadsUploadIdS3: t.procedure
    .input(
      z.object({
        upload_id: z.string(),
        fileKey: FileKeySchema.exactOptional(),
        fileName: z.string().meta({ description: 'New file name to store with' }).exactOptional(),
        keepShareLinks: z
          .boolean()
          .default(false)
          .meta({ description: 'Preserve Download Share Links and point them to the new node.' })
          .exactOptional(),
        parts: z
          .array(S3FileUploadPartSchema)
          .meta({ description: 'List of S3 file upload parts' }),
        resolutionStrategy: z
          .enum(['autorename', 'overwrite', 'fail'])
          .default('autorename')
          .meta({
            description:
              'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesFilesUploadsUploadIdS3Urls: t.procedure
    .input(
      z.object({
        upload_id: z.string(),
        firstPartNumber: z
          .int32()
          .meta({
            description:
              'First part number of a range of requested presigned URLs (for S3 it is: `1`)',
          }),
        lastPartNumber: z
          .int32()
          .meta({ description: 'Last part number of a range of requested presigned URLs' }),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              '`Content-Length` header size for each presigned URL (in bytes)\n\n*MUST* be >= 5 MB except the last part.',
          }),
      }),
    )
    .output(PresignedUrlListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesFilesVersionsReferenceId: t.procedure
    .input(
      z.object({
        reference_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(FileVersionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesFilesFileId: t.procedure
    .input(
      z.object({
        file_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        classification: z
          .int32()
          .meta({
            description:
              'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
          })
          .exactOptional(),
        expiration: ObjectExpirationSchema.exactOptional(),
        name: z.string().meta({ description: 'File name' }).exactOptional(),
        notes: z
          .string()
          .meta({ description: 'User notes\n\nUse empty string to remove.' })
          .exactOptional(),
        timestampCreation: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
          })
          .exactOptional(),
        timestampModification: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
          })
          .exactOptional(),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesFilesFileIdDataRoomFileKey: t.procedure
    .input(
      z.object({
        file_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        version: z.string().exactOptional(),
      }),
    )
    .output(FileKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesFilesFileIdDataSpaceFileKey: t.procedure
    .input(
      z.object({
        file_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        version: z.string().exactOptional(),
      }),
    )
    .output(FileKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesFilesFileIdDownloads: t.procedure
    .input(
      z.object({
        file_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(DownloadTokenGenerateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesFilesFileIdUserFileKey: t.procedure
    .input(
      z.object({
        file_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        version: z.string().exactOptional(),
      }),
    )
    .output(FileKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesFolders: t.procedure
    .input(CreateFolderRequestSchema)
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesFoldersFolderId: t.procedure
    .input(
      z.object({
        folder_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        classification: z
          .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Folder name' }).exactOptional(),
        notes: z
          .string()
          .meta({ description: 'User notes\n\nUse empty string to remove.' })
          .exactOptional(),
        timestampCreation: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
          })
          .exactOptional(),
        timestampModification: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
          })
          .exactOptional(),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesMissingFileKeys: t.procedure
    .input(
      z.object({
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        file_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        use_key: z
          .enum([
            'room_rescue_key',
            'system_rescue_key',
            'previous_user_key',
            'previous_room_rescue_key',
            'previous_system_rescue_key',
          ])
          .exactOptional(),
      }),
    )
    .output(MissingKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesRooms: t.procedure
    .input(CreateRoomRequestSchema)
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsPending: t.procedure
    .input(
      z.object({
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PendingAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsPending: t.procedure.input(PendingAssignmentsRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4NodesRoomsRoomId: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().meta({ description: 'Name' }).exactOptional(),
        notes: z
          .string()
          .meta({ description: 'User notes\n\nUse empty string to remove.' })
          .exactOptional(),
        quota: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Quota in byte' })
          .exactOptional(),
        timestampCreation: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
          })
          .exactOptional(),
        timestampModification: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
          })
          .exactOptional(),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdConfig: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        adminGroupIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'List of group ids\n\nA room requires at least one admin (user or group)',
              }),
          )
          .meta({
            description: 'List of group ids\n\nA room requires at least one admin (user or group)',
          })
          .exactOptional(),
        adminIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'List of user ids\n\nA room requires at least one admin (user or group)',
              }),
          )
          .meta({
            description: 'List of user ids\n\nA room requires at least one admin (user or group)',
          })
          .exactOptional(),
        classification: z
          .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .default(2)
          .meta({
            description:
              'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
          })
          .exactOptional(),
        hasActivitiesLog: z
          .boolean()
          .default(true)
          .meta({ description: 'Is activities log active (for rooms only)' })
          .exactOptional(),
        inheritPermissions: z
          .boolean()
          .meta({
            description:
              'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
          })
          .exactOptional(),
        newGroupMemberAcceptance: z
          .enum(['autoallow', 'pending'])
          .default('autoallow')
          .meta({
            description:
              'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
          })
          .exactOptional(),
        recycleBinRetentionPeriod: z
          .int32()
          .min(0)
          .max(9999)
          .meta({ description: 'Retention period for deleted nodes in days' })
          .exactOptional(),
        takeOverPermissions: z
          .boolean()
          .meta({ description: 'Take over existing permissions' })
          .exactOptional(),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdEncrypt: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        dataRoomRescueKey: UserKeyPairContainerSchema.exactOptional(),
        isEncrypted: z.boolean().meta({ description: 'Encryption state' }),
        useDataSpaceRescueKey: z
          .boolean()
          .meta({
            description: 'Use system emergency password (rescue key) for files in this room',
          })
          .exactOptional(),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdEvents: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        sort: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        date_start: z.string().exactOptional(),
        date_end: z.string().exactOptional(),
        type: z.int32().exactOptional(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        status: z.int32().exactOptional(),
      }),
    )
    .output(LogEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdGroups: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(RoomGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdGroups: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        items: z
          .array(RoomGroupsAddBatchRequestItemSchema)
          .meta({ description: 'List of room-group mappings' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesRoomsRoomIdGroups: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'List of group IDs' }),
          )
          .meta({ description: 'List of group IDs' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdGuestUsers: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        roomGuestInvitations: z
          .array(RoomGuestUserInvitationSchema)
          .meta({ description: 'List of room-user mappings' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdKeypair: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        version: z.string().exactOptional(),
      }),
    )
    .output(UserKeyPairContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesRoomsRoomIdKeypair: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        privateKeyContainer: PrivateKeyContainerSchema,
        publicKeyContainer: PublicKeyContainerSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesRoomsRoomIdKeypair: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        version: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdKeypairs: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(UserKeyPairContainerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesRoomsRoomIdKeypairs: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        previousPrivateKey: PrivateKeyContainerSchema,
        privateKeyContainer: PrivateKeyContainerSchema,
        publicKeyContainer: PublicKeyContainerSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdPolicies: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(RoomPoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdPolicies: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        defaultExpirationPeriod: z
          .int32()
          .meta({
            description:
              'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdS3Tags: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(S3TagListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesRoomsRoomIdS3Tags: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'List of S3 tag IDs' }),
          )
          .meta({ description: 'List of S3 tag IDs' }),
      }),
    )
    .output(S3TagListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdUsers: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(RoomUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdUsers: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        items: z
          .array(RoomUsersAddBatchRequestItemSchema)
          .meta({ description: 'List of room-user mappings' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesRoomsRoomIdUsers: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'List of user IDs' }),
          )
          .meta({ description: 'List of user IDs' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdWebhooks: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(RoomWebhookListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdWebhooks: t.procedure
    .input(
      z.object({
        room_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        items: z
          .array(RoomWebhookAssignmentSchema)
          .meta({
            description: 'Assign a webhook to a room to use it for node actions within the room ',
          }),
      }),
    )
    .output(RoomWebhookListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesSearch: t.procedure
    .input(
      z.object({
        search_string: z.string(),
        depth_level: z.int32().exactOptional(),
        parent_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(NodeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesZip: t.procedure
    .input(ZipDownloadRequestSchema)
    .output(DownloadTokenGenerateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesZipDownload: t.procedure.input(ZipDownloadRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4NodesNodeId: t.procedure
    .input(
      z.object({
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(NodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesNodeId: t.procedure
    .input(
      z.object({
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesNodeIdComments: t.procedure
    .input(
      z.object({
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        hide_deleted: z.boolean().exactOptional(),
      }),
    )
    .output(CommentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesNodeIdComments: t.procedure
    .input(
      z.object({
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        text: z.string().meta({ description: 'Comment text' }),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesNodeIdCopyTo: t.procedure
    .input(
      z.object({
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        items: z
          .array(CopyNodeSchema)
          .meta({ description: 'List of nodes to be copied' })
          .exactOptional(),
        keepShareLinks: z
          .boolean()
          .default(false)
          .meta({ description: 'Preserve Download Share Links and point them to the new node.' })
          .exactOptional(),
        nodeIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Node IDs\n\nPlease use `items` instead.', deprecated: true }),
          )
          .meta({
            description:
              '&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.',
            deprecated: true,
          })
          .exactOptional(),
        resolutionStrategy: z
          .enum(['autorename', 'overwrite', 'fail'])
          .default('autorename')
          .meta({
            description:
              'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
          })
          .exactOptional(),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesNodeIdDeletedNodes: t.procedure
    .input(
      z.object({
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(DeletedNodeSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesNodeIdDeletedNodes: t.procedure
    .input(
      z.object({
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesNodeIdDeletedNodesVersions: t.procedure
    .input(
      z.object({
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        type: z.string(),
        name: z.string(),
        sort: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(DeletedNodeVersionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesNodeIdFavorite: t.procedure
    .input(
      z.object({
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesNodeIdFavorite: t.procedure
    .input(
      z.object({
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesNodeIdMoveTo: t.procedure
    .input(
      z.object({
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        items: z
          .array(MoveNodeSchema)
          .meta({ description: 'List of nodes to be moved' })
          .exactOptional(),
        keepShareLinks: z
          .boolean()
          .default(false)
          .meta({ description: 'Preserve Download Share Links and point them to the new node.' })
          .exactOptional(),
        nodeIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Node IDs\n\nPlease use `items` instead.', deprecated: true }),
          )
          .meta({
            description:
              '&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.',
            deprecated: true,
          })
          .exactOptional(),
        resolutionStrategy: z
          .enum(['autorename', 'overwrite', 'fail'])
          .default('autorename')
          .meta({
            description:
              'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
          })
          .exactOptional(),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesNodeIdParents: t.procedure
    .input(
      z.object({
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(NodeParentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningCustomers: t.procedure
    .input(
      z.object({
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        include_attributes: z.boolean().exactOptional(),
      }),
    )
    .output(CustomerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ProvisioningCustomers: t.procedure
    .input(NewCustomerRequestSchema)
    .output(NewCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningCustomersCustomerId: t.procedure
    .input(
      z.object({
        customer_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_attributes: z.boolean().exactOptional(),
      }),
    )
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4ProvisioningCustomersCustomerId: t.procedure
    .input(
      z.object({
        customer_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        companyName: z.string().meta({ description: 'Company name' }).exactOptional(),
        customerContractType: z
          .enum(['demo', 'free', 'pay'])
          .meta({ description: 'Customer type' }),
        isLocked: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
          })
          .exactOptional(),
        lockStatus: z
          .boolean()
          .default(false)
          .meta({
            description:
              '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
            deprecated: true,
          })
          .exactOptional(),
        providerCustomerId: z
          .string()
          .meta({ description: 'Provider customer ID' })
          .exactOptional(),
        quotaMax: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
          })
          .exactOptional(),
        userMax: z.int32().meta({ description: 'Maximal number of users' }).exactOptional(),
        webhooksMax: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '&#128640; Since v4.19.0\n\nMaximal number of webhooks' })
          .exactOptional(),
      }),
    )
    .output(UpdateCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4ProvisioningCustomersCustomerId: t.procedure
    .input(
      z.object({
        customer_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningCustomersCustomerIdCustomerAttributes: t.procedure
    .input(
      z.object({
        customer_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(AttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4ProvisioningCustomersCustomerIdCustomerAttributes: t.procedure
    .input(
      z.object({
        customer_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        items: z.array(KeyValueEntrySchema).meta({ description: 'List of customer attributes' }),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ProvisioningCustomersCustomerIdCustomerAttributes: t.procedure
    .input(
      z.object({
        customer_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        items: z.array(KeyValueEntrySchema).meta({ description: 'List of customer attributes' }),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4ProvisioningCustomersCustomerIdCustomerAttributesKey: t.procedure
    .input(
      z.object({
        customer_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        key: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningCustomersCustomerIdUsers: t.procedure
    .input(
      z.object({
        customer_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        include_attributes: z.boolean().exactOptional(),
        include_roles: z.boolean().exactOptional(),
        include_manageable_rooms: z.boolean().exactOptional(),
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningWebhooks: t.procedure
    .input(
      z.object({
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(WebhookListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ProvisioningWebhooks: t.procedure
    .input(CreateWebhookRequestSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningWebhooksEventTypes: t.procedure.output(EventTypeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ProvisioningWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4ProvisioningWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        eventTypeNames: z
          .array(z.string().meta({ description: 'List of names of event types' }))
          .meta({ description: 'List of names of event types' })
          .exactOptional(),
        isEnabled: z.boolean().meta({ description: 'Is enabled' }).exactOptional(),
        name: z.string().meta({ description: 'Name' }).exactOptional(),
        secret: z
          .string()
          .meta({ description: 'Secret; used for event message signatures' })
          .exactOptional(),
        triggerExampleEvent: z
          .boolean()
          .meta({ description: 'If set to true, an example event is being created' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'URL (must begin with the `HTTPS` scheme)' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4ProvisioningWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ProvisioningWebhooksWebhookIdResetLifetime: t.procedure
    .input(
      z.object({
        webhook_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSharesDownloadsAccessKey: t.procedure
    .input(z.object({ access_key: z.string() }))
    .output(PublicDownloadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PublicSharesDownloadsAccessKey: t.procedure
    .input(
      z.object({
        access_key: z.string(),
        password: z
          .string()
          .meta({ description: 'Password (only for password-protected shares)' })
          .exactOptional(),
      }),
    )
    .output(PublicDownloadTokenGenerateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV4PublicSharesDownloadsAccessKey: t.procedure
    .input(z.object({ access_key: z.string(), password: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSharesDownloadsAccessKeyToken: t.procedure
    .input(
      z.object({
        access_key: z.string(),
        token: z.string(),
        generic_mimetype: z.boolean().exactOptional(),
        inline: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV4PublicSharesDownloadsAccessKeyToken: t.procedure
    .input(
      z.object({
        access_key: z.string(),
        token: z.string(),
        generic_mimetype: z.boolean().exactOptional(),
        inline: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSharesUploadsAccessKey: t.procedure
    .input(z.object({ access_key: z.string() }))
    .output(PublicUploadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PublicSharesUploadsAccessKey: t.procedure
    .input(
      z.object({
        access_key: z.string(),
        directS3Upload: z
          .boolean()
          .default(false)
          .meta({ description: '&#128640; Since v4.15.0\n\nUpload direct to S3' })
          .exactOptional(),
        name: z.string().meta({ description: 'File name' }),
        password: z.string().meta({ description: 'Password' }).exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'File size in byte' })
          .exactOptional(),
        timestampCreation: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
          })
          .exactOptional(),
        timestampModification: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
          })
          .exactOptional(),
      }),
    )
    .output(CreateShareUploadChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSharesUploadsAccessKeyUploadId: t.procedure
    .input(z.object({ access_key: z.string(), upload_id: z.string() }))
    .output(S3ShareUploadStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4PublicSharesUploadsAccessKeyUploadId: t.procedure
    .input(
      z.object({
        access_key: z.string(),
        upload_id: z.string(),
        items: z
          .array(UserFileKeySchema)
          .meta({ description: 'List of user file keys' })
          .exactOptional(),
      }),
    )
    .output(PublicUploadedFileDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PublicSharesUploadsAccessKeyUploadId: t.procedure
    .input(z.object({ access_key: z.string(), upload_id: z.string() }))
    .output(ChunkUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4PublicSharesUploadsAccessKeyUploadId: t.procedure
    .input(z.object({ access_key: z.string(), upload_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4PublicSharesUploadsAccessKeyUploadIdS3: t.procedure
    .input(
      z.object({
        access_key: z.string(),
        upload_id: z.string(),
        parts: z
          .array(S3FileUploadPartSchema)
          .meta({ description: 'List of S3 file upload parts' }),
        userFileKeyList: z
          .array(UserFileKeySchema)
          .meta({ description: 'List of user file keys' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PublicSharesUploadsAccessKeyUploadIdS3Urls: t.procedure
    .input(
      z.object({
        access_key: z.string(),
        upload_id: z.string(),
        firstPartNumber: z
          .int32()
          .meta({
            description:
              'First part number of a range of requested presigned URLs (for S3 it is: `1`)',
          }),
        lastPartNumber: z
          .int32()
          .meta({ description: 'Last part number of a range of requested presigned URLs' }),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              '`Content-Length` header size for each presigned URL (in bytes)\n\n*MUST* be >= 5 MB except the last part.',
          }),
      }),
    )
    .output(PresignedUrlListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSoftwareThirdPartyDependencies: t.procedure
    .output(z.array(ThirdPartyDependenciesDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSoftwareVersion: t.procedure.output(SoftwareVersionDataSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4PublicSystemInfo: t.procedure
    .input(z.object({ is_enabled: z.boolean().exactOptional() }))
    .output(SystemInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSystemInfoAuthAd: t.procedure
    .input(z.object({ is_global_available: z.boolean().exactOptional() }))
    .output(ActiveDirectoryAuthInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSystemInfoAuthOpenid: t.procedure
    .input(z.object({ is_global_available: z.boolean().exactOptional() }))
    .output(OpenIdAuthInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicTime: t.procedure.output(SdsServerTimeSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ResourcesUserNotificationsScopes: t.procedure
    .output(NotificationScopeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ResourcesUsersUserIdAvatarUuid: t.procedure
    .input(
      z.object({
        uuid: z.string(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AvatarSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Roles: t.procedure.output(RoleListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4RolesRoleIdGroups: t.procedure
    .input(
      z.object({
        role_id: z.int32(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(RoleGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4RolesRoleIdGroups: t.procedure
    .input(
      z.object({
        role_id: z.int32(),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'List of group IDs' }),
          )
          .meta({ description: 'List of group IDs' }),
      }),
    )
    .output(RoleGroupListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4RolesRoleIdGroups: t.procedure
    .input(
      z.object({
        role_id: z.int32(),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'List of group IDs' }),
          )
          .meta({ description: 'List of group IDs' }),
      }),
    )
    .output(RoleGroupListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4RolesRoleIdUsers: t.procedure
    .input(
      z.object({
        role_id: z.int32(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(RoleUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4RolesRoleIdUsers: t.procedure
    .input(
      z.object({
        role_id: z.int32(),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'List of user IDs' }),
          )
          .meta({ description: 'List of user IDs' }),
      }),
    )
    .output(RoleUserListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4RolesRoleIdUsers: t.procedure
    .input(
      z.object({
        role_id: z.int32(),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'List of user IDs' }),
          )
          .meta({ description: 'List of user IDs' }),
      }),
    )
    .output(RoleUserListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Settings: t.procedure.output(CustomerSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4Settings: t.procedure
    .input(CustomerSettingsRequestSchema)
    .output(CustomerSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SettingsKeypair: t.procedure
    .input(z.object({ version: z.string().exactOptional() }))
    .output(UserKeyPairContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SettingsKeypair: t.procedure.input(UserKeyPairContainerSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV4SettingsKeypair: t.procedure
    .input(z.object({ version: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SettingsKeypairs: t.procedure.output(z.array(UserKeyPairContainerSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4SettingsKeypairs: t.procedure.input(CreateKeyPairRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SettingsNotificationsChannels: t.procedure
    .output(NotificationChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SettingsNotificationsChannels: t.procedure
    .input(NotificationChannelActivationRequestSchema)
    .output(NotificationChannelListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SettingsWebhooks: t.procedure
    .input(
      z.object({
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(WebhookListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SettingsWebhooks: t.procedure
    .input(CreateWebhookRequestSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SettingsWebhooksEventTypes: t.procedure.output(EventTypeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SettingsWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SettingsWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        eventTypeNames: z
          .array(z.string().meta({ description: 'List of names of event types' }))
          .meta({ description: 'List of names of event types' })
          .exactOptional(),
        isEnabled: z.boolean().meta({ description: 'Is enabled' }).exactOptional(),
        name: z.string().meta({ description: 'Name' }).exactOptional(),
        secret: z
          .string()
          .meta({ description: 'Secret; used for event message signatures' })
          .exactOptional(),
        triggerExampleEvent: z
          .boolean()
          .meta({ description: 'If set to true, an example event is being created' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'URL (must begin with the `HTTPS` scheme)' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SettingsWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SettingsWebhooksWebhookIdResetLifetime: t.procedure
    .input(
      z.object({
        webhook_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SharesDownloads: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(DownloadShareListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SharesDownloads: t.procedure.input(UpdateDownloadSharesBulkRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4SharesDownloads: t.procedure
    .input(CreateDownloadShareRequestSchema)
    .output(DownloadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SharesDownloads: t.procedure.input(DeleteDownloadSharesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SharesDownloadsShareId: t.procedure
    .input(
      z.object({
        share_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(DownloadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SharesDownloadsShareId: t.procedure
    .input(
      z.object({
        share_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        defaultCountry: z
          .string()
          .meta({ description: 'Country shorthand symbol (cf. ISO 3166-2)' })
          .exactOptional(),
        expiration: ObjectExpirationSchema.exactOptional(),
        internalNotes: z
          .string()
          .meta({ description: '&#128640; Since v4.11.0\n\nInternal notes' })
          .exactOptional(),
        maxDownloads: z.int32().meta({ description: 'Max allowed downloads' }).exactOptional(),
        name: z.string().meta({ description: 'Alias name' }).exactOptional(),
        notes: z.string().meta({ description: 'User notes' }).exactOptional(),
        notifyCreator: z
          .boolean()
          .meta({
            description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
            deprecated: true,
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Access password, not allowed for encrypted shares' })
          .exactOptional(),
        receiverLanguage: z
          .string()
          .meta({ description: 'Language tag for messages to receiver' })
          .exactOptional(),
        resetMaxDownloads: z
          .boolean()
          .meta({ description: "Set 'true' to reset 'maxDownloads' for Download Share." })
          .exactOptional(),
        resetPassword: z
          .boolean()
          .meta({ description: "Set 'true' to reset 'password' for Download Share." })
          .exactOptional(),
        showCreatorName: z
          .boolean()
          .meta({ description: 'Show creator first and last name.' })
          .exactOptional(),
        showCreatorUsername: z
          .boolean()
          .meta({ description: 'Show creator email address.' })
          .exactOptional(),
        textMessageRecipients: z
          .array(
            z.string().meta({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }),
          )
          .meta({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' })
          .exactOptional(),
      }),
    )
    .output(DownloadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SharesDownloadsShareId: t.procedure
    .input(
      z.object({
        share_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SharesDownloadsShareIdEmail: t.procedure
    .input(
      z.object({
        share_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.string().meta({ description: 'Notification email content' }),
        receiverLanguage: z
          .string()
          .meta({ description: 'Language tag for messages to receiver' })
          .exactOptional(),
        recipients: z
          .array(z.string().meta({ description: 'List of recipient email addresses' }))
          .meta({ description: 'List of recipient email addresses' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SharesDownloadsShareIdQr: t.procedure
    .input(
      z.object({
        share_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(DownloadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SharesUploads: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(UploadShareListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SharesUploads: t.procedure.input(UpdateUploadSharesBulkRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4SharesUploads: t.procedure
    .input(CreateUploadShareRequestSchema)
    .output(UploadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SharesUploads: t.procedure.input(DeleteUploadSharesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SharesUploadsShareId: t.procedure
    .input(
      z.object({
        share_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UploadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SharesUploadsShareId: t.procedure
    .input(
      z.object({
        share_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        defaultCountry: z
          .string()
          .meta({ description: 'Country shorthand symbol (cf. ISO 3166-2)' })
          .exactOptional(),
        expiration: ObjectExpirationSchema.exactOptional(),
        filesExpiryPeriod: z
          .int32()
          .meta({ description: 'Number of days after which uploaded files expire' })
          .exactOptional(),
        internalNotes: z
          .string()
          .meta({ description: '&#128640; Since v4.11.0\n\nInternal notes' })
          .exactOptional(),
        maxSize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Maximal total size of uploaded files (in bytes)' })
          .exactOptional(),
        maxSlots: z
          .int32()
          .meta({ description: 'Maximal amount of files to upload' })
          .exactOptional(),
        name: z.string().meta({ description: 'Alias name' }).exactOptional(),
        notes: z.string().meta({ description: 'User notes' }).exactOptional(),
        notifyCreator: z
          .boolean()
          .meta({
            description: '&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.',
            deprecated: true,
          })
          .exactOptional(),
        password: z.string().meta({ description: 'Password' }).exactOptional(),
        receiverLanguage: z
          .string()
          .meta({ description: 'Language tag for messages to receiver' })
          .exactOptional(),
        resetFilesExpiryPeriod: z
          .boolean()
          .meta({ description: "Set 'true' to reset 'filesExpiryPeriod' for Upload Share" })
          .exactOptional(),
        resetMaxSize: z
          .boolean()
          .meta({ description: "Set 'true' to reset 'maxSize' for Upload Share" })
          .exactOptional(),
        resetMaxSlots: z
          .boolean()
          .meta({ description: "Set 'true' to reset 'maxSlots' for Upload Share" })
          .exactOptional(),
        resetPassword: z
          .boolean()
          .meta({ description: "Set 'true' to reset 'password' for Upload Share." })
          .exactOptional(),
        showCreatorName: z
          .boolean()
          .meta({ description: 'Show creator first and last name.' })
          .exactOptional(),
        showCreatorUsername: z
          .boolean()
          .meta({ description: 'Show creator email address.' })
          .exactOptional(),
        showUploadedFiles: z
          .boolean()
          .meta({ description: 'Allow display of already uploaded files' })
          .exactOptional(),
        textMessageRecipients: z
          .array(
            z.string().meta({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' }),
          )
          .meta({ description: 'List of recipient FQTNs\n\nE.123 / E.164 Format' })
          .exactOptional(),
      }),
    )
    .output(UploadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SharesUploadsShareId: t.procedure
    .input(
      z.object({
        share_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SharesUploadsShareIdEmail: t.procedure
    .input(
      z.object({
        share_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.string().meta({ description: 'Notification email content' }),
        receiverLanguage: z
          .string()
          .meta({ description: 'Language tag for messages to receiver' })
          .exactOptional(),
        recipients: z
          .array(z.string().meta({ description: 'List of recipient email addresses' }))
          .meta({ description: 'List of recipient email addresses' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SharesUploadsShareIdQr: t.procedure
    .input(
      z.object({
        share_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UploadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SystemConfigActionsTestAd: t.procedure
    .input(TestActiveDirectoryConfigRequestSchema)
    .output(TestActiveDirectoryConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SystemConfigActionsTestRadius: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SystemConfigAuthAds: t.procedure.output(ActiveDirectoryConfigListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4SystemConfigAuthAds: t.procedure
    .input(CreateActiveDirectoryConfigRequestSchema)
    .output(ActiveDirectoryConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigAuthAdsAdId: t.procedure
    .input(z.object({ ad_id: z.int32() }))
    .output(ActiveDirectoryConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SystemConfigAuthAdsAdId: t.procedure
    .input(
      z.object({
        ad_id: z.int32(),
        adExportGroup: z
          .string()
          .meta({
            description:
              'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
          })
          .exactOptional(),
        alias: z
          .string()
          .meta({ description: 'Unique name for an Active Directory configuration' })
          .exactOptional(),
        createHomeFolder: z
          .boolean()
          .default(false)
          .meta({
            description:
              "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
          })
          .exactOptional(),
        homeFolderParent: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
          })
          .exactOptional(),
        ldapUsersDomain: z
          .string()
          .meta({
            description: 'Search scope of Active Directory; only users below this node can log on.',
          })
          .exactOptional(),
        sdsImportGroup: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
          })
          .exactOptional(),
        serverAdminName: z
          .string()
          .meta({
            description: 'Distinguished Name (DN) of Active Directory administrative account',
          })
          .exactOptional(),
        serverAdminPassword: z
          .string()
          .meta({ description: 'Password of Active Directory administrative account' })
          .exactOptional(),
        serverIp: z
          .string()
          .meta({ description: 'IPv4 or IPv6 address or host name' })
          .exactOptional(),
        serverPort: z.int32().meta({ description: 'Port' }).exactOptional(),
        sslFingerPrint: z
          .string()
          .meta({
            description:
              'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
          })
          .exactOptional(),
        useLdaps: z
          .boolean()
          .meta({ description: 'Determines whether LDAPS should be used instead of plain LDAP.' })
          .exactOptional(),
        userFilter: z
          .string()
          .meta({ description: 'Name of Active Directory attribute that is used as login name.' })
          .exactOptional(),
        userImport: z
          .boolean()
          .meta({
            description:
              'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
          })
          .exactOptional(),
      }),
    )
    .output(ActiveDirectoryConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SystemConfigAuthAdsAdId: t.procedure
    .input(z.object({ ad_id: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigAuthOpenidIdps: t.procedure.output(z.array(OpenIdIdpConfigSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4SystemConfigAuthOpenidIdps: t.procedure
    .input(CreateOpenIdIdpConfigRequestSchema)
    .output(OpenIdIdpConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigAuthOpenidIdpsIdpId: t.procedure
    .input(z.object({ idp_id: z.int32() }))
    .output(OpenIdIdpConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SystemConfigAuthOpenidIdpsIdpId: t.procedure
    .input(
      z.object({
        idp_id: z.int32(),
        authorizationEndPointUrl: z
          .string()
          .meta({ description: 'URL of the authorization endpoint' })
          .exactOptional(),
        clientId: z.string().meta({ description: 'ID of the OpenID client' }).exactOptional(),
        clientSecret: z
          .string()
          .meta({ description: 'Secret, which client uses at authentication.' })
          .exactOptional(),
        fallbackMappingClaim: z
          .string()
          .meta({ description: 'Name of the claim which is used for the user mapping fallback.' })
          .exactOptional(),
        flow: z
          .enum(['authorization_code', 'hybrid'])
          .meta({ description: '&#128640; Since v4.11.0\n\nFlow, which is used at authentication' })
          .exactOptional(),
        issuer: z
          .string()
          .meta({
            description: 'Issuer identifier of the IDP\n\nThe value is a case sensitive URL.',
          })
          .exactOptional(),
        jwksEndPointUrl: z
          .string()
          .meta({ description: 'URL of the JWKS endpoint' })
          .exactOptional(),
        mappingClaim: z
          .string()
          .meta({ description: 'Name of the claim which is used for the user mapping.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the IDP' }).exactOptional(),
        pkceChallengeMethod: z
          .string()
          .meta({
            description:
              'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
          })
          .exactOptional(),
        pkceEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
          })
          .exactOptional(),
        redirectUris: z
          .array(
            z
              .string()
              .meta({ description: 'URIs, to which a user is redirected after authorization.' }),
          )
          .meta({ description: 'URIs, to which a user is redirected after authorization.' })
          .exactOptional(),
        resetFallbackMappingClaim: z
          .boolean()
          .meta({ description: 'Set `true` to reset `fallbackMappingClaim`.' })
          .exactOptional(),
        scopes: z
          .array(
            z
              .string()
              .meta({
                description:
                  'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
              }),
          )
          .meta({
            description:
              'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
          })
          .exactOptional(),
        tokenEndPointUrl: z
          .string()
          .meta({ description: 'URL of the token endpoint' })
          .exactOptional(),
        userImportEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
          })
          .exactOptional(),
        userImportGroup: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
          })
          .exactOptional(),
        userInfoEndPointUrl: z
          .string()
          .meta({ description: 'URL of the user info endpoint' })
          .exactOptional(),
        userInfoSource: z
          .enum(['user_info_endpoint', 'id_token'])
          .meta({
            description:
              '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
          })
          .exactOptional(),
        userManagementUrl: z
          .string()
          .meta({ description: 'URL of the user management UI.\n\nUse empty string to remove.' })
          .exactOptional(),
        userUpdateEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
          })
          .exactOptional(),
      }),
    )
    .output(OpenIdIdpConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SystemConfigAuthOpenidIdpsIdpId: t.procedure
    .input(z.object({ idp_id: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigAuthRadius: t.procedure.output(RadiusConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigAuthRadius: t.procedure
    .input(RadiusConfigUpdateRequestSchema)
    .output(RadiusConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SystemConfigAuthRadius: t.procedure
    .input(RadiusConfigCreateRequestSchema)
    .output(RadiusConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SystemConfigAuthRadius: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SystemConfigOauthClients: t.procedure
    .input(z.object({ filter: z.string().exactOptional(), sort: z.string().exactOptional() }))
    .output(z.array(OAuthClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SystemConfigOauthClients: t.procedure
    .input(CreateOAuthClientRequestSchema)
    .output(OAuthClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigOauthClientsClientId: t.procedure
    .input(z.object({ client_id: z.string() }))
    .output(OAuthClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SystemConfigOauthClientsClientId: t.procedure
    .input(
      z.object({
        client_id: z.string(),
        accessTokenValidity: z
          .int32()
          .meta({ description: 'Validity of the access token in seconds.' })
          .exactOptional(),
        approvalValidity: z
          .int32()
          .meta({
            description: '&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.',
          })
          .exactOptional(),
        clientName: z
          .string()
          .meta({
            description: 'Name, which is shown at the client configuration and authorization.',
          })
          .exactOptional(),
        clientSecret: z
          .string()
          .meta({ description: 'Secret, which client uses at authentication.' })
          .exactOptional(),
        clientType: z
          .enum(['confidential', 'public'])
          .meta({ description: 'Determines whether client is a confidential or public client.' })
          .exactOptional(),
        grantTypes: z
          .union([
            z.literal('authorization_code'),
            z.literal('client_credentials'),
            z.literal('implicit'),
            z.literal('password'),
            z.literal('refresh_token'),
          ])
          .meta({
            description:
              'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
          }),
        isEnabled: z
          .boolean()
          .meta({ description: 'Determines whether client is enabled.' })
          .exactOptional(),
        redirectUris: z
          .array(
            z
              .string()
              .meta({ description: 'URIs, to which a user is redirected after authorization.' }),
          )
          .meta({ description: 'URIs, to which a user is redirected after authorization.' })
          .exactOptional(),
        refreshTokenValidity: z
          .int32()
          .meta({ description: 'Validity of the refresh token in seconds.' })
          .exactOptional(),
      }),
    )
    .output(OAuthClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SystemConfigOauthClientsClientId: t.procedure
    .input(z.object({ client_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigPoliciesClassifications: t.procedure
    .output(ClassificationPoliciesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SystemConfigPoliciesClassifications: t.procedure
    .input(UpdateClassificationPoliciesConfigSchema)
    .output(ClassificationPoliciesConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigPoliciesGuestUsers: t.procedure
    .output(GuestUsersPoliciesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SystemConfigPoliciesGuestUsers: t.procedure
    .input(UpdateGuestUsersPoliciesConfigSchema)
    .output(GuestUsersPoliciesConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigPoliciesMfa: t.procedure.output(MfaPoliciesConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigPoliciesMfa: t.procedure
    .input(UpdateMfaPoliciesConfigSchema)
    .output(MfaPoliciesConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigPoliciesPasswords: t.procedure.output(PasswordPoliciesConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigPoliciesPasswords: t.procedure
    .input(UpdatePasswordPoliciesConfigSchema)
    .output(PasswordPoliciesConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SystemConfigPoliciesPasswordsEnforceChange: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4SystemConfigPoliciesPasswordsPasswordType: t.procedure
    .input(z.object({ password_type: z.enum(['login', 'encryption', 'shares']) }))
    .output(PasswordPoliciesConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigSettingsAuth: t.procedure.output(AuthConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigSettingsAuth: t.procedure
    .input(AuthConfigSchema)
    .output(AuthConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigSettingsDefaults: t.procedure.output(SystemDefaultsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigSettingsDefaults: t.procedure
    .input(UpdateSystemDefaultsSchema)
    .output(SystemDefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigSettingsEventlog: t.procedure.output(EventlogConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigSettingsEventlog: t.procedure
    .input(UpdateEventlogConfigSchema)
    .output(EventlogConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigSettingsGeneral: t.procedure.output(GeneralSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigSettingsGeneral: t.procedure
    .input(UpdateGeneralSettingsSchema)
    .output(GeneralSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigSettingsInfrastructure: t.procedure
    .output(InfrastructurePropertiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigSettingsSyslog: t.procedure.output(SyslogConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigSettingsSyslog: t.procedure
    .input(UpdateSyslogConfigSchema)
    .output(SyslogConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigStorageS3: t.procedure.output(S3ConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4SystemConfigStorageS3: t.procedure
    .input(S3ConfigUpdateRequestSchema)
    .output(S3ConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SystemConfigStorageS3: t.procedure
    .input(S3ConfigCreateRequestSchema)
    .output(S3ConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigStorageS3Tags: t.procedure.output(S3TagListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4SystemConfigStorageS3Tags: t.procedure
    .input(S3TagCreateRequestSchema)
    .output(S3TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigStorageS3TagsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(S3TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SystemConfigStorageS3TagsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UploadsToken: t.procedure
    .input(
      z.object({
        token: z.string(),
        fileKey: FileKeySchema.exactOptional(),
        fileName: z.string().meta({ description: 'New file name to store with' }).exactOptional(),
        keepShareLinks: z
          .boolean()
          .default(false)
          .meta({ description: 'Preserve Download Share Links and point them to the new node.' })
          .exactOptional(),
        resolutionStrategy: z
          .enum(['autorename', 'overwrite', 'fail'])
          .default('autorename')
          .meta({
            description:
              'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
          })
          .exactOptional(),
        userFileKeyList: UserFileKeyListSchema.exactOptional(),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UploadsToken: t.procedure
    .input(z.object({ token: z.string() }))
    .output(ChunkUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UploadsToken: t.procedure.input(z.object({ token: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserAccount: t.procedure
    .input(z.object({ more_info: z.boolean().exactOptional() }))
    .output(UserAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UserAccount: t.procedure
    .input(UpdateUserAccountRequestSchema)
    .output(UserAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserAccountAvatar: t.procedure.output(AvatarSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4UserAccountAvatar: t.procedure.output(AvatarSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV4UserAccountAvatar: t.procedure.output(AvatarSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserAccountCustomer: t.procedure.output(CustomerDataSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4UserAccountCustomer: t.procedure
    .input(EnableCustomerEncryptionRequestSchema)
    .output(CustomerDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserAccountCustomerKeypair: t.procedure.output(UserKeyPairContainerSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserAccountKeypair: t.procedure
    .input(z.object({ version: z.string().exactOptional() }))
    .output(UserKeyPairContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UserAccountKeypair: t.procedure.input(UserKeyPairContainerSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV4UserAccountKeypair: t.procedure
    .input(z.object({ version: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserAccountKeypairs: t.procedure.output(z.array(UserKeyPairContainerSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4UserAccountKeypairs: t.procedure.input(CreateKeyPairRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserAccountMfa: t.procedure.output(UserMfaStatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV4UserAccountMfa: t.procedure
    .input(z.object({ emergency_code: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserAccountMfaTotp: t.procedure.output(TotpSetupResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4UserAccountMfaTotp: t.procedure.input(MfaTotpConfirmationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV4UserAccountMfaTotpId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        valid_otp: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UserAccountPassword: t.procedure.input(ChangeUserPasswordRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4UserLogout: t.procedure
    .input(z.object({ everywhere: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserNotificationsConfig: t.procedure.output(NotificationConfigListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4UserNotificationsConfigId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        channelIds: z
          .array(
            z
              .int32()
              .meta({
                description:
                  'List of notification channel IDs.\n\nLeave empty to disable notifications.',
              }),
          )
          .meta({
            description:
              'List of notification channel IDs.\n\nLeave empty to disable notifications.',
          }),
      }),
    )
    .output(NotificationConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserOauthApprovals: t.procedure
    .input(z.object({ sort: z.string().exactOptional() }))
    .output(z.array(OAuthApprovalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserOauthApprovalsClientId: t.procedure
    .input(z.object({ client_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserOauthAuthorizations: t.procedure
    .input(z.object({ filter: z.string().exactOptional(), sort: z.string().exactOptional() }))
    .output(z.array(OAuthAuthorizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserOauthAuthorizationsClientId: t.procedure
    .input(z.object({ client_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserOauthAuthorizationsClientIdAuthorizationId: t.procedure
    .input(
      z.object({
        client_id: z.string(),
        authorization_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserPing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserProfileAttributes: t.procedure
    .input(
      z.object({
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(AttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UserProfileAttributes: t.procedure
    .input(ProfileAttributesRequestSchema)
    .output(ProfileAttributesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UserProfileAttributes: t.procedure
    .input(ProfileAttributesRequestSchema)
    .output(ProfileAttributesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserProfileAttributesKey: t.procedure
    .input(z.object({ key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserSubscriptionsDownloadShares: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(SubscribedDownloadShareListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UserSubscriptionsDownloadShares: t.procedure
    .input(UpdateSubscriptionsBulkRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UserSubscriptionsDownloadSharesShareId: t.procedure
    .input(
      z.object({
        share_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SubscribedDownloadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserSubscriptionsDownloadSharesShareId: t.procedure
    .input(
      z.object({
        share_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserSubscriptionsNodes: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(SubscribedNodeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UserSubscriptionsNodes: t.procedure
    .input(UpdateSubscriptionsBulkRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UserSubscriptionsNodesNodeId: t.procedure
    .input(
      z.object({
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SubscribedNodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserSubscriptionsNodesNodeId: t.procedure
    .input(
      z.object({
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserSubscriptionsUploadShares: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(SubscribedUploadShareListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UserSubscriptionsUploadShares: t.procedure
    .input(UpdateSubscriptionsBulkRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UserSubscriptionsUploadSharesShareId: t.procedure
    .input(
      z.object({
        share_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(SubscribedUploadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserSubscriptionsUploadSharesShareId: t.procedure
    .input(
      z.object({
        share_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Users: t.procedure
    .input(
      z.object({
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        include_attributes: z.boolean().exactOptional(),
        include_roles: z.boolean().exactOptional(),
        include_manageable_rooms: z.boolean().exactOptional(),
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4Users: t.procedure
    .input(CreateUserRequestSchema)
    .output(UserDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        effective_roles: z.boolean().exactOptional(),
      }),
    )
    .output(UserDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UsersUserId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        authData: UserAuthDataUpdateRequestSchema.exactOptional(),
        authMethods: z
          .array(UserAuthMethodSchema)
          .meta({
            description:
              '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
            deprecated: true,
          })
          .exactOptional(),
        email: z.string().meta({ description: 'Email ' }).exactOptional(),
        expiration: ObjectExpirationSchema.exactOptional(),
        firstName: z.string().meta({ description: 'User first name' }).exactOptional(),
        gender: z
          .string()
          .default('n')
          .meta({
            description:
              '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
            deprecated: true,
          })
          .exactOptional(),
        isLocked: z
          .boolean()
          .default(false)
          .meta({
            description:
              'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
          })
          .exactOptional(),
        lastName: z.string().meta({ description: 'User last name' }).exactOptional(),
        lockStatus: z
          .int32()
          .meta({
            description:
              '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
            deprecated: true,
          })
          .exactOptional(),
        mfaConfig: MfaConfigSchema.exactOptional(),
        phone: z.string().meta({ description: 'Phone number' }).exactOptional(),
        receiverLanguage: z.string().meta({ description: 'IETF language tag' }).exactOptional(),
        title: z
          .string()
          .meta({
            description: '&#128679; Deprecated since v4.18.0\n\nJob title',
            deprecated: true,
          })
          .exactOptional(),
        userName: z
          .string()
          .meta({ description: '&#128640; Since v4.13.0\n\nUsername' })
          .exactOptional(),
      }),
    )
    .output(UserDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UsersUserId: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdGroups: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(UserGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdLastAdminRooms: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(LastAdminUserRoomListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UsersUserIdMfaEmergencyCode: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(EmergencyMfaCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdRoles: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(RoleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdRooms: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(RoomTreeDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdUserAttributes: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(AttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UsersUserIdUserAttributes: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        items: z.array(KeyValueEntrySchema).meta({ description: 'List of key-value pairs' }),
      }),
    )
    .output(UserDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UsersUserIdUserAttributes: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        items: z.array(KeyValueEntrySchema).meta({ description: 'List of key-value pairs' }),
      }),
    )
    .output(UserDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UsersUserIdUserAttributesKey: t.procedure
    .input(
      z.object({
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        key: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

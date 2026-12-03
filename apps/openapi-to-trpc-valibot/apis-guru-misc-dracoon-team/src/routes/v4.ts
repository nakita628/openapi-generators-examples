import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        issuer: v.string(),
        redirect_uri: v.string(),
        language: v.string(),
        test: v.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4AuthOpenidLogin: t.procedure
    .input(v.object({ code: v.string(), id_token: v.optional(v.string()), state: v.string() }))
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
    .input(v.object({ token: v.string() }))
    .output(ResetPasswordTokenValidateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4AuthResetPasswordToken: t.procedure
    .input(
      v.object({ token: v.string(), password: v.pipe(v.string(), v.description('New password')) }),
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
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        uuid: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4DownloadsZipToken: t.procedure.input(v.object({ token: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4DownloadsToken: t.procedure
    .input(
      v.object({
        token: v.string(),
        generic_mimetype: v.optional(v.boolean()),
        inline: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV4DownloadsToken: t.procedure
    .input(
      v.object({
        token: v.string(),
        generic_mimetype: v.optional(v.boolean()),
        inline: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EventlogAuditsNodeInfo: t.procedure
    .input(
      v.partial(
        v.object({
          parent_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    )
    .output(AuditNodeInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EventlogAuditsNodes: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
    )
    .output(v.array(AuditNodeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EventlogEvents: t.procedure
    .input(
      v.partial(
        v.object({
          sort: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          date_start: v.string(),
          date_end: v.string(),
          type: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          user_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          status: v.picklist(['0', '2']),
          user_client: v.string(),
        }),
      ),
    )
    .output(LogEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EventlogOperations: t.procedure
    .input(v.partial(v.object({ is_deprecated: v.boolean() })))
    .output(LogOperationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Groups: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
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
      v.object({
        group_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4GroupsGroupId: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        expiration: v.optional(ObjectExpirationSchema),
        name: v.optional(v.pipe(v.string(), v.description('Group name'))),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4GroupsGroupId: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4GroupsGroupIdLastAdminRooms: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(LastAdminGroupRoomListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4GroupsGroupIdRoles: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(RoleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4GroupsGroupIdRooms: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filter: v.optional(v.string()),
      }),
    )
    .output(RoomTreeDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4GroupsGroupIdUsers: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filter: v.optional(v.string()),
      }),
    )
    .output(GroupUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4GroupsGroupIdUsers: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ids: v.pipe(
          v.array(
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
              v.description('List of user IDs'),
            ),
          ),
          v.description('List of user IDs'),
        ),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4GroupsGroupIdUsers: t.procedure
    .input(
      v.object({
        group_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ids: v.pipe(
          v.array(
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
              v.description('List of user IDs'),
            ),
          ),
          v.description('List of user IDs'),
        ),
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
      v.partial(
        v.object({
          depth_level: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          parent_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          room_manager: v.boolean(),
          filter: v.string(),
          sort: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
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
      v.object({
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        text: v.pipe(v.string(), v.description('Comment text')),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesCommentsCommentId: t.procedure
    .input(
      v.object({
        comment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
      v.object({
        deleted_node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
    .input(v.object({ upload_id: v.string() }))
    .output(S3FileUploadStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesFilesUploadsUploadId: t.procedure
    .input(
      v.object({
        upload_id: v.string(),
        fileKey: v.optional(FileKeySchema),
        fileName: v.optional(v.pipe(v.string(), v.description('New file name to store with'))),
        keepShareLinks: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Preserve Download Share Links and point them to the new node.'),
        ),
        resolutionStrategy: v.pipe(
          v.optional(v.picklist(['autorename', 'overwrite', 'fail']), 'autorename'),
          v.description(
            'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
          ),
        ),
        userFileKeyList: v.optional(UserFileKeyListSchema),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesFilesUploadsUploadId: t.procedure
    .input(v.object({ upload_id: v.string() }))
    .output(ChunkUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesFilesUploadsUploadId: t.procedure
    .input(v.object({ upload_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesFilesUploadsUploadIdS3: t.procedure
    .input(
      v.object({
        upload_id: v.string(),
        fileKey: v.optional(FileKeySchema),
        fileName: v.optional(v.pipe(v.string(), v.description('New file name to store with'))),
        keepShareLinks: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Preserve Download Share Links and point them to the new node.'),
        ),
        parts: v.pipe(
          v.array(S3FileUploadPartSchema),
          v.description('List of S3 file upload parts'),
        ),
        resolutionStrategy: v.pipe(
          v.optional(v.picklist(['autorename', 'overwrite', 'fail']), 'autorename'),
          v.description(
            'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesFilesUploadsUploadIdS3Urls: t.procedure
    .input(
      v.object({
        upload_id: v.string(),
        firstPartNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'First part number of a range of requested presigned URLs (for S3 it is: `1`)',
          ),
        ),
        lastPartNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Last part number of a range of requested presigned URLs'),
        ),
        size: v.pipe(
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
            '`Content-Length` header size for each presigned URL (in bytes)\n\n*MUST* be >= 5 MB except the last part.',
          ),
        ),
      }),
    )
    .output(PresignedUrlListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesFilesVersionsReferenceId: t.procedure
    .input(
      v.object({
        reference_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(FileVersionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesFilesFileId: t.procedure
    .input(
      v.object({
        file_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        classification: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential',
            ),
          ),
        ),
        expiration: v.optional(ObjectExpirationSchema),
        name: v.optional(v.pipe(v.string(), v.description('File name'))),
        notes: v.optional(
          v.pipe(v.string(), v.description('User notes\n\nUse empty string to remove.')),
        ),
        timestampCreation: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
            ),
          ),
        ),
        timestampModification: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
            ),
          ),
        ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesFilesFileIdDataRoomFileKey: t.procedure
    .input(
      v.object({
        file_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        version: v.optional(v.string()),
      }),
    )
    .output(FileKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesFilesFileIdDataSpaceFileKey: t.procedure
    .input(
      v.object({
        file_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        version: v.optional(v.string()),
      }),
    )
    .output(FileKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesFilesFileIdDownloads: t.procedure
    .input(
      v.object({
        file_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(DownloadTokenGenerateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesFilesFileIdUserFileKey: t.procedure
    .input(
      v.object({
        file_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        version: v.optional(v.string()),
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
      v.object({
        folder_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        classification: v.optional(
          v.pipe(
            v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
            v.description(
              '&#128640; Since v4.30.0\n\nClassification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Folder name'))),
        notes: v.optional(
          v.pipe(v.string(), v.description('User notes\n\nUse empty string to remove.')),
        ),
        timestampCreation: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
            ),
          ),
        ),
        timestampModification: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
            ),
          ),
        ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesMissingFileKeys: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          room_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          file_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          user_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          use_key: v.picklist([
            'room_rescue_key',
            'system_rescue_key',
            'previous_user_key',
            'previous_room_rescue_key',
            'previous_system_rescue_key',
          ]),
        }),
      ),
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
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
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
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name'))),
        notes: v.optional(
          v.pipe(v.string(), v.description('User notes\n\nUse empty string to remove.')),
        ),
        quota: v.optional(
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
            v.description('Quota in byte'),
          ),
        ),
        timestampCreation: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              '&#128640; Since v4.22.0\n\nTime the node was created on external file system',
            ),
          ),
        ),
        timestampModification: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system',
            ),
          ),
        ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdConfig: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        adminGroupIds: v.optional(
          v.pipe(
            v.array(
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
                  'List of group ids\n\nA room requires at least one admin (user or group)',
                ),
              ),
            ),
            v.description(
              'List of group ids\n\nA room requires at least one admin (user or group)',
            ),
          ),
        ),
        adminIds: v.optional(
          v.pipe(
            v.array(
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
                  'List of user ids\n\nA room requires at least one admin (user or group)',
                ),
              ),
            ),
            v.description('List of user ids\n\nA room requires at least one admin (user or group)'),
          ),
        ),
        classification: v.pipe(
          v.optional(v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]), 2),
          v.description(
            'Classification ID:\n\n* `1` - public\n\n* `2` - internal\n\n* `3` - confidential\n\n* `4` - strictly confidential\n\n\n\nProvided (or default) classification is taken from room\n\nwhen file gets uploaded without any classification.',
          ),
        ),
        hasActivitiesLog: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Is activities log active (for rooms only)'),
        ),
        inheritPermissions: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Inherit permissions from parent room\n\n(default: `false` if `parentId` is `0`; otherwise: `true`)',
            ),
          ),
        ),
        newGroupMemberAcceptance: v.pipe(
          v.optional(v.picklist(['autoallow', 'pending']), 'autoallow'),
          v.description(
            'Behaviour when new users are added to the group:\n\n* `autoallow`\n\n* `pending`\n\n\n\nOnly relevant if `adminGroupIds` has items.',
          ),
        ),
        recycleBinRetentionPeriod: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(9999),
            ),
            v.description('Retention period for deleted nodes in days'),
          ),
        ),
        takeOverPermissions: v.optional(
          v.pipe(v.boolean(), v.description('Take over existing permissions')),
        ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdEncrypt: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        dataRoomRescueKey: v.optional(UserKeyPairContainerSchema),
        isEncrypted: v.pipe(v.boolean(), v.description('Encryption state')),
        useDataSpaceRescueKey: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Use system emergency password (rescue key) for files in this room'),
          ),
        ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdEvents: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        sort: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        date_start: v.optional(v.string()),
        date_end: v.optional(v.string()),
        type: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        user_id: v.optional(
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
        ),
        status: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(LogEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdGroups: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(RoomGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdGroups: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        items: v.pipe(
          v.array(RoomGroupsAddBatchRequestItemSchema),
          v.description('List of room-group mappings'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesRoomsRoomIdGroups: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ids: v.pipe(
          v.array(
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
              v.description('List of group IDs'),
            ),
          ),
          v.description('List of group IDs'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdGuestUsers: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        roomGuestInvitations: v.pipe(
          v.array(RoomGuestUserInvitationSchema),
          v.description('List of room-user mappings'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdKeypair: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        version: v.optional(v.string()),
      }),
    )
    .output(UserKeyPairContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesRoomsRoomIdKeypair: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        privateKeyContainer: PrivateKeyContainerSchema,
        publicKeyContainer: PublicKeyContainerSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesRoomsRoomIdKeypair: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        version: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdKeypairs: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(UserKeyPairContainerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesRoomsRoomIdKeypairs: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(RoomPoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdPolicies: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        defaultExpirationPeriod: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Default policy room expiration period in seconds.\n\nAll files in a room will have their expiration date set to this period after their respective upload. \n\n0 means no default expiration policy is set.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdS3Tags: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(S3TagListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesRoomsRoomIdS3Tags: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ids: v.pipe(
          v.array(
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
              v.description('List of S3 tag IDs'),
            ),
          ),
          v.description('List of S3 tag IDs'),
        ),
      }),
    )
    .output(S3TagListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdUsers: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(RoomUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdUsers: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        items: v.pipe(
          v.array(RoomUsersAddBatchRequestItemSchema),
          v.description('List of room-user mappings'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesRoomsRoomIdUsers: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ids: v.pipe(
          v.array(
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
              v.description('List of user IDs'),
            ),
          ),
          v.description('List of user IDs'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesRoomsRoomIdWebhooks: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filter: v.optional(v.string()),
      }),
    )
    .output(RoomWebhookListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4NodesRoomsRoomIdWebhooks: t.procedure
    .input(
      v.object({
        room_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        items: v.pipe(
          v.array(RoomWebhookAssignmentSchema),
          v.description('Assign a webhook to a room to use it for node actions within the room '),
        ),
      }),
    )
    .output(RoomWebhookListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesSearch: t.procedure
    .input(
      v.object({
        search_string: v.string(),
        depth_level: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        parent_id: v.optional(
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
        ),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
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
      v.object({
        node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(NodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesNodeId: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesNodeIdComments: t.procedure
    .input(
      v.object({
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        hide_deleted: v.optional(v.boolean()),
      }),
    )
    .output(CommentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesNodeIdComments: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        text: v.pipe(v.string(), v.description('Comment text')),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesNodeIdCopyTo: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        items: v.optional(
          v.pipe(v.array(CopyNodeSchema), v.description('List of nodes to be copied')),
        ),
        keepShareLinks: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Preserve Download Share Links and point them to the new node.'),
        ),
        nodeIds: v.optional(
          v.pipe(
            v.array(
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
                v.description('Node IDs\n\nPlease use `items` instead.'),
                v.metadata({ deprecated: true }),
              ),
            ),
            v.description(
              '&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        resolutionStrategy: v.pipe(
          v.optional(v.picklist(['autorename', 'overwrite', 'fail']), 'autorename'),
          v.description(
            'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
          ),
        ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesNodeIdDeletedNodes: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(DeletedNodeSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesNodeIdDeletedNodes: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesNodeIdDeletedNodesVersions: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        type: v.string(),
        name: v.string(),
        sort: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(DeletedNodeVersionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesNodeIdFavorite: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4NodesNodeIdFavorite: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4NodesNodeIdMoveTo: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        items: v.optional(
          v.pipe(v.array(MoveNodeSchema), v.description('List of nodes to be moved')),
        ),
        keepShareLinks: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Preserve Download Share Links and point them to the new node.'),
        ),
        nodeIds: v.optional(
          v.pipe(
            v.array(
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
                v.description('Node IDs\n\nPlease use `items` instead.'),
                v.metadata({ deprecated: true }),
              ),
            ),
            v.description(
              '&#128679; Deprecated since v4.5.0\n\nNode IDs\n\nPlease use `items` instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        resolutionStrategy: v.pipe(
          v.optional(v.picklist(['autorename', 'overwrite', 'fail']), 'autorename'),
          v.description(
            'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
          ),
        ),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4NodesNodeIdParents: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(NodeParentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningCustomers: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          filter: v.string(),
          sort: v.string(),
          include_attributes: v.boolean(),
        }),
      ),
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
      v.object({
        customer_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include_attributes: v.optional(v.boolean()),
      }),
    )
    .output(CustomerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4ProvisioningCustomersCustomerId: t.procedure
    .input(
      v.object({
        customer_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        companyName: v.optional(v.pipe(v.string(), v.description('Company name'))),
        customerContractType: v.pipe(
          v.picklist(['demo', 'free', 'pay']),
          v.description('Customer type'),
        ),
        isLocked: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Customer is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nAll users of this customer will be blocked and can not login anymore.',
          ),
        ),
        lockStatus: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '&#128679; Deprecated since v4.7.0\n\nCustomer lock status:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nPlease use `isLocked` instead.\n\nAll users of this customer will be blocked and can not login anymore.',
          ),
          v.metadata({ deprecated: true }),
        ),
        providerCustomerId: v.optional(v.pipe(v.string(), v.description('Provider customer ID'))),
        quotaMax: v.optional(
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
              'Maximal disc space which can be allocated by customer in bytes. -1 for unlimited',
            ),
          ),
        ),
        userMax: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Maximal number of users'),
          ),
        ),
        webhooksMax: v.optional(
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
            v.description('&#128640; Since v4.19.0\n\nMaximal number of webhooks'),
          ),
        ),
      }),
    )
    .output(UpdateCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4ProvisioningCustomersCustomerId: t.procedure
    .input(
      v.object({
        customer_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningCustomersCustomerIdCustomerAttributes: t.procedure
    .input(
      v.object({
        customer_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(AttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4ProvisioningCustomersCustomerIdCustomerAttributes: t.procedure
    .input(
      v.object({
        customer_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        items: v.pipe(v.array(KeyValueEntrySchema), v.description('List of customer attributes')),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ProvisioningCustomersCustomerIdCustomerAttributes: t.procedure
    .input(
      v.object({
        customer_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        items: v.pipe(v.array(KeyValueEntrySchema), v.description('List of customer attributes')),
      }),
    )
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4ProvisioningCustomersCustomerIdCustomerAttributesKey: t.procedure
    .input(
      v.object({
        customer_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        key: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningCustomersCustomerIdUsers: t.procedure
    .input(
      v.object({
        customer_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
        include_attributes: v.optional(v.boolean()),
        include_roles: v.optional(v.boolean()),
        include_manageable_rooms: v.optional(v.boolean()),
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ProvisioningWebhooks: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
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
      v.object({
        webhook_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4ProvisioningWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        eventTypeNames: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.description('List of names of event types'))),
            v.description('List of names of event types'),
          ),
        ),
        isEnabled: v.optional(v.pipe(v.boolean(), v.description('Is enabled'))),
        name: v.optional(v.pipe(v.string(), v.description('Name'))),
        secret: v.optional(
          v.pipe(v.string(), v.description('Secret; used for event message signatures')),
        ),
        triggerExampleEvent: v.optional(
          v.pipe(v.boolean(), v.description('If set to true, an example event is being created')),
        ),
        url: v.optional(
          v.pipe(v.string(), v.description('URL (must begin with the `HTTPS` scheme)')),
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4ProvisioningWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ProvisioningWebhooksWebhookIdResetLifetime: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSharesDownloadsAccessKey: t.procedure
    .input(v.object({ access_key: v.string() }))
    .output(PublicDownloadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PublicSharesDownloadsAccessKey: t.procedure
    .input(
      v.object({
        access_key: v.string(),
        password: v.optional(
          v.pipe(v.string(), v.description('Password (only for password-protected shares)')),
        ),
      }),
    )
    .output(PublicDownloadTokenGenerateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV4PublicSharesDownloadsAccessKey: t.procedure
    .input(v.object({ access_key: v.string(), password: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSharesDownloadsAccessKeyToken: t.procedure
    .input(
      v.object({
        access_key: v.string(),
        token: v.string(),
        generic_mimetype: v.optional(v.boolean()),
        inline: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV4PublicSharesDownloadsAccessKeyToken: t.procedure
    .input(
      v.object({
        access_key: v.string(),
        token: v.string(),
        generic_mimetype: v.optional(v.boolean()),
        inline: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSharesUploadsAccessKey: t.procedure
    .input(v.object({ access_key: v.string() }))
    .output(PublicUploadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PublicSharesUploadsAccessKey: t.procedure
    .input(
      v.object({
        access_key: v.string(),
        directS3Upload: v.pipe(
          v.optional(v.boolean(), false),
          v.description('&#128640; Since v4.15.0\n\nUpload direct to S3'),
        ),
        name: v.pipe(v.string(), v.description('File name')),
        password: v.optional(v.pipe(v.string(), v.description('Password'))),
        size: v.optional(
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
            v.description('File size in byte'),
          ),
        ),
        timestampCreation: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              '&#128640; Since v4.22.0\n\nTime the node was created on external file system\n\n(default: current server datetime in UTC format)',
            ),
          ),
        ),
        timestampModification: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              '&#128640; Since v4.22.0\n\nTime the content of a node was last modified on external file system\n\n(default: current server datetime in UTC format)',
            ),
          ),
        ),
      }),
    )
    .output(CreateShareUploadChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSharesUploadsAccessKeyUploadId: t.procedure
    .input(v.object({ access_key: v.string(), upload_id: v.string() }))
    .output(S3ShareUploadStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4PublicSharesUploadsAccessKeyUploadId: t.procedure
    .input(
      v.object({
        access_key: v.string(),
        upload_id: v.string(),
        items: v.optional(
          v.pipe(v.array(UserFileKeySchema), v.description('List of user file keys')),
        ),
      }),
    )
    .output(PublicUploadedFileDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PublicSharesUploadsAccessKeyUploadId: t.procedure
    .input(v.object({ access_key: v.string(), upload_id: v.string() }))
    .output(ChunkUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4PublicSharesUploadsAccessKeyUploadId: t.procedure
    .input(v.object({ access_key: v.string(), upload_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4PublicSharesUploadsAccessKeyUploadIdS3: t.procedure
    .input(
      v.object({
        access_key: v.string(),
        upload_id: v.string(),
        parts: v.pipe(
          v.array(S3FileUploadPartSchema),
          v.description('List of S3 file upload parts'),
        ),
        userFileKeyList: v.optional(
          v.pipe(v.array(UserFileKeySchema), v.description('List of user file keys')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PublicSharesUploadsAccessKeyUploadIdS3Urls: t.procedure
    .input(
      v.object({
        access_key: v.string(),
        upload_id: v.string(),
        firstPartNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'First part number of a range of requested presigned URLs (for S3 it is: `1`)',
          ),
        ),
        lastPartNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Last part number of a range of requested presigned URLs'),
        ),
        size: v.pipe(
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
            '`Content-Length` header size for each presigned URL (in bytes)\n\n*MUST* be >= 5 MB except the last part.',
          ),
        ),
      }),
    )
    .output(PresignedUrlListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSoftwareThirdPartyDependencies: t.procedure
    .output(v.array(ThirdPartyDependenciesDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSoftwareVersion: t.procedure.output(SoftwareVersionDataSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4PublicSystemInfo: t.procedure
    .input(v.partial(v.object({ is_enabled: v.boolean() })))
    .output(SystemInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSystemInfoAuthAd: t.procedure
    .input(v.partial(v.object({ is_global_available: v.boolean() })))
    .output(ActiveDirectoryAuthInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PublicSystemInfoAuthOpenid: t.procedure
    .input(v.partial(v.object({ is_global_available: v.boolean() })))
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
      v.object({
        uuid: v.string(),
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
      v.object({
        role_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filter: v.optional(v.string()),
      }),
    )
    .output(RoleGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4RolesRoleIdGroups: t.procedure
    .input(
      v.object({
        role_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ids: v.pipe(
          v.array(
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
              v.description('List of group IDs'),
            ),
          ),
          v.description('List of group IDs'),
        ),
      }),
    )
    .output(RoleGroupListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4RolesRoleIdGroups: t.procedure
    .input(
      v.object({
        role_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ids: v.pipe(
          v.array(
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
              v.description('List of group IDs'),
            ),
          ),
          v.description('List of group IDs'),
        ),
      }),
    )
    .output(RoleGroupListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4RolesRoleIdUsers: t.procedure
    .input(
      v.object({
        role_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filter: v.optional(v.string()),
      }),
    )
    .output(RoleUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4RolesRoleIdUsers: t.procedure
    .input(
      v.object({
        role_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ids: v.pipe(
          v.array(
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
              v.description('List of user IDs'),
            ),
          ),
          v.description('List of user IDs'),
        ),
      }),
    )
    .output(RoleUserListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4RolesRoleIdUsers: t.procedure
    .input(
      v.object({
        role_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ids: v.pipe(
          v.array(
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
              v.description('List of user IDs'),
            ),
          ),
          v.description('List of user IDs'),
        ),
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
    .input(v.partial(v.object({ version: v.string() })))
    .output(UserKeyPairContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SettingsKeypair: t.procedure.input(UserKeyPairContainerSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV4SettingsKeypair: t.procedure
    .input(v.partial(v.object({ version: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SettingsKeypairs: t.procedure.output(v.array(UserKeyPairContainerSchema)).query(() => {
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
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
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
      v.object({
        webhook_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SettingsWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        eventTypeNames: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.description('List of names of event types'))),
            v.description('List of names of event types'),
          ),
        ),
        isEnabled: v.optional(v.pipe(v.boolean(), v.description('Is enabled'))),
        name: v.optional(v.pipe(v.string(), v.description('Name'))),
        secret: v.optional(
          v.pipe(v.string(), v.description('Secret; used for event message signatures')),
        ),
        triggerExampleEvent: v.optional(
          v.pipe(v.boolean(), v.description('If set to true, an example event is being created')),
        ),
        url: v.optional(
          v.pipe(v.string(), v.description('URL (must begin with the `HTTPS` scheme)')),
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SettingsWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SettingsWebhooksWebhookIdResetLifetime: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SharesDownloads: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          sort: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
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
      v.object({
        share_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(DownloadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SharesDownloadsShareId: t.procedure
    .input(
      v.object({
        share_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        defaultCountry: v.optional(
          v.pipe(v.string(), v.description('Country shorthand symbol (cf. ISO 3166-2)')),
        ),
        expiration: v.optional(ObjectExpirationSchema),
        internalNotes: v.optional(
          v.pipe(v.string(), v.description('&#128640; Since v4.11.0\n\nInternal notes')),
        ),
        maxDownloads: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Max allowed downloads'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Alias name'))),
        notes: v.optional(v.pipe(v.string(), v.description('User notes'))),
        notifyCreator: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '&#128679; Deprecated since v4.20.0\n\nNotify creator on every download.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description('Access password, not allowed for encrypted shares')),
        ),
        receiverLanguage: v.optional(
          v.pipe(v.string(), v.description('Language tag for messages to receiver')),
        ),
        resetMaxDownloads: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Set 'true' to reset 'maxDownloads' for Download Share."),
          ),
        ),
        resetPassword: v.optional(
          v.pipe(v.boolean(), v.description("Set 'true' to reset 'password' for Download Share.")),
        ),
        showCreatorName: v.optional(
          v.pipe(v.boolean(), v.description('Show creator first and last name.')),
        ),
        showCreatorUsername: v.optional(
          v.pipe(v.boolean(), v.description('Show creator email address.')),
        ),
        textMessageRecipients: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.string(), v.description('List of recipient FQTNs\n\nE.123 / E.164 Format')),
            ),
            v.description('List of recipient FQTNs\n\nE.123 / E.164 Format'),
          ),
        ),
      }),
    )
    .output(DownloadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SharesDownloadsShareId: t.procedure
    .input(
      v.object({
        share_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SharesDownloadsShareIdEmail: t.procedure
    .input(
      v.object({
        share_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.pipe(v.string(), v.description('Notification email content')),
        receiverLanguage: v.optional(
          v.pipe(v.string(), v.description('Language tag for messages to receiver')),
        ),
        recipients: v.pipe(
          v.array(v.pipe(v.string(), v.description('List of recipient email addresses'))),
          v.description('List of recipient email addresses'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SharesDownloadsShareIdQr: t.procedure
    .input(
      v.object({
        share_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(DownloadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SharesUploads: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          sort: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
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
      v.object({
        share_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(UploadShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SharesUploadsShareId: t.procedure
    .input(
      v.object({
        share_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        defaultCountry: v.optional(
          v.pipe(v.string(), v.description('Country shorthand symbol (cf. ISO 3166-2)')),
        ),
        expiration: v.optional(ObjectExpirationSchema),
        filesExpiryPeriod: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of days after which uploaded files expire'),
          ),
        ),
        internalNotes: v.optional(
          v.pipe(v.string(), v.description('&#128640; Since v4.11.0\n\nInternal notes')),
        ),
        maxSize: v.optional(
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
            v.description('Maximal total size of uploaded files (in bytes)'),
          ),
        ),
        maxSlots: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Maximal amount of files to upload'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Alias name'))),
        notes: v.optional(v.pipe(v.string(), v.description('User notes'))),
        notifyCreator: v.optional(
          v.pipe(
            v.boolean(),
            v.description('&#128679; Deprecated since v4.20.0\n\nNotify creator on every upload.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        password: v.optional(v.pipe(v.string(), v.description('Password'))),
        receiverLanguage: v.optional(
          v.pipe(v.string(), v.description('Language tag for messages to receiver')),
        ),
        resetFilesExpiryPeriod: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Set 'true' to reset 'filesExpiryPeriod' for Upload Share"),
          ),
        ),
        resetMaxSize: v.optional(
          v.pipe(v.boolean(), v.description("Set 'true' to reset 'maxSize' for Upload Share")),
        ),
        resetMaxSlots: v.optional(
          v.pipe(v.boolean(), v.description("Set 'true' to reset 'maxSlots' for Upload Share")),
        ),
        resetPassword: v.optional(
          v.pipe(v.boolean(), v.description("Set 'true' to reset 'password' for Upload Share.")),
        ),
        showCreatorName: v.optional(
          v.pipe(v.boolean(), v.description('Show creator first and last name.')),
        ),
        showCreatorUsername: v.optional(
          v.pipe(v.boolean(), v.description('Show creator email address.')),
        ),
        showUploadedFiles: v.optional(
          v.pipe(v.boolean(), v.description('Allow display of already uploaded files')),
        ),
        textMessageRecipients: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.string(), v.description('List of recipient FQTNs\n\nE.123 / E.164 Format')),
            ),
            v.description('List of recipient FQTNs\n\nE.123 / E.164 Format'),
          ),
        ),
      }),
    )
    .output(UploadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SharesUploadsShareId: t.procedure
    .input(
      v.object({
        share_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4SharesUploadsShareIdEmail: t.procedure
    .input(
      v.object({
        share_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.pipe(v.string(), v.description('Notification email content')),
        receiverLanguage: v.optional(
          v.pipe(v.string(), v.description('Language tag for messages to receiver')),
        ),
        recipients: v.pipe(
          v.array(v.pipe(v.string(), v.description('List of recipient email addresses'))),
          v.description('List of recipient email addresses'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SharesUploadsShareIdQr: t.procedure
    .input(
      v.object({
        share_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
    .input(
      v.object({
        ad_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ActiveDirectoryConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SystemConfigAuthAdsAdId: t.procedure
    .input(
      v.object({
        ad_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        adExportGroup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If `userImport` is set to `true`,\n\nthe user must be member of this Active Directory group to receive a newly created DRACOON account.',
            ),
          ),
        ),
        alias: v.optional(
          v.pipe(v.string(), v.description('Unique name for an Active Directory configuration')),
        ),
        createHomeFolder: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "DEPRECATED, will be ignored\n\nDetermines whether a room is created for each user that is created by automatic import (like a home folder).\n\nRoom's name will equal the user's login name.",
          ),
        ),
        homeFolderParent: v.optional(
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
              'DEPRECATED, will be ignored\n\nID of the room in which the individual rooms for users will be created.',
            ),
          ),
        ),
        ldapUsersDomain: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Search scope of Active Directory; only users below this node can log on.',
            ),
          ),
        ),
        sdsImportGroup: v.optional(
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
              'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
            ),
          ),
        ),
        serverAdminName: v.optional(
          v.pipe(
            v.string(),
            v.description('Distinguished Name (DN) of Active Directory administrative account'),
          ),
        ),
        serverAdminPassword: v.optional(
          v.pipe(v.string(), v.description('Password of Active Directory administrative account')),
        ),
        serverIp: v.optional(
          v.pipe(v.string(), v.description('IPv4 or IPv6 address or host name')),
        ),
        serverPort: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Port'),
          ),
        ),
        sslFingerPrint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'SSL finger print of Active Directory server.\n\nMandatory for LDAPS connections.\n\nFormat: `Algorithm/Fingerprint`',
            ),
          ),
        ),
        useLdaps: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Determines whether LDAPS should be used instead of plain LDAP.'),
          ),
        ),
        userFilter: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of Active Directory attribute that is used as login name.'),
          ),
        ),
        userImport: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
            ),
          ),
        ),
      }),
    )
    .output(ActiveDirectoryConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SystemConfigAuthAdsAdId: t.procedure
    .input(
      v.object({
        ad_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigAuthOpenidIdps: t.procedure.output(v.array(OpenIdIdpConfigSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4SystemConfigAuthOpenidIdps: t.procedure
    .input(CreateOpenIdIdpConfigRequestSchema)
    .output(OpenIdIdpConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4SystemConfigAuthOpenidIdpsIdpId: t.procedure
    .input(
      v.object({
        idp_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(OpenIdIdpConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SystemConfigAuthOpenidIdpsIdpId: t.procedure
    .input(
      v.object({
        idp_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        authorizationEndPointUrl: v.optional(
          v.pipe(v.string(), v.description('URL of the authorization endpoint')),
        ),
        clientId: v.optional(v.pipe(v.string(), v.description('ID of the OpenID client'))),
        clientSecret: v.optional(
          v.pipe(v.string(), v.description('Secret, which client uses at authentication.')),
        ),
        fallbackMappingClaim: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the claim which is used for the user mapping fallback.'),
          ),
        ),
        flow: v.optional(
          v.pipe(
            v.picklist(['authorization_code', 'hybrid']),
            v.description('&#128640; Since v4.11.0\n\nFlow, which is used at authentication'),
          ),
        ),
        issuer: v.optional(
          v.pipe(
            v.string(),
            v.description('Issuer identifier of the IDP\n\nThe value is a case sensitive URL.'),
          ),
        ),
        jwksEndPointUrl: v.optional(v.pipe(v.string(), v.description('URL of the JWKS endpoint'))),
        mappingClaim: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the claim which is used for the user mapping.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of the IDP'))),
        pkceChallengeMethod: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'PKCE code challenge method.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
            ),
          ),
        ),
        pkceEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Determines whether PKCE is enabled.\n\ncf. [RFC 7636](https://tools.ietf.org/html/rfc7636)',
          ),
        ),
        redirectUris: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('URIs, to which a user is redirected after authorization.'),
              ),
            ),
            v.description('URIs, to which a user is redirected after authorization.'),
          ),
        ),
        resetFallbackMappingClaim: v.optional(
          v.pipe(v.boolean(), v.description('Set `true` to reset `fallbackMappingClaim`.')),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description(
                  'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
                ),
              ),
            ),
            v.description(
              'List of requested scopes\n\nUsually `openid` and the names of the requested claims.',
            ),
          ),
        ),
        tokenEndPointUrl: v.optional(
          v.pipe(v.string(), v.description('URL of the token endpoint')),
        ),
        userImportEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Determines if a DRACOON account is automatically created for a new user\n\nwho successfully logs on with his / her AD / IDP account.',
          ),
        ),
        userImportGroup: v.optional(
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
              'User group that is assigned to users who are created by automatic import.\n\nReset with `0`',
            ),
          ),
        ),
        userInfoEndPointUrl: v.optional(
          v.pipe(v.string(), v.description('URL of the user info endpoint')),
        ),
        userInfoSource: v.optional(
          v.pipe(
            v.picklist(['user_info_endpoint', 'id_token']),
            v.description(
              '&#128640; Since v4.23.0\n\nSource, which is used to get user information at the import or update of a user.',
            ),
          ),
        ),
        userManagementUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('URL of the user management UI.\n\nUse empty string to remove.'),
          ),
        ),
        userUpdateEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Determines if the DRACOON account is updated with data from AD / IDP.\n\nFor OpenID Connect, the scopes `email` and `profile` are needed.',
          ),
        ),
      }),
    )
    .output(OpenIdIdpConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SystemConfigAuthOpenidIdpsIdpId: t.procedure
    .input(
      v.object({
        idp_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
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
    .input(v.partial(v.object({ filter: v.string(), sort: v.string() })))
    .output(v.array(OAuthClientSchema))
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
    .input(v.object({ client_id: v.string() }))
    .output(OAuthClientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4SystemConfigOauthClientsClientId: t.procedure
    .input(
      v.object({
        client_id: v.string(),
        accessTokenValidity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Validity of the access token in seconds.'),
          ),
        ),
        approvalValidity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              '&#128640; Since v4.22.0\n\nValidity of the approval interval in seconds.',
            ),
          ),
        ),
        clientName: v.optional(
          v.pipe(
            v.string(),
            v.description('Name, which is shown at the client configuration and authorization.'),
          ),
        ),
        clientSecret: v.optional(
          v.pipe(v.string(), v.description('Secret, which client uses at authentication.')),
        ),
        clientType: v.optional(
          v.pipe(
            v.picklist(['confidential', 'public']),
            v.description('Determines whether client is a confidential or public client.'),
          ),
        ),
        grantTypes: v.pipe(
          v.union([
            v.literal('authorization_code'),
            v.literal('client_credentials'),
            v.literal('implicit'),
            v.literal('password'),
            v.literal('refresh_token'),
          ]),
          v.description(
            'Authorized grant types\n\n* `authorization_code`\n\n* `implicit`\n\n* `password`\n\n* `client_credentials`\n\n* `refresh_token`\n\n\n\ncf. [RFC 6749](https://tools.ietf.org/html/rfc6749)',
          ),
        ),
        isEnabled: v.optional(
          v.pipe(v.boolean(), v.description('Determines whether client is enabled.')),
        ),
        redirectUris: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('URIs, to which a user is redirected after authorization.'),
              ),
            ),
            v.description('URIs, to which a user is redirected after authorization.'),
          ),
        ),
        refreshTokenValidity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Validity of the refresh token in seconds.'),
          ),
        ),
      }),
    )
    .output(OAuthClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SystemConfigOauthClientsClientId: t.procedure
    .input(v.object({ client_id: v.string() }))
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
    .input(v.object({ password_type: v.picklist(['login', 'encryption', 'shares']) }))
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
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(S3TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4SystemConfigStorageS3TagsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UploadsToken: t.procedure
    .input(
      v.object({
        token: v.string(),
        fileKey: v.optional(FileKeySchema),
        fileName: v.optional(v.pipe(v.string(), v.description('New file name to store with'))),
        keepShareLinks: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Preserve Download Share Links and point them to the new node.'),
        ),
        resolutionStrategy: v.pipe(
          v.optional(v.picklist(['autorename', 'overwrite', 'fail']), 'autorename'),
          v.description(
            'Node conflict resolution strategy:\n\n* `autorename`\n\n* `overwrite`\n\n* `fail`',
          ),
        ),
        userFileKeyList: v.optional(UserFileKeyListSchema),
      }),
    )
    .output(NodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UploadsToken: t.procedure
    .input(v.object({ token: v.string() }))
    .output(ChunkUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UploadsToken: t.procedure.input(v.object({ token: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserAccount: t.procedure
    .input(v.partial(v.object({ more_info: v.boolean() })))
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
    .input(v.partial(v.object({ version: v.string() })))
    .output(UserKeyPairContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UserAccountKeypair: t.procedure.input(UserKeyPairContainerSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV4UserAccountKeypair: t.procedure
    .input(v.partial(v.object({ version: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserAccountKeypairs: t.procedure.output(v.array(UserKeyPairContainerSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4UserAccountKeypairs: t.procedure.input(CreateKeyPairRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UserAccountMfa: t.procedure.output(UserMfaStatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV4UserAccountMfa: t.procedure
    .input(v.object({ emergency_code: v.string() }))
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
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        valid_otp: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UserAccountPassword: t.procedure.input(ChangeUserPasswordRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4UserLogout: t.procedure
    .input(v.partial(v.object({ everywhere: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserNotificationsConfig: t.procedure.output(NotificationConfigListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV4UserNotificationsConfigId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        channelIds: v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'List of notification channel IDs.\n\nLeave empty to disable notifications.',
              ),
            ),
          ),
          v.description(
            'List of notification channel IDs.\n\nLeave empty to disable notifications.',
          ),
        ),
      }),
    )
    .output(NotificationConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserOauthApprovals: t.procedure
    .input(v.partial(v.object({ sort: v.string() })))
    .output(v.array(OAuthApprovalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserOauthApprovalsClientId: t.procedure
    .input(v.object({ client_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserOauthAuthorizations: t.procedure
    .input(v.partial(v.object({ filter: v.string(), sort: v.string() })))
    .output(v.array(OAuthAuthorizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserOauthAuthorizationsClientId: t.procedure
    .input(v.object({ client_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserOauthAuthorizationsClientIdAuthorizationId: t.procedure
    .input(
      v.object({
        client_id: v.string(),
        authorization_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          filter: v.string(),
          sort: v.string(),
        }),
      ),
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
    .input(v.object({ key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserSubscriptionsDownloadShares: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          sort: v.string(),
        }),
      ),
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
      v.object({
        share_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(SubscribedDownloadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserSubscriptionsDownloadSharesShareId: t.procedure
    .input(
      v.object({
        share_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserSubscriptionsNodes: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          sort: v.string(),
        }),
      ),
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
      v.object({
        node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(SubscribedNodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserSubscriptionsNodesNodeId: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UserSubscriptionsUploadShares: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          sort: v.string(),
        }),
      ),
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
      v.object({
        share_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(SubscribedUploadShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UserSubscriptionsUploadSharesShareId: t.procedure
    .input(
      v.object({
        share_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Users: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          filter: v.string(),
          sort: v.string(),
          include_attributes: v.boolean(),
          include_roles: v.boolean(),
          include_manageable_rooms: v.boolean(),
        }),
      ),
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
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        effective_roles: v.optional(v.boolean()),
      }),
    )
    .output(UserDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        authData: v.optional(UserAuthDataUpdateRequestSchema),
        authMethods: v.optional(
          v.pipe(
            v.array(UserAuthMethodSchema),
            v.description(
              '&#128679; Deprecated since v4.13.0\n\nAuthentication methods:\n\n* `sql`\n\n* `active_directory`\n\n* `radius`\n\n* `openid`\n\nuse `authData` instead',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        email: v.optional(v.pipe(v.string(), v.description('Email '))),
        expiration: v.optional(ObjectExpirationSchema),
        firstName: v.optional(v.pipe(v.string(), v.description('User first name'))),
        gender: v.pipe(
          v.optional(v.string(), 'n'),
          v.description(
            '&#128679; Deprecated since v4.12.0\n\nGender\n\nDo NOT use `gender`! It will be ignored.',
          ),
          v.metadata({ deprecated: true }),
        ),
        isLocked: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'User is locked:\n\n* `false` - unlocked\n\n* `true` - locked\n\n\n\nUser is locked and can not login anymore.',
          ),
        ),
        lastName: v.optional(v.pipe(v.string(), v.description('User last name'))),
        lockStatus: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              '&#128679; Deprecated since v4.7.0\n\nUser lock status:\n\n* `0` - locked\n\n* `1` - Web access allowed\n\n* `2` - Web and mobile access allowed\n\n\n\nPlease use `isLocked` instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        mfaConfig: v.optional(MfaConfigSchema),
        phone: v.optional(v.pipe(v.string(), v.description('Phone number'))),
        receiverLanguage: v.optional(v.pipe(v.string(), v.description('IETF language tag'))),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('&#128679; Deprecated since v4.18.0\n\nJob title'),
            v.metadata({ deprecated: true }),
          ),
        ),
        userName: v.optional(
          v.pipe(v.string(), v.description('&#128640; Since v4.13.0\n\nUsername')),
        ),
      }),
    )
    .output(UserDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdGroups: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filter: v.optional(v.string()),
      }),
    )
    .output(UserGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdLastAdminRooms: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(LastAdminUserRoomListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UsersUserIdMfaEmergencyCode: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(EmergencyMfaCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdRoles: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(RoleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdRooms: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filter: v.optional(v.string()),
      }),
    )
    .output(RoomTreeDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4UsersUserIdUserAttributes: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(AttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UsersUserIdUserAttributes: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        items: v.pipe(v.array(KeyValueEntrySchema), v.description('List of key-value pairs')),
      }),
    )
    .output(UserDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UsersUserIdUserAttributes: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        items: v.pipe(v.array(KeyValueEntrySchema), v.description('List of key-value pairs')),
      }),
    )
    .output(UserDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4UsersUserIdUserAttributesKey: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        key: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

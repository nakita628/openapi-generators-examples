import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AboutSchema,
  AcceptInvitationReadSchema,
  AccessTokenReadSchema,
  AccessTokenWriteRequestSchema,
  AnnotationGuideReadSchema,
  AnnotationGuideWriteRequestSchema,
  AnnotationTypeEnumSchema,
  AssetReadSchema,
  AttributeComparisonRequestSchema,
  AttributeRequestSchema,
  BasicUserRequestSchema,
  BlankEnumSchema,
  ClientEventsSchema,
  CloudStorageContentSchema,
  CloudStorageReadSchema,
  CommentReadSchema,
  ConsensusMergeCreateRequestSchema,
  ConsensusSettingsSchema,
  CredentialsTypeEnumSchema,
  CvatUsageReasonEnumSchema,
  DataMetaReadSchema,
  DataResponseSchema,
  DatasetFormatsSchema,
  EventRequestSchema,
  EventsEnumSchema,
  EventsSchema,
  FileInfoSchema,
  FrameSelectionMethodSchema,
  FunctionCallSchema,
  InvitationReadSchema,
  IssueReadSchema,
  JobReadSchema,
  JobStageSchema,
  JobValidationLayoutReadSchema,
  JobWriteRequestSchema,
  LabelMappingEntryRequestSchema,
  LabelSchema,
  LabelTypeSchema,
  LabeledDataSchema,
  LabeledImageRequestSchema,
  LabeledIntervalRequestSchema,
  LabeledShapeRequestSchema,
  LabeledTrackRequestSchema,
  LoginSerializerExRequestSchema,
  MembershipReadSchema,
  MetaUserSchema,
  NullEnumSchema,
  OperationStatusSchema,
  OrganizationReadSchema,
  OrganizationWriteRequestSchema,
  PaginatedAccessTokenReadListSchema,
  PaginatedAnnotationConflictListSchema,
  PaginatedCloudStorageReadListSchema,
  PaginatedCommentReadListSchema,
  PaginatedConsensusSettingsListSchema,
  PaginatedInvitationReadListSchema,
  PaginatedIssueReadListSchema,
  PaginatedJobReadListSchema,
  PaginatedLabelListSchema,
  PaginatedMembershipReadListSchema,
  PaginatedMetaUserListSchema,
  PaginatedOrganizationReadListSchema,
  PaginatedProjectReadListSchema,
  PaginatedQualityReportListSchema,
  PaginatedQualityRequirementListItemListSchema,
  PaginatedQualitySettingsListSchema,
  PaginatedRequestListSchema,
  PaginatedTaskReadListSchema,
  PaginatedUserGrowthDataListSchema,
  PaginatedWebhookDeliveryReadListSchema,
  PaginatedWebhookReadListSchema,
  PasswordChangeRequestSchema,
  PasswordResetConfirmRequestSchema,
  PasswordResetSerializerExRequestSchema,
  PatchedLabelRequestSchema,
  PlannedActivitiesEnumSchema,
  PluginsSchema,
  ProjectReadSchema,
  ProviderTypeEnumSchema,
  QualityPointSizeBaseSchema,
  QualityReportConfusionMatrixSchema,
  QualityReportSchema,
  QualityRequirementBulkCreateRequestSchema,
  QualityRequirementListItemRequestSchema,
  QualityRequirementRequestSchema,
  QualityRequirementSchema,
  QualitySettingsSchema,
  QualityTargetMetricSchema,
  RegisterSerializerExRequestSchema,
  RegisterSerializerExSchema,
  RequestSchema,
  RestAuthDetailSchema,
  RoleEnumSchema,
  RqIdSchema,
  RqStatusSchema,
  SimilarityMetricEnumSchema,
  SimilarityThresholdPolicyRequestSchema,
  SortingMethodSchema,
  StorageMethodSchema,
  StorageRequestSchema,
  SublabelRequestSchema,
  TaskReadSchema,
  TaskValidationLayoutReadSchema,
  TokenSchema,
  UserGrowthDataSchema,
  ValidationParamsRequestSchema,
  WebhookContentTypeSchema,
  WebhookDeliveryReadSchema,
  WebhookReadSchema,
  WebhookTypeSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiAssets: t.procedure.output(AssetReadSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAssetsUuid: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAssetsUuid: t.procedure
    .input(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthAccessTokens: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          name: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          read_only: v.boolean(),
          search: v.string(),
          sort: v.string(),
        }),
      ),
    )
    .output(PaginatedAccessTokenReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthAccessTokens: t.procedure
    .input(AccessTokenWriteRequestSchema)
    .output(AccessTokenReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthAccessTokensId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(AccessTokenReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthAccessTokensId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAuthAccessTokensId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description("A free-form name for the token. Doesn't have to be unique"),
          ),
        ),
        expiry_date: v.optional(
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
              'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
            ),
          ),
        ),
        read_only: v.optional(v.boolean()),
      }),
    )
    .output(AccessTokenReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthAccessTokensSelf: t.procedure.output(AccessTokenReadSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAuthLogin: t.procedure
    .input(LoginSerializerExRequestSchema)
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthLogout: t.procedure.output(RestAuthDetailSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAuthPasswordChange: t.procedure
    .input(PasswordChangeRequestSchema)
    .output(RestAuthDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthPasswordReset: t.procedure
    .input(PasswordResetSerializerExRequestSchema)
    .output(RestAuthDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthPasswordResetConfirm: t.procedure
    .input(PasswordResetConfirmRequestSchema)
    .output(RestAuthDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthRegister: t.procedure
    .input(RegisterSerializerExRequestSchema)
    .output(RegisterSerializerExSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthRules: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCloudstorages: t.procedure
    .input(
      v.partial(
        v.object({
          credentials_type: v.picklist([
            'KEY_SECRET_KEY_PAIR',
            'ACCOUNT_NAME_TOKEN_PAIR',
            'KEY_FILE_PATH',
            'ANONYMOUS_ACCESS',
            'CONNECTION_STRING',
          ]),
          filter: v.string(),
          name: v.string(),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          owner: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          provider_type: v.picklist(['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE']),
          resource: v.string(),
          search: v.string(),
          sort: v.string(),
        }),
      ),
    )
    .output(PaginatedCloudStorageReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCloudstorages: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.number(), v.integer())),
        provider_type: ProviderTypeEnumSchema,
        resource: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(222)),
        display_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
        owner: v.optional(BasicUserRequestSchema),
        credentials_type: CredentialsTypeEnumSchema,
        session_token: v.optional(v.pipe(v.string(), v.maxCodePoints(440))),
        account_name: v.optional(v.pipe(v.string(), v.maxCodePoints(24))),
        key: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        secret_key: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        connection_string: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        key_file: v.optional(v.file()),
        specific_attributes: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        description: v.optional(v.string()),
        manifests: v.optional(
          v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
          [],
        ),
      }),
    )
    .output(CloudStorageReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(CloudStorageReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCloudstoragesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCloudstoragesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        provider_type: v.optional(ProviderTypeEnumSchema),
        resource: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(222))),
        display_name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63))),
        owner: v.optional(BasicUserRequestSchema),
        credentials_type: v.optional(CredentialsTypeEnumSchema),
        session_token: v.optional(v.pipe(v.string(), v.maxCodePoints(440))),
        account_name: v.optional(v.pipe(v.string(), v.maxCodePoints(24))),
        key: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        secret_key: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        connection_string: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        key_file: v.optional(v.file()),
        specific_attributes: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        description: v.optional(v.string()),
        manifests: v.optional(
          v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
          [],
        ),
      }),
    )
    .output(CloudStorageReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesIdActions: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesIdContentV2: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        manifest_path: v.optional(v.string()),
        next_token: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
        prefix: v.optional(v.string()),
      }),
    )
    .output(CloudStorageContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesIdPreview: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesIdStatus: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.picklist(['AVAILABLE', 'NOT_FOUND', 'FORBIDDEN']))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          frame_id: v.pipe(v.number(), v.integer()),
          issue_id: v.pipe(v.number(), v.integer()),
          job_id: v.pipe(v.number(), v.integer()),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          owner: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          sort: v.string(),
        }),
      ),
    )
    .output(PaginatedCommentReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiComments: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.number(), v.integer())),
        issue: v.pipe(v.number(), v.integer()),
        message: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(CommentReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(CommentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCommentsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCommentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        message: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(CommentReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsensusMerges: t.procedure
    .input(ConsensusMergeCreateRequestSchema)
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsensusSettings: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          sort: v.string(),
          task_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedConsensusSettingsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsensusSettingsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ConsensusSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConsensusSettingsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        iou_threshold: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
            v.description('Pairwise annotation matching IoU threshold'),
          ),
        ),
      }),
    )
    .output(ConsensusSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEvents: t.procedure
    .input(
      v.partial(
        v.object({
          action: v.literal('download'),
          filename: v.string(),
          from: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          job_id: v.pipe(v.number(), v.integer()),
          org_id: v.pipe(v.number(), v.integer()),
          project_id: v.pipe(v.number(), v.integer()),
          query_id: v.string(),
          task_id: v.pipe(v.number(), v.integer()),
          to: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          user_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEvents: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.number(), v.integer())),
        events: v.optional(v.array(EventRequestSchema), []),
        previous_event: v.optional(
          v.pipe(v.nullable(EventRequestSchema), v.metadata({ writeOnly: true })),
        ),
        timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(ClientEventsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEventsExport: t.procedure
    .input(
      v.partial(
        v.object({
          cloud_storage_id: v.pipe(v.number(), v.integer()),
          filename: v.string(),
          from: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          job_id: v.pipe(v.number(), v.integer()),
          location: v.picklist(['cloud_storage', 'local']),
          org_id: v.pipe(v.number(), v.integer()),
          project_id: v.pipe(v.number(), v.integer()),
          task_id: v.pipe(v.number(), v.integer()),
          to: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          user_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGrowth: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          sort: v.string(),
        }),
      ),
    )
    .output(PaginatedUserGrowthDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGrowthId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(UserGrowthDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGrowthId: t.procedure
    .input(
      v.object({
        id: v.string(),
        github_prompt_shown: v.optional(v.boolean()),
        github_prompt_support_clicked: v.optional(v.boolean()),
        promotion_notifications_allowed: v.optional(v.boolean()),
      }),
    )
    .output(UserGrowthDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGuides: t.procedure
    .input(AnnotationGuideWriteRequestSchema)
    .output(AnnotationGuideReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGuidesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(AnnotationGuideReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGuidesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGuidesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        task_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        project_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        markdown: v.optional(v.string()),
      }),
    )
    .output(AnnotationGuideReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvitations: t.procedure
    .input(
      v.partial(
        v.object({
          accepted: v.boolean(),
          filter: v.string(),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          owner: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          sort: v.string(),
          user_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedInvitationReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvitations: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.number(), v.integer())),
        role: RoleEnumSchema,
        email: v.pipe(v.string(), v.email(), v.minCodePoints(1)),
      }),
    )
    .output(InvitationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvitationsKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(InvitationReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiInvitationsKey: t.procedure.input(v.object({ key: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiInvitationsKeyAccept: t.procedure
    .input(v.object({ key: v.string() }))
    .output(AcceptInvitationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvitationsKeyDecline: t.procedure.input(v.object({ key: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiInvitationsKeyResend: t.procedure.input(v.object({ key: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiIssues: t.procedure
    .input(
      v.partial(
        v.object({
          assignee: v.string(),
          filter: v.string(),
          frame_id: v.pipe(v.number(), v.integer()),
          job_id: v.pipe(v.number(), v.integer()),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          owner: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          resolved: v.boolean(),
          search: v.string(),
          sort: v.string(),
          task_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedIssueReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIssues: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.number(), v.integer())),
        frame: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        position: v.array(v.number()),
        job: v.pipe(v.number(), v.integer()),
        assignee: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        message: v.pipe(v.string(), v.minCodePoints(1)),
        resolved: v.optional(v.boolean()),
      }),
    )
    .output(IssueReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIssuesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(IssueReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIssuesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIssuesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        position: v.optional(v.array(v.number())),
        assignee: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        resolved: v.optional(v.boolean()),
      }),
    )
    .output(IssueReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobs: t.procedure
    .input(
      v.partial(
        v.object({
          assignee: v.string(),
          dimension: v.picklist(['1d', '2d', '3d']),
          filter: v.string(),
          media_type: v.picklist(['image', 'point_cloud', 'audio']),
          mode: v.picklist(['annotation', 'interpolation']),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          parent_job_id: v.pipe(v.number(), v.integer()),
          project_id: v.pipe(v.number(), v.integer()),
          project_name: v.string(),
          search: v.string(),
          sort: v.string(),
          stage: v.picklist(['annotation', 'validation', 'acceptance']),
          state: v.picklist(['new', 'in progress', 'completed', 'rejected']),
          task_id: v.pipe(v.number(), v.integer()),
          task_name: v.string(),
          type: v.picklist(['annotation', 'ground_truth', 'replica']),
        }),
      ),
    )
    .output(PaginatedJobReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobs: t.procedure
    .input(JobWriteRequestSchema)
    .output(JobReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(JobReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJobsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiJobsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        assignee: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        stage: v.optional(JobStageSchema),
        state: v.optional(OperationStatusSchema),
      }),
    )
    .output(JobReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdAnnotations: t.procedure
    .input(
      v.object({
        action: v.optional(v.string()),
        cloud_storage_id: v.optional(v.pipe(v.number(), v.integer())),
        filename: v.optional(v.string()),
        format: v.optional(v.string()),
        id: v.pipe(v.number(), v.integer()),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
      }),
    )
    .output(LabeledDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiJobsIdAnnotations: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        version: v.optional(v.pipe(v.number(), v.integer()), 0),
        tags: v.optional(v.array(LabeledImageRequestSchema), []),
        shapes: v.optional(v.array(LabeledShapeRequestSchema), []),
        tracks: v.optional(v.array(LabeledTrackRequestSchema), []),
        intervals: v.optional(v.array(LabeledIntervalRequestSchema), []),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsIdAnnotations: t.procedure
    .input(
      v.object({
        cloud_storage_id: v.optional(v.pipe(v.number(), v.integer())),
        filename: v.optional(v.string()),
        format: v.optional(v.string()),
        id: v.pipe(v.number(), v.integer()),
        import_mode: v.optional(v.picklist(['append', 'replace']), 'replace'),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
        use_default_location: v.optional(v.boolean(), true),
        annotation_file: v.file(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJobsIdAnnotations: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiJobsIdAnnotations: t.procedure
    .input(
      v.object({
        action: v.picklist(['create', 'delete', 'update']),
        id: v.pipe(v.number(), v.integer()),
        version: v.optional(v.pipe(v.number(), v.integer()), 0),
        tags: v.optional(v.array(LabeledImageRequestSchema), []),
        shapes: v.optional(v.array(LabeledShapeRequestSchema), []),
        tracks: v.optional(v.array(LabeledTrackRequestSchema), []),
        intervals: v.optional(v.array(LabeledIntervalRequestSchema), []),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdData: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        index: v.optional(v.pipe(v.number(), v.integer())),
        number: v.optional(v.pipe(v.number(), v.integer())),
        quality: v.optional(v.picklist(['compressed', 'original'])),
        type: v.picklist(['chunk', 'context_image', 'frame']),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdDataMeta: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DataMetaReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiJobsIdDataMeta: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        deleted_frames: v.optional(v.array(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      }),
    )
    .output(DataMetaReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsIdDatasetExport: t.procedure
    .input(
      v.object({
        cloud_storage_id: v.optional(v.pipe(v.number(), v.integer())),
        filename: v.optional(v.string()),
        format: v.string(),
        id: v.pipe(v.number(), v.integer()),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
        save_images: v.optional(v.boolean(), false),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdPreview: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdValidationLayout: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(JobValidationLayoutReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiJobsIdValidationLayout: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        frame_selection_method: v.optional(
          v.pipe(
            FrameSelectionMethodSchema,
            v.description(
              'The method to use for frame selection of new real frames for honeypots in the job\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
            ),
          ),
        ),
        honeypot_real_frames: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description(
              'The list of frame ids. Applicable only to the "manual" frame selection method\n',
            ),
          ),
        ),
      }),
    )
    .output(JobValidationLayoutReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabels: t.procedure
    .input(
      v.partial(
        v.object({
          color: v.string(),
          filter: v.string(),
          job_id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          parent: v.string(),
          parent_id: v.pipe(v.number(), v.integer()),
          project_id: v.pipe(v.number(), v.integer()),
          search: v.string(),
          sort: v.string(),
          task_id: v.pipe(v.number(), v.integer()),
          type: v.picklist([
            'any',
            'cuboid',
            'ellipse',
            'mask',
            'points',
            'polygon',
            'polyline',
            'rectangle',
            'skeleton',
            'interval',
            'tag',
          ]),
        }),
      ),
    )
    .output(PaginatedLabelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabelsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(LabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabelsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabelsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
            ),
          ),
        ),
        attributes: v.pipe(
          v.optional(v.array(AttributeRequestSchema), []),
          v.description(
            'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Delete the label. Only applicable in the PATCH methods of a project or a task.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            LabelTypeSchema,
            v.description(
              'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
            ),
          ),
        ),
        svg: v.optional(v.string()),
        sublabels: v.optional(v.array(SublabelRequestSchema)),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambdaFunctions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLambdaFunctionsFuncId: t.procedure
    .input(v.object({ func_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLambdaFunctionsFuncId: t.procedure
    .input(
      v.object({
        func_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)),
        job: v.optional(v.pipe(v.number(), v.integer())),
        task: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambdaRequests: t.procedure.output(v.array(FunctionCallSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLambdaRequests: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.number(), v.integer())),
        function: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The name of the function to execute'),
        ),
        task: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The id of the task to be annotated'),
        ),
        job: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the job to be annotated'),
          ),
        ),
        max_distance: v.optional(v.pipe(v.number(), v.integer())),
        threshold: v.optional(v.number()),
        cleanup: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether existing annotations should be removed'),
        ),
        convMaskToPoly: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated; use conv_mask_to_poly instead'),
            v.metadata({ writeOnly: true }),
          ),
        ),
        conv_mask_to_poly: v.optional(
          v.pipe(v.boolean(), v.description('Convert mask shapes to polygons')),
        ),
        mapping: v.optional(
          v.pipe(
            v.record(v.string(), LabelMappingEntryRequestSchema),
            v.description('Label mapping from the model to the task labels'),
          ),
        ),
        roi: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(4)),
            v.description('Region of interest as [xtl, ytl, xbr, ybr]'),
          ),
        ),
      }),
    )
    .output(FunctionCallSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambdaRequestsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(FunctionCallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLambdaRequestsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMemberships: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          role: v.picklist(['worker', 'supervisor', 'maintainer', 'owner']),
          search: v.string(),
          sort: v.string(),
          user: v.string(),
        }),
      ),
    )
    .output(PaginatedMembershipReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembershipsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(MembershipReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMembershipsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMembershipsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), role: v.optional(RoleEnumSchema) }))
    .output(MembershipReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizations: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          name: v.string(),
          owner: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          slug: v.string(),
          sort: v.string(),
        }),
      ),
    )
    .output(PaginatedOrganizationReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrganizations: t.procedure
    .input(OrganizationWriteRequestSchema)
    .output(OrganizationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(OrganizationReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOrganizationsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiOrganizationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        slug: v.optional(
          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(16)),
        ),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        description: v.optional(v.string()),
        contact: v.optional(v.any()),
      }),
    )
    .output(OrganizationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProjects: t.procedure
    .input(
      v.partial(
        v.object({
          assignee: v.string(),
          filter: v.string(),
          name: v.string(),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          owner: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          sort: v.string(),
          status: v.picklist(['annotation', 'validation', 'completed']),
        }),
      ),
    )
    .output(PaginatedProjectReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjects: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.number(), v.integer())),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        labels: v.pipe(
          v.optional(v.array(PatchedLabelRequestSchema), []),
          v.metadata({ writeOnly: true }),
        ),
        owner_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
        ),
        assignee_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
        ),
        bug_tracker: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
        target_storage: v.optional(v.pipe(StorageRequestSchema, v.metadata({ writeOnly: true }))),
        source_storage: v.optional(v.pipe(StorageRequestSchema, v.metadata({ writeOnly: true }))),
      }),
    )
    .output(ProjectReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProjectsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ProjectReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiProjectsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiProjectsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
        labels: v.pipe(
          v.optional(v.array(PatchedLabelRequestSchema), []),
          v.metadata({ writeOnly: true }),
        ),
        owner_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
        ),
        assignee_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
        ),
        bug_tracker: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
        target_storage: v.optional(v.pipe(StorageRequestSchema, v.metadata({ writeOnly: true }))),
        source_storage: v.optional(v.pipe(StorageRequestSchema, v.metadata({ writeOnly: true }))),
        organization_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
        ),
      }),
    )
    .output(ProjectReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjectsIdBackupExport: t.procedure
    .input(
      v.object({
        cloud_storage_id: v.optional(v.pipe(v.number(), v.integer())),
        filename: v.optional(v.string()),
        id: v.pipe(v.number(), v.integer()),
        lightweight: v.optional(v.boolean(), true),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjectsIdDataset: t.procedure
    .input(
      v.object({
        cloud_storage_id: v.optional(v.pipe(v.number(), v.integer())),
        filename: v.optional(v.string()),
        format: v.optional(v.string()),
        id: v.pipe(v.number(), v.integer()),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
        dataset_file: v.file(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjectsIdDatasetExport: t.procedure
    .input(
      v.object({
        cloud_storage_id: v.optional(v.pipe(v.number(), v.integer())),
        filename: v.optional(v.string()),
        format: v.string(),
        id: v.pipe(v.number(), v.integer()),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
        save_images: v.optional(v.boolean(), false),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProjectsIdPreview: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjectsBackup: t.procedure
    .input(
      v.object({
        cloud_storage_id: v.optional(v.pipe(v.number(), v.integer())),
        filename: v.optional(v.string()),
        location: v.optional(v.picklist(['cloud_storage', 'local']), 'local'),
        org: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.number(), v.integer())),
        project_file: v.file(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityConflicts: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          frame: v.pipe(v.number(), v.integer()),
          job_id: v.pipe(v.number(), v.integer()),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          project_id: v.pipe(v.number(), v.integer()),
          report_id: v.pipe(v.number(), v.integer()),
          severity: v.literal('error'),
          sort: v.string(),
          task_id: v.pipe(v.number(), v.integer()),
          type: v.picklist([
            'missing_annotation',
            'extra_annotation',
            'mismatching_label',
            'mismatching_direction',
            'mismatching_attributes',
            'mismatching_groups',
            'covered_annotation',
          ]),
        }),
      ),
    )
    .output(PaginatedAnnotationConflictListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReports: t.procedure
    .input(
      v.object({
        filter: v.optional(v.string()),
        include_legacy: v.optional(v.boolean(), false),
        job_id: v.optional(v.pipe(v.number(), v.integer())),
        org: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
        parent_id: v.optional(v.pipe(v.number(), v.integer())),
        project_id: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
        target: v.optional(v.picklist(['job', 'project', 'task'])),
        task_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PaginatedQualityReportListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiQualityReports: t.procedure
    .input(
      v.partial(
        v.object({
          rq_id: v.string(),
          task_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ writeOnly: true })),
          project_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ writeOnly: true })),
        }),
      ),
    )
    .output(QualityReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(QualityReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsIdConfusion: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsIdConfusionMatrix: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['csv', 'json']), 'json'),
        id: v.pipe(v.number(), v.integer()),
        requirement: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(QualityReportConfusionMatrixSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsIdData: t.procedure
    .input(
      v.object({
        format: v.optional(v.literal('json'), 'json'),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettings: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          inherit: v.boolean(),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          parent_type: v.picklist(['project', 'task']),
          project_id: v.pipe(v.number(), v.integer()),
          sort: v.string(),
          task_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedQualitySettingsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettingsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(QualitySettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiQualitySettingsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        job_filter: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description(
              "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
            ),
          ),
        ),
        inherit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
            ),
          ),
        ),
        max_validations_per_job: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description(
              'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
            ),
          ),
        ),
        requirements: v.optional(v.array(QualityRequirementListItemRequestSchema)),
      }),
    )
    .output(QualitySettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiQualitySettingsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        job_filter: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description(
              "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
            ),
          ),
        ),
        inherit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
            ),
          ),
        ),
        max_validations_per_job: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description(
              'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
            ),
          ),
        ),
        requirements: v.optional(v.array(QualityRequirementListItemRequestSchema)),
      }),
    )
    .output(QualitySettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettingsRequirements: t.procedure
    .input(
      v.partial(
        v.object({
          annotation_type: v.picklist([
            'tag',
            'rectangle',
            'skeleton',
            'skeleton_keypoint',
            'points',
            'polyline',
            'mask',
            'polygon',
            'ellipse',
          ]),
          enabled: v.boolean(),
          filter: v.string(),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          project_id: v.pipe(v.number(), v.integer()),
          settings_id: v.pipe(v.number(), v.integer()),
          sort: v.string(),
          task_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedQualityRequirementListItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiQualitySettingsRequirements: t.procedure
    .input(QualityRequirementRequestSchema)
    .output(QualityRequirementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettingsRequirementsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(QualityRequirementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiQualitySettingsRequirementsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        settings_id: v.optional(v.pipe(v.number(), v.integer())),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
        sort_order: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filter: v.optional(v.string()),
        enabled: v.optional(v.boolean()),
        annotation_type: v.optional(
          v.nullable(v.union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        metric: v.optional(
          v.pipe(
            v.nullable(v.union([QualityTargetMetricSchema, NullEnumSchema])),
            v.description(
              'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
            ),
          ),
        ),
        required_score: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              'Defines the minimal quality requirements in terms of the selected target metric.',
            ),
          ),
        ),
        parent_requirement: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The parent requirement. Child requirements inherit comparison settings from it.',
            ),
          ),
        ),
        similarity_metric: v.optional(
          v.pipe(
            v.nullable(v.union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])),
            v.description(
              "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
            ),
          ),
        ),
        iou_threshold: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                SimilarityThresholdPolicyRequestSchema,
              ]),
            ),
            v.description(
              "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
            ),
          ),
        ),
        oks_threshold: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
            ),
          ),
        ),
        boundary_f_threshold: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
            ),
          ),
        ),
        boundary_f_tolerance: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0))),
            v.description(
              "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
            ),
          ),
        ),
        point_size: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
            ),
          ),
        ),
        point_size_base: v.optional(
          v.pipe(
            v.nullable(v.union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])),
            v.description(
              'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
            ),
          ),
        ),
        line_thickness: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
            ),
          ),
        ),
        match_orientation: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Enables or disables polyline orientation comparison'),
          ),
        ),
        line_orientation_threshold: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
            ),
          ),
        ),
        match_groups: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
            ),
          ),
        ),
        group_match_threshold: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
            ),
          ),
        ),
        check_covered_annotations: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Check for partially-covered annotations, useful in segmentation tasks\n',
            ),
          ),
        ),
        object_visibility_threshold: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
            ),
          ),
        ),
        panoptic_comparison: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Use only the visible part of the masks and polygons in comparisons\n'),
          ),
        ),
        attribute_comparison: v.optional(
          v.pipe(
            v.nullable(AttributeComparisonRequestSchema),
            v.description(
              'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
            ),
          ),
        ),
      }),
    )
    .output(QualityRequirementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiQualitySettingsRequirementsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiQualitySettingsRequirementsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        settings_id: v.optional(v.pipe(v.number(), v.integer())),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
        sort_order: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        filter: v.optional(v.string()),
        enabled: v.optional(v.boolean()),
        annotation_type: v.optional(
          v.nullable(v.union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        metric: v.optional(
          v.pipe(
            v.nullable(v.union([QualityTargetMetricSchema, NullEnumSchema])),
            v.description(
              'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
            ),
          ),
        ),
        required_score: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              'Defines the minimal quality requirements in terms of the selected target metric.',
            ),
          ),
        ),
        parent_requirement: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The parent requirement. Child requirements inherit comparison settings from it.',
            ),
          ),
        ),
        similarity_metric: v.optional(
          v.pipe(
            v.nullable(v.union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])),
            v.description(
              "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
            ),
          ),
        ),
        iou_threshold: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                SimilarityThresholdPolicyRequestSchema,
              ]),
            ),
            v.description(
              "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
            ),
          ),
        ),
        oks_threshold: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
            ),
          ),
        ),
        boundary_f_threshold: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
            ),
          ),
        ),
        boundary_f_tolerance: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0))),
            v.description(
              "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
            ),
          ),
        ),
        point_size: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
            ),
          ),
        ),
        point_size_base: v.optional(
          v.pipe(
            v.nullable(v.union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])),
            v.description(
              'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
            ),
          ),
        ),
        line_thickness: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
            ),
          ),
        ),
        match_orientation: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Enables or disables polyline orientation comparison'),
          ),
        ),
        line_orientation_threshold: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
            ),
          ),
        ),
        match_groups: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
            ),
          ),
        ),
        group_match_threshold: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
            ),
          ),
        ),
        check_covered_annotations: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Check for partially-covered annotations, useful in segmentation tasks\n',
            ),
          ),
        ),
        object_visibility_threshold: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
            v.description(
              "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
            ),
          ),
        ),
        panoptic_comparison: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Use only the visible part of the masks and polygons in comparisons\n'),
          ),
        ),
        attribute_comparison: v.optional(
          v.pipe(
            v.nullable(AttributeComparisonRequestSchema),
            v.description(
              'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
            ),
          ),
        ),
      }),
    )
    .output(QualityRequirementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiQualitySettingsRequirementsBulk: t.procedure
    .input(QualityRequirementBulkCreateRequestSchema)
    .output(v.array(QualityRequirementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRequests: t.procedure
    .input(
      v.partial(
        v.object({
          action: v.string(),
          filter: v.string(),
          format: v.string(),
          job_id: v.pipe(v.number(), v.integer()),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          project_id: v.pipe(v.number(), v.integer()),
          sort: v.string(),
          status: v.picklist(['queued', 'started', 'failed', 'finished']),
          subresource: v.string(),
          target: v.string(),
          task_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRequestsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRequestsIdCancel: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSchema: t.procedure
    .input(
      v.partial(
        v.object({
          lang: v.picklist([
            'af',
            'ar',
            'ar-dz',
            'ast',
            'az',
            'be',
            'bg',
            'bn',
            'br',
            'bs',
            'ca',
            'ckb',
            'cs',
            'cy',
            'da',
            'de',
            'dsb',
            'el',
            'en',
            'en-au',
            'en-gb',
            'eo',
            'es',
            'es-ar',
            'es-co',
            'es-mx',
            'es-ni',
            'es-ve',
            'et',
            'eu',
            'fa',
            'fi',
            'fr',
            'fy',
            'ga',
            'gd',
            'gl',
            'he',
            'hi',
            'hr',
            'hsb',
            'hu',
            'hy',
            'ia',
            'id',
            'ig',
            'io',
            'is',
            'it',
            'ja',
            'ka',
            'kab',
            'kk',
            'km',
            'kn',
            'ko',
            'ky',
            'lb',
            'lt',
            'lv',
            'mk',
            'ml',
            'mn',
            'mr',
            'ms',
            'my',
            'nb',
            'ne',
            'nl',
            'nn',
            'os',
            'pa',
            'pl',
            'pt',
            'pt-br',
            'ro',
            'ru',
            'sk',
            'sl',
            'sq',
            'sr',
            'sr-latn',
            'sv',
            'sw',
            'ta',
            'te',
            'tg',
            'th',
            'tk',
            'tr',
            'tt',
            'udm',
            'ug',
            'uk',
            'ur',
            'uz',
            'vi',
            'zh-hans',
            'zh-hant',
          ]),
          scheme: v.picklist(['json', 'yaml']),
        }),
      ),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerAbout: t.procedure.output(AboutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerAnnotationFormats: t.procedure.output(DatasetFormatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerPlugins: t.procedure.output(PluginsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerShare: t.procedure
    .input(v.partial(v.object({ directory: v.string(), search: v.string() })))
    .output(v.array(FileInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasks: t.procedure
    .input(
      v.partial(
        v.object({
          assignee: v.string(),
          dimension: v.picklist(['1d', '2d', '3d']),
          filter: v.string(),
          media_type: v.picklist(['image', 'point_cloud', 'audio']),
          mode: v.picklist(['annotation', 'interpolation']),
          name: v.string(),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          owner: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          project_id: v.pipe(v.number(), v.integer()),
          project_name: v.string(),
          search: v.string(),
          sort: v.string(),
          status: v.picklist(['annotation', 'validation', 'completed']),
          subset: v.string(),
          tracker_link: v.string(),
          validation_mode: v.picklist(['gt', 'gt_pool']),
        }),
      ),
    )
    .output(PaginatedTaskReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasks: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.number(), v.integer())),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        project_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        owner_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
        ),
        assignee_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
        ),
        bug_tracker: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
        overlap: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
        ),
        segment_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        ),
        labels: v.optional(v.array(PatchedLabelRequestSchema)),
        subset: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        target_storage: v.optional(StorageRequestSchema),
        source_storage: v.optional(StorageRequestSchema),
        initial_replicas: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description(
              'The number of replica jobs for each annotation job. Configured at task creation',
            ),
          ),
        ),
        consensus_replicas: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              "Deprecated. The number of replica jobs for each annotation job.\nUse 'initial_replicas' instead\n",
            ),
            v.metadata({ deprecated: true, writeOnly: true }),
          ),
        ),
      }),
    )
    .output(TaskReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(TaskReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTasksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
        project_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        owner_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
        ),
        assignee_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
        ),
        bug_tracker: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
        labels: v.optional(v.array(PatchedLabelRequestSchema)),
        subset: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        target_storage: v.optional(StorageRequestSchema),
        source_storage: v.optional(StorageRequestSchema),
        organization_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
        ),
      }),
    )
    .output(TaskReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdAnnotations: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(LabeledDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTasksIdAnnotations: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        version: v.optional(v.pipe(v.number(), v.integer()), 0),
        tags: v.optional(v.array(LabeledImageRequestSchema), []),
        shapes: v.optional(v.array(LabeledShapeRequestSchema), []),
        tracks: v.optional(v.array(LabeledTrackRequestSchema), []),
        intervals: v.optional(v.array(LabeledIntervalRequestSchema), []),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdAnnotations: t.procedure
    .input(
      v.object({
        cloud_storage_id: v.optional(v.pipe(v.number(), v.integer())),
        filename: v.optional(v.string()),
        format: v.optional(v.string()),
        id: v.pipe(v.number(), v.integer()),
        import_mode: v.optional(v.picklist(['append', 'replace']), 'replace'),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
        use_default_location: v.optional(v.boolean(), true),
        annotation_file: v.file(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTasksIdAnnotations: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksIdAnnotations: t.procedure
    .input(
      v.object({
        action: v.picklist(['create', 'delete', 'update']),
        id: v.pipe(v.number(), v.integer()),
        version: v.optional(v.pipe(v.number(), v.integer()), 0),
        tags: v.optional(v.array(LabeledImageRequestSchema), []),
        shapes: v.optional(v.array(LabeledShapeRequestSchema), []),
        tracks: v.optional(v.array(LabeledTrackRequestSchema), []),
        intervals: v.optional(v.array(LabeledIntervalRequestSchema), []),
      }),
    )
    .output(LabeledDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdBackupExport: t.procedure
    .input(
      v.object({
        cloud_storage_id: v.optional(v.pipe(v.number(), v.integer())),
        filename: v.optional(v.string()),
        id: v.pipe(v.number(), v.integer()),
        lightweight: v.optional(v.boolean(), true),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdData: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        number: v.optional(v.pipe(v.number(), v.integer())),
        quality: v.optional(v.picklist(['compressed', 'original'])),
        type: v.picklist(['chunk', 'context_image', 'frame']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdData: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        chunk_size: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
            v.description('Maximum number of frames per chunk'),
          ),
        ),
        image_quality: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description(
              'Image quality to use during annotation, required for image and video-based tasks',
            ),
          ),
        ),
        start_frame: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('First frame index'),
          ),
        ),
        stop_frame: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
            v.description('Last frame index'),
          ),
        ),
        frame_filter: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description("Frame filter. The only supported syntax is: 'step=N'"),
          ),
        ),
        client_files: v.pipe(
          v.optional(v.array(v.file()), []),
          v.description(
            '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          ),
        ),
        server_files: v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))), []),
          v.description(
            '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          ),
        ),
        remote_files: v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))), []),
          v.description(
            '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          ),
        ),
        use_zip_chunks: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
          ),
        ),
        server_files_exclude: v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))), []),
          v.description(
            "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
          ),
        ),
        cloud_storage_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        use_cache: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
          ),
        ),
        copy_data: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
          ),
        ),
        storage_method: v.optional(StorageMethodSchema),
        sorting_method: v.optional(SortingMethodSchema),
        filename_pattern: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description(
              'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
            ),
          ),
        ),
        job_file_mapping: v.optional(
          v.pipe(
            v.array(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)))),
            v.description(
              '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        upload_file_order: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
            v.description(
              'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        validation_params: v.optional(v.nullable(ValidationParamsRequestSchema)),
      }),
    )
    .output(DataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdDataMeta: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DataMetaReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksIdDataMeta: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        deleted_frames: v.optional(v.array(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        cloud_storage_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(DataMetaReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdDatasetExport: t.procedure
    .input(
      v.object({
        cloud_storage_id: v.optional(v.pipe(v.number(), v.integer())),
        filename: v.optional(v.string()),
        format: v.string(),
        id: v.pipe(v.number(), v.integer()),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
        save_images: v.optional(v.boolean(), false),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdPreview: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdStatus: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RqStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdValidationLayout: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(TaskValidationLayoutReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksIdValidationLayout: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        disabled_frames: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description('The list of frame ids to be excluded from validation\n'),
          ),
        ),
        frame_selection_method: v.optional(
          v.pipe(
            FrameSelectionMethodSchema,
            v.description(
              'The method to use for frame selection of new real frames for honeypots in the task\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
            ),
          ),
        ),
        honeypot_real_frames: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description(
              'The list of frame ids. Applicable only to the "manual" frame selection method\n',
            ),
          ),
        ),
      }),
    )
    .output(TaskValidationLayoutReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksBackup: t.procedure
    .input(
      v.object({
        cloud_storage_id: v.optional(v.pipe(v.number(), v.integer())),
        filename: v.optional(v.string()),
        location: v.optional(v.picklist(['cloud_storage', 'local']), 'local'),
        org: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.number(), v.integer())),
        task_file: v.file(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          first_name: v.string(),
          is_active: v.boolean(),
          last_name: v.string(),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          sort: v.string(),
          username: v.string(),
        }),
      ),
    )
    .output(PaginatedMetaUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        org: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(MetaUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        username: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
            v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
          ),
        ),
        first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
        last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
        email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        groups: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        is_staff: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Designates whether the user can log into this admin site.'),
          ),
        ),
        is_superuser: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Designates that this user has all permissions without explicitly assigning them.',
            ),
          ),
        ),
        is_active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
            ),
          ),
        ),
        cvat_usage_reason: v.optional(
          v.pipe(
            v.union([CvatUsageReasonEnumSchema, BlankEnumSchema]),
            v.description(
              'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
            ),
          ),
        ),
        primary_role: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A predefined role code or custom role text.'),
          ),
        ),
        planned_activities: v.optional(
          v.pipe(
            v.pipe(v.array(PlannedActivitiesEnumSchema), v.maxLength(6)),
            v.description('Predefined activity codes selected by the user.'),
          ),
        ),
        data_types: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
              v.maxLength(6),
            ),
            v.description('Predefined data type codes and optionally one custom value.'),
          ),
        ),
        discovery_source: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A predefined discovery source code or custom text.'),
          ),
        ),
      }),
    )
    .output(MetaUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersSelf: t.procedure.output(MetaUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiWebhooks: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          org: v.string(),
          org_id: v.pipe(v.number(), v.integer()),
          owner: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          project_id: v.pipe(v.number(), v.integer()),
          search: v.string(),
          sort: v.string(),
          target_url: v.string(),
          type: v.picklist(['organization', 'project', 'server']),
        }),
      ),
    )
    .output(PaginatedWebhookReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooks: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.number(), v.integer())),
        target_url: v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(8192)),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        type: WebhookTypeSchema,
        content_type: v.optional(WebhookContentTypeSchema),
        secret: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        is_active: v.optional(v.boolean()),
        enable_ssl: v.optional(v.boolean()),
        project_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
        ),
        events: v.pipe(v.array(EventsEnumSchema), v.metadata({ writeOnly: true })),
      }),
    )
    .output(WebhookReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(WebhookReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiWebhooksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        target_url: v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(8192)),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        type: WebhookTypeSchema,
        content_type: v.optional(WebhookContentTypeSchema),
        secret: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        is_active: v.optional(v.boolean()),
        enable_ssl: v.optional(v.boolean()),
        project_id: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ writeOnly: true })),
        ),
        events: v.pipe(v.array(EventsEnumSchema), v.metadata({ writeOnly: true })),
      }),
    )
    .output(WebhookReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebhooksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiWebhooksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        target_url: v.optional(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(8192)),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        content_type: v.optional(WebhookContentTypeSchema),
        secret: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        is_active: v.optional(v.boolean()),
        enable_ssl: v.optional(v.boolean()),
        events: v.optional(v.pipe(v.array(EventsEnumSchema), v.metadata({ writeOnly: true }))),
      }),
    )
    .output(WebhookReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksIdDeliveries: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        page_size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PaginatedWebhookDeliveryReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksIdDeliveriesDeliveryId: t.procedure
    .input(
      v.object({
        delivery_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(WebhookDeliveryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooksIdDeliveriesDeliveryIdRedelivery: t.procedure
    .input(
      v.object({
        delivery_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooksIdPing: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(WebhookDeliveryReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksEvents: t.procedure
    .input(
      v.object({
        type: v.optional(v.picklist(['all', 'organization', 'project', 'server']), 'all'),
      }),
    )
    .output(EventsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

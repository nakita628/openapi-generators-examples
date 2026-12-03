import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getApiAssetsUuid: t.procedure.input(z.object({ uuid: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiAssetsUuid: t.procedure.input(z.object({ uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAuthAccessTokens: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        name: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        read_only: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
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
    .input(z.object({ id: z.int() }))
    .output(AccessTokenReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthAccessTokensId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiAuthAccessTokensId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: "A free-form name for the token. Doesn't have to be unique" })
          .exactOptional(),
        expiry_date: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
          })
          .exactOptional(),
        read_only: z.boolean().exactOptional(),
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
      z.object({
        credentials_type: z
          .enum([
            'KEY_SECRET_KEY_PAIR',
            'ACCOUNT_NAME_TOKEN_PAIR',
            'KEY_FILE_PATH',
            'ANONYMOUS_ACCESS',
            'CONNECTION_STRING',
          ])
          .exactOptional(),
        filter: z.string().exactOptional(),
        name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        owner: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        provider_type: z
          .enum(['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE'])
          .exactOptional(),
        resource: z.string().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedCloudStorageReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCloudstorages: t.procedure
    .input(
      z.object({
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        provider_type: ProviderTypeEnumSchema,
        resource: z.string().min(1).max(222),
        display_name: z.string().min(1).max(63),
        owner: BasicUserRequestSchema.exactOptional(),
        credentials_type: CredentialsTypeEnumSchema,
        session_token: z.string().max(440).exactOptional(),
        account_name: z.string().max(24).exactOptional(),
        key: z.string().max(40).exactOptional(),
        secret_key: z.string().max(64).exactOptional(),
        connection_string: z.string().max(1024).exactOptional(),
        key_file: z.file().exactOptional(),
        specific_attributes: z.string().max(1024).exactOptional(),
        description: z.string().exactOptional(),
        manifests: z.array(z.string().min(1).max(1024)).default([]).exactOptional(),
      }),
    )
    .output(CloudStorageReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(CloudStorageReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCloudstoragesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiCloudstoragesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        provider_type: ProviderTypeEnumSchema.exactOptional(),
        resource: z.string().min(1).max(222).exactOptional(),
        display_name: z.string().min(1).max(63).exactOptional(),
        owner: BasicUserRequestSchema.exactOptional(),
        credentials_type: CredentialsTypeEnumSchema.exactOptional(),
        session_token: z.string().max(440).exactOptional(),
        account_name: z.string().max(24).exactOptional(),
        key: z.string().max(40).exactOptional(),
        secret_key: z.string().max(64).exactOptional(),
        connection_string: z.string().max(1024).exactOptional(),
        key_file: z.file().exactOptional(),
        specific_attributes: z.string().max(1024).exactOptional(),
        description: z.string().exactOptional(),
        manifests: z.array(z.string().min(1).max(1024)).default([]).exactOptional(),
      }),
    )
    .output(CloudStorageReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesIdActions: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesIdContentV2: t.procedure
    .input(
      z.object({
        id: z.int(),
        manifest_path: z.string().exactOptional(),
        next_token: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        prefix: z.string().exactOptional(),
      }),
    )
    .output(CloudStorageContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesIdPreview: t.procedure.input(z.object({ id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCloudstoragesIdStatus: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.enum(['AVAILABLE', 'NOT_FOUND', 'FORBIDDEN']))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        frame_id: z.int().exactOptional(),
        issue_id: z.int().exactOptional(),
        job_id: z.int().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        owner: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedCommentReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiComments: t.procedure
    .input(
      z.object({
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        issue: z.int(),
        message: z.string().min(1).exactOptional(),
      }),
    )
    .output(CommentReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(CommentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCommentsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiCommentsId: t.procedure
    .input(z.object({ id: z.int(), message: z.string().min(1).exactOptional() }))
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
      z.object({
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z.int().exactOptional(),
      }),
    )
    .output(PaginatedConsensusSettingsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsensusSettingsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ConsensusSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConsensusSettingsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        iou_threshold: z
          .number()
          .min(0)
          .max(1)
          .meta({ description: 'Pairwise annotation matching IoU threshold' })
          .exactOptional(),
      }),
    )
    .output(ConsensusSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEvents: t.procedure
    .input(
      z.object({
        action: z.literal('download').exactOptional(),
        filename: z.string().exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        job_id: z.int().exactOptional(),
        org_id: z.int().exactOptional(),
        project_id: z.int().exactOptional(),
        query_id: z.string().exactOptional(),
        task_id: z.int().exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        user_id: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEvents: t.procedure
    .input(
      z.object({
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        events: z.array(EventRequestSchema).default([]).exactOptional(),
        previous_event: EventRequestSchema.nullable().meta({ writeOnly: true }).exactOptional(),
        timestamp: z.iso.datetime({ offset: true }),
      }),
    )
    .output(ClientEventsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEventsExport: t.procedure
    .input(
      z.object({
        cloud_storage_id: z.int().exactOptional(),
        filename: z.string().exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        job_id: z.int().exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        org_id: z.int().exactOptional(),
        project_id: z.int().exactOptional(),
        task_id: z.int().exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        user_id: z.int().exactOptional(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGrowth: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PaginatedUserGrowthDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGrowthId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(UserGrowthDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGrowthId: t.procedure
    .input(
      z.object({
        id: z.string(),
        github_prompt_shown: z.boolean().exactOptional(),
        github_prompt_support_clicked: z.boolean().exactOptional(),
        promotion_notifications_allowed: z.boolean().exactOptional(),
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
    .input(z.object({ id: z.int() }))
    .output(AnnotationGuideReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGuidesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiGuidesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        task_id: z.int().nullable().exactOptional(),
        project_id: z.int().nullable().exactOptional(),
        markdown: z.string().exactOptional(),
      }),
    )
    .output(AnnotationGuideReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvitations: t.procedure
    .input(
      z.object({
        accepted: z.boolean().exactOptional(),
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        owner: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        user_id: z.int().exactOptional(),
      }),
    )
    .output(PaginatedInvitationReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvitations: t.procedure
    .input(
      z.object({
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        role: RoleEnumSchema,
        email: z.email().min(1),
      }),
    )
    .output(InvitationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvitationsKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(InvitationReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiInvitationsKey: t.procedure.input(z.object({ key: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiInvitationsKeyAccept: t.procedure
    .input(z.object({ key: z.string() }))
    .output(AcceptInvitationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvitationsKeyDecline: t.procedure.input(z.object({ key: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiInvitationsKeyResend: t.procedure.input(z.object({ key: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiIssues: t.procedure
    .input(
      z.object({
        assignee: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        frame_id: z.int().exactOptional(),
        job_id: z.int().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        owner: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        resolved: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z.int().exactOptional(),
      }),
    )
    .output(PaginatedIssueReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIssues: t.procedure
    .input(
      z.object({
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        frame: z.int().min(0).max(2147483647),
        position: z.array(z.number()),
        job: z.int(),
        assignee: z.int().nullable().exactOptional(),
        message: z.string().min(1),
        resolved: z.boolean().exactOptional(),
      }),
    )
    .output(IssueReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIssuesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(IssueReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIssuesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiIssuesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        position: z.array(z.number()).exactOptional(),
        assignee: z.int().nullable().exactOptional(),
        resolved: z.boolean().exactOptional(),
      }),
    )
    .output(IssueReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobs: t.procedure
    .input(
      z.object({
        assignee: z.string().exactOptional(),
        dimension: z.enum(['1d', '2d', '3d']).exactOptional(),
        filter: z.string().exactOptional(),
        media_type: z.enum(['image', 'point_cloud', 'audio']).exactOptional(),
        mode: z.enum(['annotation', 'interpolation']).exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        parent_job_id: z.int().exactOptional(),
        project_id: z.int().exactOptional(),
        project_name: z.string().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        stage: z.enum(['annotation', 'validation', 'acceptance']).exactOptional(),
        state: z.enum(['new', 'in progress', 'completed', 'rejected']).exactOptional(),
        task_id: z.int().exactOptional(),
        task_name: z.string().exactOptional(),
        type: z.enum(['annotation', 'ground_truth', 'replica']).exactOptional(),
      }),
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
    .input(z.object({ id: z.int() }))
    .output(JobReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJobsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiJobsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        assignee: z.int().nullable().exactOptional(),
        stage: JobStageSchema.exactOptional(),
        state: OperationStatusSchema.exactOptional(),
      }),
    )
    .output(JobReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdAnnotations: t.procedure
    .input(
      z.object({
        action: z.string().exactOptional(),
        cloud_storage_id: z.int().exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string().exactOptional(),
        id: z.int(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
      }),
    )
    .output(LabeledDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiJobsIdAnnotations: t.procedure
    .input(
      z.object({
        id: z.int(),
        version: z.int().default(0).exactOptional(),
        tags: z.array(LabeledImageRequestSchema).default([]).exactOptional(),
        shapes: z.array(LabeledShapeRequestSchema).default([]).exactOptional(),
        tracks: z.array(LabeledTrackRequestSchema).default([]).exactOptional(),
        intervals: z.array(LabeledIntervalRequestSchema).default([]).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsIdAnnotations: t.procedure
    .input(
      z.object({
        cloud_storage_id: z.int().exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string().exactOptional(),
        id: z.int(),
        import_mode: z.enum(['append', 'replace']).default('replace').exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        use_default_location: z.boolean().default(true).exactOptional(),
        annotation_file: z.file(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJobsIdAnnotations: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiJobsIdAnnotations: t.procedure
    .input(
      z.object({
        action: z.enum(['create', 'delete', 'update']),
        id: z.int(),
        version: z.int().default(0).exactOptional(),
        tags: z.array(LabeledImageRequestSchema).default([]).exactOptional(),
        shapes: z.array(LabeledShapeRequestSchema).default([]).exactOptional(),
        tracks: z.array(LabeledTrackRequestSchema).default([]).exactOptional(),
        intervals: z.array(LabeledIntervalRequestSchema).default([]).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdData: t.procedure
    .input(
      z.object({
        id: z.int(),
        index: z.int().exactOptional(),
        number: z.int().exactOptional(),
        quality: z.enum(['compressed', 'original']).exactOptional(),
        type: z.enum(['chunk', 'context_image', 'frame']),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdDataMeta: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DataMetaReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiJobsIdDataMeta: t.procedure
    .input(z.object({ id: z.int(), deleted_frames: z.array(z.int().min(0)).exactOptional() }))
    .output(DataMetaReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsIdDatasetExport: t.procedure
    .input(
      z.object({
        cloud_storage_id: z.int().exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string(),
        id: z.int(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        save_images: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdPreview: t.procedure.input(z.object({ id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiJobsIdValidationLayout: t.procedure
    .input(z.object({ id: z.int() }))
    .output(JobValidationLayoutReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiJobsIdValidationLayout: t.procedure
    .input(
      z.object({
        id: z.int(),
        frame_selection_method: FrameSelectionMethodSchema.meta({
          description:
            'The method to use for frame selection of new real frames for honeypots in the job\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
        }).exactOptional(),
        honeypot_real_frames: z
          .array(z.int().min(0))
          .meta({
            description:
              'The list of frame ids. Applicable only to the "manual" frame selection method\n',
          })
          .exactOptional(),
      }),
    )
    .output(JobValidationLayoutReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabels: t.procedure
    .input(
      z.object({
        color: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        job_id: z.int().exactOptional(),
        name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        parent: z.string().exactOptional(),
        parent_id: z.int().exactOptional(),
        project_id: z.int().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z.int().exactOptional(),
        type: z
          .enum([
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
          ])
          .exactOptional(),
      }),
    )
    .output(PaginatedLabelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabelsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(LabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabelsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiLabelsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).max(64).exactOptional(),
        color: z
          .string()
          .meta({
            description:
              'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
          })
          .exactOptional(),
        attributes: z
          .array(AttributeRequestSchema)
          .default([])
          .meta({
            description:
              'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
          })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description:
              'Delete the label. Only applicable in the PATCH methods of a project or a task.',
            writeOnly: true,
          })
          .exactOptional(),
        type: LabelTypeSchema.meta({
          description:
            'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
        }).exactOptional(),
        svg: z.string().exactOptional(),
        sublabels: z.array(SublabelRequestSchema).exactOptional(),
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
    .input(z.object({ func_id: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLambdaFunctionsFuncId: t.procedure
    .input(
      z.object({
        func_id: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/),
        job: z.int().exactOptional(),
        task: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambdaRequests: t.procedure.output(z.array(FunctionCallSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLambdaRequests: t.procedure
    .input(
      z.object({
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        function: z.string().min(1).meta({ description: 'The name of the function to execute' }),
        task: z.int().meta({ description: 'The id of the task to be annotated' }),
        job: z.int().meta({ description: 'The id of the job to be annotated' }).exactOptional(),
        max_distance: z.int().exactOptional(),
        threshold: z.number().exactOptional(),
        cleanup: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether existing annotations should be removed' })
          .exactOptional(),
        convMaskToPoly: z
          .boolean()
          .meta({ description: 'Deprecated; use conv_mask_to_poly instead', writeOnly: true })
          .exactOptional(),
        conv_mask_to_poly: z
          .boolean()
          .meta({ description: 'Convert mask shapes to polygons' })
          .exactOptional(),
        mapping: z
          .record(z.string(), LabelMappingEntryRequestSchema)
          .meta({ description: 'Label mapping from the model to the task labels' })
          .exactOptional(),
        roi: z
          .array(z.int())
          .length(4)
          .meta({ description: 'Region of interest as [xtl, ytl, xbr, ybr]' })
          .exactOptional(),
      }),
    )
    .output(FunctionCallSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambdaRequestsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(FunctionCallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLambdaRequestsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMemberships: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        role: z.enum(['worker', 'supervisor', 'maintainer', 'owner']).exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        user: z.string().exactOptional(),
      }),
    )
    .output(PaginatedMembershipReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembershipsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(MembershipReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMembershipsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiMembershipsId: t.procedure
    .input(z.object({ id: z.int(), role: RoleEnumSchema.exactOptional() }))
    .output(MembershipReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizations: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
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
    .input(z.object({ id: z.int() }))
    .output(OrganizationReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOrganizationsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiOrganizationsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(16)
          .exactOptional(),
        name: z.string().max(64).exactOptional(),
        description: z.string().exactOptional(),
        contact: z.any().exactOptional(),
      }),
    )
    .output(OrganizationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProjects: t.procedure
    .input(
      z.object({
        assignee: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        owner: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        status: z.enum(['annotation', 'validation', 'completed']).exactOptional(),
      }),
    )
    .output(PaginatedProjectReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjects: t.procedure
    .input(
      z.object({
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        name: z.string().min(1).max(256),
        labels: z
          .array(PatchedLabelRequestSchema)
          .default([])
          .meta({ writeOnly: true })
          .exactOptional(),
        owner_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
        assignee_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
        bug_tracker: z.string().max(2000).exactOptional(),
        target_storage: StorageRequestSchema.meta({ writeOnly: true }).exactOptional(),
        source_storage: StorageRequestSchema.meta({ writeOnly: true }).exactOptional(),
      }),
    )
    .output(ProjectReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProjectsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ProjectReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiProjectsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiProjectsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).max(256).exactOptional(),
        labels: z
          .array(PatchedLabelRequestSchema)
          .default([])
          .meta({ writeOnly: true })
          .exactOptional(),
        owner_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
        assignee_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
        bug_tracker: z.string().max(2000).exactOptional(),
        target_storage: StorageRequestSchema.meta({ writeOnly: true }).exactOptional(),
        source_storage: StorageRequestSchema.meta({ writeOnly: true }).exactOptional(),
        organization_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
      }),
    )
    .output(ProjectReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjectsIdBackupExport: t.procedure
    .input(
      z.object({
        cloud_storage_id: z.int().exactOptional(),
        filename: z.string().exactOptional(),
        id: z.int(),
        lightweight: z.boolean().default(true).exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjectsIdDataset: t.procedure
    .input(
      z.object({
        cloud_storage_id: z.int().exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string().exactOptional(),
        id: z.int(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        dataset_file: z.file(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjectsIdDatasetExport: t.procedure
    .input(
      z.object({
        cloud_storage_id: z.int().exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string(),
        id: z.int(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        save_images: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProjectsIdPreview: t.procedure.input(z.object({ id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiProjectsBackup: t.procedure
    .input(
      z.object({
        cloud_storage_id: z.int().exactOptional(),
        filename: z.string().exactOptional(),
        location: z.enum(['cloud_storage', 'local']).default('local').exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        project_file: z.file(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityConflicts: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        frame: z.int().exactOptional(),
        job_id: z.int().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        project_id: z.int().exactOptional(),
        report_id: z.int().exactOptional(),
        severity: z.literal('error').exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z.int().exactOptional(),
        type: z
          .enum([
            'missing_annotation',
            'extra_annotation',
            'mismatching_label',
            'mismatching_direction',
            'mismatching_attributes',
            'mismatching_groups',
            'covered_annotation',
          ])
          .exactOptional(),
      }),
    )
    .output(PaginatedAnnotationConflictListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReports: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        include_legacy: z.boolean().default(false).exactOptional(),
        job_id: z.int().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        parent_id: z.int().exactOptional(),
        project_id: z.int().exactOptional(),
        sort: z.string().exactOptional(),
        target: z.enum(['job', 'project', 'task']).exactOptional(),
        task_id: z.int().exactOptional(),
      }),
    )
    .output(PaginatedQualityReportListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiQualityReports: t.procedure
    .input(
      z.object({
        rq_id: z.string().exactOptional(),
        task_id: z.int().meta({ writeOnly: true }).exactOptional(),
        project_id: z.int().meta({ writeOnly: true }).exactOptional(),
      }),
    )
    .output(QualityReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(QualityReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsIdConfusion: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsIdConfusionMatrix: t.procedure
    .input(
      z.object({
        format: z.enum(['csv', 'json']).default('json').exactOptional(),
        id: z.int(),
        requirement: z.int(),
      }),
    )
    .output(QualityReportConfusionMatrixSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsIdData: t.procedure
    .input(z.object({ format: z.literal('json').default('json').exactOptional(), id: z.int() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettings: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        inherit: z.boolean().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        parent_type: z.enum(['project', 'task']).exactOptional(),
        project_id: z.int().exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z.int().exactOptional(),
      }),
    )
    .output(PaginatedQualitySettingsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettingsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(QualitySettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiQualitySettingsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        job_filter: z
          .string()
          .max(1024)
          .meta({
            description:
              "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
          })
          .exactOptional(),
        inherit: z
          .boolean()
          .meta({
            description:
              'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
          })
          .exactOptional(),
        max_validations_per_job: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
          })
          .exactOptional(),
        requirements: z.array(QualityRequirementListItemRequestSchema).exactOptional(),
      }),
    )
    .output(QualitySettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiQualitySettingsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        job_filter: z
          .string()
          .max(1024)
          .meta({
            description:
              "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
          })
          .exactOptional(),
        inherit: z
          .boolean()
          .meta({
            description:
              'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
          })
          .exactOptional(),
        max_validations_per_job: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
          })
          .exactOptional(),
        requirements: z.array(QualityRequirementListItemRequestSchema).exactOptional(),
      }),
    )
    .output(QualitySettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettingsRequirements: t.procedure
    .input(
      z.object({
        annotation_type: z
          .enum([
            'tag',
            'rectangle',
            'skeleton',
            'skeleton_keypoint',
            'points',
            'polyline',
            'mask',
            'polygon',
            'ellipse',
          ])
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        project_id: z.int().exactOptional(),
        settings_id: z.int().exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z.int().exactOptional(),
      }),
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
    .input(z.object({ id: z.int() }))
    .output(QualityRequirementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiQualitySettingsRequirementsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        settings_id: z.int().exactOptional(),
        name: z.string().min(1).max(250).exactOptional(),
        sort_order: z.int().min(-2147483648).max(2147483647).exactOptional(),
        filter: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        annotation_type: z
          .xor([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])
          .nullable()
          .exactOptional(),
        metric: z
          .xor([QualityTargetMetricSchema, NullEnumSchema])
          .nullable()
          .meta({
            description:
              'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
          })
          .exactOptional(),
        required_score: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              'Defines the minimal quality requirements in terms of the selected target metric.',
          })
          .exactOptional(),
        parent_requirement: z
          .int()
          .nullable()
          .meta({
            description:
              'The parent requirement. Child requirements inherit comparison settings from it.',
          })
          .exactOptional(),
        similarity_metric: z
          .xor([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])
          .nullable()
          .meta({
            description:
              "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
          })
          .exactOptional(),
        iou_threshold: z
          .xor([z.number().min(0).max(1), SimilarityThresholdPolicyRequestSchema])
          .nullable()
          .meta({
            description:
              "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
          })
          .exactOptional(),
        oks_threshold: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
          })
          .exactOptional(),
        boundary_f_threshold: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
          })
          .exactOptional(),
        boundary_f_tolerance: z
          .number()
          .min(0)
          .nullable()
          .meta({
            description:
              "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
          })
          .exactOptional(),
        point_size: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
          })
          .exactOptional(),
        point_size_base: z
          .xor([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])
          .nullable()
          .meta({
            description:
              'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
          })
          .exactOptional(),
        line_thickness: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
          })
          .exactOptional(),
        match_orientation: z
          .boolean()
          .nullable()
          .meta({ description: 'Enables or disables polyline orientation comparison' })
          .exactOptional(),
        line_orientation_threshold: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
          })
          .exactOptional(),
        match_groups: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
          })
          .exactOptional(),
        group_match_threshold: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
          })
          .exactOptional(),
        check_covered_annotations: z
          .boolean()
          .nullable()
          .meta({
            description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
          })
          .exactOptional(),
        object_visibility_threshold: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
          })
          .exactOptional(),
        panoptic_comparison: z
          .boolean()
          .nullable()
          .meta({
            description: 'Use only the visible part of the masks and polygons in comparisons\n',
          })
          .exactOptional(),
        attribute_comparison: AttributeComparisonRequestSchema.nullable()
          .meta({
            description:
              'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
          })
          .exactOptional(),
      }),
    )
    .output(QualityRequirementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiQualitySettingsRequirementsId: t.procedure
    .input(z.object({ id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiQualitySettingsRequirementsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        settings_id: z.int().exactOptional(),
        name: z.string().min(1).max(250).exactOptional(),
        sort_order: z.int().min(-2147483648).max(2147483647).exactOptional(),
        filter: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        annotation_type: z
          .xor([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema])
          .nullable()
          .exactOptional(),
        metric: z
          .xor([QualityTargetMetricSchema, NullEnumSchema])
          .nullable()
          .meta({
            description:
              'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
          })
          .exactOptional(),
        required_score: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              'Defines the minimal quality requirements in terms of the selected target metric.',
          })
          .exactOptional(),
        parent_requirement: z
          .int()
          .nullable()
          .meta({
            description:
              'The parent requirement. Child requirements inherit comparison settings from it.',
          })
          .exactOptional(),
        similarity_metric: z
          .xor([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema])
          .nullable()
          .meta({
            description:
              "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
          })
          .exactOptional(),
        iou_threshold: z
          .xor([z.number().min(0).max(1), SimilarityThresholdPolicyRequestSchema])
          .nullable()
          .meta({
            description:
              "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
          })
          .exactOptional(),
        oks_threshold: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
          })
          .exactOptional(),
        boundary_f_threshold: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
          })
          .exactOptional(),
        boundary_f_tolerance: z
          .number()
          .min(0)
          .nullable()
          .meta({
            description:
              "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
          })
          .exactOptional(),
        point_size: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
          })
          .exactOptional(),
        point_size_base: z
          .xor([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema])
          .nullable()
          .meta({
            description:
              'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
          })
          .exactOptional(),
        line_thickness: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
          })
          .exactOptional(),
        match_orientation: z
          .boolean()
          .nullable()
          .meta({ description: 'Enables or disables polyline orientation comparison' })
          .exactOptional(),
        line_orientation_threshold: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
          })
          .exactOptional(),
        match_groups: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
          })
          .exactOptional(),
        group_match_threshold: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
          })
          .exactOptional(),
        check_covered_annotations: z
          .boolean()
          .nullable()
          .meta({
            description: 'Check for partially-covered annotations, useful in segmentation tasks\n',
          })
          .exactOptional(),
        object_visibility_threshold: z
          .number()
          .min(0)
          .max(1)
          .nullable()
          .meta({
            description:
              "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
          })
          .exactOptional(),
        panoptic_comparison: z
          .boolean()
          .nullable()
          .meta({
            description: 'Use only the visible part of the masks and polygons in comparisons\n',
          })
          .exactOptional(),
        attribute_comparison: AttributeComparisonRequestSchema.nullable()
          .meta({
            description:
              'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
          })
          .exactOptional(),
      }),
    )
    .output(QualityRequirementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiQualitySettingsRequirementsBulk: t.procedure
    .input(QualityRequirementBulkCreateRequestSchema)
    .output(z.array(QualityRequirementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRequests: t.procedure
    .input(
      z.object({
        action: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        format: z.string().exactOptional(),
        job_id: z.int().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        project_id: z.int().exactOptional(),
        sort: z.string().exactOptional(),
        status: z.enum(['queued', 'started', 'failed', 'finished']).exactOptional(),
        subresource: z.string().exactOptional(),
        target: z.string().exactOptional(),
        task_id: z.int().exactOptional(),
      }),
    )
    .output(PaginatedRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRequestsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRequestsIdCancel: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSchema: t.procedure
    .input(
      z.object({
        lang: z
          .enum([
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
          ])
          .exactOptional(),
        scheme: z.enum(['json', 'yaml']).exactOptional(),
      }),
    )
    .output(z.object({}))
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
    .input(z.object({ directory: z.string().exactOptional(), search: z.string().exactOptional() }))
    .output(z.array(FileInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasks: t.procedure
    .input(
      z.object({
        assignee: z.string().exactOptional(),
        dimension: z.enum(['1d', '2d', '3d']).exactOptional(),
        filter: z.string().exactOptional(),
        media_type: z.enum(['image', 'point_cloud', 'audio']).exactOptional(),
        mode: z.enum(['annotation', 'interpolation']).exactOptional(),
        name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        owner: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        project_id: z.int().exactOptional(),
        project_name: z.string().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        status: z.enum(['annotation', 'validation', 'completed']).exactOptional(),
        subset: z.string().exactOptional(),
        tracker_link: z.string().exactOptional(),
        validation_mode: z.enum(['gt', 'gt_pool']).exactOptional(),
      }),
    )
    .output(PaginatedTaskReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasks: t.procedure
    .input(
      z.object({
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        name: z.string().min(1).max(256),
        project_id: z.int().nullable().exactOptional(),
        owner_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
        assignee_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
        bug_tracker: z.string().max(2000).exactOptional(),
        overlap: z.int().min(0).max(2147483647).nullable().exactOptional(),
        segment_size: z.int().min(0).max(2147483647).exactOptional(),
        labels: z.array(PatchedLabelRequestSchema).exactOptional(),
        subset: z.string().max(64).exactOptional(),
        target_storage: StorageRequestSchema.exactOptional(),
        source_storage: StorageRequestSchema.exactOptional(),
        initial_replicas: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({
            description:
              'The number of replica jobs for each annotation job. Configured at task creation',
          })
          .exactOptional(),
        consensus_replicas: z
          .int()
          .min(0)
          .meta({
            description:
              "Deprecated. The number of replica jobs for each annotation job.\nUse 'initial_replicas' instead\n",
            deprecated: true,
            writeOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(TaskReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TaskReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTasksId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiTasksId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().min(1).max(256).exactOptional(),
        project_id: z.int().nullable().exactOptional(),
        owner_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
        assignee_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
        bug_tracker: z.string().max(2000).exactOptional(),
        labels: z.array(PatchedLabelRequestSchema).exactOptional(),
        subset: z.string().max(64).exactOptional(),
        target_storage: StorageRequestSchema.exactOptional(),
        source_storage: StorageRequestSchema.exactOptional(),
        organization_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
      }),
    )
    .output(TaskReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdAnnotations: t.procedure
    .input(z.object({ id: z.int() }))
    .output(LabeledDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTasksIdAnnotations: t.procedure
    .input(
      z.object({
        id: z.int(),
        version: z.int().default(0).exactOptional(),
        tags: z.array(LabeledImageRequestSchema).default([]).exactOptional(),
        shapes: z.array(LabeledShapeRequestSchema).default([]).exactOptional(),
        tracks: z.array(LabeledTrackRequestSchema).default([]).exactOptional(),
        intervals: z.array(LabeledIntervalRequestSchema).default([]).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdAnnotations: t.procedure
    .input(
      z.object({
        cloud_storage_id: z.int().exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string().exactOptional(),
        id: z.int(),
        import_mode: z.enum(['append', 'replace']).default('replace').exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        use_default_location: z.boolean().default(true).exactOptional(),
        annotation_file: z.file(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTasksIdAnnotations: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiTasksIdAnnotations: t.procedure
    .input(
      z.object({
        action: z.enum(['create', 'delete', 'update']),
        id: z.int(),
        version: z.int().default(0).exactOptional(),
        tags: z.array(LabeledImageRequestSchema).default([]).exactOptional(),
        shapes: z.array(LabeledShapeRequestSchema).default([]).exactOptional(),
        tracks: z.array(LabeledTrackRequestSchema).default([]).exactOptional(),
        intervals: z.array(LabeledIntervalRequestSchema).default([]).exactOptional(),
      }),
    )
    .output(LabeledDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdBackupExport: t.procedure
    .input(
      z.object({
        cloud_storage_id: z.int().exactOptional(),
        filename: z.string().exactOptional(),
        id: z.int(),
        lightweight: z.boolean().default(true).exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdData: t.procedure
    .input(
      z.object({
        id: z.int(),
        number: z.int().exactOptional(),
        quality: z.enum(['compressed', 'original']).exactOptional(),
        type: z.enum(['chunk', 'context_image', 'frame']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdData: t.procedure
    .input(
      z.object({
        id: z.int(),
        chunk_size: z
          .int()
          .min(0)
          .max(2147483647)
          .nullable()
          .meta({ description: 'Maximum number of frames per chunk' })
          .exactOptional(),
        image_quality: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              'Image quality to use during annotation, required for image and video-based tasks',
          })
          .exactOptional(),
        start_frame: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'First frame index' })
          .exactOptional(),
        stop_frame: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'Last frame index' })
          .exactOptional(),
        frame_filter: z
          .string()
          .max(256)
          .meta({ description: "Frame filter. The only supported syntax is: 'step=N'" })
          .exactOptional(),
        client_files: z
          .array(z.file())
          .default([])
          .meta({
            description:
              '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          })
          .exactOptional(),
        server_files: z
          .array(z.string().min(1).max(1024))
          .default([])
          .meta({
            description:
              '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          })
          .exactOptional(),
        remote_files: z
          .array(z.string().min(1).max(1024))
          .default([])
          .meta({
            description:
              '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          })
          .exactOptional(),
        use_zip_chunks: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
          })
          .exactOptional(),
        server_files_exclude: z
          .array(z.string().min(1).max(1024))
          .default([])
          .meta({
            description:
              "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
          })
          .exactOptional(),
        cloud_storage_id: z
          .int()
          .nullable()
          .meta({
            description:
              'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
            writeOnly: true,
          })
          .exactOptional(),
        use_cache: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
          })
          .exactOptional(),
        copy_data: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
          })
          .exactOptional(),
        storage_method: StorageMethodSchema.exactOptional(),
        sorting_method: SortingMethodSchema.exactOptional(),
        filename_pattern: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
          })
          .exactOptional(),
        job_file_mapping: z
          .array(z.array(z.string().min(1).max(1024)))
          .meta({
            description:
              '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
            writeOnly: true,
          })
          .exactOptional(),
        upload_file_order: z
          .array(z.string().min(1).max(1024))
          .meta({
            description:
              'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
            writeOnly: true,
          })
          .exactOptional(),
        validation_params: ValidationParamsRequestSchema.nullable().exactOptional(),
      }),
    )
    .output(DataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdDataMeta: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DataMetaReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksIdDataMeta: t.procedure
    .input(
      z.object({
        id: z.int(),
        deleted_frames: z.array(z.int().min(0)).exactOptional(),
        cloud_storage_id: z.int().nullable().exactOptional(),
      }),
    )
    .output(DataMetaReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdDatasetExport: t.procedure
    .input(
      z.object({
        cloud_storage_id: z.int().exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string(),
        id: z.int(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        save_images: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdPreview: t.procedure.input(z.object({ id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTasksIdStatus: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RqStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdValidationLayout: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TaskValidationLayoutReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksIdValidationLayout: t.procedure
    .input(
      z.object({
        id: z.int(),
        disabled_frames: z
          .array(z.int().min(0))
          .meta({ description: 'The list of frame ids to be excluded from validation\n' })
          .exactOptional(),
        frame_selection_method: FrameSelectionMethodSchema.meta({
          description:
            'The method to use for frame selection of new real frames for honeypots in the task\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
        }).exactOptional(),
        honeypot_real_frames: z
          .array(z.int().min(0))
          .meta({
            description:
              'The list of frame ids. Applicable only to the "manual" frame selection method\n',
          })
          .exactOptional(),
      }),
    )
    .output(TaskValidationLayoutReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksBackup: t.procedure
    .input(
      z.object({
        cloud_storage_id: z.int().exactOptional(),
        filename: z.string().exactOptional(),
        location: z.enum(['cloud_storage', 'local']).default('local').exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        task_file: z.file(),
      }),
    )
    .output(RqIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        is_active: z.boolean().exactOptional(),
        last_name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    )
    .output(PaginatedMetaUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersId: t.procedure
    .input(
      z.object({ id: z.int(), org: z.string().exactOptional(), org_id: z.int().exactOptional() }),
    )
    .output(MetaUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiUsersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        username: z
          .string()
          .regex(/^[\w.@+-]+$/)
          .min(1)
          .max(150)
          .meta({
            description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
          })
          .exactOptional(),
        first_name: z.string().max(150).exactOptional(),
        last_name: z.string().max(150).exactOptional(),
        email: z.email().max(254).exactOptional(),
        groups: z.array(z.string().min(1)).exactOptional(),
        is_staff: z
          .boolean()
          .meta({ description: 'Designates whether the user can log into this admin site.' })
          .exactOptional(),
        is_superuser: z
          .boolean()
          .meta({
            description:
              'Designates that this user has all permissions without explicitly assigning them.',
          })
          .exactOptional(),
        is_active: z
          .boolean()
          .meta({
            description:
              'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          })
          .exactOptional(),
        cvat_usage_reason: z
          .xor([CvatUsageReasonEnumSchema, BlankEnumSchema])
          .meta({
            description:
              'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
          })
          .exactOptional(),
        primary_role: z
          .string()
          .max(255)
          .meta({ description: 'A predefined role code or custom role text.' })
          .exactOptional(),
        planned_activities: z
          .array(PlannedActivitiesEnumSchema)
          .max(6)
          .meta({ description: 'Predefined activity codes selected by the user.' })
          .exactOptional(),
        data_types: z
          .array(z.string().min(1).max(255))
          .max(6)
          .meta({ description: 'Predefined data type codes and optionally one custom value.' })
          .exactOptional(),
        discovery_source: z
          .string()
          .max(255)
          .meta({ description: 'A predefined discovery source code or custom text.' })
          .exactOptional(),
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
      z.object({
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        owner: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        project_id: z.int().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        target_url: z.string().exactOptional(),
        type: z.enum(['organization', 'project', 'server']).exactOptional(),
      }),
    )
    .output(PaginatedWebhookReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooks: t.procedure
    .input(
      z.object({
        org: z.string().exactOptional(),
        org_id: z.int().exactOptional(),
        target_url: z.url().min(1).max(8192),
        description: z.string().max(128).exactOptional(),
        type: WebhookTypeSchema,
        content_type: WebhookContentTypeSchema.exactOptional(),
        secret: z.string().max(64).exactOptional(),
        is_active: z.boolean().exactOptional(),
        enable_ssl: z.boolean().exactOptional(),
        project_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
        events: z.array(EventsEnumSchema).meta({ writeOnly: true }),
      }),
    )
    .output(WebhookReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(WebhookReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiWebhooksId: t.procedure
    .input(
      z.object({
        id: z.int(),
        target_url: z.url().min(1).max(8192),
        description: z.string().max(128).exactOptional(),
        type: WebhookTypeSchema,
        content_type: WebhookContentTypeSchema.exactOptional(),
        secret: z.string().max(64).exactOptional(),
        is_active: z.boolean().exactOptional(),
        enable_ssl: z.boolean().exactOptional(),
        project_id: z.int().nullable().meta({ writeOnly: true }).exactOptional(),
        events: z.array(EventsEnumSchema).meta({ writeOnly: true }),
      }),
    )
    .output(WebhookReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebhooksId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiWebhooksId: t.procedure
    .input(
      z.object({
        id: z.int(),
        target_url: z.url().min(1).max(8192).exactOptional(),
        description: z.string().max(128).exactOptional(),
        content_type: WebhookContentTypeSchema.exactOptional(),
        secret: z.string().max(64).exactOptional(),
        is_active: z.boolean().exactOptional(),
        enable_ssl: z.boolean().exactOptional(),
        events: z.array(EventsEnumSchema).meta({ writeOnly: true }).exactOptional(),
      }),
    )
    .output(WebhookReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksIdDeliveries: t.procedure
    .input(
      z.object({ id: z.int(), page: z.int().exactOptional(), page_size: z.int().exactOptional() }),
    )
    .output(PaginatedWebhookDeliveryReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksIdDeliveriesDeliveryId: t.procedure
    .input(z.object({ delivery_id: z.string().regex(/^\d+$/), id: z.int() }))
    .output(WebhookDeliveryReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooksIdDeliveriesDeliveryIdRedelivery: t.procedure
    .input(z.object({ delivery_id: z.string().regex(/^\d+$/), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooksIdPing: t.procedure
    .input(z.object({ id: z.int() }))
    .output(WebhookDeliveryReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksEvents: t.procedure
    .input(
      z.object({
        type: z.enum(['all', 'organization', 'project', 'server']).default('all').exactOptional(),
      }),
    )
    .output(EventsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

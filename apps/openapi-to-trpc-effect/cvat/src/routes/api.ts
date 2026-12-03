import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  postApiAssets: t.procedure.output(Schema.toStandardSchemaV1(AssetReadSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAssetsUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAssetsUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthAccessTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          read_only: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAccessTokenReadListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthAccessTokens: t.procedure
    .input(Schema.toStandardSchemaV1(AccessTokenWriteRequestSchema))
    .output(Schema.toStandardSchemaV1(AccessTokenReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthAccessTokensId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(AccessTokenReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAuthAccessTokensId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAuthAccessTokensId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: "A free-form name for the token. Doesn't have to be unique",
            }),
          ),
          expiry_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Once the token expires, clients cannot use it anymore.\nIf not set, the token will not expire.\n',
            }),
          ),
          read_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessTokenReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthAccessTokensSelf: t.procedure
    .output(Schema.toStandardSchemaV1(AccessTokenReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthLogin: t.procedure
    .input(Schema.toStandardSchemaV1(LoginSerializerExRequestSchema))
    .output(Schema.toStandardSchemaV1(TokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthLogout: t.procedure
    .output(Schema.toStandardSchemaV1(RestAuthDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthPasswordChange: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordChangeRequestSchema))
    .output(Schema.toStandardSchemaV1(RestAuthDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthPasswordReset: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordResetSerializerExRequestSchema))
    .output(Schema.toStandardSchemaV1(RestAuthDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthPasswordResetConfirm: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordResetConfirmRequestSchema))
    .output(Schema.toStandardSchemaV1(RestAuthDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthRegister: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterSerializerExRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterSerializerExSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthRules: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCloudstorages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credentials_type: Schema.optionalKey(
            Schema.Literals([
              'KEY_SECRET_KEY_PAIR',
              'ACCOUNT_NAME_TOKEN_PAIR',
              'KEY_FILE_PATH',
              'ANONYMOUS_ACCESS',
              'CONNECTION_STRING',
            ]),
          ),
          filter: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider_type: Schema.optionalKey(
            Schema.Literals(['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE']),
          ),
          resource: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedCloudStorageReadListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCloudstorages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider_type: ProviderTypeEnumSchema,
          resource: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 222, {
              expected: 'a string of at most 222 characters',
            }),
          ),
          display_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ),
          owner: Schema.optionalKey(BasicUserRequestSchema),
          credentials_type: CredentialsTypeEnumSchema,
          session_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 440, {
                expected: 'a string of at most 440 characters',
              }),
            ),
          ),
          account_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 24, {
                expected: 'a string of at most 24 characters',
              }),
            ),
          ),
          key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ),
          ),
          secret_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          connection_string: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          key_file: Schema.optionalKey(Schema.instanceOf(File)),
          specific_attributes: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(Schema.String),
          manifests: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudStorageReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(CloudStorageReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCloudstoragesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCloudstoragesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          provider_type: Schema.optionalKey(ProviderTypeEnumSchema),
          resource: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 222, {
                expected: 'a string of at most 222 characters',
              }),
            ),
          ),
          display_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
          ),
          owner: Schema.optionalKey(BasicUserRequestSchema),
          credentials_type: Schema.optionalKey(CredentialsTypeEnumSchema),
          session_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 440, {
                expected: 'a string of at most 440 characters',
              }),
            ),
          ),
          account_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 24, {
                expected: 'a string of at most 24 characters',
              }),
            ),
          ),
          key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ),
          ),
          secret_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          connection_string: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          key_file: Schema.optionalKey(Schema.instanceOf(File)),
          specific_attributes: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(Schema.String),
          manifests: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudStorageReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesIdActions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesIdContentV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          manifest_path: Schema.optionalKey(Schema.String),
          next_token: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          prefix: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudStorageContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesIdPreview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCloudstoragesIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Literals(['AVAILABLE', 'NOT_FOUND', 'FORBIDDEN'])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          frame_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          issue_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          job_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedCommentReadListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          issue: Schema.Number.check(Schema.isInt()),
          message: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(CommentReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCommentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCommentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          message: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsensusMerges: t.procedure
    .input(Schema.toStandardSchemaV1(ConsensusMergeCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(RqIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsensusSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedConsensusSettingsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsensusSettingsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ConsensusSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConsensusSettingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          iou_threshold: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            ).annotate({ description: 'Pairwise annotation matching IoU threshold' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsensusSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.Literal('download')),
          filename: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          job_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          query_id: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          events: Schema.Array(EventRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          previous_event: Schema.optionalKey(
            Schema.NullOr(EventRequestSchema).annotate({ writeOnly: true }),
          ),
          timestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientEventsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEventsExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filename: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          job_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RqIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGrowth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedUserGrowthDataListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGrowthId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserGrowthDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGrowthId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          github_prompt_shown: Schema.optionalKey(Schema.Boolean),
          github_prompt_support_clicked: Schema.optionalKey(Schema.Boolean),
          promotion_notifications_allowed: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserGrowthDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiGuides: t.procedure
    .input(Schema.toStandardSchemaV1(AnnotationGuideWriteRequestSchema))
    .output(Schema.toStandardSchemaV1(AnnotationGuideReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGuidesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(AnnotationGuideReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiGuidesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiGuidesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          task_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          project_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          markdown: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotationGuideReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accepted: Schema.optionalKey(Schema.Boolean),
          filter: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedInvitationReadListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          role: RoleEnumSchema,
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvitationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvitationsKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(InvitationReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiInvitationsKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvitationsKeyAccept: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(AcceptInvitationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvitationsKeyDecline: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvitationsKeyResend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignee: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          frame_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          job_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          resolved: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedIssueReadListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          frame: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          position: Schema.Array(Schema.Number),
          job: Schema.Number.check(Schema.isInt()),
          assignee: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          message: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          resolved: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIssuesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(IssueReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIssuesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIssuesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          position: Schema.optionalKey(Schema.Array(Schema.Number)),
          assignee: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          resolved: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignee: Schema.optionalKey(Schema.String),
          dimension: Schema.optionalKey(Schema.Literals(['1d', '2d', '3d'])),
          filter: Schema.optionalKey(Schema.String),
          media_type: Schema.optionalKey(Schema.Literals(['image', 'point_cloud', 'audio'])),
          mode: Schema.optionalKey(Schema.Literals(['annotation', 'interpolation'])),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parent_job_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project_name: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          stage: Schema.optionalKey(Schema.Literals(['annotation', 'validation', 'acceptance'])),
          state: Schema.optionalKey(
            Schema.Literals(['new', 'in progress', 'completed', 'rejected']),
          ),
          task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          task_name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['annotation', 'ground_truth', 'replica'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedJobReadListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobs: t.procedure
    .input(Schema.toStandardSchemaV1(JobWriteRequestSchema))
    .output(Schema.toStandardSchemaV1(JobReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(JobReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJobsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiJobsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          assignee: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          stage: Schema.optionalKey(JobStageSchema),
          state: Schema.optionalKey(OperationStatusSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          cloud_storage_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filename: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          id: Schema.Number.check(Schema.isInt()),
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabeledDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiJobsIdAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          version: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          tags: Schema.Array(LabeledImageRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          shapes: Schema.Array(LabeledShapeRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          tracks: Schema.Array(LabeledTrackRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          intervals: Schema.Array(LabeledIntervalRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsIdAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filename: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          id: Schema.Number.check(Schema.isInt()),
          import_mode: Schema.Literals(['append', 'replace']).pipe(
            Schema.withDecodingDefault(Effect.succeed('replace')),
          ),
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
          use_default_location: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          annotation_file: Schema.instanceOf(File),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RqIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJobsIdAnnotations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiJobsIdAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['create', 'delete', 'update']),
          id: Schema.Number.check(Schema.isInt()),
          version: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          tags: Schema.Array(LabeledImageRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          shapes: Schema.Array(LabeledShapeRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          tracks: Schema.Array(LabeledTrackRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          intervals: Schema.Array(LabeledIntervalRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          quality: Schema.optionalKey(Schema.Literals(['compressed', 'original'])),
          type: Schema.Literals(['chunk', 'context_image', 'frame']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdDataMeta: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(DataMetaReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiJobsIdDataMeta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          deleted_frames: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataMetaReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsIdDatasetExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filename: Schema.optionalKey(Schema.String),
          format: Schema.String,
          id: Schema.Number.check(Schema.isInt()),
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
          save_images: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RqIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdPreview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsIdValidationLayout: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(JobValidationLayoutReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiJobsIdValidationLayout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          frame_selection_method: Schema.optionalKey(
            FrameSelectionMethodSchema.annotate({
              description:
                'The method to use for frame selection of new real frames for honeypots in the job\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
            }),
          ),
          honeypot_real_frames: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description:
                'The list of frame ids. Applicable only to the "manual" frame selection method\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobValidationLayoutReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          color: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parent: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          type: Schema.optionalKey(
            Schema.Literals([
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
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedLabelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hex value for the RGB color. Will be generated automatically, unless specified explicitly.',
            }),
          ),
          attributes: Schema.Array(AttributeRequestSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({
              description:
                'The list of attributes. To remove an attribute, pass the full attribute body with deleted=true. Related annotation attribute values will be deleted.',
            }),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Delete the label. Only applicable in the PATCH methods of a project or a task.',
              writeOnly: true,
            }),
          ),
          type: Schema.optionalKey(
            LabelTypeSchema.annotate({
              description:
                'Associated annotation type for this label\n\n* `any` - ANY\n* `cuboid` - CUBOID\n* `ellipse` - ELLIPSE\n* `mask` - MASK\n* `points` - POINTS\n* `polygon` - POLYGON\n* `polyline` - POLYLINE\n* `rectangle` - RECTANGLE\n* `skeleton` - SKELETON\n* `interval` - INTERVAL\n* `tag` - TAG',
            }),
          ),
          svg: Schema.optionalKey(Schema.String),
          sublabels: Schema.optionalKey(Schema.Array(SublabelRequestSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambdaFunctions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLambdaFunctionsFuncId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          func_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLambdaFunctionsFuncId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          func_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)),
          job: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          task: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambdaRequests: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(FunctionCallSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLambdaRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          function: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The name of the function to execute' }),
          task: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The id of the task to be annotated',
          }),
          job: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the job to be annotated',
            }),
          ),
          max_distance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          threshold: Schema.optionalKey(Schema.Number),
          cleanup: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Whether existing annotations should be removed',
          }),
          convMaskToPoly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated; use conv_mask_to_poly instead',
              writeOnly: true,
            }),
          ),
          conv_mask_to_poly: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Convert mask shapes to polygons' }),
          ),
          mapping: Schema.optionalKey(
            Schema.Record(Schema.String, LabelMappingEntryRequestSchema).annotate({
              description: 'Label mapping from the model to the task labels',
            }),
          ),
          roi: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt()))
              .check(Schema.isBetweenLength(4, 4))
              .annotate({ description: 'Region of interest as [xtl, ytl, xbr, ybr]' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FunctionCallSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLambdaRequestsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(FunctionCallSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLambdaRequestsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          role: Schema.optionalKey(
            Schema.Literals(['worker', 'supervisor', 'maintainer', 'owner']),
          ),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedMembershipReadListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMembershipsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(MembershipReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMembershipsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMembershipsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          role: Schema.optionalKey(RoleEnumSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembershipReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedOrganizationReadListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrganizations: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationWriteRequestSchema))
    .output(Schema.toStandardSchemaV1(OrganizationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrganizationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(OrganizationReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOrganizationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiOrganizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          slug: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 16, {
                expected: 'a string of at most 16 characters',
              }),
            ),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignee: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['annotation', 'validation', 'completed'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedProjectReadListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          labels: Schema.Array(PatchedLabelRequestSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ writeOnly: true }),
          owner_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
          ),
          assignee_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
          ),
          bug_tracker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          target_storage: Schema.optionalKey(StorageRequestSchema.annotate({ writeOnly: true })),
          source_storage: Schema.optionalKey(StorageRequestSchema.annotate({ writeOnly: true })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProjectsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ProjectReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiProjectsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiProjectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          labels: Schema.Array(PatchedLabelRequestSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ writeOnly: true }),
          owner_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
          ),
          assignee_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
          ),
          bug_tracker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          target_storage: Schema.optionalKey(StorageRequestSchema.annotate({ writeOnly: true })),
          source_storage: Schema.optionalKey(StorageRequestSchema.annotate({ writeOnly: true })),
          organization_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjectsIdBackupExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filename: Schema.optionalKey(Schema.String),
          id: Schema.Number.check(Schema.isInt()),
          lightweight: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RqIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjectsIdDataset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filename: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          id: Schema.Number.check(Schema.isInt()),
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
          dataset_file: Schema.instanceOf(File),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RqIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjectsIdDatasetExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filename: Schema.optionalKey(Schema.String),
          format: Schema.String,
          id: Schema.Number.check(Schema.isInt()),
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
          save_images: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RqIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProjectsIdPreview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProjectsBackup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filename: Schema.optionalKey(Schema.String),
          location: Schema.Literals(['cloud_storage', 'local']).pipe(
            Schema.withDecodingDefault(Effect.succeed('local')),
          ),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project_file: Schema.instanceOf(File),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RqIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityConflicts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          frame: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          job_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          report_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          severity: Schema.optionalKey(Schema.Literal('error')),
          sort: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          type: Schema.optionalKey(
            Schema.Literals([
              'missing_annotation',
              'extra_annotation',
              'mismatching_label',
              'mismatching_direction',
              'mismatching_attributes',
              'mismatching_groups',
              'covered_annotation',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAnnotationConflictListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          include_legacy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          job_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parent_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
          target: Schema.optionalKey(Schema.Literals(['job', 'project', 'task'])),
          task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedQualityReportListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiQualityReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rq_id: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ writeOnly: true }),
          ),
          project_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ writeOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QualityReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(QualityReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsIdConfusion: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsIdConfusionMatrix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['csv', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          id: Schema.Number.check(Schema.isInt()),
          requirement: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QualityReportConfusionMatrixSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualityReportsIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literal('json').pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          inherit: Schema.optionalKey(Schema.Boolean),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parent_type: Schema.optionalKey(Schema.Literals(['project', 'task'])),
          project_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedQualitySettingsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettingsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(QualitySettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiQualitySettingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          job_filter: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description:
                "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
            }),
          ),
          inherit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
            }),
          ),
          max_validations_per_job: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
            }),
          ),
          requirements: Schema.optionalKey(Schema.Array(QualityRequirementListItemRequestSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QualitySettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiQualitySettingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          job_filter: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description:
                "A JSON-based logic expression used to filter jobs for quality validation.\nThe filter supports various terms to specify conditions on job: ['assignee', 'id', 'stage', 'state', 'task_id', 'task_name', 'type']\n",
            }),
          ),
          inherit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow using project settings when computing task quality.\nOnly applicable to task quality settings inside projects\n',
            }),
          ),
          max_validations_per_job: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                'The maximum number of job validation attempts for the job assignee.\nThe job can be automatically accepted if the job quality is above the required\nthreshold, defined by the target threshold parameter.\n',
            }),
          ),
          requirements: Schema.optionalKey(Schema.Array(QualityRequirementListItemRequestSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QualitySettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettingsRequirements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          annotation_type: Schema.optionalKey(
            Schema.Literals([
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
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          filter: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          settings_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedQualityRequirementListItemListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiQualitySettingsRequirements: t.procedure
    .input(Schema.toStandardSchemaV1(QualityRequirementRequestSchema))
    .output(Schema.toStandardSchemaV1(QualityRequirementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQualitySettingsRequirementsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(QualityRequirementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiQualitySettingsRequirementsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          settings_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ),
          ),
          sort_order: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          filter: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          annotation_type: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]),
            ),
          ),
          metric: Schema.optionalKey(
            Schema.NullOr(Schema.Union([QualityTargetMetricSchema, NullEnumSchema])).annotate({
              description:
                'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
            }),
          ),
          required_score: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                'Defines the minimal quality requirements in terms of the selected target metric.',
            }),
          ),
          parent_requirement: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The parent requirement. Child requirements inherit comparison settings from it.',
            }),
          ),
          similarity_metric: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema]),
            ).annotate({
              description:
                "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
            }),
          ),
          iou_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
                SimilarityThresholdPolicyRequestSchema,
              ]),
            ).annotate({
              description:
                "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
            }),
          ),
          oks_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
            }),
          ),
          boundary_f_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
            }),
          ),
          boundary_f_tolerance: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
              description:
                "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
            }),
          ),
          point_size: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
            }),
          ),
          point_size_base: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema]),
            ).annotate({
              description:
                'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
            }),
          ),
          line_thickness: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
            }),
          ),
          match_orientation: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Enables or disables polyline orientation comparison',
            }),
          ),
          line_orientation_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
            }),
          ),
          match_groups: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
            }),
          ),
          group_match_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
            }),
          ),
          check_covered_annotations: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Check for partially-covered annotations, useful in segmentation tasks\n',
            }),
          ),
          object_visibility_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
            }),
          ),
          panoptic_comparison: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Use only the visible part of the masks and polygons in comparisons\n',
            }),
          ),
          attribute_comparison: Schema.optionalKey(
            Schema.NullOr(AttributeComparisonRequestSchema).annotate({
              description:
                'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QualityRequirementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiQualitySettingsRequirementsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiQualitySettingsRequirementsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          settings_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ),
          ),
          sort_order: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          filter: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.Boolean),
          annotation_type: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([AnnotationTypeEnumSchema, BlankEnumSchema, NullEnumSchema]),
            ),
          ),
          metric: Schema.optionalKey(
            Schema.NullOr(Schema.Union([QualityTargetMetricSchema, NullEnumSchema])).annotate({
              description:
                'The primary metric used for quality estimation\n\n* `accuracy` - ACCURACY\n* `precision` - PRECISION\n* `recall` - RECALL\n* `jaccard_index` - JACCARD_INDEX\n* `dice` - DICE\n* `mean_accuracy` - MEAN_ACCURACY\n* `mean_precision` - MEAN_PRECISION\n* `mean_recall` - MEAN_RECALL\n* `mean_jaccard_index` - MEAN_JACCARD_INDEX\n* `mean_dice` - MEAN_DICE\n* `label_accuracy` - LABEL_ACCURACY\n* `label_precision` - LABEL_PRECISION\n* `label_recall` - LABEL_RECALL\n* `label_jaccard_index` - LABEL_JACCARD_INDEX\n* `label_dice` - LABEL_DICE',
            }),
          ),
          required_score: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                'Defines the minimal quality requirements in terms of the selected target metric.',
            }),
          ),
          parent_requirement: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The parent requirement. Child requirements inherit comparison settings from it.',
            }),
          ),
          similarity_metric: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([SimilarityMetricEnumSchema, BlankEnumSchema, NullEnumSchema]),
            ).annotate({
              description:
                "The similarity metric used to match the objects. The supported metrics\ndepend on the annotation type:\n- ellipse: 'boundary_f', 'iou' (default);\n- mask: 'boundary_f', 'iou' (default);\n- points: 'oks' (default);\n- polygon: 'boundary_f', 'iou' (default);\n- polyline: 'boundary_f', 'iou' (default);\n- rectangle: 'boundary_f', 'iou' (default);\n- skeleton: 'oks' (default);\n- skeleton_keypoint: 'oks' (default);\n- tag: 'equality' (default)\n\n\n* `iou` - IoU\n* `oks` - OKS\n* `boundary_f` - Boundary F\n* `equality` - Equality",
            }),
          ),
          iou_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(0),
                  Schema.isLessThanOrEqualTo(1),
                ),
                SimilarityThresholdPolicyRequestSchema,
              ]),
            ).annotate({
              description:
                "The minimal IoU for distinction between matched / unmatched objects. Only used with the 'iou' similarity metric. A constant threshold or an IoU policy by GT shape area (rectangle, polygon, mask, ellipse). Null inherits the whole threshold from the parent.",
            }),
          ),
          oks_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                "The minimal OKS for distinction between matched / unmatched objects.\nOnly used with the 'oks' similarity metric.\n",
            }),
          ),
          boundary_f_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                "The minimal Boundary F score for distinction between matched / unmatched\nobjects. Only used with the 'boundary_f' similarity metric.\n",
            }),
          ),
          boundary_f_tolerance: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
              description:
                "The maximum allowed boundary deviation, in pixels. The boundary points\nwithin this distance from the other object boundary are considered matching.\nOnly used with the 'boundary_f' similarity metric.\n",
            }),
          ),
          point_size: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                'The point "size" (the OKS sigma), as a fraction of the object size, defined by\nthe point size base. Corresponds to the standard deviation of the keypoint position.\nLarger values give larger areas around the GT points, where the checked points\nare accepted.\nRead more about the point matching in the documentation.',
            }),
          ),
          point_size_base: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([QualityPointSizeBaseSchema, BlankEnumSchema, NullEnumSchema]),
            ).annotate({
              description:
                'When comparing point groups, skeletons, and skeleton keypoints,\nthe point size parameter defines matching area for each GT point based to the\nobject size. The point size base parameter allows to configure how to determine\nthe object size. Single points without a group are always compared\nusing the image size.\nIf image_size, the image size is used. Useful if each point\nannotation represents a separate object or boxes grouped with points do not\nrepresent object boundaries.\nIf group_bbox_size, the object size is based on\nthe point group or skeleton bbox size. Useful if each point group represents\nan object or there is a bbox grouped with points, representing the object size.\n\n\n* `image_size` - IMAGE_SIZE\n* `group_bbox_size` - GROUP_BBOX_SIZE',
            }),
          ),
          line_thickness: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                "Thickness of polylines, relatively to the (image area) ^ 0.5.\nThe distance to the boundary around the GT line,\ninside of which the checked line points should be.\nWith the 'boundary_f' similarity metric, the boundary tolerance is used instead\n",
            }),
          ),
          match_orientation: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Enables or disables polyline orientation comparison',
            }),
          ),
          line_orientation_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                "The minimal gain in the GT IoU between the given and reversed line directions\nto consider the line inverted.\nOnly used when the 'match_orientation' parameter is true\n",
            }),
          ),
          match_groups: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Enables or disables annotation group checks. Only annotations of the same shape type can form matching groups.',
            }),
          ),
          group_match_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                "Minimal IoU for groups to be considered matching.\nOnly used when the 'match_groups' parameter is true\n",
            }),
          ),
          check_covered_annotations: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Check for partially-covered annotations, useful in segmentation tasks\n',
            }),
          ),
          object_visibility_threshold: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            ).annotate({
              description:
                "Minimal visible area percent of the spatial annotations (polygons, masks)\nfor reporting covered annotations.\nOnly used when the 'object_visibility_threshold' parameter is true\n",
            }),
          ),
          panoptic_comparison: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Use only the visible part of the masks and polygons in comparisons\n',
            }),
          ),
          attribute_comparison: Schema.optionalKey(
            Schema.NullOr(AttributeComparisonRequestSchema).annotate({
              description:
                'Incremental attribute comparison settings. The default rule applies to attributes without an override; rules override behavior for individual AttributeSpec ids.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QualityRequirementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiQualitySettingsRequirementsBulk: t.procedure
    .input(Schema.toStandardSchemaV1(QualityRequirementBulkCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(QualityRequirementSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['queued', 'started', 'failed', 'finished'])),
          subresource: Schema.optionalKey(Schema.String),
          target: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRequestListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRequestsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRequestsIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.optionalKey(
            Schema.Literals([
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
          ),
          scheme: Schema.optionalKey(Schema.Literals(['json', 'yaml'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerAbout: t.procedure.output(Schema.toStandardSchemaV1(AboutSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerAnnotationFormats: t.procedure
    .output(Schema.toStandardSchemaV1(DatasetFormatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServerPlugins: t.procedure.output(Schema.toStandardSchemaV1(PluginsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiServerShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directory: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FileInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignee: Schema.optionalKey(Schema.String),
          dimension: Schema.optionalKey(Schema.Literals(['1d', '2d', '3d'])),
          filter: Schema.optionalKey(Schema.String),
          media_type: Schema.optionalKey(Schema.Literals(['image', 'point_cloud', 'audio'])),
          mode: Schema.optionalKey(Schema.Literals(['annotation', 'interpolation'])),
          name: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project_name: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['annotation', 'validation', 'completed'])),
          subset: Schema.optionalKey(Schema.String),
          tracker_link: Schema.optionalKey(Schema.String),
          validation_mode: Schema.optionalKey(Schema.Literals(['gt', 'gt_pool'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedTaskReadListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          project_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          owner_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
          ),
          assignee_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
          ),
          bug_tracker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          overlap: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          segment_size: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          labels: Schema.optionalKey(Schema.Array(PatchedLabelRequestSchema)),
          subset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          target_storage: Schema.optionalKey(StorageRequestSchema),
          source_storage: Schema.optionalKey(StorageRequestSchema),
          initial_replicas: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({
              description:
                'The number of replica jobs for each annotation job. Configured at task creation',
            }),
          ),
          consensus_replicas: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                "Deprecated. The number of replica jobs for each annotation job.\nUse 'initial_replicas' instead\n",
              jsonSchemaDeprecated: true,
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(TaskReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTasksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          project_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          owner_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
          ),
          assignee_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
          ),
          bug_tracker: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          labels: Schema.optionalKey(Schema.Array(PatchedLabelRequestSchema)),
          subset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          target_storage: Schema.optionalKey(StorageRequestSchema),
          source_storage: Schema.optionalKey(StorageRequestSchema),
          organization_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdAnnotations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(LabeledDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTasksIdAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          version: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          tags: Schema.Array(LabeledImageRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          shapes: Schema.Array(LabeledShapeRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          tracks: Schema.Array(LabeledTrackRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          intervals: Schema.Array(LabeledIntervalRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filename: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          id: Schema.Number.check(Schema.isInt()),
          import_mode: Schema.Literals(['append', 'replace']).pipe(
            Schema.withDecodingDefault(Effect.succeed('replace')),
          ),
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
          use_default_location: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          annotation_file: Schema.instanceOf(File),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RqIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTasksIdAnnotations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksIdAnnotations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['create', 'delete', 'update']),
          id: Schema.Number.check(Schema.isInt()),
          version: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          tags: Schema.Array(LabeledImageRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          shapes: Schema.Array(LabeledShapeRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          tracks: Schema.Array(LabeledTrackRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          intervals: Schema.Array(LabeledIntervalRequestSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabeledDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdBackupExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filename: Schema.optionalKey(Schema.String),
          id: Schema.Number.check(Schema.isInt()),
          lightweight: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RqIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          quality: Schema.optionalKey(Schema.Literals(['compressed', 'original'])),
          type: Schema.Literals(['chunk', 'context_image', 'frame']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          chunk_size: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'Maximum number of frames per chunk' }),
          ),
          image_quality: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                'Image quality to use during annotation, required for image and video-based tasks',
            }),
          ),
          start_frame: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'First frame index' }),
          ),
          stop_frame: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'Last frame index' }),
          ),
          frame_filter: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: "Frame filter. The only supported syntax is: 'step=N'" }),
          ),
          client_files: Schema.Array(Schema.instanceOf(File))
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({
              description:
                '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            }),
          server_files: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({
              description:
                '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            }),
          remote_files: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({
              description:
                '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            }),
          use_zip_chunks: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
          }),
          server_files_exclude: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({
              description:
                "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
            }),
          cloud_storage_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
              writeOnly: true,
            }),
          ),
          use_cache: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
          }),
          copy_data: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
          }),
          storage_method: Schema.optionalKey(StorageMethodSchema),
          sorting_method: Schema.optionalKey(SortingMethodSchema),
          filename_pattern: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description:
                'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
            }),
          ),
          job_file_mapping: Schema.optionalKey(
            Schema.Array(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ),
              ),
            ).annotate({
              description:
                '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
              writeOnly: true,
            }),
          ),
          upload_file_order: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({
              description:
                'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
              writeOnly: true,
            }),
          ),
          validation_params: Schema.optionalKey(Schema.NullOr(ValidationParamsRequestSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdDataMeta: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(DataMetaReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksIdDataMeta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          deleted_frames: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          cloud_storage_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataMetaReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksIdDatasetExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filename: Schema.optionalKey(Schema.String),
          format: Schema.String,
          id: Schema.Number.check(Schema.isInt()),
          location: Schema.optionalKey(Schema.Literals(['cloud_storage', 'local'])),
          save_images: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RqIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdPreview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RqStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksIdValidationLayout: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(TaskValidationLayoutReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksIdValidationLayout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          disabled_frames: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({ description: 'The list of frame ids to be excluded from validation\n' }),
          ),
          frame_selection_method: Schema.optionalKey(
            FrameSelectionMethodSchema.annotate({
              description:
                'The method to use for frame selection of new real frames for honeypots in the task\n\n\n* `random_uniform` - RANDOM_UNIFORM\n* `random_per_job` - RANDOM_PER_JOB\n* `manual` - MANUAL',
            }),
          ),
          honeypot_real_frames: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description:
                'The list of frame ids. Applicable only to the "manual" frame selection method\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskValidationLayoutReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasksBackup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filename: Schema.optionalKey(Schema.String),
          location: Schema.Literals(['cloud_storage', 'local']).pipe(
            Schema.withDecodingDefault(Effect.succeed('local')),
          ),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          task_file: Schema.instanceOf(File),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RqIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          first_name: Schema.optionalKey(Schema.String),
          is_active: Schema.optionalKey(Schema.Boolean),
          last_name: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedMetaUserListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetaUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          username: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\w.@+-]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ).annotate({
              description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
            }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ),
          ),
          last_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ),
          ),
          groups: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
          ),
          is_staff: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Designates whether the user can log into this admin site.',
            }),
          ),
          is_superuser: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Designates that this user has all permissions without explicitly assigning them.',
            }),
          ),
          is_active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
            }),
          ),
          cvat_usage_reason: Schema.optionalKey(
            Schema.Union([CvatUsageReasonEnumSchema, BlankEnumSchema]).annotate({
              description:
                'The main reason the user uses CVAT.\n\n* `work_project` - work_project\n* `academic_research` - academic_research\n* `teaching_or_coursework` - teaching_or_coursework\n* `personal_project` - personal_project',
            }),
          ),
          primary_role: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'A predefined role code or custom role text.' }),
          ),
          planned_activities: Schema.optionalKey(
            Schema.Array(PlannedActivitiesEnumSchema)
              .check(Schema.isMaxLength(6))
              .annotate({ description: 'Predefined activity codes selected by the user.' }),
          ),
          data_types: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            )
              .check(Schema.isMaxLength(6))
              .annotate({
                description: 'Predefined data type codes and optionally one custom value.',
              }),
          ),
          discovery_source: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'A predefined discovery source code or custom text.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetaUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersSelf: t.procedure.output(Schema.toStandardSchemaV1(MetaUserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          owner: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          target_url: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['organization', 'project', 'server'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedWebhookReadListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          target_url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 8192, {
              expected: 'a string of at most 8192 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          type: WebhookTypeSchema,
          content_type: Schema.optionalKey(WebhookContentTypeSchema),
          secret: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          is_active: Schema.optionalKey(Schema.Boolean),
          enable_ssl: Schema.optionalKey(Schema.Boolean),
          project_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
          ),
          events: Schema.Array(EventsEnumSchema).annotate({ writeOnly: true }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(WebhookReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          target_url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 8192, {
              expected: 'a string of at most 8192 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          type: WebhookTypeSchema,
          content_type: Schema.optionalKey(WebhookContentTypeSchema),
          secret: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          is_active: Schema.optionalKey(Schema.Boolean),
          enable_ssl: Schema.optionalKey(Schema.Boolean),
          project_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ writeOnly: true }),
          ),
          events: Schema.Array(EventsEnumSchema).annotate({ writeOnly: true }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          target_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 8192, {
                expected: 'a string of at most 8192 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          content_type: Schema.optionalKey(WebhookContentTypeSchema),
          secret: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          is_active: Schema.optionalKey(Schema.Boolean),
          enable_ssl: Schema.optionalKey(Schema.Boolean),
          events: Schema.optionalKey(Schema.Array(EventsEnumSchema).annotate({ writeOnly: true })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksIdDeliveries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedWebhookDeliveryReadListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksIdDeliveriesDeliveryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delivery_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookDeliveryReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooksIdDeliveriesDeliveryIdRedelivery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delivery_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWebhooksIdPing: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(WebhookDeliveryReadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWebhooksEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['all', 'organization', 'project', 'server']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

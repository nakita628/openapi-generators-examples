import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ActiveBalancesSchema,
  ActivitySchema,
  ApiKeyHashDataSchema,
  ApiKeyPostResponseSchema,
  ApiKeySchema,
  BackupBucketPatchRequestSchema,
  BackupBucketPostRequestSchema,
  BackupBucketSchema,
  BackupConfigurationSchema,
  BackupEncryptionConfigSchema,
  BackupSchema,
  ByocConfigSchema,
  ByocCustomerAuthorizedAccessSchema,
  ByocInfrastructureDetailsSchema,
  ByocInfrastructureEnrollmentTokenSchema,
  ByocInfrastructurePrivateEndpointConfigSchema,
  ByocInfrastructureProgressSchema,
  ByocInfrastructureTagsResponseSchema,
  ByocInfrastructureTagsSchema,
  ByocInfrastructureValidationSchema,
  ByocRestrictedFactsSchema,
  ClickPipeFieldMappingSchema,
  ClickPipeMutateDestinationSchema,
  ClickPipePatchDestinationSchema,
  ClickPipePatchSourceSchema,
  ClickPipePostSourceSchema,
  ClickPipeScalingSchema,
  ClickPipeSchema,
  ClickPipeSchemaDiscoveryResponseSchema,
  ClickPipeSchemaDiscoverySourceSchema,
  ClickPipeSettingsPutRequestSchema,
  ClickPipeSettingsSchema,
  ClickPipesCdcScalingSchema,
  ClickPipesServiceContextSchema,
  ClickStackAlertChannelSchema,
  ClickStackAlertChannelsSchema,
  ClickStackAlertChartConfigSchema,
  ClickStackAlertResponseSchema,
  ClickStackCASLPermissionSchema,
  ClickStackDashboardContainerSchema,
  ClickStackDashboardResponseSchema,
  ClickStackFilterInputSchema,
  ClickStackFilterSchema,
  ClickStackRoleSchema,
  ClickStackSavedFilterValueSchema,
  ClickStackSavedSearchFilterSchema,
  ClickStackSavedSearchSchema,
  ClickStackSourceSchema,
  ClickStackTileInputSchema,
  ClickStackValidateDashboardResponseSchema,
  ClickStackValidateWebhookResponseSchema,
  ClickStackWebhookInputHeadersSchema,
  ClickStackWebhookInputQueryParamsSchema,
  ClickStackWebhookSchema,
  CreditBalancesSchema,
  CustomPrivateDnsMappingSchema,
  InferenceUsageCostSchema,
  InstancePrivateEndpointSchema,
  InstancePrivateEndpointsPatchSchema,
  InstanceTagsPatchSchema,
  InvitationSchema,
  IpAccessListEntrySchema,
  IpAccessListPatchSchema,
  JwtProviderSchema,
  MemberNotificationSettingsPatchResponseSchema,
  MemberSchema,
  NotificationSchema,
  NotificationSettingRuleSchema,
  NotificationSettingSchema,
  NotificationTypeSchema,
  OrganizationCloudRegionPrivateEndpointConfigSchema,
  OrganizationPrivateEndpointsPatchSchema,
  OrganizationQuotaSchema,
  OrganizationSchema,
  PgBouncerConfigSchema,
  PgConfigSchema,
  PgDeletionProtectionPropertySchema,
  PgHaTypeSchema,
  PgNamePropertySchema,
  PgPasswordSchema,
  PgPitrRestoreTargetPropertySchema,
  PgProviderSchema,
  PgRegionSchema,
  PgSizeSchema,
  PgStandbyCountSchema,
  PgTagsSchema,
  PgVersionSchema,
  PostgresBackupSchema,
  PostgresBlockingQuerySchema,
  PostgresInstanceConfigSchema,
  PostgresInstanceUpdateConfigResponseSchema,
  PostgresIpAccessListEntrySchema,
  PostgresIpAccessListPatchSchema,
  PostgresLogEntrySchema,
  PostgresMetricsSchema,
  PostgresPrivateEndpointSchema,
  PostgresPrivateEndpointVpcEndpointSchema,
  PostgresServiceListItemSchema,
  PostgresServicePasswordResourceSchema,
  PostgresServiceSchema,
  PostgresSlowQueryPatternDetailSchema,
  PostgresSlowQueryPatternSchema,
  PrivateEndpointConfigSchema,
  PrometheusDiscoveryTargetGroupSchema,
  PublicPreviewSchema,
  PublicQueryApiEndpointListItemSchema,
  PublicQueryApiEndpointSchema,
  PublicSavedQueryListItemSchema,
  PublicSavedQuerySchema,
  RBACPolicyCreateRequestSchema,
  RBACRoleSchema,
  ReplicaAwareRoutingSchema,
  ResourceTagsV1Schema,
  ReversePrivateEndpointSchema,
  ScalingScheduleEntryRequestSchema,
  ScalingScheduleSchema,
  ServiceClickhouseSettingDeleteResponseSchema,
  ServiceClickhouseSettingSchema,
  ServiceClickhouseSettingsListSchema,
  ServiceClickhouseSettingsMapSchema,
  ServiceClickhouseSettingsPatchResponseSchema,
  ServiceClickhouseSettingsSchemaSchema,
  ServiceEndpointChangeSchema,
  ServicePasswordPatchResponseSchema,
  ServicePostResponseSchema,
  ServiceProfileSchema,
  ServiceQueryAPIEndpointSchema,
  ServiceScalingPatchResponseSchema,
  ServiceSchema,
  SnapshotConfigurationSchema,
  SnapshotSchema,
  UdfAttachmentSchema,
  UdfCreateRequestSchema,
  UdfSchema,
  UdfUploadSessionSchema,
  UdfVersionCreateRequestSchema,
  UpgradeWindowSchema,
  UsageCostSchema,
  WhoamiSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Whoami: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(WhoamiSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Organizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(250)),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(OrganizationSchema)),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of results returned in this page.',
            }),
          ),
          nextCursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(OrganizationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the organization.' }),
          ),
          privateEndpoints: Schema.optionalKey(OrganizationPrivateEndpointsPatchSchema),
          enableCoreDumps: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(OrganizationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPrometheus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          filtered_metrics: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPrometheusDiscovery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          filtered_metrics: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PrometheusDiscoveryTargetGroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(250)),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(RBACRoleSchema)),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of results returned in this page.',
            }),
          ),
          nextCursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          name: Schema.String.annotate({ description: 'Name of the role' }),
          actors: Schema.Array(Schema.String).annotate({
            description:
              'List of actor resource IDs to assign to this role (e.g., ["user/uuid", "apiKey/uuid"])',
          }),
          policies: Schema.Array(RBACPolicyCreateRequestSchema).annotate({
            description: 'List of policies to create for this role',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(RBACRoleSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          roleId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(RBACRoleSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          roleId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          roleId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'New name for the role' }),
          ),
          actors: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'New list of actor resource IDs (replaces existing actors)',
            }),
          ),
          policies: Schema.optionalKey(
            Schema.Array(RBACPolicyCreateRequestSchema).annotate({
              description: 'New list of policies (replaces existing policies)',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(RBACRoleSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdQuotas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(OrganizationQuotaSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdQuotasQuotaCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          quotaCode: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(OrganizationQuotaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServiceProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          region_id: Schema.optionalKey(Schema.String),
          byoc_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(ServiceProfileSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPreviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(PublicPreviewSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPreviewsPreviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          previewId: Schema.String,
          enabled: Schema.Boolean.annotate({
            description: 'Whether the preview feature should be on.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PublicPreviewSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          filter: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(ServiceSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
          }),
          provider: Schema.Literals(['aws', 'gcp', 'azure']).annotate({
            description: 'Cloud provider',
          }),
          region: Schema.Literals([
            'ap-northeast-1',
            'ap-northeast-2',
            'ap-south-1',
            'ap-southeast-1',
            'ap-southeast-2',
            'ca-central-1',
            'eu-central-1',
            'eu-west-1',
            'eu-west-2',
            'il-central-1',
            'us-east-1',
            'us-east-2',
            'us-west-2',
            'us-east1',
            'us-central1',
            'europe-west2',
            'europe-west4',
            'asia-southeast1',
            'asia-northeast1',
            'eastus',
            'eastus2',
            'westus3',
            'germanywestcentral',
            'centralus',
          ]).annotate({ description: 'Service region.' }),
          tier: Schema.optionalKey(
            Schema.Literals(['development', 'production']).annotate({
              description:
                "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production'. Production services scale, Development are fixed size. Azure services don't support Development tier",
              jsonSchemaDeprecated: true,
            }),
          ),
          ipAccessList: Schema.Array(IpAccessListEntrySchema).annotate({
            description: 'List of IP addresses allowed to access the service',
          }),
          minTotalMemoryGb: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(24),
              Schema.isLessThanOrEqualTo(1068),
              Schema.isMultipleOf(12),
            ).annotate({
              description:
                "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
              jsonSchemaExamples: [48],
              jsonSchemaDeprecated: true,
            }),
          ),
          maxTotalMemoryGb: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(24),
              Schema.isLessThanOrEqualTo(1068),
              Schema.isMultipleOf(12),
            ).annotate({
              description:
                "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
              jsonSchemaExamples: [360],
              jsonSchemaDeprecated: true,
            }),
          ),
          autoscalingMode: Schema.optionalKey(
            Schema.Literals(['vertical', 'horizontal']).annotate({
              description:
                'Autoscaling mode. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
              jsonSchemaExamples: ['vertical'],
            }),
          ),
          minReplicaMemoryGb: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(8),
              Schema.isLessThanOrEqualTo(356),
              Schema.isMultipleOf(4),
            ).annotate({
              description:
                'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
              jsonSchemaExamples: [16],
            }),
          ),
          maxReplicaMemoryGb: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(8),
              Schema.isLessThanOrEqualTo(356),
              Schema.isMultipleOf(4),
            ).annotate({
              description:
                'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
              jsonSchemaExamples: [120],
            }),
          ),
          numReplicas: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ).annotate({
              description:
                'Fixed replica count for vertical autoscaling (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas.',
              jsonSchemaExamples: [3],
            }),
          ),
          minReplicas: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ).annotate({
              description:
                'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
              jsonSchemaExamples: [1],
            }),
          ),
          maxReplicas: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ).annotate({
              description:
                'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
              jsonSchemaExamples: [5],
            }),
          ),
          idleScaling: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true the service is allowed to scale down to zero when idle. True by default.',
            }),
          ),
          idleTimeoutMinutes: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
            }),
          ),
          isReadonly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
            }),
          ),
          dataWarehouseId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Data warehouse containing this service' }),
          ),
          backupId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Optional backup ID used as an initial state for the new service. When used the region and the tier of the new instance must be the same as the values of the original instance. If the backup is stored in your organization's own bucket, `backupEncryptionConfig` is required; it must be omitted otherwise.",
            }),
          ),
          backupEncryptionConfig: Schema.optionalKey(BackupEncryptionConfigSchema),
          privateEndpointIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'DEPRECATED. To associate the service with private endpoints, first create the service, then use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field to modify private endpoints.',
              jsonSchemaDeprecated: true,
            }),
          ),
          privatePreviewTermsChecked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Accept the private preview terms and conditions. It is only needed when creating the first service in the organization in case of a private preview',
            }),
          ),
          releaseChannel: Schema.optionalKey(
            Schema.Literals(['slow', 'default', 'fast']).annotate({
              description:
                "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
            }),
          ),
          byocId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
            }),
          ),
          hasTransparentDataEncryption: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
            }),
          ),
          endpoints: Schema.optionalKey(
            Schema.Array(ServiceEndpointChangeSchema).annotate({
              description: 'List of service endpoints to enable or disable',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization. Creating a 'v2-default' service needs Gen 2 enabled for the organization and included in its plan (SCALE or ENTERPRISE) or settings, an AWS region where Gen 2 is available, and no byocId (BYOC infrastructure is not supported). Gen 2 services use a fixed size: minReplicaMemoryGb must equal maxReplicaMemoryGb and the replica count is fixed (numReplicas, or equal minReplicas and maxReplicas). Gen 2 services cannot idle: send idleScaling as false, since it defaults to true.",
            }),
          ),
          complianceType: Schema.optionalKey(
            Schema.Literals(['hipaa', 'pci']).annotate({
              description: 'Type of regulatory compliance for service.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(ResourceTagsV1Schema)
              .check(Schema.isMaxLength(50))
              .annotate({ description: 'Tags associated with the service.' }),
          ),
          enableCoreDumps: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enables the underlying infra for collecting core dumps. Default is enabled.',
            }),
          ),
          deletionProtection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Default is false. Setting it to true requires the `control-plane:service:delete` permission granted for all services in the organization (not service by service), in addition to `control-plane:organization:create-service`.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ServicePostResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ServiceSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
            }),
          ),
          ipAccessList: Schema.optionalKey(IpAccessListPatchSchema),
          privateEndpointIds: Schema.optionalKey(InstancePrivateEndpointsPatchSchema),
          releaseChannel: Schema.optionalKey(
            Schema.Literals(['slow', 'default', 'fast']).annotate({
              description:
                "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel. All services in a warehouse share one release channel, so changing it on one service changes it for all of them. Changing it through a secondary service also requires the `control-plane:service:manage` permission on the warehouse's primary service.",
            }),
          ),
          endpoints: Schema.optionalKey(
            Schema.Array(ServiceEndpointChangeSchema).annotate({
              description: 'List of service endpoints to change',
            }),
          ),
          transparentDataEncryptionKeyId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the key to rotate' }),
          ),
          tags: Schema.optionalKey(InstanceTagsPatchSchema),
          enableCoreDumps: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, the underlying infra is enabled for collecting core dumps.',
            }),
          ),
          deletionProtection: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Changing it in either direction requires the `control-plane:service:delete` permission on the service, in addition to `control-plane:service:manage`; sending the current value changes nothing and needs no extra permission. ClickStack services can't be updated through the API; manage their deletion protection in the console.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ServiceSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PrivateEndpointConfigSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ServiceQueryAPIEndpointSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          roles: Schema.Array(
            Schema.Literals(['sql_console_read_only', 'sql_console_admin']),
          ).annotate({ description: 'The roles' }),
          openApiKeys: Schema.Array(Schema.String).annotate({
            description: 'The version of the service query endpoint',
          }),
          allowedOrigins: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The allowed origins as comma separated list of domains',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ServiceQueryAPIEndpointSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          command: Schema.Literals(['start', 'stop', 'awake']).annotate({
            description: "Command to change the state: 'start', 'stop', 'awake'.",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ServiceSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdScaling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          minTotalMemoryGb: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(24),
              Schema.isLessThanOrEqualTo(1068),
              Schema.isMultipleOf(12),
            ).annotate({
              description:
                "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
              jsonSchemaExamples: [48],
              jsonSchemaDeprecated: true,
            }),
          ),
          maxTotalMemoryGb: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(24),
              Schema.isLessThanOrEqualTo(1068),
              Schema.isMultipleOf(12),
            ).annotate({
              description:
                "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
              jsonSchemaExamples: [360],
              jsonSchemaDeprecated: true,
            }),
          ),
          numReplicas: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ).annotate({
              description:
                "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers.",
              jsonSchemaExamples: [3],
            }),
          ),
          idleScaling: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true the service is allowed to scale down to zero when idle. True by default.',
            }),
          ),
          idleTimeoutMinutes: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ServiceSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdReplicaScaling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          minReplicaMemoryGb: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(8),
              Schema.isLessThanOrEqualTo(356),
              Schema.isMultipleOf(4),
            ).annotate({
              description:
                "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal.",
              jsonSchemaExamples: [16],
            }),
          ),
          maxReplicaMemoryGb: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(8),
              Schema.isLessThanOrEqualTo(356),
              Schema.isMultipleOf(4),
            ).annotate({
              description:
                "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal.",
              jsonSchemaExamples: [120],
            }),
          ),
          autoscalingMode: Schema.optionalKey(
            Schema.Literals(['vertical', 'horizontal']).annotate({
              description:
                'Target autoscaling mode. Omit to keep the service on its current mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Switching to horizontal requires the feature to be enabled for the organization.',
              jsonSchemaExamples: ['vertical'],
            }),
          ),
          numReplicas: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ).annotate({
              description:
                'Fixed replica count for vertical autoscaling (autoscalingMode "vertical"). Mutually exclusive with minReplicas/maxReplicas. When switching to vertical (autoscalingMode "vertical") with numReplicas and no memory, the service\'s stored baseline per-replica memory is kept as the new vertical range.',
              jsonSchemaExamples: [3],
            }),
          ),
          minReplicas: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ).annotate({
              description:
                'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
              jsonSchemaExamples: [1],
            }),
          ),
          maxReplicas: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ).annotate({
              description:
                'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
              jsonSchemaExamples: [5],
            }),
          ),
          idleScaling: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true the service is allowed to scale down to zero when idle. True by default.',
            }),
          ),
          idleTimeoutMinutes: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Custom instance profile. Omit to leave the current profile unchanged. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. A BYOC profile (e.g. 'v1-standard-byoc-16') is a pin: minReplicaMemoryGb and maxReplicaMemoryGb must both be sent and equal that profile's memory size, and a memory range cannot be combined with it. To move a pinned BYOC service to a memory range, send the range without a profile, or with 'v1-default'. A non-BYOC custom profile other than v2-default cannot be combined with a memory change; send the profile alone to change only the name. The profile cannot switch a service between Gen 1 and Gen 2 hardware (to or from 'v2-default'): the request is rejected with a 400 error; contact support to move it. While a schedule entry is active the new profile is stored on the schedule base config and the running service keeps the entry profile until the window ends. Use the serviceProfiles endpoint to list the profiles available to the organization.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ServiceScalingPatchResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          newPasswordHash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional password hash. Used to avoid password transmission over network. If not provided a new password is generated and is provided in the response. Otherwise this hash is used. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
            }),
          ),
          newDoubleSha1Hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Optional double SHA1 password hash for MySQL protocol. If newPasswordHash is not provided this key will be ignored and the generated password will be used. Algorithm: echo -n \"yourpassword\" | sha1sum | tr -d '-' | xxd -r -p | sha1sum | tr -d '-'",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ServicePasswordPatchResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          id: Schema.String.annotate({ description: 'Private endpoint identifier' }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of private endpoint' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(InstancePrivateEndpointSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdPrometheus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          filtered_metrics: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ScalingScheduleSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          entries: Schema.Array(ScalingScheduleEntryRequestSchema).annotate({
            description: 'List of schedule entries. Pass an empty array to clear the schedule.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ScalingScheduleSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(UpgradeWindowSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          weekday: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(6),
          ).annotate({
            description:
              'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
            jsonSchemaExamples: [3],
          }),
          startHourUtc: Schema.Literals([0, 6, 12, 18]).annotate({
            description:
              'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18. The upgrade window currently lasts 6 hours from this start time.',
            jsonSchemaExamples: [12],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(UpgradeWindowSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdJwtProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(JwtProviderSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdJwtProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.isPattern(/^[a-z0-9-]{1,59}$/),
            Schema.makeFilter((input) => [...input].length <= 59, {
              expected: 'a string of at most 59 characters',
            }),
          ).annotate({
            description:
              'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
            jsonSchemaExamples: ['my-oidc-provider'],
          }),
          issuer: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
            jsonSchemaExamples: ['https://auth.example.com'],
          }),
          audience: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
            jsonSchemaExamples: ['my-clickhouse-service'],
          }),
          jwksUrl: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
            jsonSchemaExamples: ['https://auth.example.com/.well-known/jwks.json'],
          }),
          rolesClaim: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Omit to configure no roles claim.',
              jsonSchemaExamples: ['clickhouse:roles'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(JwtProviderSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          jwtProviderName: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(JwtProviderSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          jwtProviderName: Schema.String,
          issuer: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
            jsonSchemaExamples: ['https://auth.example.com'],
          }),
          audience: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
            jsonSchemaExamples: ['my-clickhouse-service'],
          }),
          jwksUrl: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description:
              'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
            jsonSchemaExamples: ['https://auth.example.com/.well-known/jwks.json'],
          }),
          rolesClaim: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). The request replaces the whole provider configuration, so omitting this field removes an existing roles claim.',
              jsonSchemaExamples: ['clickhouse:roles'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(JwtProviderSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          jwtProviderName: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ServiceClickhouseSettingsListSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          settings: ServiceClickhouseSettingsMapSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ServiceClickhouseSettingsPatchResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ServiceClickhouseSettingsSchemaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          settingName: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ServiceClickhouseSettingSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          settingName: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ServiceClickhouseSettingDeleteResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(BackupSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          backupId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(BackupSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(250)),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(SnapshotSchema)),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of results returned in this page.',
            }),
          ),
          totalCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
            }),
          ),
          nextCursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          snapshotId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(SnapshotSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(BackupConfigurationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          backupPeriodInHours: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The interval in hours between each backup.',
            }),
          ),
          backupRetentionPeriodInHours: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
            }),
          ),
          backupStartTime: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(BackupConfigurationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(SnapshotConfigurationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether scheduled snapshots are enabled for the service.',
            }),
          ),
          gap: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
            }),
          ),
          timeFrame: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(SnapshotConfigurationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ReplicaAwareRoutingSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          httpEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether replica aware routing is enabled for HTTP connections. Omit to leave unchanged.',
            }),
          ),
          nativeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether replica aware routing is enabled for native protocol connections. Omit to leave unchanged.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ReplicaAwareRoutingSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(BackupBucketSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          body: BackupBucketPostRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(BackupBucketSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          body: BackupBucketPatchRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(BackupBucketSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(250)),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(ApiKeySchema)),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of results returned in this page.',
            }),
          ),
          totalCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
            }),
          ),
          nextCursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          name: Schema.String.annotate({ description: 'Name of the key.' }),
          expireAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description:
                "Initial state of the key: 'enabled', 'disabled'. If not provided the new key will be 'enabled'.",
            }),
          ),
          hashData: Schema.optionalKey(ApiKeyHashDataSchema),
          roles: Schema.optionalKey(
            Schema.Array(Schema.Literals(['admin', 'developer', 'query_endpoints'])).annotate({
              description:
                'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key. Contains at least 1 element.',
              jsonSchemaDeprecated: true,
            }),
          ),
          assignedRoleIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Array of role UUIDs to assign to the API key',
            }),
          ),
          ipAccessList: Schema.optionalKey(
            Schema.Array(IpAccessListEntrySchema).annotate({
              description: 'List of IP addresses allowed to access the API using this key',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ApiKeyPostResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          keyId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ApiKeySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          keyId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          keyId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the key' })),
          roles: Schema.optionalKey(
            Schema.Array(Schema.Literals(['admin', 'developer', 'query_endpoints'])).annotate({
              description:
                'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key.',
              jsonSchemaDeprecated: true,
            }),
          ),
          assignedRoleIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Array of role UUIDs to assign to the API key',
            }),
          ),
          expireAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Timestamp the key expires. If `null` or is empty the key never expires. ISO-8601.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['enabled', 'disabled']).annotate({
              description: "State of the key: 'enabled', 'disabled'.",
            }),
          ),
          ipAccessList: Schema.optionalKey(
            Schema.Array(IpAccessListEntrySchema).annotate({
              description: 'List of IP addresses allowed to access the API using this key',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ApiKeySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(MemberSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(MemberSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()),
          role: Schema.optionalKey(
            Schema.Literals(['admin', 'developer']).annotate({
              description:
                'DEPRECATED. Use `assignedRoleIds` instead. Role of the member in the organization.',
              jsonSchemaDeprecated: true,
            }),
          ),
          assignedRoleIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of role IDs to assign to the member',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(MemberSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(InvitationSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description:
              'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
          }),
          role: Schema.optionalKey(
            Schema.Literals(['admin', 'developer']).annotate({
              description:
                'DEPRECATED. Use `assignedRoleIds` instead. Role to assign to the invited user in the organization.',
              jsonSchemaDeprecated: true,
            }),
          ),
          assignedRoleIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of role IDs to assign to the invited user when they accept the invitation',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(InvitationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdInvitationsInvitationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          invitationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(InvitationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdInvitationsInvitationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          invitationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          from_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(ActivitySchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdActivitiesActivityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          activityId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ActivitySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          cursor: Schema.optionalKey(Schema.String),
          severity: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['warning'] })),
          type: Schema.optionalKey(Schema.String),
          resource_id: Schema.optionalKey(Schema.String),
          resource_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['service'] }),
          ),
          from_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-10-01T00:00:00Z'] }),
          ),
          to_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2026-10-08T00:00:00Z'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(NotificationSchema)),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of results returned in this page.',
            }),
          ),
          nextCursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdNotificationTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(NotificationTypeSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembersUserIdNotificationSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          cursor: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['service_backup_failed'] }),
          ),
          resource_id: Schema.optionalKey(Schema.String),
          resource_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['service'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(NotificationSettingSchema)),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of results returned in this page.',
            }),
          ),
          nextCursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdMembersUserIdNotificationSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()),
          rules: Schema.Array(NotificationSettingRuleSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description: 'Rules to apply. Every rule is applied, in the order given.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(MemberNotificationSettingsPatchResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUsageCost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          from_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          filter: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(UsageCostSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdInferenceUsageCost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          from_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(InferenceUsageCostSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdActiveBalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ActiveBalancesSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdCreditBalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(CreditBalancesSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(ClickPipeSchema)),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of results returned in this page.',
            }),
          ),
          totalCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
            }),
          ),
          nextCursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          name: Schema.String.annotate({ description: 'Name of the ClickPipe.' }),
          source: ClickPipePostSourceSchema,
          destination: ClickPipeMutateDestinationSchema,
          fieldMappings: Schema.optionalKey(
            Schema.Array(ClickPipeFieldMappingSchema).annotate({
              description:
                'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
            }),
          ),
          scaling: Schema.optionalKey(ClickPipeScalingSchema),
          settings: Schema.optionalKey(ClickPipeSettingsPutRequestSchema),
          startPaused: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Create the ClickPipe in the Stopped state instead of starting ingestion immediately. Start it later with the state endpoint. Not supported for database ClickPipes.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickPipeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickPipesServiceContextSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickPipeId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickPipeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickPipeId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickPipeId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the ClickPipe.' }),
          ),
          source: Schema.optionalKey(ClickPipePatchSourceSchema),
          destination: Schema.optionalKey(ClickPipePatchDestinationSchema),
          fieldMappings: Schema.optionalKey(
            Schema.Array(ClickPipeFieldMappingSchema).annotate({
              description:
                'Field mappings of the ClickPipe. This will not update the table schema, only the ClickPipe configuration.',
            }),
          ),
          settings: Schema.optionalKey(ClickPipeSettingsPutRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickPipeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickPipeId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickPipeSettingsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickPipeId: Schema.String.check(Schema.isUUID()),
          streaming_max_insert_wait_ms: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(500),
              Schema.isLessThanOrEqualTo(60000),
            ).annotate({
              description:
                'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
              jsonSchemaExamples: [5000],
            }),
          ),
          object_storage_concurrency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(35),
            ).annotate({
              description:
                'Object storage concurrency. Number of concurrent file processing threads',
              jsonSchemaExamples: [1],
            }),
          ),
          object_storage_polling_interval_ms: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(3600000),
            ).annotate({
              description:
                'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
              jsonSchemaExamples: [30000],
            }),
          ),
          object_storage_max_insert_bytes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(524288000),
              Schema.isLessThanOrEqualTo(10737418240),
            ).annotate({
              description: 'Max insert bytes. Number of bytes to process in a single insert batch',
              jsonSchemaExamples: [10737418240],
            }),
          ),
          object_storage_max_file_count: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            ).annotate({
              description:
                'Max file count. Maximum number of files to process in a single insert batch',
              jsonSchemaExamples: [100],
            }),
          ),
          object_storage_max_file_size: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1048576),
              Schema.isLessThanOrEqualTo(536870912000),
            ).annotate({
              description:
                'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
              jsonSchemaExamples: [10737418240],
            }),
          ),
          clickhouse_max_threads: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(64),
            ).annotate({
              description: 'Max threads. Maximum number of concurrent threads for file processing',
              jsonSchemaExamples: [8],
            }),
          ),
          clickhouse_max_insert_threads: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(16),
            ).annotate({
              description: 'Max insert threads. Maximum number of concurrent insert threads',
              jsonSchemaExamples: [1],
            }),
          ),
          clickhouse_min_insert_block_size_bytes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10737418240),
            ).annotate({
              description:
                'Min insert block size bytes. Minimum size of data block for insert (in bytes)',
              jsonSchemaExamples: [1073741824],
            }),
          ),
          clickhouse_max_download_threads: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32),
            ).annotate({
              description: 'Max download threads. Maximum number of concurrent download threads',
              jsonSchemaExamples: [4],
            }),
          ),
          clickhouse_parallel_distributed_insert_select: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2),
            ).annotate({
              description:
                'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
              jsonSchemaExamples: [2],
            }),
          ),
          kafka_read_committed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Kafka Read Committed. Whether Kafka consumers read only committed messages',
              jsonSchemaExamples: [false],
            }),
          ),
          object_storage_use_cluster_function: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
              jsonSchemaExamples: [true],
            }),
          ),
          clickhouse_parallel_view_processing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickPipeSettingsSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscovery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          source: ClickPipeSchemaDiscoverySourceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickPipeSchemaDiscoveryResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScaling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickPipeId: Schema.String.check(Schema.isUUID()),
          replicas: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(40),
            ).annotate({
              description: 'Number of replicas to scale to. Use to scale Kafka pipes.',
            }),
          ),
          concurrency: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(34),
            ).annotate({
              description: 'Number of concurrency to scale to. Use to scale S3 pipes.',
              jsonSchemaDeprecated: true,
            }),
          ),
          replicaCpuMillicores: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(125),
              Schema.isLessThanOrEqualTo(2000),
            ).annotate({
              description: 'CPU in millicores for each replica. Use to scale streaming pipes.',
            }),
          ),
          replicaMemoryGb: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0.5),
              Schema.isLessThanOrEqualTo(8),
            ).annotate({
              description: 'Memory in GB for each replica. Use to scale streaming pipes.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickPipeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickPipeId: Schema.String.check(Schema.isUUID()),
          command: Schema.Literals(['start', 'stop', 'resync']).annotate({
            description: "Command to change the state: 'start', 'stop', 'resync'.",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickPipeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickPipesCdcScalingSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          replicaCpuMillicores: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1000),
              Schema.isLessThanOrEqualTo(32000),
              Schema.isMultipleOf(1000),
            ).annotate({
              description: 'CPU in millicores for DB ClickPipes.',
              jsonSchemaExamples: [2000],
            }),
          ),
          replicaMemoryGb: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(4),
              Schema.isLessThanOrEqualTo(128),
              Schema.isMultipleOf(4),
            ).annotate({
              description: 'Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.',
              jsonSchemaExamples: [8],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickPipesCdcScalingSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(ClickStackDashboardResponseSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          name: Schema.String.annotate({
            description: 'Dashboard name.',
            jsonSchemaExamples: ['New Dashboard'],
          }),
          tiles: Schema.Array(ClickStackTileInputSchema).annotate({
            description: 'List of tiles/charts to include in the dashboard.',
          }),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags for organizing and filtering dashboards.',
              jsonSchemaExamples: [['development']],
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(ClickStackFilterInputSchema).annotate({
              description:
                'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
            }),
          ),
          savedQuery: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional default dashboard query to persist on the dashboard.',
              jsonSchemaExamples: ["service.name = 'api'"],
            }),
          ),
          savedQueryLanguage: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['sql', 'lucene'])).annotate({
              description: 'Query language used by savedQuery.',
              jsonSchemaExamples: ['sql'],
            }),
          ),
          savedFilterValues: Schema.optionalKey(
            Schema.Array(ClickStackSavedFilterValueSchema).annotate({
              description: 'Optional default dashboard filter values to persist on the dashboard.',
            }),
          ),
          containers: Schema.optionalKey(
            Schema.Array(ClickStackDashboardContainerSchema).annotate({
              description:
                'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickStackDashboardResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            serviceId: Schema.String.check(Schema.isUUID()),
            clickStackDashboardId: Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
            result: Schema.optionalKey(ClickStackDashboardResponseSchema),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            serviceId: Schema.String.check(Schema.isUUID()),
            clickStackDashboardId: Schema.String,
            name: Schema.String.annotate({
              description: 'Dashboard name.',
              jsonSchemaExamples: ['Updated Dashboard Name'],
            }),
            tiles: Schema.Array(ClickStackTileInputSchema).annotate({
              description:
                'Full list of tiles for the dashboard. Existing tiles are matched by ID; tiles with an ID that does not match an existing tile will be assigned a new generated ID.',
            }),
            tags: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Tags for organizing and filtering dashboards.',
                jsonSchemaExamples: [['production', 'updated']],
              }),
            ),
            filters: Schema.optionalKey(
              Schema.Array(ClickStackFilterSchema).annotate({
                description:
                  'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
              }),
            ),
            savedQuery: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Optional default dashboard query to persist on the dashboard.',
                jsonSchemaExamples: ["service.name = 'api'"],
              }),
            ),
            savedQueryLanguage: Schema.optionalKey(
              Schema.NullOr(Schema.Literals(['sql', 'lucene'])).annotate({
                description: 'Query language used by savedQuery.',
                jsonSchemaExamples: ['sql'],
              }),
            ),
            savedFilterValues: Schema.optionalKey(
              Schema.Array(ClickStackSavedFilterValueSchema).annotate({
                description:
                  'Optional default dashboard filter values to persist on the dashboard.',
              }),
            ),
            containers: Schema.optionalKey(
              Schema.Array(ClickStackDashboardContainerSchema).annotate({
                description:
                  'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
              }),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
            result: Schema.optionalKey(ClickStackDashboardResponseSchema),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            serviceId: Schema.String.check(Schema.isUUID()),
            clickStackDashboardId: Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          name: Schema.String.annotate({
            description: 'Dashboard name.',
            jsonSchemaExamples: ['New Dashboard'],
          }),
          tiles: Schema.Array(ClickStackTileInputSchema).annotate({
            description: 'List of tiles/charts to include in the dashboard.',
          }),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags for organizing and filtering dashboards.',
              jsonSchemaExamples: [['development']],
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(ClickStackFilterInputSchema).annotate({
              description:
                'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
            }),
          ),
          savedQuery: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional default dashboard query to persist on the dashboard.',
              jsonSchemaExamples: ["service.name = 'api'"],
            }),
          ),
          savedQueryLanguage: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['sql', 'lucene'])).annotate({
              description: 'Query language used by savedQuery.',
              jsonSchemaExamples: ['sql'],
            }),
          ),
          savedFilterValues: Schema.optionalKey(
            Schema.Array(ClickStackSavedFilterValueSchema).annotate({
              description: 'Optional default dashboard filter values to persist on the dashboard.',
            }),
          ),
          containers: Schema.optionalKey(
            Schema.Array(ClickStackDashboardContainerSchema).annotate({
              description:
                'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickStackValidateDashboardResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          tag: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 32, {
                  expected: 'a string of at most 32 characters',
                }),
              ),
            ).check(Schema.isMaxLength(50)),
          ),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ),
          ),
          source: Schema.optionalKey(
            Schema.Array(Schema.Literals(['saved_search', 'tile', 'inline'])),
          ),
          state: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING']),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(ClickStackAlertResponseSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          dashboardId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Dashboard ID for tile-based alerts.',
              jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
            }),
          ),
          tileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
              jsonSchemaExamples: ['65f5e4a3b9e77c001a901234'],
            }),
          ),
          savedSearchId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Saved search ID for saved_search alerts.',
              jsonSchemaExamples: ['65f5e4a3b9e77c001a345678'],
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Group-by key for saved search alerts.',
              jsonSchemaExamples: ['ServiceName'],
            }),
          ),
          chartConfig: Schema.optionalKey(ClickStackAlertChartConfigSchema),
          threshold: Schema.Number.annotate({
            description:
              'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
            jsonSchemaExamples: [100],
          }),
          thresholdMax: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
              jsonSchemaExamples: [500],
            }),
          ),
          interval: Schema.Literals([
            '30s',
            '1m',
            '5m',
            '15m',
            '30m',
            '1h',
            '6h',
            '12h',
            '1d',
          ]).annotate({
            description:
              'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
            jsonSchemaExamples: ['1h'],
          }),
          scheduleOffsetMinutes: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
              jsonSchemaExamples: [2],
            }),
          ),
          scheduleStartAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
              jsonSchemaExamples: ['2026-02-08T10:00:00.000Z'],
            }),
          ),
          source: Schema.optionalKey(
            Schema.Literals(['saved_search', 'tile', 'inline']).annotate({
              description: 'Alert source type (tile-based or saved search).',
              jsonSchemaExamples: ['tile'],
            }),
          ),
          thresholdType: Schema.Literals([
            'above',
            'below',
            'above_exclusive',
            'below_or_equal',
            'equal',
            'not_equal',
            'between',
            'not_between',
          ]).annotate({
            description: 'Threshold comparison direction.',
            jsonSchemaExamples: ['above'],
          }),
          channel: Schema.optionalKey(ClickStackAlertChannelSchema),
          channels: Schema.optionalKey(ClickStackAlertChannelsSchema),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
              jsonSchemaExamples: ['Errors for {{group}} hit {{value}}'],
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
              jsonSchemaExamples: ['Checkout error spike'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
              jsonSchemaExamples: [['checkout', 'p1']],
            }),
          ),
          message: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Alert message template.',
              jsonSchemaExamples: ['Test Alert Message'],
            }),
          ),
          note: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Freeform note for the alert. Supports markdown formatting.',
              jsonSchemaExamples: [
                'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
              ],
            }),
          ),
          numConsecutiveWindows: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
              jsonSchemaExamples: [3],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickStackAlertResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(ClickStackSourceSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          body: ClickStackSourceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickStackSourceSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackSourceId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickStackSourceSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackSourceId: Schema.String,
          body: ClickStackSourceSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickStackSourceSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            serviceId: Schema.String.check(Schema.isUUID()),
            clickStackSourceId: Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackAlertId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickStackAlertResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackAlertId: Schema.String,
          dashboardId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Dashboard ID for tile-based alerts.',
              jsonSchemaExamples: ['65f5e4a3b9e77c001a567890'],
            }),
          ),
          tileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
              jsonSchemaExamples: ['65f5e4a3b9e77c001a901234'],
            }),
          ),
          savedSearchId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Saved search ID for saved_search alerts.',
              jsonSchemaExamples: ['65f5e4a3b9e77c001a345678'],
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Group-by key for saved search alerts.',
              jsonSchemaExamples: ['ServiceName'],
            }),
          ),
          chartConfig: Schema.optionalKey(ClickStackAlertChartConfigSchema),
          threshold: Schema.Number.annotate({
            description:
              'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
            jsonSchemaExamples: [100],
          }),
          thresholdMax: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
              jsonSchemaExamples: [500],
            }),
          ),
          interval: Schema.Literals([
            '30s',
            '1m',
            '5m',
            '15m',
            '30m',
            '1h',
            '6h',
            '12h',
            '1d',
          ]).annotate({
            description:
              'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
            jsonSchemaExamples: ['1h'],
          }),
          scheduleOffsetMinutes: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
              jsonSchemaExamples: [2],
            }),
          ),
          scheduleStartAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
              jsonSchemaExamples: ['2026-02-08T10:00:00.000Z'],
            }),
          ),
          source: Schema.optionalKey(
            Schema.Literals(['saved_search', 'tile', 'inline']).annotate({
              description: 'Alert source type (tile-based or saved search).',
              jsonSchemaExamples: ['tile'],
            }),
          ),
          thresholdType: Schema.Literals([
            'above',
            'below',
            'above_exclusive',
            'below_or_equal',
            'equal',
            'not_equal',
            'between',
            'not_between',
          ]).annotate({
            description: 'Threshold comparison direction.',
            jsonSchemaExamples: ['above'],
          }),
          channel: Schema.optionalKey(ClickStackAlertChannelSchema),
          channels: Schema.optionalKey(ClickStackAlertChannelsSchema),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
              jsonSchemaExamples: ['Errors for {{group}} hit {{value}}'],
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
              jsonSchemaExamples: ['Checkout error spike'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
              jsonSchemaExamples: [['checkout', 'p1']],
            }),
          ),
          message: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Alert message template.',
              jsonSchemaExamples: ['Test Alert Message'],
            }),
          ),
          note: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Freeform note for the alert. Supports markdown formatting.',
              jsonSchemaExamples: [
                'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
              ],
            }),
          ),
          numConsecutiveWindows: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
              jsonSchemaExamples: [3],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickStackAlertResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackAlertId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            serviceId: Schema.String.check(Schema.isUUID()),
            clickStackAlertId: Schema.String,
            mutedUntil: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'ISO 8601 timestamp, in the future, until which the alert is silenced.',
              jsonSchemaExamples: ['2026-01-01T00:00:00.000Z'],
            }),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
            result: Schema.optionalKey(ClickStackAlertResponseSchema),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            serviceId: Schema.String.check(Schema.isUUID()),
            clickStackAlertId: Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(ClickStackWebhookSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          name: Schema.String.annotate({
            description: 'Webhook name. Must be unique per service within the team.',
            jsonSchemaExamples: ['Production Alerts'],
          }),
          service: Schema.Literals(['slack', 'incidentio', 'generic']).annotate({
            description: 'Webhook service type.',
            jsonSchemaExamples: ['slack'],
          }),
          url: Schema.String.annotate({
            description: 'Webhook destination URL.',
            jsonSchemaExamples: [
              'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
            ],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Webhook description, shown in the UI.',
              jsonSchemaExamples: ['Sends critical alerts to the #incidents channel'],
            }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
              jsonSchemaExamples: ['{"alert": "{{title}}", "severity": "{{level}}"}'],
            }),
          ),
          headers: Schema.optionalKey(ClickStackWebhookInputHeadersSchema),
          queryParams: Schema.optionalKey(ClickStackWebhookInputQueryParamsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickStackWebhookSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          name: Schema.String.annotate({
            description: 'Webhook name. Must be unique per service within the team.',
            jsonSchemaExamples: ['Production Alerts'],
          }),
          service: Schema.Literals(['slack', 'incidentio', 'generic']).annotate({
            description: 'Webhook service type.',
            jsonSchemaExamples: ['slack'],
          }),
          url: Schema.String.annotate({
            description: 'Webhook destination URL.',
            jsonSchemaExamples: [
              'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
            ],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Webhook description, shown in the UI.',
              jsonSchemaExamples: ['Sends critical alerts to the #incidents channel'],
            }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
              jsonSchemaExamples: ['{"alert": "{{title}}", "severity": "{{level}}"}'],
            }),
          ),
          headers: Schema.optionalKey(ClickStackWebhookInputHeadersSchema),
          queryParams: Schema.optionalKey(ClickStackWebhookInputQueryParamsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickStackValidateWebhookResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            serviceId: Schema.String.check(Schema.isUUID()),
            clickStackWebhookId: Schema.String,
            name: Schema.String.annotate({
              description: 'Webhook name. Must be unique per service within the team.',
              jsonSchemaExamples: ['Production Alerts'],
            }),
            service: Schema.Literals(['slack', 'incidentio', 'generic']).annotate({
              description: 'Webhook service type.',
              jsonSchemaExamples: ['slack'],
            }),
            url: Schema.String.annotate({
              description: 'Webhook destination URL.',
              jsonSchemaExamples: [
                'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
              ],
            }),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Webhook description, shown in the UI.',
                jsonSchemaExamples: ['Sends critical alerts to the #incidents channel'],
              }),
            ),
            body: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
                jsonSchemaExamples: ['{"alert": "{{title}}", "severity": "{{level}}"}'],
              }),
            ),
            headers: Schema.optionalKey(ClickStackWebhookInputHeadersSchema),
            queryParams: Schema.optionalKey(ClickStackWebhookInputQueryParamsSchema),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
            result: Schema.optionalKey(ClickStackWebhookSchema),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            serviceId: Schema.String.check(Schema.isUUID()),
            clickStackWebhookId: Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(ClickStackRoleSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          name: Schema.String.annotate({
            description:
              'Role name. Must be unique within the team and not collide with a predefined role.',
            jsonSchemaExamples: ['Deploy Bot'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human-readable role description.',
              jsonSchemaExamples: ['Manages dashboards via Terraform'],
            }),
          ),
          permissions: Schema.Array(ClickStackCASLPermissionSchema).annotate({
            description: 'The CASL permissions to grant to the role.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickStackRoleSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackRoleId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickStackRoleSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackRoleId: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'New role name. Omit to leave the name unchanged.',
              jsonSchemaExamples: ['Deploy Bot'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'New role description.',
              jsonSchemaExamples: ['Manages dashboards via Terraform'],
            }),
          ),
          permissions: Schema.Array(ClickStackCASLPermissionSchema).annotate({
            description: 'The replacement set of CASL permissions for the role.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickStackRoleSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          clickStackRoleId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(ClickStackSavedSearchSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          name: Schema.String.annotate({
            description: 'Display name for the saved search.',
            jsonSchemaExamples: ['Production Errors'],
          }),
          sourceId: Schema.String.annotate({
            description: 'ID of the source to query. Must belong to the team.',
            jsonSchemaExamples: ['507f1f77bcf86cd799439012'],
          }),
          select: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated list of column expressions to display. Empty uses the source default.',
              jsonSchemaExamples: ['Timestamp, ServiceName, Body'],
            }),
          ),
          where: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Row filter expression. The language is controlled by whereLanguage.',
              jsonSchemaExamples: ['SeverityText:ERROR'],
            }),
          ),
          whereLanguage: Schema.optionalKey(
            Schema.Literals(['lucene', 'sql']).annotate({
              description: 'Language used for the where filter.',
              jsonSchemaExamples: ['lucene'],
            }),
          ),
          orderBy: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ORDER BY expression. Empty uses the source default.',
              jsonSchemaExamples: ['Timestamp DESC'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Tags used to organize saved searches.',
              jsonSchemaExamples: [['production', 'errors']],
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(ClickStackSavedSearchFilterSchema).annotate({
              description: 'Structured pinned filters applied to the search.',
              jsonSchemaExamples: [
                ['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}'],
              ],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ClickStackSavedSearchSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            serviceId: Schema.String.check(Schema.isUUID()),
            clickStackSavedSearchId: Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
            result: Schema.optionalKey(ClickStackSavedSearchSchema),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            serviceId: Schema.String.check(Schema.isUUID()),
            clickStackSavedSearchId: Schema.String,
            name: Schema.String.annotate({
              description: 'Display name for the saved search.',
              jsonSchemaExamples: ['Production Errors'],
            }),
            sourceId: Schema.String.annotate({
              description: 'ID of the source to query. Must belong to the team.',
              jsonSchemaExamples: ['507f1f77bcf86cd799439012'],
            }),
            select: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Comma-separated list of column expressions to display. Empty uses the source default.',
                jsonSchemaExamples: ['Timestamp, ServiceName, Body'],
              }),
            ),
            where: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Row filter expression. The language is controlled by whereLanguage.',
                jsonSchemaExamples: ['SeverityText:ERROR'],
              }),
            ),
            whereLanguage: Schema.optionalKey(
              Schema.Literals(['lucene', 'sql']).annotate({
                description: 'Language used for the where filter.',
                jsonSchemaExamples: ['lucene'],
              }),
            ),
            orderBy: Schema.optionalKey(
              Schema.String.annotate({
                description: 'ORDER BY expression. Empty uses the source default.',
                jsonSchemaExamples: ['Timestamp DESC'],
              }),
            ),
            tags: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Tags used to organize saved searches.',
                jsonSchemaExamples: [['production', 'errors']],
              }),
            ),
            filters: Schema.optionalKey(
              Schema.Array(ClickStackSavedSearchFilterSchema).annotate({
                description: 'Structured pinned filters applied to the search.',
                jsonSchemaExamples: [
                  ['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}'],
                ],
              }),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
            result: Schema.optionalKey(ClickStackSavedSearchSchema),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            serviceId: Schema.String.check(Schema.isUUID()),
            clickStackSavedSearchId: Schema.String,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdPostgres: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(PostgresServiceListItemSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgres: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          name: PgNamePropertySchema,
          provider: PgProviderSchema,
          region: PgRegionSchema,
          postgresVersion: Schema.optionalKey(PgVersionSchema),
          size: PgSizeSchema,
          haType: Schema.optionalKey(PgHaTypeSchema),
          standbyCount: Schema.optionalKey(PgStandbyCountSchema),
          tags: Schema.optionalKey(PgTagsSchema),
          ipAccessList: Schema.optionalKey(
            Schema.Array(PostgresIpAccessListEntrySchema).annotate({
              description:
                'IPv4 TCP access rules to apply when creating the service. Omit to allow all IPv4 and IPv6 addresses on Postgres (5432) and PgBouncer (6432). Provide an empty list to block public access. When provided, only these rules are allowed; include separate rules for each required port.',
            }),
          ),
          pgConfig: Schema.optionalKey(PgConfigSchema),
          pgBouncerConfig: Schema.optionalKey(PgBouncerConfigSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresServiceSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPrometheus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresServiceSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdPostgresPostgresId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          ipAccessList: Schema.optionalKey(PostgresIpAccessListPatchSchema),
          name: Schema.optionalKey(PgNamePropertySchema),
          size: Schema.optionalKey(PgSizeSchema),
          haType: Schema.optionalKey(PgHaTypeSchema),
          standbyCount: Schema.optionalKey(PgStandbyCountSchema),
          tags: Schema.optionalKey(PgTagsSchema),
          deletionProtection: Schema.optionalKey(PgDeletionProtectionPropertySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresServiceSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdRestoredService: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          name: PgNamePropertySchema,
          restoreTarget: PgPitrRestoreTargetPropertySchema,
          pgConfig: Schema.optionalKey(PgConfigSchema),
          pgBouncerConfig: Schema.optionalKey(PgBouncerConfigSchema),
          tags: Schema.optionalKey(PgTagsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresServiceSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          password: Schema.optionalKey(PgPasswordSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresServicePasswordResourceSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          command: Schema.optionalKey(
            Schema.Literals(['restart', 'promote', 'switchover']).annotate({
              description: 'Postgres status, which initiates a process.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresServiceSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdReadReplica: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          name: PgNamePropertySchema,
          pgConfig: Schema.optionalKey(PgConfigSchema),
          pgBouncerConfig: Schema.optionalKey(PgBouncerConfigSchema),
          tags: Schema.optionalKey(PgTagsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresServiceSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresInstanceConfigSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          pgConfig: PgConfigSchema,
          pgBouncerConfig: PgBouncerConfigSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresInstanceUpdateConfigResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          pgConfig: PgConfigSchema,
          pgBouncerConfig: PgBouncerConfigSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresInstanceUpdateConfigResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          from_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          bucket_size_seconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresMetricsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresPrivateEndpointSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          supportedRegions: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
                jsonSchemaExamples: [['us-west-2']],
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresPrivateEndpointSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          allowedVpcEndpoints: Schema.optionalKey(
            Schema.Array(PostgresPrivateEndpointVpcEndpointSchema)
              .check(Schema.isMaxLength(50))
              .annotate({
                description:
                  'Full replacement of the approved VPC endpoints: endpoints not listed are no longer allowed to connect. Each endpoint ID must be unique.',
                jsonSchemaExamples: [
                  [{ vpcEndpointId: 'vpce-0123456789abcdef0', description: 'Production VPC' }],
                ],
              }),
          ),
          supportedRegions: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'Full replacement of the supported regions. AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
                jsonSchemaExamples: [['us-west-2']],
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresPrivateEndpointSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdBackups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(PostgresBackupSchema)),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of results returned in this page.',
            }),
          ),
          totalCount: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
            }),
          ),
          nextCursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatterns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          from_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          db_name: Schema.optionalKey(Schema.String),
          db_user: Schema.optionalKey(Schema.String),
          db_operation: Schema.optionalKey(Schema.String),
          app: Schema.optionalKey(Schema.String),
          sort_by: Schema.Literals([
            'total_duration',
            'avg_duration',
            'call_count',
            'total_blks_read',
            'total_cpu_time',
            'error_count',
            'max_duration',
            'p50_duration',
            'p95_duration',
            'p99_duration',
            'total_rows',
            'total_shared_blks_hit',
            'total_wal_bytes',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('total_duration'))),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(PostgresSlowQueryPatternSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          queryId: Schema.String,
          db_name: Schema.String,
          db_user: Schema.String,
          db_operation: Schema.String,
          app: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(PostgresSlowQueryPatternDetailSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          from_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          db_name: Schema.optionalKey(Schema.String),
          db_user: Schema.optionalKey(Schema.String),
          app: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(PostgresBlockingQuerySchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          postgresId: Schema.String.check(Schema.isUUID()),
          from_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          body_contains: Schema.optionalKey(Schema.String),
          severity: Schema.optionalKey(
            Schema.Literals([
              'DEBUG',
              'LOG',
              'INFO',
              'NOTICE',
              'WARNING',
              'ERROR',
              'FATAL',
              'PANIC',
            ]),
          ),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(PostgresLogEntrySchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPrivateEndpointConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          cloud_provider: Schema.String,
          region_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(OrganizationCloudRegionPrivateEndpointConfigSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdByocInfrastructure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          regionId: Schema.Literals([
            'ap-northeast-1',
            'ap-northeast-2',
            'ap-south-1',
            'ap-southeast-1',
            'ap-southeast-2',
            'ca-central-1',
            'eu-central-1',
            'eu-west-1',
            'eu-west-2',
            'il-central-1',
            'us-east-1',
            'us-east-2',
            'us-west-2',
            'us-east1',
            'us-central1',
            'europe-west2',
            'europe-west4',
            'asia-southeast1',
            'asia-northeast1',
            'eastus',
            'eastus2',
            'westus3',
            'germanywestcentral',
            'centralus',
          ]).annotate({ description: 'Region in which the BYOC infrastructure will be located' }),
          accountId: Schema.String.annotate({
            description:
              'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
            jsonSchemaExamples: ['123456789012'],
          }),
          availabilityZoneSuffixes: Schema.optionalKey(
            Schema.Array(Schema.Literals(['a', 'b', 'c', 'd', 'e', 'f'])).annotate({
              description: 'List of availability zone suffixes',
            }),
          ),
          vpcCidrRange: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
              jsonSchemaExamples: ['10.0.0.0/16'],
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
              jsonSchemaExamples: ['ch-0a1b2c3d4e5f6789'],
            }),
          ),
          tenantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Azure only (required for Azure regions): Entra tenant ID of the subscription',
            }),
          ),
          servicePrincipalClientId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
            }),
          ),
          vpcId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
              jsonSchemaExamples: ['vpc-0abc1234def567890'],
            }),
          ),
          privateSubnetIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
            }),
          ),
          publicSubnetIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'AWS BYO-VPC only: public subnet IDs (at most 6 entries)',
            }),
          ),
          gcpPodCidrRangeNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
            }),
          ),
          gcpSharedVpcHostProjectId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
            }),
          ),
          tags: Schema.optionalKey(ByocInfrastructureTagsSchema),
          accessModel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
            }),
          ),
          restrictedFacts: Schema.optionalKey(ByocRestrictedFactsSchema),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Human readable name for infrastructure' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ByocConfigSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdByocInfrastructureValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          regionId: Schema.Literals([
            'ap-northeast-1',
            'ap-northeast-2',
            'ap-south-1',
            'ap-southeast-1',
            'ap-southeast-2',
            'ca-central-1',
            'eu-central-1',
            'eu-west-1',
            'eu-west-2',
            'il-central-1',
            'us-east-1',
            'us-east-2',
            'us-west-2',
            'us-east1',
            'us-central1',
            'europe-west2',
            'europe-west4',
            'asia-southeast1',
            'asia-northeast1',
            'eastus',
            'eastus2',
            'westus3',
            'germanywestcentral',
            'centralus',
          ]).annotate({ description: 'Region in which the BYOC infrastructure will be located' }),
          accountId: Schema.String.annotate({
            description:
              'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
            jsonSchemaExamples: ['123456789012'],
          }),
          availabilityZoneSuffixes: Schema.optionalKey(
            Schema.Array(Schema.Literals(['a', 'b', 'c', 'd', 'e', 'f'])).annotate({
              description: 'List of availability zone suffixes',
            }),
          ),
          vpcCidrRange: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
              jsonSchemaExamples: ['10.0.0.0/16'],
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
              jsonSchemaExamples: ['ch-0a1b2c3d4e5f6789'],
            }),
          ),
          tenantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Azure only (required for Azure regions): Entra tenant ID of the subscription',
            }),
          ),
          servicePrincipalClientId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
            }),
          ),
          vpcId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
              jsonSchemaExamples: ['vpc-0abc1234def567890'],
            }),
          ),
          privateSubnetIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
            }),
          ),
          publicSubnetIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'AWS BYO-VPC only: public subnet IDs (at most 6 entries)',
            }),
          ),
          gcpPodCidrRangeNames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
            }),
          ),
          gcpSharedVpcHostProjectId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
            }),
          ),
          tags: Schema.optionalKey(ByocInfrastructureTagsSchema),
          accessModel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
            }),
          ),
          restrictedFacts: Schema.optionalKey(ByocRestrictedFactsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ByocInfrastructureValidationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentToken:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            byocInfrastructureId: Schema.String.check(Schema.isUUID()),
            ttlSeconds: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(3600),
                Schema.isLessThanOrEqualTo(86400),
              ).annotate({
                description:
                  'Lifetime of the token in seconds: whole minutes between 3600 and 86400. Omitted: four hours',
              }),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
            result: Schema.optionalKey(ByocInfrastructureEnrollmentTokenSchema),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          byocInfrastructureId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ByocInfrastructureDetailsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          byocInfrastructureId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          byocInfrastructureId: Schema.String.check(Schema.isUUID()),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Human readable name for infrastructure object',
            }),
          ),
          enablePrivateLink: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable or disable private link connectivity on the infrastructure. Disabling is rejected while any service in the organization has active private endpoints',
            }),
          ),
          gcpPscSubnetId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'GCP BYO-VPC only: customer-provided Private Service Connect NAT subnet name required to enable private link. Only accepted together with `enablePrivateLink: true`',
            }),
          ),
          enablePrivateLoadBalancer: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable or disable the private (internal) load balancer of the infrastructure',
            }),
          ),
          enablePublicLoadBalancer: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable or disable the public (internet-facing) load balancer of the infrastructure',
            }),
          ),
          tags: Schema.optionalKey(ByocInfrastructureTagsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ByocConfigSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          byocInfrastructureId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ByocInfrastructureProgressSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          byocInfrastructureId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ByocInfrastructureTagsResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfig:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            byocInfrastructureId: Schema.String.check(Schema.isUUID()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
            result: Schema.optionalKey(ByocInfrastructurePrivateEndpointConfigSchema),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            byocInfrastructureId: Schema.String.check(Schema.isUUID()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
            result: Schema.optionalKey(ByocCustomerAuthorizedAccessSchema),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            byocInfrastructureId: Schema.String.check(Schema.isUUID()),
            mode: Schema.String.annotate({
              description:
                'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. `always` allows access, `never` denies it, and `window` allows it during a single time window described by `startTimestamp` and `durationSeconds`',
              jsonSchemaExamples: ['window'],
            }),
            startTimestamp: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'Start of the access window. ISO-8601. Required when `mode` is `window`, not allowed otherwise',
              }),
            ),
            durationSeconds: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Length of the access window in seconds, from 1 to 172800 (48 hours). Required when `mode` is `window`, not allowed otherwise',
                jsonSchemaExamples: [14400],
              }),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
            result: Schema.optionalKey(ByocCustomerAuthorizedAccessSchema),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(Schema.Array(ReversePrivateEndpointSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          serviceId: Schema.String.check(Schema.isUUID()),
          description: Schema.String.annotate({
            description: 'Reverse private endpoint description. Maximum length is 255 characters.',
            jsonSchemaExamples: ['My reverse private endpoint'],
          }),
          type: Schema.Literals([
            'VPC_ENDPOINT_SERVICE',
            'VPC_RESOURCE',
            'MSK_MULTI_VPC',
            'GCP_PSC_SERVICE_ATTACHMENT',
          ]).annotate({
            description: 'Reverse private endpoint type.',
            jsonSchemaExamples: ['VPC_ENDPOINT_SERVICE'],
          }),
          vpcEndpointServiceName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'VPC endpoint service name.',
              jsonSchemaExamples: ['com.amazonaws.vpce.us-east-1.vpce-svc-12345678901234567'],
            }),
          ),
          vpcResourceConfigurationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'VPC resource configuration ID. Required for VPC_RESOURCE type.',
              jsonSchemaExamples: ['rcfg-12345678901234567'],
            }),
          ),
          vpcResourceShareArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'VPC resource share ARN. Required for VPC_RESOURCE type.',
              jsonSchemaExamples: [
                'arn:aws:ram:us-east-1:123456789012:resource-share/share-12345678901234567',
              ],
            }),
          ),
          mskClusterArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'MSK cluster ARN. Required for MSK_MULTI_VPC type.',
              jsonSchemaExamples: [
                'arn:aws:kafka:us-east-1:123456789012:cluster/my-cluster/a1b2c3d4-5678-90ab-cdef-1234567890ab-1',
              ],
            }),
          ),
          mskAuthentication: Schema.optionalKey(
            Schema.Literals(['SASL_IAM', 'SASL_SCRAM']).annotate({
              description: 'MSK cluster authentication type. Required for MSK_MULTI_VPC type.',
              jsonSchemaExamples: ['SASL_IAM'],
            }),
          ),
          gcpServiceAttachment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
              jsonSchemaExamples: [
                'projects/my-project/regions/us-central1/serviceAttachments/my-service',
              ],
            }),
          ),
          customPrivateDnsMappings: Schema.optionalKey(
            Schema.Array(CustomPrivateDnsMappingSchema).annotate({
              description:
                'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
              jsonSchemaExamples: [
                [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
              ],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.annotate({ description: 'HTTP status code.', jsonSchemaExamples: [200] }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique id assigned to every request. UUIDv4',
            }),
          ),
          result: Schema.optionalKey(ReversePrivateEndpointSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            serviceId: Schema.String.check(Schema.isUUID()),
            reversePrivateEndpointId: Schema.String.check(Schema.isUUID()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
            result: Schema.optionalKey(ReversePrivateEndpointSchema),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            serviceId: Schema.String.check(Schema.isUUID()),
            reversePrivateEndpointId: Schema.String.check(Schema.isUUID()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organizationId: Schema.String.check(Schema.isUUID()),
            serviceId: Schema.String.check(Schema.isUUID()),
            reversePrivateEndpointId: Schema.String.check(Schema.isUUID()),
            customPrivateDnsMappings: Schema.optionalKey(
              Schema.Array(CustomPrivateDnsMappingSchema).annotate({
                description:
                  'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
                jsonSchemaExamples: [
                  [
                    { privateDnsName: 'my-service.example.com' },
                    { privateDnsName: '*.example.com' },
                  ],
                ],
              }),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'HTTP status code.',
                jsonSchemaExamples: [200],
              }),
            ),
            requestId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Unique id assigned to every request. UUIDv4',
              }),
            ),
            result: Schema.optionalKey(ReversePrivateEndpointSchema),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor returned as `nextCursor` on the previous page.',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description:
                'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            result: Schema.Array(PublicQueryApiEndpointListItemSchema).annotate({
              description: 'Active Query API endpoints for the service.',
            }),
            limit: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of results returned in this page.',
            }),
            totalCount: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
            }),
            nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            }),
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['result', 'limit', 'totalCount', 'nextCursor', 'status', 'requestId'].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          name: Schema.String.check(
            Schema.isPattern(/\S/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Name of the Query API endpoint.' }),
          sql: Schema.String.check(
            Schema.isPattern(/\S/),
            Schema.makeFilter((input) => [...input].length <= 4194304, {
              expected: 'a string of at most 4194304 characters',
            }),
          ).annotate({ description: 'SQL executed by the endpoint.' }),
          database: Schema.String.check(Schema.isPattern(/\S/)).annotate({
            description: 'Database used by the Query API endpoint.',
          }),
          parameters: Schema.Record(Schema.String, Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed({})))
            .annotate({ description: 'Default query parameters.' }),
          apiKeyIds: Schema.Array(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ),
          )
            .check(Schema.isMinLength(1))
            .annotate({ description: 'API key IDs allowed to call the endpoint.' }),
          roles: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          )
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Database roles used by the endpoint.' }),
          allowedOrigins: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Origins allowed by the endpoint CORS policy.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [201],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
            result: PublicQueryApiEndpointSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          endpointId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested Query API endpoint.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
            result: PublicQueryApiEndpointSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          endpointId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested Query API endpoint.' }),
          name: Schema.String.check(
            Schema.isPattern(/\S/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Name of the Query API endpoint.' }),
          sql: Schema.String.check(
            Schema.isPattern(/\S/),
            Schema.makeFilter((input) => [...input].length <= 4194304, {
              expected: 'a string of at most 4194304 characters',
            }),
          ).annotate({ description: 'SQL executed by the endpoint.' }),
          database: Schema.String.check(Schema.isPattern(/\S/)).annotate({
            description: 'Database used by the Query API endpoint.',
          }),
          parameters: Schema.Record(Schema.String, Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed({})))
            .annotate({ description: 'Default query parameters.' }),
          apiKeyIds: Schema.Array(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ),
          )
            .check(Schema.isMinLength(1))
            .annotate({ description: 'API key IDs allowed to call the endpoint.' }),
          roles: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          )
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Database roles used by the endpoint.' }),
          allowedOrigins: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Origins allowed by the endpoint CORS policy.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
            result: PublicQueryApiEndpointSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          endpointId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested Query API endpoint.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSavedQueries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor returned as `nextCursor` on the previous page.',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description:
                'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            result: Schema.Array(PublicSavedQueryListItemSchema).annotate({
              description: 'Saved queries for the service.',
            }),
            limit: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of results returned in this page.',
            }),
            totalCount: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
            }),
            nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            }),
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['result', 'limit', 'totalCount', 'nextCursor', 'status', 'requestId'].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdSavedQueries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Name of the saved query.' }),
          sql: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4194304, {
              expected: 'a string of at most 4194304 characters',
            }),
          ).annotate({ description: 'Saved SQL query.' }),
          database: Schema.String.annotate({ description: 'Database used by the saved query.' }),
          parameters: Schema.Record(Schema.String, Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed({})))
            .annotate({ description: 'Default query parameters.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [201],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
            result: PublicSavedQuerySchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          queryId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested saved query.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
            result: PublicSavedQuerySchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          queryId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested saved query.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Name of the saved query.' }),
          sql: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4194304, {
              expected: 'a string of at most 4194304 characters',
            }),
          ).annotate({ description: 'Saved SQL query.' }),
          database: Schema.String.annotate({ description: 'Database used by the saved query.' }),
          parameters: Schema.Record(Schema.String, Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed({})))
            .annotate({ description: 'Default query parameters.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
            result: PublicSavedQuerySchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          queryId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested saved query.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdUdfUploadsUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [201],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
            result: UdfUploadSessionSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor returned as `nextCursor` on the previous page.',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description:
                'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            result: Schema.Array(UdfSchema).annotate({
              description: 'Latest version of each UDF in the organization.',
            }),
            limit: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of results returned in this page.',
            }),
            totalCount: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
            }),
            nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            }),
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['result', 'limit', 'totalCount', 'nextCursor', 'status', 'requestId'].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdUdfs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          body: UdfCreateRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [201],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
            result: UdfSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
            result: UdfSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdUdfsFunctionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionNameAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor returned as `nextCursor` on the previous page.',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description:
                'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            result: Schema.Array(UdfAttachmentSchema).annotate({
              description: 'Current service attachments for the UDF in this page.',
            }),
            limit: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of results returned in this page.',
            }),
            totalCount: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
            }),
            nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            }),
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['result', 'limit', 'totalCount', 'nextCursor', 'status', 'requestId'].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
            result: UdfAttachmentSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
              description: 'Version to attach. When omitted, the latest ready version is attached.',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
            result: UdfAttachmentSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
          serviceId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested service.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionNameVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor returned as `nextCursor` on the previous page.',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description:
                'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            result: Schema.Array(UdfSchema).annotate({
              description: 'Versions of the UDF in this page.',
            }),
            limit: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of results returned in this page.',
            }),
            totalCount: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
            }),
            nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            }),
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['result', 'limit', 'totalCount', 'nextCursor', 'status', 'requestId'].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdUdfsFunctionNameVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
          body: UdfVersionCreateRequestSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [201],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
            result: UdfSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId', 'result'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ).annotate({ description: 'ID of the requested organization.' }),
          functionName: Schema.String.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]*$/)).annotate({
            description: 'Name of the UDF.',
          }),
          version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
            description: 'Version number of the UDF.',
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Number.check(Schema.isInt()).annotate({
              description: 'HTTP status code.',
              jsonSchemaExamples: [200],
            }),
            requestId: Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
            ).annotate({ description: 'Unique id assigned to every request. UUIDv4' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'requestId'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

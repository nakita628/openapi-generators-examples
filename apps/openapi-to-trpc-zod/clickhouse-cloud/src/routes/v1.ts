import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: WhoamiSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Organizations: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).default(250).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(OrganizationSchema).exactOptional(),
        limit: z
          .int()
          .meta({ description: 'Maximum number of results returned in this page.' })
          .exactOptional(),
        nextCursor: z
          .string()
          .nullable()
          .meta({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationId: t.procedure
    .input(z.object({ organizationId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: OrganizationSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationId: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        name: z.string().meta({ description: 'Name of the organization.' }).exactOptional(),
        privateEndpoints: OrganizationPrivateEndpointsPatchSchema.exactOptional(),
        enableCoreDumps: z
          .boolean()
          .meta({
            description:
              'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: OrganizationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPrometheus: t.procedure
    .input(z.object({ organizationId: z.uuid(), filtered_metrics: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPrometheusDiscovery: t.procedure
    .input(z.object({ organizationId: z.uuid(), filtered_metrics: z.string().exactOptional() }))
    .output(z.array(PrometheusDiscoveryTargetGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdRoles: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        limit: z.int().min(1).default(250).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(RBACRoleSchema).exactOptional(),
        limit: z
          .int()
          .meta({ description: 'Maximum number of results returned in this page.' })
          .exactOptional(),
        nextCursor: z
          .string()
          .nullable()
          .meta({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdRoles: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        name: z.string().meta({ description: 'Name of the role' }),
        actors: z
          .array(z.string())
          .meta({
            description:
              'List of actor resource IDs to assign to this role (e.g., ["user/uuid", "apiKey/uuid"])',
          }),
        policies: z
          .array(RBACPolicyCreateRequestSchema)
          .meta({ description: 'List of policies to create for this role' }),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: RBACRoleSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(z.object({ organizationId: z.uuid(), roleId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: RBACRoleSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(z.object({ organizationId: z.uuid(), roleId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        roleId: z.uuid(),
        name: z.string().meta({ description: 'New name for the role' }).exactOptional(),
        actors: z
          .array(z.string())
          .meta({ description: 'New list of actor resource IDs (replaces existing actors)' })
          .exactOptional(),
        policies: z
          .array(RBACPolicyCreateRequestSchema)
          .meta({ description: 'New list of policies (replaces existing policies)' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: RBACRoleSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdQuotas: t.procedure
    .input(z.object({ organizationId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(OrganizationQuotaSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdQuotasQuotaCode: t.procedure
    .input(z.object({ organizationId: z.uuid(), quotaCode: z.string() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: OrganizationQuotaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServiceProfiles: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        region_id: z.string().exactOptional(),
        byoc_id: z.uuid().exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(ServiceProfileSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPreviews: t.procedure
    .input(z.object({ organizationId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(PublicPreviewSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPreviewsPreviewId: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        previewId: z.string(),
        enabled: z.boolean().meta({ description: 'Whether the preview feature should be on.' }),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PublicPreviewSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServices: t.procedure
    .input(z.object({ organizationId: z.uuid(), filter: z.array(z.string()).exactOptional() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(ServiceSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServices: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        name: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
          }),
        provider: z.enum(['aws', 'gcp', 'azure']).meta({ description: 'Cloud provider' }),
        region: z
          .enum([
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
          ])
          .meta({ description: 'Service region.' }),
        tier: z
          .enum(['development', 'production'])
          .meta({
            description:
              "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production'. Production services scale, Development are fixed size. Azure services don't support Development tier",
            deprecated: true,
          })
          .exactOptional(),
        ipAccessList: z
          .array(IpAccessListEntrySchema)
          .meta({ description: 'List of IP addresses allowed to access the service' }),
        minTotalMemoryGb: z
          .number()
          .min(24)
          .max(1068)
          .multipleOf(12)
          .meta({
            description:
              "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
            examples: [48],
            deprecated: true,
          })
          .exactOptional(),
        maxTotalMemoryGb: z
          .number()
          .min(24)
          .max(1068)
          .multipleOf(12)
          .meta({
            description:
              "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
            examples: [360],
            deprecated: true,
          })
          .exactOptional(),
        autoscalingMode: z
          .enum(['vertical', 'horizontal'])
          .meta({
            description:
              'Autoscaling mode. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
            examples: ['vertical'],
          })
          .exactOptional(),
        minReplicaMemoryGb: z
          .number()
          .min(8)
          .max(356)
          .multipleOf(4)
          .meta({
            description:
              'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
            examples: [16],
          })
          .exactOptional(),
        maxReplicaMemoryGb: z
          .number()
          .min(8)
          .max(356)
          .multipleOf(4)
          .meta({
            description:
              'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
            examples: [120],
          })
          .exactOptional(),
        numReplicas: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              'Fixed replica count for vertical autoscaling (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas.',
            examples: [3],
          })
          .exactOptional(),
        minReplicas: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
            examples: [1],
          })
          .exactOptional(),
        maxReplicas: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
            examples: [5],
          })
          .exactOptional(),
        idleScaling: z
          .boolean()
          .meta({
            description:
              'When set to true the service is allowed to scale down to zero when idle. True by default.',
          })
          .exactOptional(),
        idleTimeoutMinutes: z
          .number()
          .meta({ description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.' })
          .exactOptional(),
        isReadonly: z
          .boolean()
          .meta({
            description:
              'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
          })
          .exactOptional(),
        dataWarehouseId: z
          .string()
          .meta({ description: 'Data warehouse containing this service' })
          .exactOptional(),
        backupId: z
          .uuid()
          .meta({
            description:
              "Optional backup ID used as an initial state for the new service. When used the region and the tier of the new instance must be the same as the values of the original instance. If the backup is stored in your organization's own bucket, `backupEncryptionConfig` is required; it must be omitted otherwise.",
          })
          .exactOptional(),
        backupEncryptionConfig: BackupEncryptionConfigSchema.exactOptional(),
        privateEndpointIds: z
          .array(z.string())
          .meta({
            description:
              'DEPRECATED. To associate the service with private endpoints, first create the service, then use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field to modify private endpoints.',
            deprecated: true,
          })
          .exactOptional(),
        privatePreviewTermsChecked: z
          .boolean()
          .meta({
            description:
              'Accept the private preview terms and conditions. It is only needed when creating the first service in the organization in case of a private preview',
          })
          .exactOptional(),
        releaseChannel: z
          .enum(['slow', 'default', 'fast'])
          .meta({
            description:
              "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
          })
          .exactOptional(),
        byocId: z
          .string()
          .meta({
            description:
              "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
          })
          .exactOptional(),
        hasTransparentDataEncryption: z
          .boolean()
          .meta({
            description:
              'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
          })
          .exactOptional(),
        endpoints: z
          .array(ServiceEndpointChangeSchema)
          .meta({ description: 'List of service endpoints to enable or disable' })
          .exactOptional(),
        profile: z
          .string()
          .meta({
            description:
              "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization. Creating a 'v2-default' service needs Gen 2 enabled for the organization and included in its plan (SCALE or ENTERPRISE) or settings, an AWS region where Gen 2 is available, and no byocId (BYOC infrastructure is not supported). Gen 2 services use a fixed size: minReplicaMemoryGb must equal maxReplicaMemoryGb and the replica count is fixed (numReplicas, or equal minReplicas and maxReplicas). Gen 2 services cannot idle: send idleScaling as false, since it defaults to true.",
          })
          .exactOptional(),
        complianceType: z
          .enum(['hipaa', 'pci'])
          .meta({ description: 'Type of regulatory compliance for service.' })
          .exactOptional(),
        tags: z
          .array(ResourceTagsV1Schema)
          .max(50)
          .meta({ description: 'Tags associated with the service.' })
          .exactOptional(),
        enableCoreDumps: z
          .boolean()
          .meta({
            description:
              'Enables the underlying infra for collecting core dumps. Default is enabled.',
          })
          .exactOptional(),
        deletionProtection: z
          .boolean()
          .meta({
            description:
              'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Default is false. Setting it to true requires the `control-plane:service:delete` permission granted for all services in the organization (not service by service), in addition to `control-plane:organization:create-service`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ServicePostResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceId: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ServiceSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceId: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceId: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        name: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
          })
          .exactOptional(),
        ipAccessList: IpAccessListPatchSchema.exactOptional(),
        privateEndpointIds: InstancePrivateEndpointsPatchSchema.exactOptional(),
        releaseChannel: z
          .enum(['slow', 'default', 'fast'])
          .meta({
            description:
              "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel. All services in a warehouse share one release channel, so changing it on one service changes it for all of them. Changing it through a secondary service also requires the `control-plane:service:manage` permission on the warehouse's primary service.",
          })
          .exactOptional(),
        endpoints: z
          .array(ServiceEndpointChangeSchema)
          .meta({ description: 'List of service endpoints to change' })
          .exactOptional(),
        transparentDataEncryptionKeyId: z
          .string()
          .meta({ description: 'The id of the key to rotate' })
          .exactOptional(),
        tags: InstanceTagsPatchSchema.exactOptional(),
        enableCoreDumps: z
          .boolean()
          .meta({
            description: 'If true, the underlying infra is enabled for collecting core dumps.',
          })
          .exactOptional(),
        deletionProtection: z
          .boolean()
          .meta({
            description:
              "When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Changing it in either direction requires the `control-plane:service:delete` permission on the service, in addition to `control-plane:service:manage`; sending the current value changes nothing and needs no extra permission. ClickStack services can't be updated through the API; manage their deletion protection in the console.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ServiceSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfig: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PrivateEndpointConfigSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ServiceQueryAPIEndpointSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        roles: z
          .array(z.enum(['sql_console_read_only', 'sql_console_admin']))
          .meta({ description: 'The roles' }),
        openApiKeys: z
          .array(z.string())
          .meta({ description: 'The version of the service query endpoint' }),
        allowedOrigins: z
          .string()
          .meta({ description: 'The allowed origins as comma separated list of domains' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ServiceQueryAPIEndpointSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdState: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        command: z
          .enum(['start', 'stop', 'awake'])
          .meta({ description: "Command to change the state: 'start', 'stop', 'awake'." }),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ServiceSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdScaling: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        minTotalMemoryGb: z
          .number()
          .min(24)
          .max(1068)
          .multipleOf(12)
          .meta({
            description:
              "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
            examples: [48],
            deprecated: true,
          })
          .exactOptional(),
        maxTotalMemoryGb: z
          .number()
          .min(24)
          .max(1068)
          .multipleOf(12)
          .meta({
            description:
              "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
            examples: [360],
            deprecated: true,
          })
          .exactOptional(),
        numReplicas: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers.",
            examples: [3],
          })
          .exactOptional(),
        idleScaling: z
          .boolean()
          .meta({
            description:
              'When set to true the service is allowed to scale down to zero when idle. True by default.',
          })
          .exactOptional(),
        idleTimeoutMinutes: z
          .number()
          .meta({ description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ServiceSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdReplicaScaling: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        minReplicaMemoryGb: z
          .number()
          .min(8)
          .max(356)
          .multipleOf(4)
          .meta({
            description:
              "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal.",
            examples: [16],
          })
          .exactOptional(),
        maxReplicaMemoryGb: z
          .number()
          .min(8)
          .max(356)
          .multipleOf(4)
          .meta({
            description:
              "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal.",
            examples: [120],
          })
          .exactOptional(),
        autoscalingMode: z
          .enum(['vertical', 'horizontal'])
          .meta({
            description:
              'Target autoscaling mode. Omit to keep the service on its current mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Switching to horizontal requires the feature to be enabled for the organization.',
            examples: ['vertical'],
          })
          .exactOptional(),
        numReplicas: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              'Fixed replica count for vertical autoscaling (autoscalingMode "vertical"). Mutually exclusive with minReplicas/maxReplicas. When switching to vertical (autoscalingMode "vertical") with numReplicas and no memory, the service\'s stored baseline per-replica memory is kept as the new vertical range.',
            examples: [3],
          })
          .exactOptional(),
        minReplicas: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
            examples: [1],
          })
          .exactOptional(),
        maxReplicas: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
            examples: [5],
          })
          .exactOptional(),
        idleScaling: z
          .boolean()
          .meta({
            description:
              'When set to true the service is allowed to scale down to zero when idle. True by default.',
          })
          .exactOptional(),
        idleTimeoutMinutes: z
          .number()
          .meta({ description: 'Set minimum idling timeout (in minutes). Must be >= 5 minutes.' })
          .exactOptional(),
        profile: z
          .string()
          .meta({
            description:
              "Custom instance profile. Omit to leave the current profile unchanged. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. A BYOC profile (e.g. 'v1-standard-byoc-16') is a pin: minReplicaMemoryGb and maxReplicaMemoryGb must both be sent and equal that profile's memory size, and a memory range cannot be combined with it. To move a pinned BYOC service to a memory range, send the range without a profile, or with 'v1-default'. A non-BYOC custom profile other than v2-default cannot be combined with a memory change; send the profile alone to change only the name. The profile cannot switch a service between Gen 1 and Gen 2 hardware (to or from 'v2-default'): the request is rejected with a 400 error; contact support to move it. While a schedule entry is active the new profile is stored on the schedule base config and the running service keeps the entry profile until the window ends. Use the serviceProfiles endpoint to list the profiles available to the organization.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ServiceScalingPatchResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdPassword: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        newPasswordHash: z
          .string()
          .meta({
            description:
              'Optional password hash. Used to avoid password transmission over network. If not provided a new password is generated and is provided in the response. Otherwise this hash is used. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
          })
          .exactOptional(),
        newDoubleSha1Hash: z
          .string()
          .meta({
            description:
              "Optional double SHA1 password hash for MySQL protocol. If newPasswordHash is not provided this key will be ignored and the generated password will be used. Algorithm: echo -n \"yourpassword\" | sha1sum | tr -d '-' | xxd -r -p | sha1sum | tr -d '-'",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ServicePasswordPatchResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpoint: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        id: z.string().meta({ description: 'Private endpoint identifier' }),
        description: z
          .string()
          .meta({ description: 'Description of private endpoint' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: InstancePrivateEndpointSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdPrometheus: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        filtered_metrics: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ScalingScheduleSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        entries: z
          .array(ScalingScheduleEntryRequestSchema)
          .meta({
            description: 'List of schedule entries. Pass an empty array to clear the schedule.',
          }),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ScalingScheduleSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: UpgradeWindowSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        weekday: z
          .int()
          .min(0)
          .max(6)
          .meta({
            description:
              'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
            examples: [3],
          }),
        startHourUtc: z
          .union([z.literal(0), z.literal(6), z.literal(12), z.literal(18)])
          .meta({
            description:
              'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18. The upgrade window currently lasts 6 hours from this start time.',
            examples: [12],
          }),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: UpgradeWindowSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdJwtProviders: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(JwtProviderSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdJwtProviders: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        name: z
          .string()
          .regex(/^[a-z0-9-]{1,59}$/)
          .max(59)
          .meta({
            description:
              'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
            examples: ['my-oidc-provider'],
          }),
        issuer: z
          .string()
          .max(256)
          .meta({
            description:
              'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
            examples: ['https://auth.example.com'],
          }),
        audience: z
          .string()
          .max(256)
          .meta({
            description:
              'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
            examples: ['my-clickhouse-service'],
          }),
        jwksUrl: z
          .string()
          .max(256)
          .meta({
            description:
              'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
            examples: ['https://auth.example.com/.well-known/jwks.json'],
          }),
        rolesClaim: z
          .string()
          .meta({
            description:
              'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Omit to configure no roles claim.',
            examples: ['clickhouse:roles'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: JwtProviderSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid(), jwtProviderName: z.string() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: JwtProviderSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        jwtProviderName: z.string(),
        issuer: z
          .string()
          .max(256)
          .meta({
            description:
              'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
            examples: ['https://auth.example.com'],
          }),
        audience: z
          .string()
          .max(256)
          .meta({
            description:
              'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
            examples: ['my-clickhouse-service'],
          }),
        jwksUrl: z
          .string()
          .max(256)
          .meta({
            description:
              'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
            examples: ['https://auth.example.com/.well-known/jwks.json'],
          }),
        rolesClaim: z
          .string()
          .meta({
            description:
              'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). The request replaces the whole provider configuration, so omitting this field removes an existing roles claim.',
            examples: ['clickhouse:roles'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: JwtProviderSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid(), jwtProviderName: z.string() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ServiceClickhouseSettingsListSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        settings: ServiceClickhouseSettingsMapSchema,
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ServiceClickhouseSettingsPatchResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchema: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ServiceClickhouseSettingsSchemaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid(), settingName: z.string() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ServiceClickhouseSettingSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid(), settingName: z.string() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ServiceClickhouseSettingDeleteResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackups: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(BackupSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupId: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid(), backupId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: BackupSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshots: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        limit: z.int().min(1).default(250).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(SnapshotSchema).exactOptional(),
        limit: z
          .int()
          .meta({ description: 'Maximum number of results returned in this page.' })
          .exactOptional(),
        totalCount: z
          .int()
          .nullable()
          .meta({
            description:
              'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          })
          .exactOptional(),
        nextCursor: z
          .string()
          .nullable()
          .meta({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotId: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid(), snapshotId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: SnapshotSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: BackupConfigurationSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        backupPeriodInHours: z
          .number()
          .nullable()
          .meta({ description: 'The interval in hours between each backup.' })
          .exactOptional(),
        backupRetentionPeriodInHours: z
          .number()
          .nullable()
          .meta({
            description:
              'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
          })
          .exactOptional(),
        backupStartTime: z
          .string()
          .nullable()
          .meta({
            description:
              'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: BackupConfigurationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: SnapshotConfigurationSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        enabled: z
          .boolean()
          .meta({ description: 'Whether scheduled snapshots are enabled for the service.' })
          .exactOptional(),
        gap: z
          .number()
          .meta({
            description:
              'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
          })
          .exactOptional(),
        timeFrame: z
          .number()
          .meta({
            description:
              'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: SnapshotConfigurationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ReplicaAwareRoutingSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        httpEnabled: z
          .boolean()
          .meta({
            description:
              'Whether replica aware routing is enabled for HTTP connections. Omit to leave unchanged.',
          })
          .exactOptional(),
        nativeEnabled: z
          .boolean()
          .meta({
            description:
              'Whether replica aware routing is enabled for native protocol connections. Omit to leave unchanged.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ReplicaAwareRoutingSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: BackupBucketSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        body: BackupBucketPostRequestSchema,
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: BackupBucketSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        body: BackupBucketPatchRequestSchema,
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: BackupBucketSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdKeys: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        limit: z.int().min(1).default(250).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(ApiKeySchema).exactOptional(),
        limit: z
          .int()
          .meta({ description: 'Maximum number of results returned in this page.' })
          .exactOptional(),
        totalCount: z
          .int()
          .nullable()
          .meta({
            description:
              'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          })
          .exactOptional(),
        nextCursor: z
          .string()
          .nullable()
          .meta({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdKeys: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        name: z.string().meta({ description: 'Name of the key.' }),
        expireAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
          })
          .exactOptional(),
        state: z
          .enum(['enabled', 'disabled'])
          .meta({
            description:
              "Initial state of the key: 'enabled', 'disabled'. If not provided the new key will be 'enabled'.",
          })
          .exactOptional(),
        hashData: ApiKeyHashDataSchema.exactOptional(),
        roles: z
          .array(z.enum(['admin', 'developer', 'query_endpoints']))
          .meta({
            description:
              'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key. Contains at least 1 element.',
            deprecated: true,
          })
          .exactOptional(),
        assignedRoleIds: z
          .array(z.uuid())
          .meta({ description: 'Array of role UUIDs to assign to the API key' })
          .exactOptional(),
        ipAccessList: z
          .array(IpAccessListEntrySchema)
          .meta({ description: 'List of IP addresses allowed to access the API using this key' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ApiKeyPostResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdKeysKeyId: t.procedure
    .input(z.object({ organizationId: z.uuid(), keyId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ApiKeySchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdKeysKeyId: t.procedure
    .input(z.object({ organizationId: z.uuid(), keyId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdKeysKeyId: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        keyId: z.uuid(),
        name: z.string().meta({ description: 'Name of the key' }).exactOptional(),
        roles: z
          .array(z.enum(['admin', 'developer', 'query_endpoints']))
          .meta({
            description:
              'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key.',
            deprecated: true,
          })
          .exactOptional(),
        assignedRoleIds: z
          .array(z.uuid())
          .meta({ description: 'Array of role UUIDs to assign to the API key' })
          .exactOptional(),
        expireAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Timestamp the key expires. If `null` or is empty the key never expires. ISO-8601.',
          })
          .exactOptional(),
        state: z
          .enum(['enabled', 'disabled'])
          .meta({ description: "State of the key: 'enabled', 'disabled'." })
          .exactOptional(),
        ipAccessList: z
          .array(IpAccessListEntrySchema)
          .meta({ description: 'List of IP addresses allowed to access the API using this key' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ApiKeySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembers: t.procedure
    .input(z.object({ organizationId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(MemberSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(z.object({ organizationId: z.uuid(), userId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: MemberSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(z.object({ organizationId: z.uuid(), userId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        userId: z.uuid(),
        role: z
          .enum(['admin', 'developer'])
          .meta({
            description:
              'DEPRECATED. Use `assignedRoleIds` instead. Role of the member in the organization.',
            deprecated: true,
          })
          .exactOptional(),
        assignedRoleIds: z
          .array(z.string())
          .meta({ description: 'List of role IDs to assign to the member' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: MemberSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdInvitations: t.procedure
    .input(z.object({ organizationId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(InvitationSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdInvitations: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        email: z
          .email()
          .meta({
            description:
              'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
          }),
        role: z
          .enum(['admin', 'developer'])
          .meta({
            description:
              'DEPRECATED. Use `assignedRoleIds` instead. Role to assign to the invited user in the organization.',
            deprecated: true,
          })
          .exactOptional(),
        assignedRoleIds: z
          .array(z.string())
          .meta({
            description:
              'List of role IDs to assign to the invited user when they accept the invitation',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: InvitationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdInvitationsInvitationId: t.procedure
    .input(z.object({ organizationId: z.uuid(), invitationId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: InvitationSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdInvitationsInvitationId: t.procedure
    .input(z.object({ organizationId: z.uuid(), invitationId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdActivities: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        from_date: z.iso.datetime({ offset: true }).exactOptional(),
        to_date: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(ActivitySchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdActivitiesActivityId: t.procedure
    .input(z.object({ organizationId: z.uuid(), activityId: z.string() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ActivitySchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdNotifications: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        limit: z.int().min(1).max(250).default(100).exactOptional(),
        cursor: z.string().exactOptional(),
        severity: z
          .string()
          .meta({ examples: ['warning'] })
          .exactOptional(),
        type: z.string().exactOptional(),
        resource_id: z.string().exactOptional(),
        resource_type: z
          .string()
          .meta({ examples: ['service'] })
          .exactOptional(),
        from_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-10-01T00:00:00Z'] })
          .exactOptional(),
        to_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2026-10-08T00:00:00Z'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(NotificationSchema).exactOptional(),
        limit: z
          .int()
          .meta({ description: 'Maximum number of results returned in this page.' })
          .exactOptional(),
        nextCursor: z
          .string()
          .nullable()
          .meta({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdNotificationTypes: t.procedure
    .input(z.object({ organizationId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(NotificationTypeSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembersUserIdNotificationSettings: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        userId: z.uuid(),
        limit: z.int().min(1).max(250).default(100).exactOptional(),
        cursor: z.string().exactOptional(),
        type: z
          .string()
          .meta({ examples: ['service_backup_failed'] })
          .exactOptional(),
        resource_id: z.string().exactOptional(),
        resource_type: z
          .string()
          .meta({ examples: ['service'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(NotificationSettingSchema).exactOptional(),
        limit: z
          .int()
          .meta({ description: 'Maximum number of results returned in this page.' })
          .exactOptional(),
        nextCursor: z
          .string()
          .nullable()
          .meta({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdMembersUserIdNotificationSettings: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        userId: z.uuid(),
        rules: z
          .array(NotificationSettingRuleSchema)
          .min(1)
          .max(100)
          .meta({ description: 'Rules to apply. Every rule is applied, in the order given.' }),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: MemberNotificationSettingsPatchResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUsageCost: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        from_date: z.iso.date(),
        to_date: z.iso.date(),
        filter: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: UsageCostSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdInferenceUsageCost: t.procedure
    .input(z.object({ organizationId: z.uuid(), from_date: z.iso.date(), to_date: z.iso.date() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: InferenceUsageCostSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdActiveBalances: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ActiveBalancesSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdCreditBalances: t.procedure
    .input(z.object({ organizationId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: CreditBalancesSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipes: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        limit: z.int().min(1).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(ClickPipeSchema).exactOptional(),
        limit: z
          .int()
          .meta({ description: 'Maximum number of results returned in this page.' })
          .exactOptional(),
        totalCount: z
          .int()
          .nullable()
          .meta({
            description:
              'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          })
          .exactOptional(),
        nextCursor: z
          .string()
          .nullable()
          .meta({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipes: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        name: z.string().meta({ description: 'Name of the ClickPipe.' }),
        source: ClickPipePostSourceSchema,
        destination: ClickPipeMutateDestinationSchema,
        fieldMappings: z
          .array(ClickPipeFieldMappingSchema)
          .meta({
            description:
              'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
          })
          .exactOptional(),
        scaling: ClickPipeScalingSchema.exactOptional(),
        settings: ClickPipeSettingsPutRequestSchema.exactOptional(),
        startPaused: z
          .boolean()
          .meta({
            description:
              'Create the ClickPipe in the Stopped state instead of starting ingestion immediately. Start it later with the state endpoint. Not supported for database ClickPipes.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickPipeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContext: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickPipesServiceContextSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickPipeSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        clickPipeId: z.uuid(),
        name: z.string().meta({ description: 'Name of the ClickPipe.' }).exactOptional(),
        source: ClickPipePatchSourceSchema.exactOptional(),
        destination: ClickPipePatchDestinationSchema.exactOptional(),
        fieldMappings: z
          .array(ClickPipeFieldMappingSchema)
          .meta({
            description:
              'Field mappings of the ClickPipe. This will not update the table schema, only the ClickPipe configuration.',
          })
          .exactOptional(),
        settings: ClickPipeSettingsPutRequestSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickPipeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickPipeId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickPipeSettingsSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        clickPipeId: z.uuid(),
        streaming_max_insert_wait_ms: z
          .int()
          .min(500)
          .max(60000)
          .meta({
            description:
              'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
            examples: [5000],
          })
          .exactOptional(),
        object_storage_concurrency: z
          .int()
          .min(1)
          .max(35)
          .meta({
            description: 'Object storage concurrency. Number of concurrent file processing threads',
            examples: [1],
          })
          .exactOptional(),
        object_storage_polling_interval_ms: z
          .int()
          .min(100)
          .max(3600000)
          .meta({
            description:
              'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
            examples: [30000],
          })
          .exactOptional(),
        object_storage_max_insert_bytes: z
          .int()
          .min(524288000)
          .max(10737418240)
          .meta({
            description: 'Max insert bytes. Number of bytes to process in a single insert batch',
            examples: [10737418240],
          })
          .exactOptional(),
        object_storage_max_file_count: z
          .int()
          .min(1)
          .max(10000)
          .meta({
            description:
              'Max file count. Maximum number of files to process in a single insert batch',
            examples: [100],
          })
          .exactOptional(),
        object_storage_max_file_size: z
          .int()
          .min(1048576)
          .max(536870912000)
          .meta({
            description:
              'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
            examples: [10737418240],
          })
          .exactOptional(),
        clickhouse_max_threads: z
          .int()
          .min(0)
          .max(64)
          .meta({
            description: 'Max threads. Maximum number of concurrent threads for file processing',
            examples: [8],
          })
          .exactOptional(),
        clickhouse_max_insert_threads: z
          .int()
          .min(0)
          .max(16)
          .meta({
            description: 'Max insert threads. Maximum number of concurrent insert threads',
            examples: [1],
          })
          .exactOptional(),
        clickhouse_min_insert_block_size_bytes: z
          .int()
          .min(0)
          .max(10737418240)
          .meta({
            description:
              'Min insert block size bytes. Minimum size of data block for insert (in bytes)',
            examples: [1073741824],
          })
          .exactOptional(),
        clickhouse_max_download_threads: z
          .int()
          .min(0)
          .max(32)
          .meta({
            description: 'Max download threads. Maximum number of concurrent download threads',
            examples: [4],
          })
          .exactOptional(),
        clickhouse_parallel_distributed_insert_select: z
          .int()
          .min(0)
          .max(2)
          .meta({
            description:
              'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
            examples: [2],
          })
          .exactOptional(),
        kafka_read_committed: z
          .boolean()
          .meta({
            description:
              'Kafka Read Committed. Whether Kafka consumers read only committed messages',
            examples: [false],
          })
          .exactOptional(),
        object_storage_use_cluster_function: z
          .boolean()
          .meta({
            description:
              'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
            examples: [true],
          })
          .exactOptional(),
        clickhouse_parallel_view_processing: z
          .boolean()
          .meta({
            description:
              'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickPipeSettingsSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscovery: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        source: ClickPipeSchemaDiscoverySourceSchema,
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickPipeSchemaDiscoveryResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScaling: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        clickPipeId: z.uuid(),
        replicas: z
          .int()
          .min(1)
          .max(40)
          .meta({ description: 'Number of replicas to scale to. Use to scale Kafka pipes.' })
          .exactOptional(),
        concurrency: z
          .int()
          .min(0)
          .max(34)
          .meta({
            description: 'Number of concurrency to scale to. Use to scale S3 pipes.',
            deprecated: true,
          })
          .exactOptional(),
        replicaCpuMillicores: z
          .int()
          .min(125)
          .max(2000)
          .meta({
            description: 'CPU in millicores for each replica. Use to scale streaming pipes.',
          })
          .exactOptional(),
        replicaMemoryGb: z
          .number()
          .min(0.5)
          .max(8)
          .meta({ description: 'Memory in GB for each replica. Use to scale streaming pipes.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickPipeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdState: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        clickPipeId: z.uuid(),
        command: z
          .enum(['start', 'stop', 'resync'])
          .meta({ description: "Command to change the state: 'start', 'stop', 'resync'." }),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickPipeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickPipesCdcScalingSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        replicaCpuMillicores: z
          .int()
          .min(1000)
          .max(32000)
          .multipleOf(1000)
          .meta({ description: 'CPU in millicores for DB ClickPipes.', examples: [2000] })
          .exactOptional(),
        replicaMemoryGb: z
          .number()
          .min(4)
          .max(128)
          .multipleOf(4)
          .meta({
            description: 'Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.',
            examples: [8],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickPipesCdcScalingSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(ClickStackDashboardResponseSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        name: z.string().meta({ description: 'Dashboard name.', examples: ['New Dashboard'] }),
        tiles: z
          .array(ClickStackTileInputSchema)
          .meta({ description: 'List of tiles/charts to include in the dashboard.' }),
        tags: z
          .array(z.string())
          .meta({
            description: 'Tags for organizing and filtering dashboards.',
            examples: [['development']],
          })
          .exactOptional(),
        filters: z
          .array(ClickStackFilterInputSchema)
          .meta({
            description:
              'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
          })
          .exactOptional(),
        savedQuery: z
          .string()
          .nullable()
          .meta({
            description: 'Optional default dashboard query to persist on the dashboard.',
            examples: ["service.name = 'api'"],
          })
          .exactOptional(),
        savedQueryLanguage: z
          .enum(['sql', 'lucene'])
          .nullable()
          .meta({ description: 'Query language used by savedQuery.', examples: ['sql'] })
          .exactOptional(),
        savedFilterValues: z
          .array(ClickStackSavedFilterValueSchema)
          .meta({
            description: 'Optional default dashboard filter values to persist on the dashboard.',
          })
          .exactOptional(),
        containers: z
          .array(ClickStackDashboardContainerSchema)
          .meta({
            description:
              'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickStackDashboardResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId:
    t.procedure
      .input(
        z.object({
          organizationId: z.uuid(),
          serviceId: z.uuid(),
          clickStackDashboardId: z.string(),
        }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
          result: ClickStackDashboardResponseSchema.exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId:
    t.procedure
      .input(
        z.object({
          organizationId: z.uuid(),
          serviceId: z.uuid(),
          clickStackDashboardId: z.string(),
          name: z
            .string()
            .meta({ description: 'Dashboard name.', examples: ['Updated Dashboard Name'] }),
          tiles: z
            .array(ClickStackTileInputSchema)
            .meta({
              description:
                'Full list of tiles for the dashboard. Existing tiles are matched by ID; tiles with an ID that does not match an existing tile will be assigned a new generated ID.',
            }),
          tags: z
            .array(z.string())
            .meta({
              description: 'Tags for organizing and filtering dashboards.',
              examples: [['production', 'updated']],
            })
            .exactOptional(),
          filters: z
            .array(ClickStackFilterSchema)
            .meta({
              description:
                'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
            })
            .exactOptional(),
          savedQuery: z
            .string()
            .nullable()
            .meta({
              description: 'Optional default dashboard query to persist on the dashboard.',
              examples: ["service.name = 'api'"],
            })
            .exactOptional(),
          savedQueryLanguage: z
            .enum(['sql', 'lucene'])
            .nullable()
            .meta({ description: 'Query language used by savedQuery.', examples: ['sql'] })
            .exactOptional(),
          savedFilterValues: z
            .array(ClickStackSavedFilterValueSchema)
            .meta({
              description: 'Optional default dashboard filter values to persist on the dashboard.',
            })
            .exactOptional(),
          containers: z
            .array(ClickStackDashboardContainerSchema)
            .meta({
              description:
                'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
            })
            .exactOptional(),
        }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
          result: ClickStackDashboardResponseSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId:
    t.procedure
      .input(
        z.object({
          organizationId: z.uuid(),
          serviceId: z.uuid(),
          clickStackDashboardId: z.string(),
        }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidate: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        name: z.string().meta({ description: 'Dashboard name.', examples: ['New Dashboard'] }),
        tiles: z
          .array(ClickStackTileInputSchema)
          .meta({ description: 'List of tiles/charts to include in the dashboard.' }),
        tags: z
          .array(z.string())
          .meta({
            description: 'Tags for organizing and filtering dashboards.',
            examples: [['development']],
          })
          .exactOptional(),
        filters: z
          .array(ClickStackFilterInputSchema)
          .meta({
            description:
              'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
          })
          .exactOptional(),
        savedQuery: z
          .string()
          .nullable()
          .meta({
            description: 'Optional default dashboard query to persist on the dashboard.',
            examples: ["service.name = 'api'"],
          })
          .exactOptional(),
        savedQueryLanguage: z
          .enum(['sql', 'lucene'])
          .nullable()
          .meta({ description: 'Query language used by savedQuery.', examples: ['sql'] })
          .exactOptional(),
        savedFilterValues: z
          .array(ClickStackSavedFilterValueSchema)
          .meta({
            description: 'Optional default dashboard filter values to persist on the dashboard.',
          })
          .exactOptional(),
        containers: z
          .array(ClickStackDashboardContainerSchema)
          .meta({
            description:
              'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickStackValidateDashboardResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        limit: z.int().min(1).max(1000).default(1000).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        tag: z.array(z.string().max(32)).max(50).exactOptional(),
        search: z.string().max(512).exactOptional(),
        source: z.array(z.enum(['saved_search', 'tile', 'inline'])).exactOptional(),
        state: z
          .array(z.enum(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING']))
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(ClickStackAlertResponseSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        dashboardId: z
          .string()
          .nullable()
          .meta({
            description: 'Dashboard ID for tile-based alerts.',
            examples: ['65f5e4a3b9e77c001a567890'],
          })
          .exactOptional(),
        tileId: z
          .string()
          .nullable()
          .meta({
            description:
              'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
            examples: ['65f5e4a3b9e77c001a901234'],
          })
          .exactOptional(),
        savedSearchId: z
          .string()
          .nullable()
          .meta({
            description: 'Saved search ID for saved_search alerts.',
            examples: ['65f5e4a3b9e77c001a345678'],
          })
          .exactOptional(),
        groupBy: z
          .string()
          .nullable()
          .meta({ description: 'Group-by key for saved search alerts.', examples: ['ServiceName'] })
          .exactOptional(),
        chartConfig: ClickStackAlertChartConfigSchema.exactOptional(),
        threshold: z
          .number()
          .meta({
            description:
              'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
            examples: [100],
          }),
        thresholdMax: z
          .number()
          .nullable()
          .meta({
            description:
              'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
            examples: [500],
          })
          .exactOptional(),
        interval: z
          .enum(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d'])
          .meta({
            description:
              'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
            examples: ['1h'],
          }),
        scheduleOffsetMinutes: z
          .int()
          .nullable()
          .meta({
            description:
              'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
            examples: [2],
          })
          .exactOptional(),
        scheduleStartAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
            examples: ['2026-02-08T10:00:00.000Z'],
          })
          .exactOptional(),
        source: z
          .enum(['saved_search', 'tile', 'inline'])
          .meta({
            description: 'Alert source type (tile-based or saved search).',
            examples: ['tile'],
          })
          .exactOptional(),
        thresholdType: z
          .enum([
            'above',
            'below',
            'above_exclusive',
            'below_or_equal',
            'equal',
            'not_equal',
            'between',
            'not_between',
          ])
          .meta({ description: 'Threshold comparison direction.', examples: ['above'] }),
        channel: ClickStackAlertChannelSchema.exactOptional(),
        channels: ClickStackAlertChannelsSchema.exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({
            description:
              'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
            examples: ['Errors for {{group}} hit {{value}}'],
          })
          .exactOptional(),
        displayName: z
          .string()
          .nullable()
          .meta({
            description:
              'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
            examples: ['Checkout error spike'],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
            examples: [['checkout', 'p1']],
          })
          .exactOptional(),
        message: z
          .string()
          .nullable()
          .meta({ description: 'Alert message template.', examples: ['Test Alert Message'] })
          .exactOptional(),
        note: z
          .string()
          .nullable()
          .meta({
            description: 'Freeform note for the alert. Supports markdown formatting.',
            examples: [
              'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
            ],
          })
          .exactOptional(),
        numConsecutiveWindows: z
          .int()
          .nullable()
          .meta({
            description:
              'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
            examples: [3],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickStackAlertResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSources: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(ClickStackSourceSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackSources: t.procedure
    .input(
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), body: ClickStackSourceSchema }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickStackSourceSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId: t.procedure
    .input(
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackSourceId: z.string() }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickStackSourceSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        clickStackSourceId: z.string(),
        body: ClickStackSourceSchema,
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickStackSourceSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId:
    t.procedure
      .input(
        z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackSourceId: z.string() }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: t.procedure
    .input(
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackAlertId: z.string() }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickStackAlertResponseSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        clickStackAlertId: z.string(),
        dashboardId: z
          .string()
          .nullable()
          .meta({
            description: 'Dashboard ID for tile-based alerts.',
            examples: ['65f5e4a3b9e77c001a567890'],
          })
          .exactOptional(),
        tileId: z
          .string()
          .nullable()
          .meta({
            description:
              'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
            examples: ['65f5e4a3b9e77c001a901234'],
          })
          .exactOptional(),
        savedSearchId: z
          .string()
          .nullable()
          .meta({
            description: 'Saved search ID for saved_search alerts.',
            examples: ['65f5e4a3b9e77c001a345678'],
          })
          .exactOptional(),
        groupBy: z
          .string()
          .nullable()
          .meta({ description: 'Group-by key for saved search alerts.', examples: ['ServiceName'] })
          .exactOptional(),
        chartConfig: ClickStackAlertChartConfigSchema.exactOptional(),
        threshold: z
          .number()
          .meta({
            description:
              'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
            examples: [100],
          }),
        thresholdMax: z
          .number()
          .nullable()
          .meta({
            description:
              'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
            examples: [500],
          })
          .exactOptional(),
        interval: z
          .enum(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d'])
          .meta({
            description:
              'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
            examples: ['1h'],
          }),
        scheduleOffsetMinutes: z
          .int()
          .nullable()
          .meta({
            description:
              'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
            examples: [2],
          })
          .exactOptional(),
        scheduleStartAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
            examples: ['2026-02-08T10:00:00.000Z'],
          })
          .exactOptional(),
        source: z
          .enum(['saved_search', 'tile', 'inline'])
          .meta({
            description: 'Alert source type (tile-based or saved search).',
            examples: ['tile'],
          })
          .exactOptional(),
        thresholdType: z
          .enum([
            'above',
            'below',
            'above_exclusive',
            'below_or_equal',
            'equal',
            'not_equal',
            'between',
            'not_between',
          ])
          .meta({ description: 'Threshold comparison direction.', examples: ['above'] }),
        channel: ClickStackAlertChannelSchema.exactOptional(),
        channels: ClickStackAlertChannelsSchema.exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({
            description:
              'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
            examples: ['Errors for {{group}} hit {{value}}'],
          })
          .exactOptional(),
        displayName: z
          .string()
          .nullable()
          .meta({
            description:
              'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
            examples: ['Checkout error spike'],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
            examples: [['checkout', 'p1']],
          })
          .exactOptional(),
        message: z
          .string()
          .nullable()
          .meta({ description: 'Alert message template.', examples: ['Test Alert Message'] })
          .exactOptional(),
        note: z
          .string()
          .nullable()
          .meta({
            description: 'Freeform note for the alert. Supports markdown formatting.',
            examples: [
              'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
            ],
          })
          .exactOptional(),
        numConsecutiveWindows: z
          .int()
          .nullable()
          .meta({
            description:
              'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
            examples: [3],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickStackAlertResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: t.procedure
    .input(
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackAlertId: z.string() }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced:
    t.procedure
      .input(
        z.object({
          organizationId: z.uuid(),
          serviceId: z.uuid(),
          clickStackAlertId: z.string(),
          mutedUntil: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'ISO 8601 timestamp, in the future, until which the alert is silenced.',
              examples: ['2026-01-01T00:00:00.000Z'],
            }),
        }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
          result: ClickStackAlertResponseSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced:
    t.procedure
      .input(
        z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackAlertId: z.string() }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        limit: z.int().min(1).max(1000).default(1000).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(ClickStackWebhookSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        name: z
          .string()
          .meta({
            description: 'Webhook name. Must be unique per service within the team.',
            examples: ['Production Alerts'],
          }),
        service: z
          .enum(['slack', 'incidentio', 'generic'])
          .meta({ description: 'Webhook service type.', examples: ['slack'] }),
        url: z
          .string()
          .meta({
            description: 'Webhook destination URL.',
            examples: [
              'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
            ],
          }),
        description: z
          .string()
          .meta({
            description: 'Webhook description, shown in the UI.',
            examples: ['Sends critical alerts to the #incidents channel'],
          })
          .exactOptional(),
        body: z
          .string()
          .meta({
            description:
              'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
            examples: ['{"alert": "{{title}}", "severity": "{{level}}"}'],
          })
          .exactOptional(),
        headers: ClickStackWebhookInputHeadersSchema.exactOptional(),
        queryParams: ClickStackWebhookInputQueryParamsSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickStackWebhookSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidate: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        name: z
          .string()
          .meta({
            description: 'Webhook name. Must be unique per service within the team.',
            examples: ['Production Alerts'],
          }),
        service: z
          .enum(['slack', 'incidentio', 'generic'])
          .meta({ description: 'Webhook service type.', examples: ['slack'] }),
        url: z
          .string()
          .meta({
            description: 'Webhook destination URL.',
            examples: [
              'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
            ],
          }),
        description: z
          .string()
          .meta({
            description: 'Webhook description, shown in the UI.',
            examples: ['Sends critical alerts to the #incidents channel'],
          })
          .exactOptional(),
        body: z
          .string()
          .meta({
            description:
              'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
            examples: ['{"alert": "{{title}}", "severity": "{{level}}"}'],
          })
          .exactOptional(),
        headers: ClickStackWebhookInputHeadersSchema.exactOptional(),
        queryParams: ClickStackWebhookInputQueryParamsSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickStackValidateWebhookResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId:
    t.procedure
      .input(
        z.object({
          organizationId: z.uuid(),
          serviceId: z.uuid(),
          clickStackWebhookId: z.string(),
          name: z
            .string()
            .meta({
              description: 'Webhook name. Must be unique per service within the team.',
              examples: ['Production Alerts'],
            }),
          service: z
            .enum(['slack', 'incidentio', 'generic'])
            .meta({ description: 'Webhook service type.', examples: ['slack'] }),
          url: z
            .string()
            .meta({
              description: 'Webhook destination URL.',
              examples: [
                'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
              ],
            }),
          description: z
            .string()
            .meta({
              description: 'Webhook description, shown in the UI.',
              examples: ['Sends critical alerts to the #incidents channel'],
            })
            .exactOptional(),
          body: z
            .string()
            .meta({
              description:
                'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
              examples: ['{"alert": "{{title}}", "severity": "{{level}}"}'],
            })
            .exactOptional(),
          headers: ClickStackWebhookInputHeadersSchema.exactOptional(),
          queryParams: ClickStackWebhookInputQueryParamsSchema.exactOptional(),
        }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
          result: ClickStackWebhookSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId:
    t.procedure
      .input(
        z.object({
          organizationId: z.uuid(),
          serviceId: z.uuid(),
          clickStackWebhookId: z.string(),
        }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(ClickStackRoleSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        name: z
          .string()
          .meta({
            description:
              'Role name. Must be unique within the team and not collide with a predefined role.',
            examples: ['Deploy Bot'],
          }),
        description: z
          .string()
          .meta({
            description: 'Human-readable role description.',
            examples: ['Manages dashboards via Terraform'],
          })
          .exactOptional(),
        permissions: z
          .array(ClickStackCASLPermissionSchema)
          .meta({ description: 'The CASL permissions to grant to the role.' }),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickStackRoleSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: t.procedure
    .input(
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackRoleId: z.string() }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickStackRoleSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        clickStackRoleId: z.string(),
        name: z
          .string()
          .meta({
            description: 'New role name. Omit to leave the name unchanged.',
            examples: ['Deploy Bot'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'New role description.',
            examples: ['Manages dashboards via Terraform'],
          })
          .exactOptional(),
        permissions: z
          .array(ClickStackCASLPermissionSchema)
          .meta({ description: 'The replacement set of CASL permissions for the role.' }),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickStackRoleSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: t.procedure
    .input(
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackRoleId: z.string() }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        limit: z.int().min(1).max(1000).default(1000).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(ClickStackSavedSearchSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        name: z
          .string()
          .meta({
            description: 'Display name for the saved search.',
            examples: ['Production Errors'],
          }),
        sourceId: z
          .string()
          .meta({
            description: 'ID of the source to query. Must belong to the team.',
            examples: ['507f1f77bcf86cd799439012'],
          }),
        select: z
          .string()
          .meta({
            description:
              'Comma-separated list of column expressions to display. Empty uses the source default.',
            examples: ['Timestamp, ServiceName, Body'],
          })
          .exactOptional(),
        where: z
          .string()
          .meta({
            description: 'Row filter expression. The language is controlled by whereLanguage.',
            examples: ['SeverityText:ERROR'],
          })
          .exactOptional(),
        whereLanguage: z
          .enum(['lucene', 'sql'])
          .meta({ description: 'Language used for the where filter.', examples: ['lucene'] })
          .exactOptional(),
        orderBy: z
          .string()
          .meta({
            description: 'ORDER BY expression. Empty uses the source default.',
            examples: ['Timestamp DESC'],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description: 'Tags used to organize saved searches.',
            examples: [['production', 'errors']],
          })
          .exactOptional(),
        filters: z
          .array(ClickStackSavedSearchFilterSchema)
          .meta({
            description: 'Structured pinned filters applied to the search.',
            examples: [
              ['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}'],
            ],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ClickStackSavedSearchSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    t.procedure
      .input(
        z.object({
          organizationId: z.uuid(),
          serviceId: z.uuid(),
          clickStackSavedSearchId: z.string(),
        }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
          result: ClickStackSavedSearchSchema.exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    t.procedure
      .input(
        z.object({
          organizationId: z.uuid(),
          serviceId: z.uuid(),
          clickStackSavedSearchId: z.string(),
          name: z
            .string()
            .meta({
              description: 'Display name for the saved search.',
              examples: ['Production Errors'],
            }),
          sourceId: z
            .string()
            .meta({
              description: 'ID of the source to query. Must belong to the team.',
              examples: ['507f1f77bcf86cd799439012'],
            }),
          select: z
            .string()
            .meta({
              description:
                'Comma-separated list of column expressions to display. Empty uses the source default.',
              examples: ['Timestamp, ServiceName, Body'],
            })
            .exactOptional(),
          where: z
            .string()
            .meta({
              description: 'Row filter expression. The language is controlled by whereLanguage.',
              examples: ['SeverityText:ERROR'],
            })
            .exactOptional(),
          whereLanguage: z
            .enum(['lucene', 'sql'])
            .meta({ description: 'Language used for the where filter.', examples: ['lucene'] })
            .exactOptional(),
          orderBy: z
            .string()
            .meta({
              description: 'ORDER BY expression. Empty uses the source default.',
              examples: ['Timestamp DESC'],
            })
            .exactOptional(),
          tags: z
            .array(z.string())
            .meta({
              description: 'Tags used to organize saved searches.',
              examples: [['production', 'errors']],
            })
            .exactOptional(),
          filters: z
            .array(ClickStackSavedSearchFilterSchema)
            .meta({
              description: 'Structured pinned filters applied to the search.',
              examples: [
                ['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}'],
              ],
            })
            .exactOptional(),
        }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
          result: ClickStackSavedSearchSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    t.procedure
      .input(
        z.object({
          organizationId: z.uuid(),
          serviceId: z.uuid(),
          clickStackSavedSearchId: z.string(),
        }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdPostgres: t.procedure
    .input(z.object({ organizationId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(PostgresServiceListItemSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgres: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        name: PgNamePropertySchema,
        provider: PgProviderSchema,
        region: PgRegionSchema,
        postgresVersion: PgVersionSchema.exactOptional(),
        size: PgSizeSchema,
        haType: PgHaTypeSchema.exactOptional(),
        standbyCount: PgStandbyCountSchema.exactOptional(),
        tags: PgTagsSchema.exactOptional(),
        ipAccessList: z
          .array(PostgresIpAccessListEntrySchema)
          .meta({
            description:
              'IPv4 TCP access rules to apply when creating the service. Omit to allow all IPv4 and IPv6 addresses on Postgres (5432) and PgBouncer (6432). Provide an empty list to block public access. When provided, only these rules are allowed; include separate rules for each required port.',
          })
          .exactOptional(),
        pgConfig: PgConfigSchema.exactOptional(),
        pgBouncerConfig: PgBouncerConfigSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresServiceSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPrometheus: t.procedure
    .input(z.object({ organizationId: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresId: t.procedure
    .input(z.object({ organizationId: z.uuid(), postgresId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresServiceSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdPostgresPostgresId: t.procedure
    .input(z.object({ organizationId: z.uuid(), postgresId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresId: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        ipAccessList: PostgresIpAccessListPatchSchema.exactOptional(),
        name: PgNamePropertySchema.exactOptional(),
        size: PgSizeSchema.exactOptional(),
        haType: PgHaTypeSchema.exactOptional(),
        standbyCount: PgStandbyCountSchema.exactOptional(),
        tags: PgTagsSchema.exactOptional(),
        deletionProtection: PgDeletionProtectionPropertySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresServiceSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificates: t.procedure
    .input(z.object({ organizationId: z.uuid(), postgresId: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdRestoredService: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        name: PgNamePropertySchema,
        restoreTarget: PgPitrRestoreTargetPropertySchema,
        pgConfig: PgConfigSchema.exactOptional(),
        pgBouncerConfig: PgBouncerConfigSchema.exactOptional(),
        tags: PgTagsSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresServiceSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdPassword: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        password: PgPasswordSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresServicePasswordResourceSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdState: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        command: z
          .enum(['restart', 'promote', 'switchover'])
          .meta({ description: 'Postgres status, which initiates a process.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresServiceSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdReadReplica: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        name: PgNamePropertySchema,
        pgConfig: PgConfigSchema.exactOptional(),
        pgBouncerConfig: PgBouncerConfigSchema.exactOptional(),
        tags: PgTagsSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresServiceSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdConfig: t.procedure
    .input(z.object({ organizationId: z.uuid(), postgresId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresInstanceConfigSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdConfig: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        pgConfig: PgConfigSchema,
        pgBouncerConfig: PgBouncerConfigSchema,
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresInstanceUpdateConfigResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdConfig: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        pgConfig: PgConfigSchema,
        pgBouncerConfig: PgBouncerConfigSchema,
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresInstanceUpdateConfigResponseSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheus: t.procedure
    .input(z.object({ organizationId: z.uuid(), postgresId: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdMetrics: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        from_date: z.iso.datetime({ offset: true }),
        to_date: z.iso.datetime({ offset: true }),
        bucket_size_seconds: z.int().min(1).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresMetricsSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(z.object({ organizationId: z.uuid(), postgresId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresPrivateEndpointSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        supportedRegions: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
            examples: [['us-west-2']],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresPrivateEndpointSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(z.object({ organizationId: z.uuid(), postgresId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        allowedVpcEndpoints: z
          .array(PostgresPrivateEndpointVpcEndpointSchema)
          .max(50)
          .meta({
            description:
              'Full replacement of the approved VPC endpoints: endpoints not listed are no longer allowed to connect. Each endpoint ID must be unique.',
            examples: [
              [{ vpcEndpointId: 'vpce-0123456789abcdef0', description: 'Production VPC' }],
            ],
          })
          .exactOptional(),
        supportedRegions: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'Full replacement of the supported regions. AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
            examples: [['us-west-2']],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresPrivateEndpointSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdBackups: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(PostgresBackupSchema).exactOptional(),
        limit: z
          .int()
          .meta({ description: 'Maximum number of results returned in this page.' })
          .exactOptional(),
        totalCount: z
          .int()
          .nullable()
          .meta({
            description:
              'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          })
          .exactOptional(),
        nextCursor: z
          .string()
          .nullable()
          .meta({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatterns: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        from_date: z.iso.datetime({ offset: true }),
        to_date: z.iso.datetime({ offset: true }),
        db_name: z.string().exactOptional(),
        db_user: z.string().exactOptional(),
        db_operation: z.string().exactOptional(),
        app: z.string().exactOptional(),
        sort_by: z
          .enum([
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
          ])
          .default('total_duration')
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().min(1).max(500).default(20).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(PostgresSlowQueryPatternSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryId: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        queryId: z.string(),
        db_name: z.string(),
        db_user: z.string(),
        db_operation: z.string(),
        app: z.string().exactOptional(),
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: PostgresSlowQueryPatternDetailSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueries: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        from_date: z.iso.datetime({ offset: true }),
        to_date: z.iso.datetime({ offset: true }),
        db_name: z.string().exactOptional(),
        db_user: z.string().exactOptional(),
        app: z.string().exactOptional(),
        limit: z.int().min(1).max(2000).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(PostgresBlockingQuerySchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdLogs: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        postgresId: z.uuid(),
        from_date: z.iso.datetime({ offset: true }),
        to_date: z.iso.datetime({ offset: true }),
        body_contains: z.string().exactOptional(),
        severity: z
          .enum(['DEBUG', 'LOG', 'INFO', 'NOTICE', 'WARNING', 'ERROR', 'FATAL', 'PANIC'])
          .exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().min(1).max(2000).default(50).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(PostgresLogEntrySchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPrivateEndpointConfig: t.procedure
    .input(
      z.object({ organizationId: z.uuid(), cloud_provider: z.string(), region_id: z.string() }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: OrganizationCloudRegionPrivateEndpointConfigSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdByocInfrastructure: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        regionId: z
          .enum([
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
          ])
          .meta({ description: 'Region in which the BYOC infrastructure will be located' }),
        accountId: z
          .string()
          .meta({
            description:
              'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
            examples: ['123456789012'],
          }),
        availabilityZoneSuffixes: z
          .array(z.enum(['a', 'b', 'c', 'd', 'e', 'f']))
          .meta({ description: 'List of availability zone suffixes' })
          .exactOptional(),
        vpcCidrRange: z
          .string()
          .meta({
            description:
              'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
            examples: ['10.0.0.0/16'],
          })
          .exactOptional(),
        externalId: z
          .string()
          .meta({
            description:
              'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
            examples: ['ch-0a1b2c3d4e5f6789'],
          })
          .exactOptional(),
        tenantId: z
          .string()
          .meta({
            description:
              'Azure only (required for Azure regions): Entra tenant ID of the subscription',
          })
          .exactOptional(),
        servicePrincipalClientId: z
          .string()
          .meta({
            description:
              'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
          })
          .exactOptional(),
        vpcId: z
          .string()
          .meta({
            description:
              'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
            examples: ['vpc-0abc1234def567890'],
          })
          .exactOptional(),
        privateSubnetIds: z
          .array(z.string())
          .meta({
            description:
              'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
          })
          .exactOptional(),
        publicSubnetIds: z
          .array(z.string())
          .meta({ description: 'AWS BYO-VPC only: public subnet IDs (at most 6 entries)' })
          .exactOptional(),
        gcpPodCidrRangeNames: z
          .array(z.string())
          .meta({
            description:
              'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
          })
          .exactOptional(),
        gcpSharedVpcHostProjectId: z
          .string()
          .meta({
            description:
              'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
          })
          .exactOptional(),
        tags: ByocInfrastructureTagsSchema.exactOptional(),
        accessModel: z
          .string()
          .meta({
            description:
              'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
          })
          .exactOptional(),
        restrictedFacts: ByocRestrictedFactsSchema.exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Human readable name for infrastructure' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ByocConfigSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdByocInfrastructureValidate: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        regionId: z
          .enum([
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
          ])
          .meta({ description: 'Region in which the BYOC infrastructure will be located' }),
        accountId: z
          .string()
          .meta({
            description:
              'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
            examples: ['123456789012'],
          }),
        availabilityZoneSuffixes: z
          .array(z.enum(['a', 'b', 'c', 'd', 'e', 'f']))
          .meta({ description: 'List of availability zone suffixes' })
          .exactOptional(),
        vpcCidrRange: z
          .string()
          .meta({
            description:
              'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
            examples: ['10.0.0.0/16'],
          })
          .exactOptional(),
        externalId: z
          .string()
          .meta({
            description:
              'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
            examples: ['ch-0a1b2c3d4e5f6789'],
          })
          .exactOptional(),
        tenantId: z
          .string()
          .meta({
            description:
              'Azure only (required for Azure regions): Entra tenant ID of the subscription',
          })
          .exactOptional(),
        servicePrincipalClientId: z
          .string()
          .meta({
            description:
              'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
          })
          .exactOptional(),
        vpcId: z
          .string()
          .meta({
            description:
              'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
            examples: ['vpc-0abc1234def567890'],
          })
          .exactOptional(),
        privateSubnetIds: z
          .array(z.string())
          .meta({
            description:
              'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
          })
          .exactOptional(),
        publicSubnetIds: z
          .array(z.string())
          .meta({ description: 'AWS BYO-VPC only: public subnet IDs (at most 6 entries)' })
          .exactOptional(),
        gcpPodCidrRangeNames: z
          .array(z.string())
          .meta({
            description:
              'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
          })
          .exactOptional(),
        gcpSharedVpcHostProjectId: z
          .string()
          .meta({
            description:
              'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
          })
          .exactOptional(),
        tags: ByocInfrastructureTagsSchema.exactOptional(),
        accessModel: z
          .string()
          .meta({
            description:
              'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
          })
          .exactOptional(),
        restrictedFacts: ByocRestrictedFactsSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ByocInfrastructureValidationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentToken:
    t.procedure
      .input(
        z.object({
          organizationId: z.uuid(),
          byocInfrastructureId: z.uuid(),
          ttlSeconds: z
            .int()
            .min(3600)
            .max(86400)
            .meta({
              description:
                'Lifetime of the token in seconds: whole minutes between 3600 and 86400. Omitted: four hours',
            })
            .exactOptional(),
        }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
          result: ByocInfrastructureEnrollmentTokenSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: t.procedure
    .input(z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ByocInfrastructureDetailsSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: t.procedure
    .input(z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        byocInfrastructureId: z.uuid(),
        displayName: z
          .string()
          .meta({ description: 'Human readable name for infrastructure object' })
          .exactOptional(),
        enablePrivateLink: z
          .boolean()
          .meta({
            description:
              'Enable or disable private link connectivity on the infrastructure. Disabling is rejected while any service in the organization has active private endpoints',
          })
          .exactOptional(),
        gcpPscSubnetId: z
          .string()
          .meta({
            description:
              'GCP BYO-VPC only: customer-provided Private Service Connect NAT subnet name required to enable private link. Only accepted together with `enablePrivateLink: true`',
          })
          .exactOptional(),
        enablePrivateLoadBalancer: z
          .boolean()
          .meta({
            description:
              'Enable or disable the private (internal) load balancer of the infrastructure',
          })
          .exactOptional(),
        enablePublicLoadBalancer: z
          .boolean()
          .meta({
            description:
              'Enable or disable the public (internet-facing) load balancer of the infrastructure',
          })
          .exactOptional(),
        tags: ByocInfrastructureTagsSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ByocConfigSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgress: t.procedure
    .input(z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ByocInfrastructureProgressSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTags: t.procedure
    .input(z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ByocInfrastructureTagsResponseSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfig:
    t.procedure
      .input(z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }))
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
          result: ByocInfrastructurePrivateEndpointConfigSchema.exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess:
    t.procedure
      .input(z.object({ organizationId: z.uuid(), byocInfrastructureId: z.uuid() }))
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
          result: ByocCustomerAuthorizedAccessSchema.exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess:
    t.procedure
      .input(
        z.object({
          organizationId: z.uuid(),
          byocInfrastructureId: z.uuid(),
          mode: z
            .string()
            .meta({
              description:
                'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. `always` allows access, `never` denies it, and `window` allows it during a single time window described by `startTimestamp` and `durationSeconds`',
              examples: ['window'],
            }),
          startTimestamp: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Start of the access window. ISO-8601. Required when `mode` is `window`, not allowed otherwise',
            })
            .exactOptional(),
          durationSeconds: z
            .int()
            .meta({
              description:
                'Length of the access window in seconds, from 1 to 172800 (48 hours). Required when `mode` is `window`, not allowed otherwise',
              examples: [14400],
            })
            .exactOptional(),
        }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
          result: ByocCustomerAuthorizedAccessSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints: t.procedure
    .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid() }))
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: z.array(ReversePrivateEndpointSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        serviceId: z.uuid(),
        description: z
          .string()
          .meta({
            description: 'Reverse private endpoint description. Maximum length is 255 characters.',
            examples: ['My reverse private endpoint'],
          }),
        type: z
          .enum([
            'VPC_ENDPOINT_SERVICE',
            'VPC_RESOURCE',
            'MSK_MULTI_VPC',
            'GCP_PSC_SERVICE_ATTACHMENT',
          ])
          .meta({
            description: 'Reverse private endpoint type.',
            examples: ['VPC_ENDPOINT_SERVICE'],
          }),
        vpcEndpointServiceName: z
          .string()
          .meta({
            description: 'VPC endpoint service name.',
            examples: ['com.amazonaws.vpce.us-east-1.vpce-svc-12345678901234567'],
          })
          .exactOptional(),
        vpcResourceConfigurationId: z
          .string()
          .meta({
            description: 'VPC resource configuration ID. Required for VPC_RESOURCE type.',
            examples: ['rcfg-12345678901234567'],
          })
          .exactOptional(),
        vpcResourceShareArn: z
          .string()
          .meta({
            description: 'VPC resource share ARN. Required for VPC_RESOURCE type.',
            examples: ['arn:aws:ram:us-east-1:123456789012:resource-share/share-12345678901234567'],
          })
          .exactOptional(),
        mskClusterArn: z
          .string()
          .meta({
            description: 'MSK cluster ARN. Required for MSK_MULTI_VPC type.',
            examples: [
              'arn:aws:kafka:us-east-1:123456789012:cluster/my-cluster/a1b2c3d4-5678-90ab-cdef-1234567890ab-1',
            ],
          })
          .exactOptional(),
        mskAuthentication: z
          .enum(['SASL_IAM', 'SASL_SCRAM'])
          .meta({
            description: 'MSK cluster authentication type. Required for MSK_MULTI_VPC type.',
            examples: ['SASL_IAM'],
          })
          .exactOptional(),
        gcpServiceAttachment: z
          .string()
          .meta({
            description:
              'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
            examples: ['projects/my-project/regions/us-central1/serviceAttachments/my-service'],
          })
          .exactOptional(),
        customPrivateDnsMappings: z
          .array(CustomPrivateDnsMappingSchema)
          .meta({
            description:
              'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
            examples: [
              [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
            ],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z
          .number()
          .meta({ description: 'HTTP status code.', examples: [200] })
          .exactOptional(),
        requestId: z
          .uuid()
          .meta({ description: 'Unique id assigned to every request. UUIDv4' })
          .exactOptional(),
        result: ReversePrivateEndpointSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId:
    t.procedure
      .input(
        z.object({
          organizationId: z.uuid(),
          serviceId: z.uuid(),
          reversePrivateEndpointId: z.uuid(),
        }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
          result: ReversePrivateEndpointSchema.exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId:
    t.procedure
      .input(
        z.object({
          organizationId: z.uuid(),
          serviceId: z.uuid(),
          reversePrivateEndpointId: z.uuid(),
        }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId:
    t.procedure
      .input(
        z.object({
          organizationId: z.uuid(),
          serviceId: z.uuid(),
          reversePrivateEndpointId: z.uuid(),
          customPrivateDnsMappings: z
            .array(CustomPrivateDnsMappingSchema)
            .meta({
              description:
                'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
              examples: [
                [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
              ],
            })
            .exactOptional(),
        }),
      )
      .output(
        z.object({
          status: z
            .number()
            .meta({ description: 'HTTP status code.', examples: [200] })
            .exactOptional(),
          requestId: z
            .uuid()
            .meta({ description: 'Unique id assigned to every request. UUIDv4' })
            .exactOptional(),
          result: ReversePrivateEndpointSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        cursor: z
          .string()
          .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .max(100)
          .default(100)
          .meta({
            description:
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        result: z
          .array(PublicQueryApiEndpointListItemSchema)
          .meta({ description: 'Active Query API endpoints for the service.' }),
        limit: z.int().meta({ description: 'Maximum number of results returned in this page.' }),
        totalCount: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          }),
        nextCursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          }),
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        name: z
          .string()
          .regex(/\S/)
          .min(1)
          .meta({ description: 'Name of the Query API endpoint.' }),
        sql: z
          .string()
          .regex(/\S/)
          .max(4194304)
          .meta({ description: 'SQL executed by the endpoint.' }),
        database: z
          .string()
          .regex(/\S/)
          .meta({ description: 'Database used by the Query API endpoint.' }),
        parameters: z
          .record(z.string(), z.string())
          .default({})
          .meta({ description: 'Default query parameters.' })
          .exactOptional(),
        apiKeyIds: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
          )
          .min(1)
          .meta({ description: 'API key IDs allowed to call the endpoint.' }),
        roles: z
          .array(z.string().min(1))
          .min(1)
          .meta({ description: 'Database roles used by the endpoint.' }),
        allowedOrigins: z
          .array(z.string())
          .default([])
          .meta({ description: 'Origins allowed by the endpoint CORS policy.' })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [201] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: PublicQueryApiEndpointSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        endpointId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested Query API endpoint.' }),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: PublicQueryApiEndpointSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        endpointId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested Query API endpoint.' }),
        name: z
          .string()
          .regex(/\S/)
          .min(1)
          .meta({ description: 'Name of the Query API endpoint.' }),
        sql: z
          .string()
          .regex(/\S/)
          .max(4194304)
          .meta({ description: 'SQL executed by the endpoint.' }),
        database: z
          .string()
          .regex(/\S/)
          .meta({ description: 'Database used by the Query API endpoint.' }),
        parameters: z
          .record(z.string(), z.string())
          .default({})
          .meta({ description: 'Default query parameters.' })
          .exactOptional(),
        apiKeyIds: z
          .array(
            z
              .uuid()
              .regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
              ),
          )
          .min(1)
          .meta({ description: 'API key IDs allowed to call the endpoint.' }),
        roles: z
          .array(z.string().min(1))
          .min(1)
          .meta({ description: 'Database roles used by the endpoint.' }),
        allowedOrigins: z
          .array(z.string())
          .default([])
          .meta({ description: 'Origins allowed by the endpoint CORS policy.' })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: PublicQueryApiEndpointSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        endpointId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested Query API endpoint.' }),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSavedQueries: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        cursor: z
          .string()
          .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .max(100)
          .default(100)
          .meta({
            description:
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        result: z
          .array(PublicSavedQueryListItemSchema)
          .meta({ description: 'Saved queries for the service.' }),
        limit: z.int().meta({ description: 'Maximum number of results returned in this page.' }),
        totalCount: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          }),
        nextCursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          }),
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdSavedQueries: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        name: z.string().min(1).meta({ description: 'Name of the saved query.' }),
        sql: z.string().max(4194304).meta({ description: 'Saved SQL query.' }),
        database: z.string().meta({ description: 'Database used by the saved query.' }),
        parameters: z
          .record(z.string(), z.string())
          .default({})
          .meta({ description: 'Default query parameters.' })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [201] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: PublicSavedQuerySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        queryId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested saved query.' }),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: PublicSavedQuerySchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        queryId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested saved query.' }),
        name: z.string().min(1).meta({ description: 'Name of the saved query.' }),
        sql: z.string().max(4194304).meta({ description: 'Saved SQL query.' }),
        database: z.string().meta({ description: 'Database used by the saved query.' }),
        parameters: z
          .record(z.string(), z.string())
          .default({})
          .meta({ description: 'Default query parameters.' })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: PublicSavedQuerySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        queryId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested saved query.' }),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdUdfUploadsUrl: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [201] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: UdfUploadSessionSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfs: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        cursor: z
          .string()
          .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .max(100)
          .default(100)
          .meta({
            description:
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        result: z
          .array(UdfSchema)
          .meta({ description: 'Latest version of each UDF in the organization.' }),
        limit: z.int().meta({ description: 'Maximum number of results returned in this page.' }),
        totalCount: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          }),
        nextCursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          }),
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdUdfs: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        body: UdfCreateRequestSchema,
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [201] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: UdfSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionName: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: UdfSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdUdfsFunctionName: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionNameAttachments: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
        cursor: z
          .string()
          .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .max(100)
          .default(100)
          .meta({
            description:
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        result: z
          .array(UdfAttachmentSchema)
          .meta({ description: 'Current service attachments for the UDF in this page.' }),
        limit: z.int().meta({ description: 'Maximum number of results returned in this page.' }),
        totalCount: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          }),
        nextCursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          }),
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: UdfAttachmentSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
        version: z
          .int()
          .gt(0)
          .meta({
            description: 'Version to attach. When omitted, the latest ready version is attached.',
            examples: [1],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: UdfAttachmentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
        serviceId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested service.' }),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionNameVersions: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
        cursor: z
          .string()
          .meta({ description: 'Cursor returned as `nextCursor` on the previous page.' })
          .exactOptional(),
        limit: z
          .int()
          .gt(0)
          .max(100)
          .default(100)
          .meta({
            description:
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        result: z.array(UdfSchema).meta({ description: 'Versions of the UDF in this page.' }),
        limit: z.int().meta({ description: 'Maximum number of results returned in this page.' }),
        totalCount: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          }),
        nextCursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          }),
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdUdfsFunctionNameVersions: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
        body: UdfVersionCreateRequestSchema,
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [201] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
        result: UdfSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersion: t.procedure
    .input(
      z.object({
        organizationId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'ID of the requested organization.' }),
        functionName: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
          .meta({ description: 'Name of the UDF.' }),
        version: z
          .int()
          .gt(0)
          .meta({ description: 'Version number of the UDF.', examples: [1] }),
      }),
    )
    .output(
      z.strictObject({
        status: z.int().meta({ description: 'HTTP status code.', examples: [200] }),
        requestId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
          )
          .meta({ description: 'Unique id assigned to every request. UUIDv4' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

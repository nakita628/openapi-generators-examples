import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: WhoamiSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Organizations: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 250),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(OrganizationSchema),
          limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of results returned in this page.'),
          ),
          nextCursor: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: OrganizationSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of the organization.'))),
        privateEndpoints: v.optional(OrganizationPrivateEndpointsPatchSchema),
        enableCoreDumps: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether crash reports (core dumps) collection is enabled for services in the organization. When disabled at the organization level, individual services cannot enable crash reports.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: OrganizationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPrometheus: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        filtered_metrics: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPrometheusDiscovery: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        filtered_metrics: v.optional(v.string()),
      }),
    )
    .output(v.array(PrometheusDiscoveryTargetGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdRoles: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 250),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(RBACRoleSchema),
          limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of results returned in this page.'),
          ),
          nextCursor: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdRoles: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of the role')),
        actors: v.pipe(
          v.array(v.string()),
          v.description(
            'List of actor resource IDs to assign to this role (e.g., ["user/uuid", "apiKey/uuid"])',
          ),
        ),
        policies: v.pipe(
          v.array(RBACPolicyCreateRequestSchema),
          v.description('List of policies to create for this role'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: RBACRoleSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        roleId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: RBACRoleSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        roleId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        roleId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('New name for the role'))),
        actors: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('New list of actor resource IDs (replaces existing actors)'),
          ),
        ),
        policies: v.optional(
          v.pipe(
            v.array(RBACPolicyCreateRequestSchema),
            v.description('New list of policies (replaces existing policies)'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: RBACRoleSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdQuotas: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(OrganizationQuotaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdQuotasQuotaCode: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        quotaCode: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: OrganizationQuotaSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServiceProfiles: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        region_id: v.optional(v.string()),
        byoc_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(ServiceProfileSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPreviews: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(PublicPreviewSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPreviewsPreviewId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        previewId: v.string(),
        enabled: v.pipe(v.boolean(), v.description('Whether the preview feature should be on.')),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PublicPreviewSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServices: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        filter: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(ServiceSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServices: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
          ),
        ),
        provider: v.pipe(v.picklist(['aws', 'gcp', 'azure']), v.description('Cloud provider')),
        region: v.pipe(
          v.picklist([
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
          ]),
          v.description('Service region.'),
        ),
        tier: v.optional(
          v.pipe(
            v.picklist(['development', 'production']),
            v.description(
              "DEPRECATED for BASIC, SCALE and ENTERPRISE organization tiers. Use `minReplicaMemoryGb`, `maxReplicaMemoryGb`, and `numReplicas` instead. Tier of the service: 'development', 'production'. Production services scale, Development are fixed size. Azure services don't support Development tier",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        ipAccessList: v.pipe(
          v.array(IpAccessListEntrySchema),
          v.description('List of IP addresses allowed to access the service'),
        ),
        minTotalMemoryGb: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(24), v.maxValue(1068), v.multipleOf(12)),
            v.description(
              "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
            ),
            v.metadata({ examples: [48], deprecated: true }),
          ),
        ),
        maxTotalMemoryGb: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(24), v.maxValue(1068), v.multipleOf(12)),
            v.description(
              "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
            ),
            v.metadata({ examples: [360], deprecated: true }),
          ),
        ),
        autoscalingMode: v.optional(
          v.pipe(
            v.picklist(['vertical', 'horizontal']),
            v.description(
              'Autoscaling mode. "vertical" (the default when omitted) runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Horizontal requires the feature to be enabled for the organization.',
            ),
            v.metadata({ examples: ['vertical'] }),
          ),
        ),
        minReplicaMemoryGb: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
            v.description(
              'Minimum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and greater than or equal to 8.',
            ),
            v.metadata({ examples: [16] }),
          ),
        ),
        maxReplicaMemoryGb: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
            v.description(
              'Maximum total memory of each replica during auto-scaling in Gb. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal (memory is fixed while the replica count scales). Must be a multiple of 4 and lower than or equal to 120* for non paid services or 356* for paid services.* - maximum replica size subject to cloud provider hardware availability in your selected region. ',
            ),
            v.metadata({ examples: [120] }),
          ),
        ),
        numReplicas: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description(
              'Fixed replica count for vertical autoscaling (autoscalingMode "vertical" or omitted). Mutually exclusive with minReplicas/maxReplicas.',
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
        minReplicas: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description(
              'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        maxReplicas: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description(
              'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the organization, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        idleScaling: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When set to true the service is allowed to scale down to zero when idle. True by default.',
            ),
          ),
        ),
        idleTimeoutMinutes: v.optional(
          v.pipe(
            v.number(),
            v.description('Set minimum idling timeout (in minutes). Must be >= 5 minutes.'),
          ),
        ),
        isReadonly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True if this service is read-only. It can only be read-only if a dataWarehouseId is provided.',
            ),
          ),
        ),
        dataWarehouseId: v.optional(
          v.pipe(v.string(), v.description('Data warehouse containing this service')),
        ),
        backupId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "Optional backup ID used as an initial state for the new service. When used the region and the tier of the new instance must be the same as the values of the original instance. If the backup is stored in your organization's own bucket, `backupEncryptionConfig` is required; it must be omitted otherwise.",
            ),
          ),
        ),
        backupEncryptionConfig: v.optional(BackupEncryptionConfigSchema),
        privateEndpointIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'DEPRECATED. To associate the service with private endpoints, first create the service, then use the `Update Service Basic Details` endpoint with the `privateEndpointIds` field to modify private endpoints.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        privatePreviewTermsChecked: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Accept the private preview terms and conditions. It is only needed when creating the first service in the organization in case of a private preview',
            ),
          ),
        ),
        releaseChannel: v.optional(
          v.pipe(
            v.picklist(['slow', 'default', 'fast']),
            v.description(
              "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel.",
            ),
          ),
        ),
        byocId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This is the ID returned after setting up a region for Bring Your Own Cloud (BYOC). When the byocId parameter is specified, the minReplicaMemoryGb and maxReplicaMemoryGb parameters are required too. With a BYOC profile, both must equal that profile's memory size. Without a profile, equal values must be one of the following sizes: 48, 116, 172, 232. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb, without a profile, creates a service that scales vertically between the two. Both values must be memory sizes listed by the serviceProfiles endpoint, and the service reports the profile 'v1-default'.",
            ),
          ),
        ),
        hasTransparentDataEncryption: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True if the service should have the Transparent Data Encryption (TDE) enabled. TDE is only available for ENTERPRISE organizations tiers and can only be enabled at service creation.',
            ),
          ),
        ),
        endpoints: v.optional(
          v.pipe(
            v.array(ServiceEndpointChangeSchema),
            v.description('List of service endpoints to enable or disable'),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Custom instance profile. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. 'v2-default' is Gen 2 hardware. BYOC services may instead use a dynamic BYOC profile configured for their infrastructure (e.g. 'v1-standard-byoc-4'); it requires byocId, and minReplicaMemoryGb and maxReplicaMemoryGb must both equal the profile's memory size. A BYOC service that scales vertically within a memory range has no BYOC profile and reports 'v1-default'. Use the serviceProfiles endpoint to list the profiles available to the organization. Creating a 'v2-default' service needs Gen 2 enabled for the organization and included in its plan (SCALE or ENTERPRISE) or settings, an AWS region where Gen 2 is available, and no byocId (BYOC infrastructure is not supported). Gen 2 services use a fixed size: minReplicaMemoryGb must equal maxReplicaMemoryGb and the replica count is fixed (numReplicas, or equal minReplicas and maxReplicas). Gen 2 services cannot idle: send idleScaling as false, since it defaults to true.",
            ),
          ),
        ),
        complianceType: v.optional(
          v.pipe(
            v.picklist(['hipaa', 'pci']),
            v.description('Type of regulatory compliance for service.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(ResourceTagsV1Schema), v.maxLength(50)),
            v.description('Tags associated with the service.'),
          ),
        ),
        enableCoreDumps: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables the underlying infra for collecting core dumps. Default is enabled.',
            ),
          ),
        ),
        deletionProtection: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Default is false. Setting it to true requires the `control-plane:service:delete` permission granted for all services in the organization (not service by service), in addition to `control-plane:organization:create-service`.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ServicePostResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ServiceSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Name of the service. Alphanumerical string with whitespaces up to 50 characters.',
            ),
          ),
        ),
        ipAccessList: v.optional(IpAccessListPatchSchema),
        privateEndpointIds: v.optional(InstancePrivateEndpointsPatchSchema),
        releaseChannel: v.optional(
          v.pipe(
            v.picklist(['slow', 'default', 'fast']),
            v.description(
              "Select fast if you want to get new ClickHouse releases as soon as they are available. You'll get new features faster, but with a higher risk of bugs. Select slow if you would like to defer releases to give yourself more time to test. This feature is only available for production services. default is the regular release channel. All services in a warehouse share one release channel, so changing it on one service changes it for all of them. Changing it through a secondary service also requires the `control-plane:service:manage` permission on the warehouse's primary service.",
            ),
          ),
        ),
        endpoints: v.optional(
          v.pipe(
            v.array(ServiceEndpointChangeSchema),
            v.description('List of service endpoints to change'),
          ),
        ),
        transparentDataEncryptionKeyId: v.optional(
          v.pipe(v.string(), v.description('The id of the key to rotate')),
        ),
        tags: v.optional(InstanceTagsPatchSchema),
        enableCoreDumps: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, the underlying infra is enabled for collecting core dumps.'),
          ),
        ),
        deletionProtection: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true, the service cannot be deleted: the delete endpoint returns 409 until deletion protection is turned off. Changing it in either direction requires the `control-plane:service:delete` permission on the service, in addition to `control-plane:service:manage`; sending the current value changes nothing and needs no extra permission. ClickStack services can't be updated through the API; manage their deletion protection in the console.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ServiceSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfig: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PrivateEndpointConfigSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ServiceQueryAPIEndpointSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        roles: v.pipe(
          v.array(v.picklist(['sql_console_read_only', 'sql_console_admin'])),
          v.description('The roles'),
        ),
        openApiKeys: v.pipe(
          v.array(v.string()),
          v.description('The version of the service query endpoint'),
        ),
        allowedOrigins: v.optional(
          v.pipe(
            v.string(),
            v.description('The allowed origins as comma separated list of domains'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ServiceQueryAPIEndpointSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdState: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        command: v.pipe(
          v.picklist(['start', 'stop', 'awake']),
          v.description("Command to change the state: 'start', 'stop', 'awake'."),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ServiceSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdScaling: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        minTotalMemoryGb: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(24), v.maxValue(1068), v.multipleOf(12)),
            v.description(
              "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `minReplicaMemoryGb` instead. Minimum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and greater than or equal to 24. Always absent for horizontal-autoscaling services (replica count is variable).",
            ),
            v.metadata({ examples: [48], deprecated: true }),
          ),
        ),
        maxTotalMemoryGb: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(24), v.maxValue(1068), v.multipleOf(12)),
            v.description(
              "DEPRECATED - inaccurate for services with non-default numbers of replicas. Use `maxReplicaMemoryGb` instead. Maximum memory of three workers during auto-scaling in Gb. Available only for 'production' services. Must be a multiple of 12 and lower than or equal to 360 for non paid services or 1068 for paid services. Always absent for horizontal-autoscaling services (replica count is variable).",
            ),
            v.metadata({ examples: [360], deprecated: true }),
          ),
        ),
        numReplicas: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description(
              "Number of replicas for the service. The number of replicas must be between 1 and 50. Further restrictions may apply based on your organization's tier and its per-warehouse replica limit. It defaults to 1 for the BASIC tier and 3 for the SCALE and ENTERPRISE tiers.",
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
        idleScaling: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When set to true the service is allowed to scale down to zero when idle. True by default.',
            ),
          ),
        ),
        idleTimeoutMinutes: v.optional(
          v.pipe(
            v.number(),
            v.description('Set minimum idling timeout (in minutes). Must be >= 5 minutes.'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ServiceSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdReplicaScaling: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        minReplicaMemoryGb: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
            v.description(
              "Minimum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and greater than or equal to 8. A range in vertical autoscaling; equal to maxReplicaMemoryGb in horizontal.",
            ),
            v.metadata({ examples: [16] }),
          ),
        ),
        maxReplicaMemoryGb: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(8), v.maxValue(356), v.multipleOf(4)),
            v.description(
              "Maximum auto-scaling memory in Gb for a single replica. Available only for 'production' services. Must be a multiple of 4 and lower than or equal to 120 for non paid services or 356 for paid services. A range in vertical autoscaling; equal to minReplicaMemoryGb in horizontal.",
            ),
            v.metadata({ examples: [120] }),
          ),
        ),
        autoscalingMode: v.optional(
          v.pipe(
            v.picklist(['vertical', 'horizontal']),
            v.description(
              'Target autoscaling mode. Omit to keep the service on its current mode. "vertical" runs a fixed replica count while memory scales between minReplicaMemoryGb and maxReplicaMemoryGb; "horizontal" scales the replica count between minReplicas and maxReplicas at a fixed per-replica memory (minReplicaMemoryGb equal to maxReplicaMemoryGb). Switching to horizontal requires the feature to be enabled for the organization.',
            ),
            v.metadata({ examples: ['vertical'] }),
          ),
        ),
        numReplicas: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description(
              'Fixed replica count for vertical autoscaling (autoscalingMode "vertical"). Mutually exclusive with minReplicas/maxReplicas. When switching to vertical (autoscalingMode "vertical") with numReplicas and no memory, the service\'s stored baseline per-replica memory is kept as the new vertical range.',
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
        minReplicas: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description(
              'Minimum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with maxReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        maxReplicas: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description(
              'Maximum number of replicas. A minReplicas/maxReplicas band scales the replica count in horizontal autoscaling (autoscalingMode "horizontal"). Must be provided together with minReplicas. Mutually exclusive with numReplicas. Requires horizontal autoscaling to be enabled for the service, unless autoscalingMode is omitted or "vertical" and minReplicas equals maxReplicas (an equal band is then an accepted vertical fixed count and needs no horizontal entitlement).',
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        idleScaling: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When set to true the service is allowed to scale down to zero when idle. True by default.',
            ),
          ),
        ),
        idleTimeoutMinutes: v.optional(
          v.pipe(
            v.number(),
            v.description('Set minimum idling timeout (in minutes). Must be >= 5 minutes.'),
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Custom instance profile. Omit to leave the current profile unchanged. Profiles other than v1-default and v2-default are only available for ENTERPRISE and BYOC organization tiers. Standard values: 'v1-default', 'v2-default', 'v1-highmem-xs', 'v1-highmem-s', 'v1-highmem-m', 'v1-highmem-l', 'v1-highmem-xl'. A BYOC profile (e.g. 'v1-standard-byoc-16') is a pin: minReplicaMemoryGb and maxReplicaMemoryGb must both be sent and equal that profile's memory size, and a memory range cannot be combined with it. To move a pinned BYOC service to a memory range, send the range without a profile, or with 'v1-default'. A non-BYOC custom profile other than v2-default cannot be combined with a memory change; send the profile alone to change only the name. The profile cannot switch a service between Gen 1 and Gen 2 hardware (to or from 'v2-default'): the request is rejected with a 400 error; contact support to move it. While a schedule entry is active the new profile is stored on the schedule base config and the running service keeps the entry profile until the window ends. Use the serviceProfiles endpoint to list the profiles available to the organization.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ServiceScalingPatchResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdPassword: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        newPasswordHash: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional password hash. Used to avoid password transmission over network. If not provided a new password is generated and is provided in the response. Otherwise this hash is used. Algorithm: echo -n "yourpassword" | sha256sum | tr -d \'-\' | xxd -r -p | base64',
            ),
          ),
        ),
        newDoubleSha1Hash: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional double SHA1 password hash for MySQL protocol. If newPasswordHash is not provided this key will be ignored and the generated password will be used. Algorithm: echo -n \"yourpassword\" | sha1sum | tr -d '-' | xxd -r -p | sha1sum | tr -d '-'",
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ServicePasswordPatchResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpoint: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        id: v.pipe(v.string(), v.description('Private endpoint identifier')),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of private endpoint')),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: InstancePrivateEndpointSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdPrometheus: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        filtered_metrics: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ScalingScheduleSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        entries: v.pipe(
          v.array(ScalingScheduleEntryRequestSchema),
          v.description('List of schedule entries. Pass an empty array to clear the schedule.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ScalingScheduleSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: UpgradeWindowSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        weekday: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(6)),
          v.description(
            'Day of the week the upgrade window starts. 0 = Sunday, 1 = Monday, …, 6 = Saturday.',
          ),
          v.metadata({ examples: [3] }),
        ),
        startHourUtc: v.pipe(
          v.union([v.literal(0), v.literal(6), v.literal(12), v.literal(18)]),
          v.description(
            'UTC hour when the upgrade window starts. Must be one of 0, 6, 12, or 18. The upgrade window currently lasts 6 hours from this start time.',
          ),
          v.metadata({ examples: [12] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: UpgradeWindowSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdJwtProviders: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(JwtProviderSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdJwtProviders: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,59}$/), v.maxCodePoints(59)),
          v.description(
            'Name of the JWT provider, unique within the service. Lowercase letters, digits and hyphens, at most 59 characters. Cannot be one of, or start with one of followed by a hyphen: `cloud`, `clickhouse`, `ch`, `internal`, `system`, `default`.',
          ),
          v.metadata({ examples: ['my-oidc-provider'] }),
        ),
        issuer: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
          ),
          v.metadata({ examples: ['https://auth.example.com'] }),
        ),
        audience: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
          ),
          v.metadata({ examples: ['my-clickhouse-service'] }),
        ),
        jwksUrl: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
          ),
          v.metadata({ examples: ['https://auth.example.com/.well-known/jwks.json'] }),
        ),
        rolesClaim: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). Omit to configure no roles claim.',
            ),
            v.metadata({ examples: ['clickhouse:roles'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: JwtProviderSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        jwtProviderName: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: JwtProviderSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        jwtProviderName: v.string(),
        issuer: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'Expected `iss` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
          ),
          v.metadata({ examples: ['https://auth.example.com'] }),
        ),
        audience: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'Expected `aud` claim of the tokens. Printable ASCII without whitespace, at most 256 characters.',
          ),
          v.metadata({ examples: ['my-clickhouse-service'] }),
        ),
        jwksUrl: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'Public `https://` URL of the JSON Web Key Set used to verify token signatures, at most 256 characters. The key set must contain at least one supported signing key: RS256 (RSA), or on ClickHouse 26.8 and later also ES256, ES384 or ES512 (EC); it is fetched and validated when the provider is created or updated.',
          ),
          v.metadata({ examples: ['https://auth.example.com/.well-known/jwks.json'] }),
        ),
        rolesClaim: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the token claim that lists the ClickHouse roles to grant the user. Printable ASCII without whitespace, at most 256 characters, and not a registered JWT claim (`iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti`). The request replaces the whole provider configuration, so omitting this field removes an existing roles claim.',
            ),
            v.metadata({ examples: ['clickhouse:roles'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: JwtProviderSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        jwtProviderName: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ServiceClickhouseSettingsListSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settings: ServiceClickhouseSettingsMapSchema,
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ServiceClickhouseSettingsPatchResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchema: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ServiceClickhouseSettingsSchemaSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settingName: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ServiceClickhouseSettingSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settingName: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ServiceClickhouseSettingDeleteResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackups: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(BackupSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        backupId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: BackupSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshots: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 250),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(SnapshotSchema),
          limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of results returned in this page.'),
          ),
          totalCount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
            ),
          ),
          nextCursor: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        snapshotId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: SnapshotSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: BackupConfigurationSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        backupPeriodInHours: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The interval in hours between each backup.'),
          ),
        ),
        backupRetentionPeriodInHours: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'The minimum duration in hours for which the backups are available. Must be a whole number of days between 24 (1 day) and 1080 (45 days) — i.e. a multiple of 24.',
            ),
          ),
        ),
        backupStartTime: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The time in HH:MM format for the backups to be performed (evaluated in UTC timezone). When defined the backup period resets to every 24 hours.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: BackupConfigurationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: SnapshotConfigurationSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether scheduled snapshots are enabled for the service.'),
          ),
        ),
        gap: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Interval between snapshots, in minutes. One of 10, 20, 30, 60. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
            ),
          ),
        ),
        timeFrame: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Retention window the snapshots cover, in minutes. A whole number of days (a multiple of 1440), at least 1440; timeFrame / gap must not exceed 300 snapshots. Validated when an enabled configuration is saved; stored values are not re-validated on read.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: SnapshotConfigurationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ReplicaAwareRoutingSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        httpEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether replica aware routing is enabled for HTTP connections. Omit to leave unchanged.',
            ),
          ),
        ),
        nativeEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether replica aware routing is enabled for native protocol connections. Omit to leave unchanged.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ReplicaAwareRoutingSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: BackupBucketSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: BackupBucketPostRequestSchema,
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: BackupBucketSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: BackupBucketPatchRequestSchema,
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: BackupBucketSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdKeys: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 250),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(ApiKeySchema),
          limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of results returned in this page.'),
          ),
          totalCount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
            ),
          ),
          nextCursor: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdKeys: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of the key.')),
        expireAt: v.optional(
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
              'Timestamp the key expires. If not present, `null` or is empty the key never expires. ISO-8601.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description(
              "Initial state of the key: 'enabled', 'disabled'. If not provided the new key will be 'enabled'.",
            ),
          ),
        ),
        hashData: v.optional(ApiKeyHashDataSchema),
        roles: v.optional(
          v.pipe(
            v.array(v.picklist(['admin', 'developer', 'query_endpoints'])),
            v.description(
              'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key. Contains at least 1 element.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        assignedRoleIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Array of role UUIDs to assign to the API key'),
          ),
        ),
        ipAccessList: v.optional(
          v.pipe(
            v.array(IpAccessListEntrySchema),
            v.description('List of IP addresses allowed to access the API using this key'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ApiKeyPostResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdKeysKeyId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        keyId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ApiKeySchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdKeysKeyId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        keyId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdKeysKeyId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        keyId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of the key'))),
        roles: v.optional(
          v.pipe(
            v.array(v.picklist(['admin', 'developer', 'query_endpoints'])),
            v.description(
              'DEPRECATED. Use `assignedRoleIds` instead. List of roles assigned to the key.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        assignedRoleIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Array of role UUIDs to assign to the API key'),
          ),
        ),
        expireAt: v.optional(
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
              'Timestamp the key expires. If `null` or is empty the key never expires. ISO-8601.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description("State of the key: 'enabled', 'disabled'."),
          ),
        ),
        ipAccessList: v.optional(
          v.pipe(
            v.array(IpAccessListEntrySchema),
            v.description('List of IP addresses allowed to access the API using this key'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ApiKeySchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembers: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(MemberSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: MemberSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdMembersUserId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist(['admin', 'developer']),
            v.description(
              'DEPRECATED. Use `assignedRoleIds` instead. Role of the member in the organization.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        assignedRoleIds: v.optional(
          v.pipe(v.array(v.string()), v.description('List of role IDs to assign to the member')),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: MemberSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdInvitations: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(InvitationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdInvitations: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'Email of the invited user. Only a user with this email can join using the invitation. The email is stored in a lowercase form.',
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist(['admin', 'developer']),
            v.description(
              'DEPRECATED. Use `assignedRoleIds` instead. Role to assign to the invited user in the organization.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        assignedRoleIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of role IDs to assign to the invited user when they accept the invitation',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: InvitationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdInvitationsInvitationId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        invitationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: InvitationSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdInvitationsInvitationId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        invitationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdActivities: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        from_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(ActivitySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdActivitiesActivityId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        activityId: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ActivitySchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdNotifications: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 100),
        cursor: v.optional(v.string()),
        severity: v.optional(v.pipe(v.string(), v.metadata({ examples: ['warning'] }))),
        type: v.optional(v.string()),
        resource_id: v.optional(v.string()),
        resource_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['service'] }))),
        from_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2026-10-01T00:00:00Z'] }),
          ),
        ),
        to_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2026-10-08T00:00:00Z'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(NotificationSchema),
          limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of results returned in this page.'),
          ),
          nextCursor: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdNotificationTypes: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(NotificationTypeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdMembersUserIdNotificationSettings: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 100),
        cursor: v.optional(v.string()),
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['service_backup_failed'] }))),
        resource_id: v.optional(v.string()),
        resource_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['service'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(NotificationSettingSchema),
          limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of results returned in this page.'),
          ),
          nextCursor: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdMembersUserIdNotificationSettings: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        rules: v.pipe(
          v.pipe(v.array(NotificationSettingRuleSchema), v.minLength(1), v.maxLength(100)),
          v.description('Rules to apply. Every rule is applied, in the order given.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: MemberNotificationSettingsPatchResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUsageCost: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        from_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        filter: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: UsageCostSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdInferenceUsageCost: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        from_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: InferenceUsageCostSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdActiveBalances: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ActiveBalancesSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdCreditBalances: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: CreditBalancesSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipes: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(ClickPipeSchema),
          limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of results returned in this page.'),
          ),
          totalCount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
            ),
          ),
          nextCursor: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipes: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of the ClickPipe.')),
        source: ClickPipePostSourceSchema,
        destination: ClickPipeMutateDestinationSchema,
        fieldMappings: v.optional(
          v.pipe(
            v.array(ClickPipeFieldMappingSchema),
            v.description(
              'Field mappings of the ClickPipe. Note that all destination columns must be included in the mappings.',
            ),
          ),
        ),
        scaling: v.optional(ClickPipeScalingSchema),
        settings: v.optional(ClickPipeSettingsPutRequestSchema),
        startPaused: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Create the ClickPipe in the Stopped state instead of starting ingestion immediately. Start it later with the state endpoint. Not supported for database ClickPipes.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickPipeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContext: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickPipesServiceContextSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickPipeId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickPipeSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickPipeId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickPipeId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of the ClickPipe.'))),
        source: v.optional(ClickPipePatchSourceSchema),
        destination: v.optional(ClickPipePatchDestinationSchema),
        fieldMappings: v.optional(
          v.pipe(
            v.array(ClickPipeFieldMappingSchema),
            v.description(
              'Field mappings of the ClickPipe. This will not update the table schema, only the ClickPipe configuration.',
            ),
          ),
        ),
        settings: v.optional(ClickPipeSettingsPutRequestSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickPipeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickPipeId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickPipeSettingsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickPipeId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        streaming_max_insert_wait_ms: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(500), v.maxValue(60000)),
            v.description(
              'Streaming max insert wait time. Configures the max wait period before inserting data into the ClickHouse.',
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        object_storage_concurrency: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(35)),
            v.description(
              'Object storage concurrency. Number of concurrent file processing threads',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        object_storage_polling_interval_ms: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(3600000)),
            v.description(
              'Object storage polling interval. Configures the refresh interval for querying continuous ingest for new object storage data',
            ),
            v.metadata({ examples: [30000] }),
          ),
        ),
        object_storage_max_insert_bytes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(524288000), v.maxValue(10737418240)),
            v.description('Max insert bytes. Number of bytes to process in a single insert batch'),
            v.metadata({ examples: [10737418240] }),
          ),
        ),
        object_storage_max_file_count: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
            v.description(
              'Max file count. Maximum number of files to process in a single insert batch',
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        object_storage_max_file_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1048576), v.maxValue(536870912000)),
            v.description(
              'Max file size. Files larger than this are skipped and not retried. Can only lower the limit. Private preview. Contact support to enable it for your organization.',
            ),
            v.metadata({ examples: [10737418240] }),
          ),
        ),
        clickhouse_max_threads: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(64)),
            v.description('Max threads. Maximum number of concurrent threads for file processing'),
            v.metadata({ examples: [8] }),
          ),
        ),
        clickhouse_max_insert_threads: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16)),
            v.description('Max insert threads. Maximum number of concurrent insert threads'),
            v.metadata({ examples: [1] }),
          ),
        ),
        clickhouse_min_insert_block_size_bytes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10737418240)),
            v.description(
              'Min insert block size bytes. Minimum size of data block for insert (in bytes)',
            ),
            v.metadata({ examples: [1073741824] }),
          ),
        ),
        clickhouse_max_download_threads: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32)),
            v.description('Max download threads. Maximum number of concurrent download threads'),
            v.metadata({ examples: [4] }),
          ),
        ),
        clickhouse_parallel_distributed_insert_select: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2)),
            v.description(
              'Parallel distributed insert select. Only applies when object_storage_use_cluster_function is enabled. When disabled, this setting is ignored and the effective value is 0.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        kafka_read_committed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Kafka Read Committed. Whether Kafka consumers read only committed messages',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        object_storage_use_cluster_function: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'use cluster function. Whether to use ClickHouse cluster function for distributed processing',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        clickhouse_parallel_view_processing: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'parallel view processing. Whether to enable pushing to attached views concurrently instead of sequentially',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickPipeSettingsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscovery: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        source: ClickPipeSchemaDiscoverySourceSchema,
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickPipeSchemaDiscoveryResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScaling: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickPipeId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        replicas: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(40)),
            v.description('Number of replicas to scale to. Use to scale Kafka pipes.'),
          ),
        ),
        concurrency: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(34)),
            v.description('Number of concurrency to scale to. Use to scale S3 pipes.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        replicaCpuMillicores: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(125), v.maxValue(2000)),
            v.description('CPU in millicores for each replica. Use to scale streaming pipes.'),
          ),
        ),
        replicaMemoryGb: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0.5), v.maxValue(8)),
            v.description('Memory in GB for each replica. Use to scale streaming pipes.'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickPipeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdState: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickPipeId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        command: v.pipe(
          v.picklist(['start', 'stop', 'resync']),
          v.description("Command to change the state: 'start', 'stop', 'resync'."),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickPipeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickPipesCdcScalingSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        replicaCpuMillicores: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(1000),
              v.maxValue(32000),
              v.multipleOf(1000),
            ),
            v.description('CPU in millicores for DB ClickPipes.'),
            v.metadata({ examples: [2000] }),
          ),
        ),
        replicaMemoryGb: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(4), v.maxValue(128), v.multipleOf(4)),
            v.description('Memory in GiB for DB ClickPipes. Must be 4× the CPU core count.'),
            v.metadata({ examples: [8] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickPipesCdcScalingSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(ClickStackDashboardResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Dashboard name.'),
          v.metadata({ examples: ['New Dashboard'] }),
        ),
        tiles: v.pipe(
          v.array(ClickStackTileInputSchema),
          v.description('List of tiles/charts to include in the dashboard.'),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags for organizing and filtering dashboards.'),
            v.metadata({ examples: [['development']] }),
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.array(ClickStackFilterInputSchema),
            v.description(
              'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
            ),
          ),
        ),
        savedQuery: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional default dashboard query to persist on the dashboard.'),
            v.metadata({ examples: ["service.name = 'api'"] }),
          ),
        ),
        savedQueryLanguage: v.optional(
          v.pipe(
            v.nullable(v.picklist(['sql', 'lucene'])),
            v.description('Query language used by savedQuery.'),
            v.metadata({ examples: ['sql'] }),
          ),
        ),
        savedFilterValues: v.optional(
          v.pipe(
            v.array(ClickStackSavedFilterValueSchema),
            v.description('Optional default dashboard filter values to persist on the dashboard.'),
          ),
        ),
        containers: v.optional(
          v.pipe(
            v.array(ClickStackDashboardContainerSchema),
            v.description(
              'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickStackDashboardResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          serviceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          clickStackDashboardId: v.string(),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
            result: ClickStackDashboardResponseSchema,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          serviceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          clickStackDashboardId: v.string(),
          name: v.pipe(
            v.string(),
            v.description('Dashboard name.'),
            v.metadata({ examples: ['Updated Dashboard Name'] }),
          ),
          tiles: v.pipe(
            v.array(ClickStackTileInputSchema),
            v.description(
              'Full list of tiles for the dashboard. Existing tiles are matched by ID; tiles with an ID that does not match an existing tile will be assigned a new generated ID.',
            ),
          ),
          tags: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Tags for organizing and filtering dashboards.'),
              v.metadata({ examples: [['production', 'updated']] }),
            ),
          ),
          filters: v.optional(
            v.pipe(
              v.array(ClickStackFilterSchema),
              v.description(
                'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
              ),
            ),
          ),
          savedQuery: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Optional default dashboard query to persist on the dashboard.'),
              v.metadata({ examples: ["service.name = 'api'"] }),
            ),
          ),
          savedQueryLanguage: v.optional(
            v.pipe(
              v.nullable(v.picklist(['sql', 'lucene'])),
              v.description('Query language used by savedQuery.'),
              v.metadata({ examples: ['sql'] }),
            ),
          ),
          savedFilterValues: v.optional(
            v.pipe(
              v.array(ClickStackSavedFilterValueSchema),
              v.description(
                'Optional default dashboard filter values to persist on the dashboard.',
              ),
            ),
          ),
          containers: v.optional(
            v.pipe(
              v.array(ClickStackDashboardContainerSchema),
              v.description(
                'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
              ),
            ),
          ),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
            result: ClickStackDashboardResponseSchema,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          serviceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          clickStackDashboardId: v.string(),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidate: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Dashboard name.'),
          v.metadata({ examples: ['New Dashboard'] }),
        ),
        tiles: v.pipe(
          v.array(ClickStackTileInputSchema),
          v.description('List of tiles/charts to include in the dashboard.'),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags for organizing and filtering dashboards.'),
            v.metadata({ examples: [['development']] }),
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.array(ClickStackFilterInputSchema),
            v.description(
              'Dropdown filters added to the dashboard. Each one broadcasts its selected value as a condition, acts as a variable which can be referenced in tile queries, or both.',
            ),
          ),
        ),
        savedQuery: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional default dashboard query to persist on the dashboard.'),
            v.metadata({ examples: ["service.name = 'api'"] }),
          ),
        ),
        savedQueryLanguage: v.optional(
          v.pipe(
            v.nullable(v.picklist(['sql', 'lucene'])),
            v.description('Query language used by savedQuery.'),
            v.metadata({ examples: ['sql'] }),
          ),
        ),
        savedFilterValues: v.optional(
          v.pipe(
            v.array(ClickStackSavedFilterValueSchema),
            v.description('Optional default dashboard filter values to persist on the dashboard.'),
          ),
        ),
        containers: v.optional(
          v.pipe(
            v.array(ClickStackDashboardContainerSchema),
            v.description(
              'Optional grouping containers. Each tile may join a container via tile.containerId, and a tab inside it via tile.tabId.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickStackValidateDashboardResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 1000),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        tag: v.optional(v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(32))), v.maxLength(50))),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(512))),
        source: v.optional(v.array(v.picklist(['saved_search', 'tile', 'inline']))),
        state: v.optional(
          v.array(v.picklist(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING'])),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(ClickStackAlertResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        dashboardId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Dashboard ID for tile-based alerts.'),
            v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
          ),
        ),
        tileId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
            ),
            v.metadata({ examples: ['65f5e4a3b9e77c001a901234'] }),
          ),
        ),
        savedSearchId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Saved search ID for saved_search alerts.'),
            v.metadata({ examples: ['65f5e4a3b9e77c001a345678'] }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Group-by key for saved search alerts.'),
            v.metadata({ examples: ['ServiceName'] }),
          ),
        ),
        chartConfig: v.optional(ClickStackAlertChartConfigSchema),
        threshold: v.pipe(
          v.number(),
          v.description(
            'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
          ),
          v.metadata({ examples: [100] }),
        ),
        thresholdMax: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
            ),
            v.metadata({ examples: [500] }),
          ),
        ),
        interval: v.pipe(
          v.picklist(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d']),
          v.description(
            'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
          ),
          v.metadata({ examples: ['1h'] }),
        ),
        scheduleOffsetMinutes: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        scheduleStartAt: v.optional(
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
              'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
            ),
            v.metadata({ examples: ['2026-02-08T10:00:00.000Z'] }),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.picklist(['saved_search', 'tile', 'inline']),
            v.description('Alert source type (tile-based or saved search).'),
            v.metadata({ examples: ['tile'] }),
          ),
        ),
        thresholdType: v.pipe(
          v.picklist([
            'above',
            'below',
            'above_exclusive',
            'below_or_equal',
            'equal',
            'not_equal',
            'between',
            'not_between',
          ]),
          v.description('Threshold comparison direction.'),
          v.metadata({ examples: ['above'] }),
        ),
        channel: v.optional(ClickStackAlertChannelSchema),
        channels: v.optional(ClickStackAlertChannelsSchema),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
            ),
            v.metadata({ examples: ['Errors for {{group}} hit {{value}}'] }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
            ),
            v.metadata({ examples: ['Checkout error spike'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
            ),
            v.metadata({ examples: [['checkout', 'p1']] }),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Alert message template.'),
            v.metadata({ examples: ['Test Alert Message'] }),
          ),
        ),
        note: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Freeform note for the alert. Supports markdown formatting.'),
            v.metadata({
              examples: [
                'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
              ],
            }),
          ),
        ),
        numConsecutiveWindows: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickStackAlertResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSources: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(ClickStackSourceSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackSources: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: ClickStackSourceSchema,
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickStackSourceSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickStackSourceId: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickStackSourceSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickStackSourceId: v.string(),
        body: ClickStackSourceSchema,
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickStackSourceSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          serviceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          clickStackSourceId: v.string(),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickStackAlertId: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickStackAlertResponseSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickStackAlertId: v.string(),
        dashboardId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Dashboard ID for tile-based alerts.'),
            v.metadata({ examples: ['65f5e4a3b9e77c001a567890'] }),
          ),
        ),
        tileId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Tile ID for tile-based alerts. Must be a line, stacked bar, or number type tile.',
            ),
            v.metadata({ examples: ['65f5e4a3b9e77c001a901234'] }),
          ),
        ),
        savedSearchId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Saved search ID for saved_search alerts.'),
            v.metadata({ examples: ['65f5e4a3b9e77c001a345678'] }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Group-by key for saved search alerts.'),
            v.metadata({ examples: ['ServiceName'] }),
          ),
        ),
        chartConfig: v.optional(ClickStackAlertChartConfigSchema),
        threshold: v.pipe(
          v.number(),
          v.description(
            'Threshold value for triggering the alert. For between and not_between threshold types, this is the lower bound.',
          ),
          v.metadata({ examples: [100] }),
        ),
        thresholdMax: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Upper bound for between and not_between threshold types. Required when thresholdType is between or not_between, must be >= threshold.',
            ),
            v.metadata({ examples: [500] }),
          ),
        ),
        interval: v.pipe(
          v.picklist(['30s', '1m', '5m', '15m', '30m', '1h', '6h', '12h', '1d']),
          v.description(
            'Evaluation interval for the alert. `30s` requires the 30s alert interval feature to be enabled for your team. Anomaly alerts (detectionMode "anomaly") support only `5m`, `15m`, `30m`, and `1h`; other intervals are rejected with 400.',
          ),
          v.metadata({ examples: ['1h'] }),
        ),
        scheduleOffsetMinutes: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Offset from the interval boundary in minutes. For example, 2 with a 5m interval evaluates windows at :02, :07, :12, etc. (UTC).',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        scheduleStartAt: v.optional(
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
              'Absolute UTC start time anchor. Alert windows start from this timestamp and repeat every interval.',
            ),
            v.metadata({ examples: ['2026-02-08T10:00:00.000Z'] }),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.picklist(['saved_search', 'tile', 'inline']),
            v.description('Alert source type (tile-based or saved search).'),
            v.metadata({ examples: ['tile'] }),
          ),
        ),
        thresholdType: v.pipe(
          v.picklist([
            'above',
            'below',
            'above_exclusive',
            'below_or_equal',
            'equal',
            'not_equal',
            'between',
            'not_between',
          ]),
          v.description('Threshold comparison direction.'),
          v.metadata({ examples: ['above'] }),
        ),
        channel: v.optional(ClickStackAlertChannelSchema),
        channels: v.optional(ClickStackAlertChannelsSchema),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Alert name template (Handlebars), rendered as the notification title. When omitted, a default title is generated from the display name, value and threshold.',
            ),
            v.metadata({ examples: ['Errors for {{group}} hit {{value}}'] }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Display name shown in the alerts list and in notification titles. Defaults to the name of the referenced saved search, dashboard tile, or inline chart when omitted or null.',
            ),
            v.metadata({ examples: ['Checkout error spike'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Tags for the alert. Defaults to the tags of the referenced saved search or dashboard when omitted or null; inline alerts have no parent to inherit from and default to an empty list.',
            ),
            v.metadata({ examples: [['checkout', 'p1']] }),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Alert message template.'),
            v.metadata({ examples: ['Test Alert Message'] }),
          ),
        ),
        note: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Freeform note for the alert. Supports markdown formatting.'),
            v.metadata({
              examples: [
                'Threshold raised from 50 to 100 on 2026-01-15. See [runbook](https://wiki.example.com/runbook).',
              ],
            }),
          ),
        ),
        numConsecutiveWindows: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Fire the alert only after its condition has been met for this many consecutive evaluation windows. While the condition is met but fewer than this many consecutive windows have violated, the alert is in the PENDING state.',
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickStackAlertResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickStackAlertId: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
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
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          serviceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          clickStackAlertId: v.string(),
          mutedUntil: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO 8601 timestamp, in the future, until which the alert is silenced.'),
            v.metadata({ examples: ['2026-01-01T00:00:00.000Z'] }),
          ),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
            result: ClickStackAlertResponseSchema,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          serviceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          clickStackAlertId: v.string(),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 1000),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(ClickStackWebhookSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Webhook name. Must be unique per service within the team.'),
          v.metadata({ examples: ['Production Alerts'] }),
        ),
        service: v.pipe(
          v.picklist(['slack', 'incidentio', 'generic']),
          v.description('Webhook service type.'),
          v.metadata({ examples: ['slack'] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('Webhook destination URL.'),
          v.metadata({
            examples: [
              'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
            ],
          }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Webhook description, shown in the UI.'),
            v.metadata({ examples: ['Sends critical alerts to the #incidents channel'] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
            ),
            v.metadata({ examples: ['{"alert": "{{title}}", "severity": "{{level}}"}'] }),
          ),
        ),
        headers: v.optional(ClickStackWebhookInputHeadersSchema),
        queryParams: v.optional(ClickStackWebhookInputQueryParamsSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickStackWebhookSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidate: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Webhook name. Must be unique per service within the team.'),
          v.metadata({ examples: ['Production Alerts'] }),
        ),
        service: v.pipe(
          v.picklist(['slack', 'incidentio', 'generic']),
          v.description('Webhook service type.'),
          v.metadata({ examples: ['slack'] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('Webhook destination URL.'),
          v.metadata({
            examples: [
              'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
            ],
          }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Webhook description, shown in the UI.'),
            v.metadata({ examples: ['Sends critical alerts to the #incidents channel'] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
            ),
            v.metadata({ examples: ['{"alert": "{{title}}", "severity": "{{level}}"}'] }),
          ),
        ),
        headers: v.optional(ClickStackWebhookInputHeadersSchema),
        queryParams: v.optional(ClickStackWebhookInputQueryParamsSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickStackValidateWebhookResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          serviceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          clickStackWebhookId: v.string(),
          name: v.pipe(
            v.string(),
            v.description('Webhook name. Must be unique per service within the team.'),
            v.metadata({ examples: ['Production Alerts'] }),
          ),
          service: v.pipe(
            v.picklist(['slack', 'incidentio', 'generic']),
            v.description('Webhook service type.'),
            v.metadata({ examples: ['slack'] }),
          ),
          url: v.pipe(
            v.string(),
            v.description('Webhook destination URL.'),
            v.metadata({
              examples: [
                'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
              ],
            }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('Webhook description, shown in the UI.'),
              v.metadata({ examples: ['Sends critical alerts to the #incidents channel'] }),
            ),
          ),
          body: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Optional Handlebars request body template. Only for generic/incidentio; rejected for slack. Rejected with a 400 if it does not compile or calls a helper other than `eq` and the Handlebars built-ins.',
              ),
              v.metadata({ examples: ['{"alert": "{{title}}", "severity": "{{level}}"}'] }),
            ),
          ),
          headers: v.optional(ClickStackWebhookInputHeadersSchema),
          queryParams: v.optional(ClickStackWebhookInputQueryParamsSchema),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
            result: ClickStackWebhookSchema,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          serviceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          clickStackWebhookId: v.string(),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(ClickStackRoleSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Role name. Must be unique within the team and not collide with a predefined role.',
          ),
          v.metadata({ examples: ['Deploy Bot'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Human-readable role description.'),
            v.metadata({ examples: ['Manages dashboards via Terraform'] }),
          ),
        ),
        permissions: v.pipe(
          v.array(ClickStackCASLPermissionSchema),
          v.description('The CASL permissions to grant to the role.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickStackRoleSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickStackRoleId: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickStackRoleSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickStackRoleId: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('New role name. Omit to leave the name unchanged.'),
            v.metadata({ examples: ['Deploy Bot'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('New role description.'),
            v.metadata({ examples: ['Manages dashboards via Terraform'] }),
          ),
        ),
        permissions: v.pipe(
          v.array(ClickStackCASLPermissionSchema),
          v.description('The replacement set of CASL permissions for the role.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickStackRoleSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        clickStackRoleId: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 1000),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(ClickStackSavedSearchSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Display name for the saved search.'),
          v.metadata({ examples: ['Production Errors'] }),
        ),
        sourceId: v.pipe(
          v.string(),
          v.description('ID of the source to query. Must belong to the team.'),
          v.metadata({ examples: ['507f1f77bcf86cd799439012'] }),
        ),
        select: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated list of column expressions to display. Empty uses the source default.',
            ),
            v.metadata({ examples: ['Timestamp, ServiceName, Body'] }),
          ),
        ),
        where: v.optional(
          v.pipe(
            v.string(),
            v.description('Row filter expression. The language is controlled by whereLanguage.'),
            v.metadata({ examples: ['SeverityText:ERROR'] }),
          ),
        ),
        whereLanguage: v.optional(
          v.pipe(
            v.picklist(['lucene', 'sql']),
            v.description('Language used for the where filter.'),
            v.metadata({ examples: ['lucene'] }),
          ),
        ),
        orderBy: v.optional(
          v.pipe(
            v.string(),
            v.description('ORDER BY expression. Empty uses the source default.'),
            v.metadata({ examples: ['Timestamp DESC'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tags used to organize saved searches.'),
            v.metadata({ examples: [['production', 'errors']] }),
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.array(ClickStackSavedSearchFilterSchema),
            v.description('Structured pinned filters applied to the search.'),
            v.metadata({
              examples: [
                ['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}'],
              ],
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ClickStackSavedSearchSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          serviceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          clickStackSavedSearchId: v.string(),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
            result: ClickStackSavedSearchSchema,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          serviceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          clickStackSavedSearchId: v.string(),
          name: v.pipe(
            v.string(),
            v.description('Display name for the saved search.'),
            v.metadata({ examples: ['Production Errors'] }),
          ),
          sourceId: v.pipe(
            v.string(),
            v.description('ID of the source to query. Must belong to the team.'),
            v.metadata({ examples: ['507f1f77bcf86cd799439012'] }),
          ),
          select: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Comma-separated list of column expressions to display. Empty uses the source default.',
              ),
              v.metadata({ examples: ['Timestamp, ServiceName, Body'] }),
            ),
          ),
          where: v.optional(
            v.pipe(
              v.string(),
              v.description('Row filter expression. The language is controlled by whereLanguage.'),
              v.metadata({ examples: ['SeverityText:ERROR'] }),
            ),
          ),
          whereLanguage: v.optional(
            v.pipe(
              v.picklist(['lucene', 'sql']),
              v.description('Language used for the where filter.'),
              v.metadata({ examples: ['lucene'] }),
            ),
          ),
          orderBy: v.optional(
            v.pipe(
              v.string(),
              v.description('ORDER BY expression. Empty uses the source default.'),
              v.metadata({ examples: ['Timestamp DESC'] }),
            ),
          ),
          tags: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Tags used to organize saved searches.'),
              v.metadata({ examples: [['production', 'errors']] }),
            ),
          ),
          filters: v.optional(
            v.pipe(
              v.array(ClickStackSavedSearchFilterSchema),
              v.description('Structured pinned filters applied to the search.'),
              v.metadata({
                examples: [
                  ['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}'],
                ],
              }),
            ),
          ),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
            result: ClickStackSavedSearchSchema,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          serviceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          clickStackSavedSearchId: v.string(),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdPostgres: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(PostgresServiceListItemSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgres: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: PgNamePropertySchema,
        provider: PgProviderSchema,
        region: PgRegionSchema,
        postgresVersion: v.optional(PgVersionSchema),
        size: PgSizeSchema,
        haType: v.optional(PgHaTypeSchema),
        standbyCount: v.optional(PgStandbyCountSchema),
        tags: v.optional(PgTagsSchema),
        ipAccessList: v.optional(
          v.pipe(
            v.array(PostgresIpAccessListEntrySchema),
            v.description(
              'IPv4 TCP access rules to apply when creating the service. Omit to allow all IPv4 and IPv6 addresses on Postgres (5432) and PgBouncer (6432). Provide an empty list to block public access. When provided, only these rules are allowed; include separate rules for each required port.',
            ),
          ),
        ),
        pgConfig: v.optional(PgConfigSchema),
        pgBouncerConfig: v.optional(PgBouncerConfigSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresServiceSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPrometheus: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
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
  getV1OrganizationsOrganizationIdPostgresPostgresId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresServiceSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdPostgresPostgresId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ipAccessList: v.optional(PostgresIpAccessListPatchSchema),
        name: v.optional(PgNamePropertySchema),
        size: v.optional(PgSizeSchema),
        haType: v.optional(PgHaTypeSchema),
        standbyCount: v.optional(PgStandbyCountSchema),
        tags: v.optional(PgTagsSchema),
        deletionProtection: v.optional(PgDeletionProtectionPropertySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresServiceSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificates: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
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
  postV1OrganizationsOrganizationIdPostgresPostgresIdRestoredService: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: PgNamePropertySchema,
        restoreTarget: PgPitrRestoreTargetPropertySchema,
        pgConfig: v.optional(PgConfigSchema),
        pgBouncerConfig: v.optional(PgBouncerConfigSchema),
        tags: v.optional(PgTagsSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresServiceSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdPassword: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        password: v.optional(PgPasswordSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresServicePasswordResourceSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdState: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        command: v.optional(
          v.pipe(
            v.picklist(['restart', 'promote', 'switchover']),
            v.description('Postgres status, which initiates a process.'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresServiceSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdReadReplica: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: PgNamePropertySchema,
        pgConfig: v.optional(PgConfigSchema),
        pgBouncerConfig: v.optional(PgBouncerConfigSchema),
        tags: v.optional(PgTagsSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresServiceSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdConfig: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresInstanceConfigSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdConfig: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        pgConfig: PgConfigSchema,
        pgBouncerConfig: PgBouncerConfigSchema,
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresInstanceUpdateConfigResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdConfig: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        pgConfig: PgConfigSchema,
        pgBouncerConfig: PgBouncerConfigSchema,
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresInstanceUpdateConfigResponseSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheus: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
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
  getV1OrganizationsOrganizationIdPostgresPostgresIdMetrics: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        from_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        bucket_size_seconds: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresMetricsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresPrivateEndpointSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        supportedRegions: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
            ),
            v.metadata({ examples: [['us-west-2']] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresPrivateEndpointSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        allowedVpcEndpoints: v.optional(
          v.pipe(
            v.pipe(v.array(PostgresPrivateEndpointVpcEndpointSchema), v.maxLength(50)),
            v.description(
              'Full replacement of the approved VPC endpoints: endpoints not listed are no longer allowed to connect. Each endpoint ID must be unique.',
            ),
            v.metadata({
              examples: [
                [{ vpcEndpointId: 'vpce-0123456789abcdef0', description: 'Production VPC' }],
              ],
            }),
          ),
        ),
        supportedRegions: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Full replacement of the supported regions. AWS region IDs, other than the service region, from which VPC endpoints can connect, such as `us-west-2`. The service region is always supported and must not be listed. Requires cross-region private endpoints to be enabled for the organization.',
            ),
            v.metadata({ examples: [['us-west-2']] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresPrivateEndpointSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdBackups: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(PostgresBackupSchema),
          limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of results returned in this page.'),
          ),
          totalCount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
            ),
          ),
          nextCursor: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatterns: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        from_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        db_name: v.optional(v.string()),
        db_user: v.optional(v.string()),
        db_operation: v.optional(v.string()),
        app: v.optional(v.string()),
        sort_by: v.optional(
          v.picklist([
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
          ]),
          'total_duration',
        ),
        sort_order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 20),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(PostgresSlowQueryPatternSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        queryId: v.string(),
        db_name: v.string(),
        db_user: v.string(),
        db_operation: v.string(),
        app: v.optional(v.string()),
        timestamp: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: PostgresSlowQueryPatternDetailSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueries: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        from_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        db_name: v.optional(v.string()),
        db_user: v.optional(v.string()),
        app: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2000)), 50),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(PostgresBlockingQuerySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPostgresPostgresIdLogs: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        postgresId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        from_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        body_contains: v.optional(v.string()),
        severity: v.optional(
          v.picklist(['DEBUG', 'LOG', 'INFO', 'NOTICE', 'WARNING', 'ERROR', 'FATAL', 'PANIC']),
        ),
        sort_order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2000)), 50),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(PostgresLogEntrySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdPrivateEndpointConfig: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        cloud_provider: v.string(),
        region_id: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: OrganizationCloudRegionPrivateEndpointConfigSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdByocInfrastructure: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        regionId: v.pipe(
          v.picklist([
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
          ]),
          v.description('Region in which the BYOC infrastructure will be located'),
        ),
        accountId: v.pipe(
          v.string(),
          v.description(
            'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
          ),
          v.metadata({ examples: ['123456789012'] }),
        ),
        availabilityZoneSuffixes: v.optional(
          v.pipe(
            v.array(v.picklist(['a', 'b', 'c', 'd', 'e', 'f'])),
            v.description('List of availability zone suffixes'),
          ),
        ),
        vpcCidrRange: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
            ),
            v.metadata({ examples: ['10.0.0.0/16'] }),
          ),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
            ),
            v.metadata({ examples: ['ch-0a1b2c3d4e5f6789'] }),
          ),
        ),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Azure only (required for Azure regions): Entra tenant ID of the subscription',
            ),
          ),
        ),
        servicePrincipalClientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
            ),
          ),
        ),
        vpcId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
            ),
            v.metadata({ examples: ['vpc-0abc1234def567890'] }),
          ),
        ),
        privateSubnetIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
            ),
          ),
        ),
        publicSubnetIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('AWS BYO-VPC only: public subnet IDs (at most 6 entries)'),
          ),
        ),
        gcpPodCidrRangeNames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
            ),
          ),
        ),
        gcpSharedVpcHostProjectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
            ),
          ),
        ),
        tags: v.optional(ByocInfrastructureTagsSchema),
        accessModel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
            ),
          ),
        ),
        restrictedFacts: v.optional(ByocRestrictedFactsSchema),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Human readable name for infrastructure')),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ByocConfigSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdByocInfrastructureValidate: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        regionId: v.pipe(
          v.picklist([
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
          ]),
          v.description('Region in which the BYOC infrastructure will be located'),
        ),
        accountId: v.pipe(
          v.string(),
          v.description(
            'Cloud account ID the BYOC infrastructure is configured for: AWS account ID, GCP project ID, or Azure subscription ID',
          ),
          v.metadata({ examples: ['123456789012'] }),
        ),
        availabilityZoneSuffixes: v.optional(
          v.pipe(
            v.array(v.picklist(['a', 'b', 'c', 'd', 'e', 'f'])),
            v.description('List of availability zone suffixes'),
          ),
        ),
        vpcCidrRange: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'CIDR range for the ClickHouse-managed VPC. Mutually exclusive with the BYO-VPC fields (`vpcId`, `privateSubnetIds`, `publicSubnetIds`)',
            ),
            v.metadata({ examples: ['10.0.0.0/16'] }),
          ),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'AWS only: ExternalID baked into the ClickHouse management role trust policy in your account',
            ),
            v.metadata({ examples: ['ch-0a1b2c3d4e5f6789'] }),
          ),
        ),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Azure only (required for Azure regions): Entra tenant ID of the subscription',
            ),
          ),
        ),
        servicePrincipalClientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Azure only (required for Azure regions): client ID of the service principal ClickHouse uses to manage the infrastructure',
            ),
          ),
        ),
        vpcId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'BYO-VPC only (AWS and GCP): ID or network name of the customer-provided VPC to deploy into. Requires `privateSubnetIds`',
            ),
            v.metadata({ examples: ['vpc-0abc1234def567890'] }),
          ),
        ),
        privateSubnetIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'BYO-VPC only: private subnet IDs or names (1-6 entries on AWS, exactly one on GCP)',
            ),
          ),
        ),
        publicSubnetIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('AWS BYO-VPC only: public subnet IDs (at most 6 entries)'),
          ),
        ),
        gcpPodCidrRangeNames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'GCP BYO-VPC only: secondary IP range names on the subnet to use for pod IPs. Omitted: all secondary ranges are used',
            ),
          ),
        ),
        gcpSharedVpcHostProjectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'GCP BYO-VPC only: Shared VPC host project owning the VPC and subnet, when different from `accountId`',
            ),
          ),
        ),
        tags: v.optional(ByocInfrastructureTagsSchema),
        accessModel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'How ClickHouse reaches the infrastructure. `standard` (default) provisions it through a management role in your account; `restricted` registers a cluster you own, reached only through the connector you install. `restricted` is AWS only and requires `restrictedFacts`',
            ),
          ),
        ),
        restrictedFacts: v.optional(ByocRestrictedFactsSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ByocInfrastructureValidationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentToken:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          byocInfrastructureId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ttlSeconds: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(3600), v.maxValue(86400)),
              v.description(
                'Lifetime of the token in seconds: whole minutes between 3600 and 86400. Omitted: four hours',
              ),
            ),
          ),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
            result: ByocInfrastructureEnrollmentTokenSchema,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        byocInfrastructureId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ByocInfrastructureDetailsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        byocInfrastructureId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        byocInfrastructureId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Human readable name for infrastructure object')),
        ),
        enablePrivateLink: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable or disable private link connectivity on the infrastructure. Disabling is rejected while any service in the organization has active private endpoints',
            ),
          ),
        ),
        gcpPscSubnetId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'GCP BYO-VPC only: customer-provided Private Service Connect NAT subnet name required to enable private link. Only accepted together with `enablePrivateLink: true`',
            ),
          ),
        ),
        enablePrivateLoadBalancer: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable or disable the private (internal) load balancer of the infrastructure',
            ),
          ),
        ),
        enablePublicLoadBalancer: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable or disable the public (internet-facing) load balancer of the infrastructure',
            ),
          ),
        ),
        tags: v.optional(ByocInfrastructureTagsSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ByocConfigSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgress: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        byocInfrastructureId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ByocInfrastructureProgressSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTags: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        byocInfrastructureId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ByocInfrastructureTagsResponseSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfig:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          byocInfrastructureId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
            result: ByocInfrastructurePrivateEndpointConfigSchema,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          byocInfrastructureId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
            result: ByocCustomerAuthorizedAccessSchema,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          byocInfrastructureId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          mode: v.pipe(
            v.string(),
            v.description(
              'When ClickHouse personnel may access the infrastructure. Current values: always, never, window. New values may be added over time. `always` allows access, `never` denies it, and `window` allows it during a single time window described by `startTimestamp` and `durationSeconds`',
            ),
            v.metadata({ examples: ['window'] }),
          ),
          startTimestamp: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Start of the access window. ISO-8601. Required when `mode` is `window`, not allowed otherwise',
              ),
            ),
          ),
          durationSeconds: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Length of the access window in seconds, from 1 to 172800 (48 hours). Required when `mode` is `window`, not allowed otherwise',
              ),
              v.metadata({ examples: [14400] }),
            ),
          ),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
            result: ByocCustomerAuthorizedAccessSchema,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: v.array(ReversePrivateEndpointSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        serviceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('Reverse private endpoint description. Maximum length is 255 characters.'),
          v.metadata({ examples: ['My reverse private endpoint'] }),
        ),
        type: v.pipe(
          v.picklist([
            'VPC_ENDPOINT_SERVICE',
            'VPC_RESOURCE',
            'MSK_MULTI_VPC',
            'GCP_PSC_SERVICE_ATTACHMENT',
          ]),
          v.description('Reverse private endpoint type.'),
          v.metadata({ examples: ['VPC_ENDPOINT_SERVICE'] }),
        ),
        vpcEndpointServiceName: v.optional(
          v.pipe(
            v.string(),
            v.description('VPC endpoint service name.'),
            v.metadata({ examples: ['com.amazonaws.vpce.us-east-1.vpce-svc-12345678901234567'] }),
          ),
        ),
        vpcResourceConfigurationId: v.optional(
          v.pipe(
            v.string(),
            v.description('VPC resource configuration ID. Required for VPC_RESOURCE type.'),
            v.metadata({ examples: ['rcfg-12345678901234567'] }),
          ),
        ),
        vpcResourceShareArn: v.optional(
          v.pipe(
            v.string(),
            v.description('VPC resource share ARN. Required for VPC_RESOURCE type.'),
            v.metadata({
              examples: [
                'arn:aws:ram:us-east-1:123456789012:resource-share/share-12345678901234567',
              ],
            }),
          ),
        ),
        mskClusterArn: v.optional(
          v.pipe(
            v.string(),
            v.description('MSK cluster ARN. Required for MSK_MULTI_VPC type.'),
            v.metadata({
              examples: [
                'arn:aws:kafka:us-east-1:123456789012:cluster/my-cluster/a1b2c3d4-5678-90ab-cdef-1234567890ab-1',
              ],
            }),
          ),
        ),
        mskAuthentication: v.optional(
          v.pipe(
            v.picklist(['SASL_IAM', 'SASL_SCRAM']),
            v.description('MSK cluster authentication type. Required for MSK_MULTI_VPC type.'),
            v.metadata({ examples: ['SASL_IAM'] }),
          ),
        ),
        gcpServiceAttachment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Private Preview. GCP PSC service attachment URI. Required for GCP_PSC_SERVICE_ATTACHMENT type. Format: projects/{project}/regions/{region}/serviceAttachments/{name}.',
            ),
            v.metadata({
              examples: ['projects/my-project/regions/us-central1/serviceAttachments/my-service'],
            }),
          ),
        ),
        customPrivateDnsMappings: v.optional(
          v.pipe(
            v.array(CustomPrivateDnsMappingSchema),
            v.description(
              'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
            ),
            v.metadata({
              examples: [
                [{ privateDnsName: 'my-service.example.com' }, { privateDnsName: '*.example.com' }],
              ],
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.number(),
            v.description('HTTP status code.'),
            v.metadata({ examples: [200] }),
          ),
          requestId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique id assigned to every request. UUIDv4'),
          ),
          result: ReversePrivateEndpointSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          serviceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          reversePrivateEndpointId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
            result: ReversePrivateEndpointSchema,
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId:
    t.procedure
      .input(
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          serviceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          reversePrivateEndpointId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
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
        v.object({
          organizationId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          serviceId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          reversePrivateEndpointId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          customPrivateDnsMappings: v.optional(
            v.pipe(
              v.array(CustomPrivateDnsMappingSchema),
              v.description(
                'Optional private DNS names for Reverse Private Endpoint. Can be used as data source destination address. Must be unique across the ClickHouse service.\nGenerally available for Google Private Service Connect (PSC). For AWS PrivateLink (VPC endpoint service and VPC resource), available in Private Preview; contact ClickHouse support to enable it for your service. Not supported for MSK multi-VPC.\nSupports exact names and leading wildcard names such as *.example.com',
              ),
              v.metadata({
                examples: [
                  [
                    { privateDnsName: 'my-service.example.com' },
                    { privateDnsName: '*.example.com' },
                  ],
                ],
              }),
            ),
          ),
        }),
      )
      .output(
        v.partial(
          v.object({
            status: v.pipe(
              v.number(),
              v.description('HTTP status code.'),
              v.metadata({ examples: [200] }),
            ),
            requestId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique id assigned to every request. UUIDv4'),
            ),
            result: ReversePrivateEndpointSchema,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        serviceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested service.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description('Cursor returned as `nextCursor` on the previous page.'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100)), 100),
          v.description(
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        result: v.pipe(
          v.array(PublicQueryApiEndpointListItemSchema),
          v.description('Active Query API endpoints for the service.'),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum number of results returned in this page.'),
        ),
        totalCount: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          ),
        ),
        nextCursor: v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          ),
        ),
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        serviceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested service.'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/\S/), v.minCodePoints(1)),
          v.description('Name of the Query API endpoint.'),
        ),
        sql: v.pipe(
          v.pipe(v.string(), v.regex(/\S/), v.maxCodePoints(4194304)),
          v.description('SQL executed by the endpoint.'),
        ),
        database: v.pipe(
          v.pipe(v.string(), v.regex(/\S/)),
          v.description('Database used by the Query API endpoint.'),
        ),
        parameters: v.pipe(
          v.optional(v.record(v.string(), v.string()), {}),
          v.description('Default query parameters.'),
        ),
        apiKeyIds: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                ),
              ),
            ),
            v.minLength(1),
          ),
          v.description('API key IDs allowed to call the endpoint.'),
        ),
        roles: v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
          v.description('Database roles used by the endpoint.'),
        ),
        allowedOrigins: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('Origins allowed by the endpoint CORS policy.'),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [201] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: PublicQueryApiEndpointSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        serviceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested service.'),
        ),
        endpointId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested Query API endpoint.'),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: PublicQueryApiEndpointSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        serviceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested service.'),
        ),
        endpointId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested Query API endpoint.'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/\S/), v.minCodePoints(1)),
          v.description('Name of the Query API endpoint.'),
        ),
        sql: v.pipe(
          v.pipe(v.string(), v.regex(/\S/), v.maxCodePoints(4194304)),
          v.description('SQL executed by the endpoint.'),
        ),
        database: v.pipe(
          v.pipe(v.string(), v.regex(/\S/)),
          v.description('Database used by the Query API endpoint.'),
        ),
        parameters: v.pipe(
          v.optional(v.record(v.string(), v.string()), {}),
          v.description('Default query parameters.'),
        ),
        apiKeyIds: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
                ),
              ),
            ),
            v.minLength(1),
          ),
          v.description('API key IDs allowed to call the endpoint.'),
        ),
        roles: v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1)),
          v.description('Database roles used by the endpoint.'),
        ),
        allowedOrigins: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('Origins allowed by the endpoint CORS policy.'),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: PublicQueryApiEndpointSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        serviceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested service.'),
        ),
        endpointId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested Query API endpoint.'),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSavedQueries: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        serviceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested service.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description('Cursor returned as `nextCursor` on the previous page.'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100)), 100),
          v.description(
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        result: v.pipe(
          v.array(PublicSavedQueryListItemSchema),
          v.description('Saved queries for the service.'),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum number of results returned in this page.'),
        ),
        totalCount: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          ),
        ),
        nextCursor: v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          ),
        ),
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdServicesServiceIdSavedQueries: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        serviceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested service.'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Name of the saved query.'),
        ),
        sql: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4194304)),
          v.description('Saved SQL query.'),
        ),
        database: v.pipe(v.string(), v.description('Database used by the saved query.')),
        parameters: v.pipe(
          v.optional(v.record(v.string(), v.string()), {}),
          v.description('Default query parameters.'),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [201] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: PublicSavedQuerySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        serviceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested service.'),
        ),
        queryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested saved query.'),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: PublicSavedQuerySchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        serviceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested service.'),
        ),
        queryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested saved query.'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Name of the saved query.'),
        ),
        sql: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4194304)),
          v.description('Saved SQL query.'),
        ),
        database: v.pipe(v.string(), v.description('Database used by the saved query.')),
        parameters: v.pipe(
          v.optional(v.record(v.string(), v.string()), {}),
          v.description('Default query parameters.'),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: PublicSavedQuerySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        serviceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested service.'),
        ),
        queryId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested saved query.'),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdUdfUploadsUrl: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [201] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: UdfUploadSessionSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfs: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description('Cursor returned as `nextCursor` on the previous page.'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100)), 100),
          v.description(
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        result: v.pipe(
          v.array(UdfSchema),
          v.description('Latest version of each UDF in the organization.'),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum number of results returned in this page.'),
        ),
        totalCount: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          ),
        ),
        nextCursor: v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          ),
        ),
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdUdfs: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        body: UdfCreateRequestSchema,
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [201] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: UdfSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionName: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        functionName: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
          v.description('Name of the UDF.'),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: UdfSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdUdfsFunctionName: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        functionName: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
          v.description('Name of the UDF.'),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionNameAttachments: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        functionName: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
          v.description('Name of the UDF.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description('Cursor returned as `nextCursor` on the previous page.'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100)), 100),
          v.description(
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        result: v.pipe(
          v.array(UdfAttachmentSchema),
          v.description('Current service attachments for the UDF in this page.'),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum number of results returned in this page.'),
        ),
        totalCount: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          ),
        ),
        nextCursor: v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          ),
        ),
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        functionName: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
          v.description('Name of the UDF.'),
        ),
        serviceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested service.'),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: UdfAttachmentSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        functionName: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
          v.description('Name of the UDF.'),
        ),
        serviceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested service.'),
        ),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.gtValue(0)),
            v.description('Version to attach. When omitted, the latest ready version is attached.'),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: UdfAttachmentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        functionName: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
          v.description('Name of the UDF.'),
        ),
        serviceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested service.'),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsOrganizationIdUdfsFunctionNameVersions: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        functionName: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
          v.description('Name of the UDF.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description('Cursor returned as `nextCursor` on the previous page.'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100)), 100),
          v.description(
            'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        result: v.pipe(v.array(UdfSchema), v.description('Versions of the UDF in this page.')),
        limit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum number of results returned in this page.'),
        ),
        totalCount: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            'Total number of results across all pages. It has only informative value, thus is not guaranteed and it is provided on a best-effort basis. Null if the total count is unknown.',
          ),
        ),
        nextCursor: v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Cursor for the next page, to be sent as the `cursor` query parameter. Null on the last page.',
          ),
        ),
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsOrganizationIdUdfsFunctionNameVersions: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        functionName: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
          v.description('Name of the UDF.'),
        ),
        body: UdfVersionCreateRequestSchema,
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [201] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
        result: UdfSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersion: t.procedure
    .input(
      v.object({
        organizationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('ID of the requested organization.'),
        ),
        functionName: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_]*$/)),
          v.description('Name of the UDF.'),
        ),
        version: v.pipe(
          v.pipe(v.number(), v.integer(), v.gtValue(0)),
          v.description('Version number of the UDF.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(
      v.strictObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code.'),
          v.metadata({ examples: [200] }),
        ),
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000)$/,
            ),
          ),
          v.description('Unique id assigned to every request. UUIDv4'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

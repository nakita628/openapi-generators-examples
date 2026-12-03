import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActiveBalancesSchema,
  ActivitySchema,
  ApiKeyHashDataSchema,
  ApiKeyPostResponseSchema,
  ApiKeySchema,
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
  UdfSchema,
  UdfUploadSessionSchema,
  UpgradeWindowSchema,
  UsageCostSchema,
  WhoamiSchema,
} from './components'

export const contract = {
  getV1Whoami: oc
    .route({
      method: 'GET',
      path: '/v1/whoami',
      tags: ['User management'],
      summary: 'Resolve the caller identity',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the identity of the authenticated caller. For a user (JWT or clickhousectl token) the result carries the user fields; for an organization API key it carries the key fields instead. Use `actorType` to tell the two apart.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1Organizations: oc
    .route({
      method: 'GET',
      path: '/v1/organizations',
      tags: ['Organization'],
      summary: 'Get list of available organizations',
      description:
        'Returns the organizations available to the caller, oldest first. An API key resolves to the single organization it belongs to; a user token returns every organization the user is a member of. Results are capped at `limit` (default 250) per page; the server may return fewer and caps the value at its own maximum. Every response carries `limit` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '250',
            ),
            v.metadata({ default: 250 }),
          ),
        ),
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
    ),
  getV1OrganizationsOrganizationId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}',
      tags: ['Organization'],
      summary: 'Get organization details',
      description:
        'Returns details of a single organization. In order to get the details, the auth key must belong to the organization.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationId: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}',
      tags: ['Organization'],
      summary: 'Update organization details',
      description: 'Updates organization fields. Requires ADMIN auth key role.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdPrometheus: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/prometheus',
      tags: ['Prometheus'],
      summary: 'Get organization metrics',
      description:
        '**Deprecated.** This endpoint is disabled on 1 January 2027. It is already disabled for new organizations.\n\nMigrate before then to the service discovery endpoint, `GET /v1/organizations/{organizationId}/prometheus/discovery`. It returns one scrape target per service in the [`http_sd`](https://prometheus.io/docs/prometheus/latest/http_sd/) format, and Prometheus picks up new and deleted services automatically. The [Prometheus integration guide](https://clickhouse.com/docs/integrations/prometheus) has a `prometheus.yml` example.\n\nIf you need this endpoint after 1 January 2027, contact ClickHouse support to have it enabled for your organization.\n\nReturns Prometheus metrics for the services in the organization. Only services the API key is authorized to view are included.',
      deprecated: true,
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdPrometheusDiscovery: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/prometheus/discovery',
      tags: ['Prometheus'],
      summary: 'Get Prometheus service discovery targets',
      description:
        'Returns one Prometheus scrape target per service in the organization, in the [HTTP service discovery](https://prometheus.io/docs/prometheus/latest/http_sd/) (`http_sd`) format. Only services the API key is authorized to view are included; services that are being deleted or have been deleted are omitted.\n\nPoint an [`http_sd_configs`](https://prometheus.io/docs/prometheus/latest/configuration/configuration/#http_sd_config) job at this endpoint to discover and scrape all services in the organization automatically. Prometheus refreshes the target list on every discovery poll, so newly created and deleted services are picked up without configuration changes.\n\nFilter targets in `relabel_configs` by `__meta_clickhouse_region`, `__meta_clickhouse_provider` or `__meta_clickhouse_tag_<key>`. Invalid label name characters in tag keys become `_`. `__meta_clickhouse_tagpresent_<key>` is `true` for every tag, including tags without a value.\n\nDiscovered targets scrape with `filtered_metrics=true` by default; pass `?filtered_metrics=false` to this endpoint to discover unfiltered targets. See the [Prometheus integration guide](https://clickhouse.com/docs/integrations/prometheus) for more on the exported metrics.',
      successDescription: 'Successful response',
    })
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
    .output(v.array(PrometheusDiscoveryTargetGroupSchema)),
  getV1OrganizationsOrganizationIdRoles: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/roles',
      tags: ['Role Management'],
      summary: 'List all available roles for an organization',
      description:
        'Returns available roles (system + custom) for an organization, ordered by unique role ID ascending. Results are capped at `limit` (default and maximum 250) per page. Pass `nextCursor` as the `cursor` query parameter to fetch the next page until it is null.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '250',
            ),
            v.metadata({ default: 250 }),
          ),
        ),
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
    ),
  postV1OrganizationsOrganizationIdRoles: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/roles',
      tags: ['Role Management'],
      summary: 'Create a new role',
      description:
        'Creates a new custom role for an organization with specified policies and actors.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdRolesRoleId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/roles/{roleId}',
      tags: ['Role Management'],
      summary: 'Get role details',
      description: 'Returns details for a specific role.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdRolesRoleId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/roles/{roleId}',
      tags: ['Role Management'],
      summary: 'Delete a role',
      description:
        'Deletes an existing custom role. System roles cannot be deleted. This operation will remove the role and all its associated policies.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdRolesRoleId: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/roles/{roleId}',
      tags: ['Role Management'],
      summary: 'Update a role',
      description:
        'Updates an existing custom role. System roles cannot be updated. All fields are optional - only provided fields will be updated.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdQuotas: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/quotas',
      tags: ['Organization'],
      summary: 'Get organization quotas',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the resource quotas enforced for the organization together with their current usage where available. Quotas that do not apply to the organization are omitted. Quota values reflect the limits currently enforced, so they can be polled to detect changes, for example after a billing status change. The response contains one entry per quota code; quotas enforced per resource may additionally appear under resource-scoped endpoints in the future.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdQuotasQuotaCode: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/quotas/{quotaCode}',
      tags: ['Organization'],
      summary: 'Get organization quota details',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns a single organization quota identified by its quota code. Responds with a not found error when the quota code is unknown or the quota does not apply to the organization.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServiceProfiles: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/serviceProfiles',
      tags: ['Service'],
      summary: 'List available service profiles',
      description:
        'Returns the custom instance profiles the organization can use in a region. Pass byoc_id to list the profiles configured for a BYOC infrastructure; the region is then taken from the infrastructure and region_id may be omitted. v2-default (Gen 2 hardware) is listed for organizations with Gen 2 enabled and included in their plan (SCALE or ENTERPRISE) or settings, in AWS regions where Gen 2 is available, and never for BYOC infrastructure. Some other profiles have their own availability rules; every other profile, v1-default included, is listed only when the organization has custom hardware profiles (through its plan or a per-organization override).',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdPreviews: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/previews',
      tags: ['Organization'],
      summary: 'Get list of organization preview features',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the preview features offered to the organization, with whether each one is on and whether the caller can switch it.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdPreviewsPreviewId: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/previews/{previewId}',
      tags: ['Organization'],
      summary: 'Update organization preview feature',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Switches a preview feature on or off for the organization. Use an ID returned by the list endpoint; an unknown ID returns 404. Only previews offered to the organization can be switched on, otherwise the request returns 403; switching off is always allowed.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServices: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services',
      tags: ['Service'],
      summary: 'List of organization services',
      description: 'Returns a list of all services in the organization.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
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
          result: v.array(ServiceSchema),
        }),
      ),
    ),
  postV1OrganizationsOrganizationIdServices: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services',
      tags: ['Service'],
      summary: 'Create new service',
      description:
        'Creates a new service in the organization, and returns the current service state and a password to access the service. The service is started asynchronously.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}',
      tags: ['Service'],
      summary: 'Get service details',
      description: 'Returns a service that belongs to the organization',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}',
      tags: ['Service'],
      summary: 'Delete service',
      description:
        'Deletes the service. The service must be in stopped state and is deleted asynchronously after this method call. Returns 409 if deletion protection is enabled for the service.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdServicesServiceId: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/services/{serviceId}',
      tags: ['Service'],
      summary: 'Update service basic details',
      description: 'Updates basic service details like service name or IP access list.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfig: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/privateEndpointConfig',
      tags: ['Service'],
      summary: 'Get private endpoint configuration',
      description: 'Information required to set up a private endpoint',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/serviceQueryEndpoint',
      tags: ['Service'],
      summary: 'Get the service query endpoint for a given instance',
      description:
        'Get the configuration for the service query endpoint that allows executing queries via API.',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/serviceQueryEndpoint',
      tags: ['Service'],
      summary: 'Upsert the service query endpoint for a given instance',
      description: 'Create the service query endpoint that allows executing queries via API.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/serviceQueryEndpoint',
      tags: ['Service'],
      summary: 'Delete the service query endpoint for a given instance',
      description: 'Removes the service query endpoint.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdServicesServiceIdState: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/state',
      tags: ['Service'],
      summary: 'Update service state',
      description:
        'Starts, stops, or wakes a service. The `start` and `stop` commands require the `control-plane:service:manage` permission on the service. The `awake` command requires only `control-plane:service:view` and applies to an idle service; it does not start a stopped service.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdServicesServiceIdScaling: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/scaling',
      tags: ['Service'],
      summary: 'Update service auto scaling settings',
      description:
        'Updates minimum and maximum total memory limits and idle mode scaling behavior for the service. The memory settings are available only for "production" services and must be a multiple of 12 starting from 24GB. Gen 2 (v2-default) services use a fixed size and cannot idle: minTotalMemoryGb must equal maxTotalMemoryGb and idleScaling cannot be true.',
      deprecated: true,
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdServicesServiceIdReplicaScaling: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/replicaScaling',
      tags: ['Service'],
      summary: 'Update service auto scaling settings',
      description:
        'Updates minimum and maximum memory limits per replica and idle mode scaling behavior for the service. Supports both vertical autoscaling (fixed replica count, variable memory) and horizontal autoscaling (variable replica count, fixed memory). The memory settings are available only for "production" services and must be a multiple of 4 starting from 8GB. For horizontal autoscaling (autoscalingMode "horizontal" with minReplicas/maxReplicas), contact support to enable the feature for your organization. An optional profile changes the custom instance profile in place. Omit it to keep the current profile. On a BYOC service, equal memory values without a profile must be one of the following sizes: 48, 116, 172, 232; send a BYOC profile to pin a size from the infrastructure\'s catalogue. When BYOC vertical autoscaling is enabled for the organization (contact support), a minReplicaMemoryGb lower than maxReplicaMemoryGb scales the service vertically between sizes listed by the serviceProfiles endpoint; this unpins any BYOC profile, and the service then reports \'v1-default\'. Gen 2 (v2-default) services use a fixed size and cannot idle: minReplicaMemoryGb must equal maxReplicaMemoryGb, the replica count is fixed (numReplicas, or equal minReplicas and maxReplicas in either mode), and idleScaling cannot be true.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdServicesServiceIdPassword: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/password',
      tags: ['Service'],
      summary: 'Update service password',
      description: 'Sets a new password for the service',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpoint: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/privateEndpoint',
      tags: ['Service'],
      summary: 'Create a private endpoint',
      description:
        'Create a new private endpoint. The private endpoint will be associated with this service and organization',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdPrometheus: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/prometheus',
      tags: ['Prometheus'],
      summary: 'Get service metrics',
      description: 'Returns prometheus metrics for a service.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/scalingSchedule',
      tags: ['Service'],
      summary: 'Get service autoscaling schedule',
      description:
        'Returns the autoscaling schedule for a service. Returns 404 if no schedule has been configured or if the schedule was cleared. Requires the scheduled autoscaling feature to be enabled for the organization. On a Gen 2 (v2-default) service, no entry has a memory range, a replica range or idling on; fields an entry leaves to the base config are omitted.',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/scalingSchedule',
      tags: ['Service'],
      summary: 'Create or replace service autoscaling schedule',
      description:
        'Creates or fully replaces the autoscaling schedule for a service. Pass an empty `entries` array to clear the schedule — a subsequent GET will return 404, and the response will contain an empty `baseConfig` (all fields absent). The base scaling config (applied when no entry is active) is managed separately via the `replicaScaling` endpoint. Requires the scheduled autoscaling feature to be enabled for the organization. Gen 2 (v2-default) services use a fixed size and cannot idle. An entry may leave out fields it takes from the base config, but each entry combined with those fields must have equal minReplicaMemoryGb and maxReplicaMemoryGb, a fixed replica count (numReplicas, or equal minReplicas and maxReplicas), and idling off; otherwise the request is rejected.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/scalingSchedule',
      tags: ['Service'],
      summary: 'Delete service scheduled scaling',
      description:
        'Deletes the autoscaling schedule for a service. If a schedule entry is currently active, the base scaling config is restored to the instance before the schedule is removed. Returns 404 if no schedule exists. Requires the scheduled autoscaling feature to be enabled for the organization.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/upgradeWindow',
      tags: ['Service'],
      summary: 'Get service upgrade window',
      description:
        'Returns the configured upgrade window for a service.\n\nErrors:\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:view` on the service.\n- 404: service does not exist, is not visible to the caller, or no upgrade window has been configured.',
      successDescription: 'Successful response',
    })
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
    ),
  putV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: oc
    .route({
      method: 'PUT',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/upgradeWindow',
      tags: ['Service'],
      summary: 'Set service upgrade window',
      description:
        'Creates or fully replaces the upgrade window for a service. The upgrade window currently lasts 6 hours from `startHourUtc`. The upgrade window can only be set on primary services; secondary services inherit the primary service window.\n\nErrors:\n- 400: invalid field values (`weekday` not in 0–6, `startHourUtc` not in {0, 6, 12, 18}), or the service is a secondary service.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the scheduled upgrades feature enabled.\n- 404: service does not exist or is not visible to the caller.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/upgradeWindow',
      tags: ['Service'],
      summary: 'Delete service upgrade window',
      description:
        'Deletes the upgrade window for a service, restoring the default scheduling behaviour. The upgrade window can only be deleted on primary services. Deletion succeeds even if the organization has lost the scheduled upgrades entitlement, so a window can be cleared after entitlement loss.\n\nErrors:\n- 400: the service is a secondary service.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service.\n- 404: service does not exist, is not visible to the caller, or no upgrade window is configured.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdJwtProviders: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders',
      tags: ['Service'],
      summary: 'List service JWT providers',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the JWT authentication providers configured on the service. A service has at most 5 providers.\n\nErrors:\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist or is not visible to the caller.',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdJwtProviders: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders',
      tags: ['Service'],
      summary: 'Create service JWT provider',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Adds a JWT authentication provider to the service. Users can then connect to the service with a JWT issued by the provider; they are signed in as the `default` user and receive the roles listed in the roles claim. The JWKS URL is fetched and validated before the provider is saved. If the service already has a provider with this name and the same configuration, the request succeeds without changing it, so it is safe to retry.\n\nErrors:\n- 400: invalid field values, the JWKS URL is unreachable or does not return a key set with a supported signing key, or the service already has 5 providers.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist or is not visible to the caller.\n- 409: the service already has a provider with this name and a different configuration.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders/{jwtProviderName}',
      tags: ['Service'],
      summary: 'Get service JWT provider',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns a single JWT authentication provider of the service.\n\nErrors:\n- 400: invalid provider name.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist, is not visible to the caller, or has no provider with this name.',
      successDescription: 'Successful response',
    })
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
    ),
  putV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: oc
    .route({
      method: 'PUT',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders/{jwtProviderName}',
      tags: ['Service'],
      summary: 'Update service JWT provider',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Replaces the configuration of a JWT authentication provider. The JWKS URL is fetched and validated before the change is saved.\n\nErrors:\n- 400: invalid provider name or field values, or the JWKS URL is unreachable or does not return a key set with a supported signing key.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist, is not visible to the caller, or has no provider with this name.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders/{jwtProviderName}',
      tags: ['Service'],
      summary: 'Delete service JWT provider',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Removes a JWT authentication provider from the service. Tokens issued by the provider are no longer accepted.\n\nErrors:\n- 400: invalid provider name.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist, is not visible to the caller, or has no provider with this name.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings',
      tags: ['Service'],
      summary: 'List ClickHouse settings',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the configured ClickHouse settings for the service. Only settings that have been explicitly set are included.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings',
      tags: ['Service'],
      summary: 'Update ClickHouse settings',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Updates one or more ClickHouse settings for the service. To reset a setting to its platform default, use the [DELETE single setting](#tag/Service/operation/serviceClickhouseSettingDelete) endpoint. Use the [schema endpoint](#tag/Service/operation/serviceClickhouseSettingsSchemaGet) to discover which settings are configurable.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchema: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/schema',
      tags: ['Service'],
      summary: 'Get ClickHouse settings schema',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the schema of all configurable ClickHouse settings, including types, valid values, descriptions, and warnings.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/{settingName}',
      tags: ['Service'],
      summary: 'Get ClickHouse setting',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the current value of a ClickHouse setting for the service. Use the [schema endpoint](#tag/Service/operation/serviceClickhouseSettingsSchemaGet) to discover which settings are configurable.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/{settingName}',
      tags: ['Service'],
      summary: 'Reset ClickHouse setting to default',
      description:
        "**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Removes a previously-configured ClickHouse setting, reverting its effective value to the platform default. The reset is applied before this endpoint responds, so the response `warnings` describe what happens next and cannot prevent it. To find out beforehand, check the setting's `warning` field in the [schema endpoint](#tag/Service/operation/serviceClickhouseSettingsSchemaGet) (`GET /v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/schema`, one entry per setting in `settings`). It says whether changing or resetting the setting triggers a ClickHouse server rollout restart (e.g. `compatibility`, `keep_alive_timeout`, `mark_cache_ram_ratio`) or takes effect after a short delay. When the setting was configured, the response `warnings` repeat that same message. Deleting a setting that was never configured is a no-op (200 OK) and returns no warnings.",
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdBackups: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/backups',
      tags: ['Backup'],
      summary: 'List of service backups',
      description:
        'Returns a list of all backups for the service. The most recent backups comes first in the list.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/backups/{backupId}',
      tags: ['Backup'],
      summary: 'Get backup details',
      description: 'Returns a single backup info.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshots: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/snapshots',
      tags: ['Snapshot'],
      summary: 'List of service snapshots',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns a list of snapshots for the service, most recent first. Results are capped at `limit` (default 250) per page; the server may return fewer and caps the value at its own maximum. Every response carries `limit`, `totalCount` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.',
      successDescription: 'Successful response',
    })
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
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '250',
            ),
            v.metadata({ default: 250 }),
          ),
        ),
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/snapshots/{snapshotId}',
      tags: ['Snapshot'],
      summary: 'Get snapshot details',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns a single snapshot info.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/backupConfiguration',
      tags: ['Backup'],
      summary: 'Get service backup configuration',
      description: 'Returns the service backup configuration.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/backupConfiguration',
      tags: ['Backup'],
      summary: 'Update service backup configuration',
      description:
        'Updates service backup configuration. Requires ADMIN auth key role. Setting the properties with null value, will reset the properties to theirs default values.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/snapshotConfiguration',
      tags: ['Snapshot'],
      summary: 'Get service snapshot configuration',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the service snapshot configuration.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/snapshotConfiguration',
      tags: ['Snapshot'],
      summary: 'Update service snapshot configuration',
      description:
        "**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Updates the service snapshot configuration. Requires ADMIN auth key role. Enables or disables scheduled snapshots and sets the cadence; when enabled, the resulting configuration (in minutes) must satisfy: gap must be one of 10, 20, 30, 60; timeFrame must be a whole number of days (a multiple of 1440), at least 1440; and timeFrame / gap (the number of snapshots the configuration keeps) must not exceed 300. Provide at least one of enabled, gap, timeFrame; omit a field to leave it unchanged (null is not accepted). Gap or timeFrame may be changed on its own; the rules are checked against the configuration that results from merging the request into the stored one. After a change to gap or timeFrame, snapshots taken under the previous configuration expire by the new timeFrame, and cleanup also deletes the oldest snapshots beyond the limit of 300, including ones still inside the new timeFrame. Enabling snapshots or changing the cadence requires an eligible organization (see the organization's capabilities.snapshots).",
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/replicaAwareRouting',
      tags: ['Service'],
      summary: 'Get replica aware routing',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns whether replica aware routing (sticky routing) is enabled for HTTP and native connections on the service.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/replicaAwareRouting',
      tags: ['Service'],
      summary: 'Update replica aware routing',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Updates replica aware routing (sticky routing) for the service. Requires the organization feature to be enabled. Provide at least one of httpEnabled, nativeEnabled; omit a field to leave it unchanged.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
      tags: ['Backup'],
      summary: 'Get service backup bucket',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the service backup bucket.',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
      tags: ['Backup'],
      summary: 'Create service backup bucket',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Create service backup bucket. Requires ADMIN auth key role.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
      tags: ['Backup'],
      summary: 'Delete service backup bucket',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Delete service backup bucket. Requires ADMIN auth key role.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdServicesServiceIdBackupBucket: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
      tags: ['Backup'],
      summary: 'Update service backup bucket',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Update service backup bucket. Requires ADMIN auth key role. The secrets of the specified bucket provider are always required',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdKeys: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/keys',
      tags: ['API keys'],
      summary: 'Get list of keys',
      description:
        'Returns a list of keys in the organization, ordered by creation date, oldest first. Results are capped at `limit` (default 250) per page; the server may return fewer and caps the value at its own maximum. Every response carries `limit`, `totalCount` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '250',
            ),
            v.metadata({ default: 250 }),
          ),
        ),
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
    ),
  postV1OrganizationsOrganizationIdKeys: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/keys',
      tags: ['API keys'],
      summary: 'Create key',
      description: 'Creates new API key.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdKeysKeyId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/keys/{keyId}',
      tags: ['API keys'],
      summary: 'Get key details',
      description: 'Returns a single key details.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdKeysKeyId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/keys/{keyId}',
      tags: ['API keys'],
      summary: 'Delete key',
      description:
        'Deletes API key. Only a key not used to authenticate the active request can be deleted.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdKeysKeyId: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/keys/{keyId}',
      tags: ['API keys'],
      summary: 'Update key',
      description: 'Updates API key properties.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdMembers: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/members',
      tags: ['User management'],
      summary: 'List organization members',
      description: 'Returns a list of all members in the organization.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdMembersUserId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/members/{userId}',
      tags: ['User management'],
      summary: 'Get member details',
      description: 'Returns a single organization member details.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdMembersUserId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/members/{userId}',
      tags: ['User management'],
      summary: 'Remove an organization member',
      description: 'Removes a user from the organization',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdMembersUserId: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/members/{userId}',
      tags: ['User management'],
      summary: 'Update organization member',
      description: 'Updates organization member role.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdInvitations: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/invitations',
      tags: ['User management'],
      summary: 'List all invitations',
      description: 'Returns list of all organization invitations.',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdInvitations: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/invitations',
      tags: ['User management'],
      summary: 'Create an invitation',
      description: 'Creates organization invitation.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdInvitationsInvitationId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/invitations/{invitationId}',
      tags: ['User management'],
      summary: 'Get invitation details',
      description: 'Returns details for a single organization invitation.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdInvitationsInvitationId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/invitations/{invitationId}',
      tags: ['User management'],
      summary: 'Delete organization invitation',
      description: 'Deletes a single organization invitation.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdActivities: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/activities',
      tags: ['Organization'],
      summary: 'List of organization activities',
      description: 'Returns a list of all organization activities.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdActivitiesActivityId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/activities/{activityId}',
      tags: ['Organization'],
      summary: 'Organization activity',
      description: 'Returns a single organization activity by ID.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdNotifications: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/notifications',
      tags: ['Notifications'],
      summary: 'List of organization notifications',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns notifications for the organization, most recent first. Only notifications about resources the caller can access are returned, so two keys in the same organization can see different results. The [notification types endpoint](#tag/Notifications/operation/notificationTypesGetList) lists the types this organization can receive, so it shows what to expect here. Notifications are retained for 180 days. A page holds at most `limit` notifications (default 100, maximum 250; a larger value is clamped) and the server may return fewer. Every response carries `limit` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
    ),
  getV1OrganizationsOrganizationIdNotificationTypes: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/notificationTypes',
      tags: ['Notifications'],
      summary: 'List notification types',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns every notification type the organization is entitled to, each flagged with whether the caller may use it. Types the organization is not entitled to are omitted; types the caller lacks permission to use are returned with `isAvailable` set to false. Every type supports the `ui`, `email` and `slack` channels, so channels are a property of the API rather than of a type. The effective delivery default is a function of type, role and channel, so no per-type default is reported here.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdMembersUserIdNotificationSettings: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/members/{userId}/notificationSettings',
      tags: ['Notifications'],
      summary: "List a member's notification settings",
      description:
        "**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the notification settings an organization member has explicitly chosen. A member who has never changed a setting has none, so an empty list means every notification follows the platform default for their role — it does not mean notifications are off. Settings for notification types the member cannot use are omitted, which depends on their permissions rather than the caller's. Slack is configured for the whole organization and never appears here. A page holds at most `limit` settings (default 100, maximum 250; a larger value is clamped) and the server may return fewer. Every response carries `limit` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null.",
      successDescription: 'Successful response',
    })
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
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
    ),
  patchV1OrganizationsOrganizationIdMembersUserIdNotificationSettings: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/members/{userId}/notificationSettings',
      tags: ['Notifications'],
      summary: "Update a member's notification settings",
      description:
        "**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Sets the notification settings an organization member has explicitly chosen. Each rule names notification types, resources and channels, and applies one effect to every combination of them. A notification type no rule names keeps the setting it had, so this endpoint never has to carry a member's whole configuration. Three effects: 'enabled' and 'disabled' store an explicit choice, and 'inherit' removes the stored setting so the notification follows the platform default again. Sending the same body twice changes nothing the second time. The request either applies completely or changes nothing: a rule naming a notification type that does not exist, that the member cannot configure, or a resource the caller cannot access is rejected whole, as is a request that names the same type, resource and channel twice. A request carries at most 100 rules, addressing at most 1000 settings in total.",
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdUsageCost: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/usageCost',
      tags: ['Billing'],
      summary: 'Get organization usage costs',
      description:
        'Returns a grand total and a list of daily, per-entity organization usage cost records for the organization in the queried time period (maximum 31 days). All days in both the request and the response are evaluated based on the UTC timezone.',
      successDescription: 'Successful response',
    })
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
        filter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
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
          result: UsageCostSchema,
        }),
      ),
    ),
  getV1OrganizationsOrganizationIdInferenceUsageCost: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/inferenceUsageCost',
      tags: ['Billing'],
      summary: 'Get organization AI inference usage costs',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns a grand total and a list of daily AI inference usage cost records for the organization in the queried time period (maximum 31 days). There is one record per day, provider and model. Each record lists the tokens used, the average price and the cost for each metric, such as input, output, cache read and each cache write duration. All costs are at list price. All days in both the request and the response are evaluated based on the UTC timezone.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdActiveBalances: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/activeBalances',
      tags: ['Billing'],
      summary: 'Get organization active prepaid balances',
      description:
        'DEPRECATED. Use the `/v1/organizations/{organizationId}/creditBalances` endpoint instead. <br /><br /> Returns the active prepaid credit balances for the organization, each with its own balance ID and remaining credits, along with the total remaining credits across all active balances. A balance is active when it has started, has not expired, and has credits remaining. Balances are ordered by expiration date, soonest first, and the returned page is capped at `limit` (default and maximum 100). When `totalCount` exceeds the number of returned balances, page with `limit`/`offset` to retrieve them all. `totalRemainingPrepaidCredits` always covers every active balance, not just the returned page.',
      deprecated: true,
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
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
          result: ActiveBalancesSchema,
        }),
      ),
    ),
  getV1OrganizationsOrganizationIdCreditBalances: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/creditBalances',
      tags: ['Billing'],
      summary: 'Get organization active credit balances',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the active credit balances for the organization, each with its own balance ID, type and remaining credits, along with the total remaining credits across all of them. A balance is active when it has started, has not expired, and has credits remaining. Balances are ordered by expiration date, soonest first. The list is always present and is empty when the organization has no active balances.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipes: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes',
      tags: ['ClickPipes'],
      summary: 'List ClickPipes',
      description:
        'Returns the ClickPipes in the specified service. If neither `limit` nor `cursor` is provided, returns all ClickPipes. In this case, `limit` and `totalCount` both equal the number of ClickPipes, and `nextCursor` is `null`. To paginate results, provide `limit` or `cursor`. Paginated results are sorted by creation date in descending order. Use `limit` to set the page size (default: 50). The server caps `limit` at its maximum page size and may return fewer results. Each response includes `limit`, `totalCount`, and `nextCursor`. To retrieve the next page, pass `nextCursor` as the `cursor` query parameter. Continue until `nextCursor` is `null`.',
      successDescription: 'Successful response',
    })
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
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipes: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes',
      tags: ['ClickPipes'],
      summary: 'Create ClickPipe',
      description: 'Create a new ClickPipe.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContext: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/context',
      tags: ['ClickPipes'],
      summary: 'Get ClickPipes service context',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns service-level ClickPipes capabilities and Beta workload identity context, including the GCP service account to grant access to customer source resources.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}',
      tags: ['ClickPipes'],
      summary: 'Get ClickPipe',
      description: 'Returns the specified ClickPipe.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}',
      tags: ['ClickPipes'],
      summary: 'Delete ClickPipe',
      description: 'Delete the specified ClickPipe.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}',
      tags: ['ClickPipes'],
      summary: 'Update ClickPipe',
      description:
        'Update the specified ClickPipe. Source fields not present in the per-source update schemas are immutable after creation. For Kafka sources, values submitted for immutable fields (type, format, brokers, topics, consumerGroup, offset, schemaRegistry, exactlyOnce, tombstoneMode) are not applied, except schema registry credentials, which are rejected.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}/settings',
      tags: ['ClickPipes'],
      summary: 'Get ClickPipe settings',
      description: 'Returns the advanced settings for the specified ClickPipe.',
      successDescription: 'Successful response',
    })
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
    ),
  putV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings: oc
    .route({
      method: 'PUT',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}/settings',
      tags: ['ClickPipes'],
      summary: 'Update ClickPipe settings',
      description:
        'Update the advanced settings for the specified ClickPipe. Send key-value pairs where values can be strings, numbers, or booleans. Omitted keys keep their current value. `null` is not accepted; to reset a setting, send its default value.',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscovery: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/schemaDiscovery',
      tags: ['ClickPipes'],
      summary: 'Discover ClickPipe source schema',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Infers the schema (field names and ClickHouse data types) of a ClickPipe source without creating a pipe. Supported for Kafka, Kinesis, Pub/Sub, and object storage sources. Object storage inference runs on the destination service, which must be running.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScaling: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}/scaling',
      tags: ['ClickPipes'],
      summary: 'Update ClickPipe scaling',
      description:
        'Change scaling settings for the specified ClickPipe. This endpoint supports Kafka, Kinesis, and object storage pipes (S3, GCS, Azure Blob).\n\n**Note:** For database ClickPipes (PostgreSQL, MySQL, MongoDB, BigQuery), use the [Update CDC ClickPipes scaling](#tag/ClickPipes/operation/clickPipeCdcScalingUpdate) endpoint instead.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdState: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}/state',
      tags: ['ClickPipes'],
      summary: 'Update ClickPipe state',
      description:
        'Start, stop or resync ClickPipe. Stopping a ClickPipe will stop the ingestion process from any state. Starting is allowed for ClickPipes in the "Stopped" state or with a "Failed" state. Resyncing is only for Postgres and MySQL pipes and can be done from any state.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesCdcScaling',
      tags: ['ClickPipes'],
      summary: 'Get CDC ClickPipes scaling',
      description:
        'Get scaling settings for database ClickPipes (PostgreSQL, MySQL, MongoDB, BigQuery).\n\nThe infrastructure is shared between all database ClickPipes in the service, both for initial load and CDC. For billing purposes, 2 CPU cores and 8 GB of RAM [correspond](https://clickhouse.com/docs/cloud/manage/billing/overview#clickpipes-for-postgres-cdc) to one compute unit.\n\n**Note:** For Kafka, Kinesis, and object storage pipes (S3, GCS, Azure Blob), see [Get ClickPipe](#tag/ClickPipes/operation/clickPipeGet).\n\n**This endpoint becomes available once at least one database ClickPipe was provisioned.**',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesCdcScaling',
      tags: ['ClickPipes'],
      summary: 'Update CDC ClickPipes scaling',
      description:
        'Update scaling settings for database ClickPipes (PostgreSQL, MySQL, MongoDB, BigQuery).\n\nThe infrastructure is shared between all database ClickPipes in the service, both for initial load and CDC. Scaling settings may take a few minutes to fully propagate.\n\nFor billing purposes, 2 CPU cores and 8 GB of RAM [correspond](https://clickhouse.com/docs/cloud/manage/billing/overview#clickpipes-for-postgres-cdc) to one compute unit. If your organization tier changes, database ClickPipes will be [rescaled](https://clickhouse.com/docs/cloud/manage/billing/overview#compute) appropriately.\n\n**Note:** For Kafka, Kinesis, and object storage pipes (S3, GCS, Azure Blob), see [Get ClickPipe](#tag/ClickPipes/operation/clickPipeGet).\n\n**This endpoint becomes available once at least one database ClickPipe was provisioned.**',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards',
      tags: ['ClickStack'],
      summary: 'ClickStack: List Dashboards',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a list of all dashboards for the authenticated team',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards',
      tags: ['ClickStack'],
      summary: 'ClickStack: Create Dashboard',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new dashboard',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards/{clickStackDashboardId}',
      tags: ['ClickStack'],
      summary: 'ClickStack: Get Dashboard',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific dashboard by ID',
      successDescription: 'Successful response',
    })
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
    ),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId: oc
    .route({
      method: 'PUT',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards/{clickStackDashboardId}',
      tags: ['ClickStack'],
      summary: 'ClickStack: Update Dashboard',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates an existing dashboard.  **Concurrency:** This endpoint does not support optimistic concurrency control. Concurrent PUT requests for the same dashboard may silently overwrite each other, which can leave orphan tile-to-container references on layout-shape edits. Clients should serialize edits to a given dashboard.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards/{clickStackDashboardId}',
      tags: ['ClickStack'],
      summary: 'ClickStack: Delete Dashboard',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a dashboard',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidate: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards/validate',
      tags: ['ClickStack'],
      summary: 'ClickStack: Validate Dashboard',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Validates a dashboard body against the same schema and tile rules used by POST /api/v2/dashboards. The dashboard is **never persisted**. Use this endpoint at plan time (e.g. from a Terraform provider) to check that a dashboard configuration is valid before applying it.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts',
      tags: ['ClickStack'],
      summary: 'ClickStack: List Alerts',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves alerts for the authenticated team (paginated). Results are capped at `limit` (default and maximum 1000). When `totalCount` exceeds the number of returned items, page with `limit`/`offset` to retrieve them all. Optional filters narrow the result set, and `totalCount` counts only the matching alerts.',
      successDescription: 'Successful response',
    })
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
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '1000',
            ),
            v.metadata({ default: 1000 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(32))),
            v.maxLength(50),
          ),
        ),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(512))),
        source: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['saved_search', 'tile', 'inline'])),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING'])),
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
          result: v.array(ClickStackAlertResponseSchema),
        }),
      ),
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts',
      tags: ['ClickStack'],
      summary: 'ClickStack: Create Alert',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new alert',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSources: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources',
      tags: ['ClickStack'],
      summary: 'ClickStack: List Sources',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a list of all sources for the authenticated team',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackSources: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources',
      tags: ['ClickStack'],
      summary: 'ClickStack: Create Source',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new source.  The request body is a source object without the `id` field. If an `id` is sent anyway it is silently ignored (stripped before validation — the request is never rejected because of it). Granularity fields (`materializedViews[].minGranularity` and `metadataMaterializedViews.granularity`) accept the same short format the API returns (e.g. `5m`, `15s`, `1h`, `1d`).',
      successDescription: 'Successful response',
    })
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
          result: ClickStackSourceSchema,
        }),
      ),
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources/{clickStackSourceId}',
      tags: ['ClickStack'],
      summary: 'ClickStack: Get Source',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific source by ID',
      successDescription: 'Successful response',
    })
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
    ),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId: oc
    .route({
      method: 'PUT',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources/{clickStackSourceId}',
      tags: ['ClickStack'],
      summary: 'ClickStack: Update Source',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates an existing source. The full source object must be provided; this is a replace, not a patch.  The request body is a source object without the `id` field. If an `id` is sent anyway it is silently ignored (stripped before validation — never a 400); the path parameter alone identifies the source. Granularity fields (`materializedViews[].minGranularity` and `metadataMaterializedViews.granularity`) accept the same short format the API returns (e.g. `5m`, `15s`, `1h`, `1d`).',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources/{clickStackSourceId}',
      tags: ['ClickStack'],
      summary: 'ClickStack: Delete Source',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a source',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}',
      tags: ['ClickStack'],
      summary: 'ClickStack: Get Alert',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific alert by ID',
      successDescription: 'Successful response',
    })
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
    ),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: oc
    .route({
      method: 'PUT',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}',
      tags: ['ClickStack'],
      summary: 'ClickStack: Update Alert',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates an existing alert',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}',
      tags: ['ClickStack'],
      summary: 'ClickStack: Delete Alert',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes an alert',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}/silenced',
      tags: ['ClickStack'],
      summary: 'ClickStack: Silence Alert',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Silences an alert until the given time. Notifications are suppressed while the alert is silenced.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}/silenced',
      tags: ['ClickStack'],
      summary: 'ClickStack: Unsilence Alert',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Clears the silence on an alert so notifications resume',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks',
      tags: ['ClickStack'],
      summary: 'ClickStack: List Webhooks',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves webhooks for the authenticated team (paginated). Results are capped at `limit` (default and maximum 1000). When `totalCount` exceeds the number of returned items, page with `limit`/`offset` to retrieve them all.',
      successDescription: 'Successful response',
    })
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
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '1000',
            ),
            v.metadata({ default: 1000 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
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
          result: v.array(ClickStackWebhookSchema),
        }),
      ),
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks',
      tags: ['ClickStack'],
      summary: 'ClickStack: Create Webhook',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new webhook for the authenticated team.',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidate: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks/validate',
      tags: ['ClickStack'],
      summary: 'ClickStack: Validate Webhook',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Validates a webhook body against the same schema, URL rules, and body template check used by POST /api/v2/webhooks. The webhook is **never persisted**. Use this endpoint at plan time (e.g. from a Terraform provider) to check that a webhook configuration is valid before applying it. Name uniqueness is not checked.',
      successDescription: 'Successful response',
    })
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
    ),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId: oc
    .route({
      method: 'PUT',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks/{clickStackWebhookId}',
      tags: ['ClickStack'],
      summary: 'ClickStack: Update Webhook',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Replaces an existing webhook. Readable optional fields (`description`, `body`) are a full replace: omitting them clears them. The write-only fields `headers` and `queryParams` are never returned on read, so omitting them preserves the stored values; send an explicit empty object (`{}`) to clear them. Exception: if the destination (`url` or `service`) changes, omitted `headers`/ `queryParams` are cleared rather than preserved so stored secrets are never forwarded to a new destination.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/webhooks/{clickStackWebhookId}',
      tags: ['ClickStack'],
      summary: 'ClickStack: Delete Webhook',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a webhook. Blocked with a 409 while any alert still references it — reassign or remove those alerts first — so deletion never leaves an alert pointing at a missing webhook (which would silently drop notifications). Mirrors the internal webhook delete guard.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles',
      tags: ['ClickStack'],
      summary: 'ClickStack: List Roles',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves all roles for the authenticated team, including predefined roles.',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles',
      tags: ['ClickStack'],
      summary: 'ClickStack: Create Role',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new custom role for the team.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles/{clickStackRoleId}',
      tags: ['ClickStack'],
      summary: 'ClickStack: Get Role',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific role by ID.',
      successDescription: 'Successful response',
    })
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
    ),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: oc
    .route({
      method: 'PUT',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles/{clickStackRoleId}',
      tags: ['ClickStack'],
      summary: 'ClickStack: Update Role',
      description:
        "**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates a custom role's permissions, name, and description. Predefined roles cannot be modified.",
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles/{clickStackRoleId}',
      tags: ['ClickStack'],
      summary: 'ClickStack: Delete Role',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a custom role. Predefined roles, the team default user role, and roles assigned to users cannot be deleted.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches',
      tags: ['ClickStack'],
      summary: 'ClickStack: List Saved Searches',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves saved searches for the authenticated team (paginated). Results are capped at `limit` (default and maximum 1000). When `totalCount` exceeds the number of returned items, page with `limit`/`offset` to retrieve them all.',
      successDescription: 'Successful response',
    })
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
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '1000',
            ),
            v.metadata({ default: 1000 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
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
          result: v.array(ClickStackSavedSearchSchema),
        }),
      ),
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches',
      tags: ['ClickStack'],
      summary: 'ClickStack: Create Saved Search',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new saved search.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    oc
      .route({
        method: 'GET',
        path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches/{clickStackSavedSearchId}',
        tags: ['ClickStack'],
        summary: 'ClickStack: Get Saved Search',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific saved search by ID.',
        successDescription: 'Successful response',
      })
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
      ),
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    oc
      .route({
        method: 'PUT',
        path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches/{clickStackSavedSearchId}',
        tags: ['ClickStack'],
        summary: 'ClickStack: Update Saved Search',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Updates an existing saved search. This is a full replace: send the full object. Every optional field (`select`, `where`, `whereLanguage`, `orderBy`, `tags`, `filters`) is always written and falls back to its default when omitted, so omitting a field resets it rather than preserving the stored value.',
        successDescription: 'Successful response',
      })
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
      ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId:
    oc
      .route({
        method: 'DELETE',
        path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/saved-searches/{clickStackSavedSearchId}',
        tags: ['ClickStack'],
        summary: 'ClickStack: Delete Saved Search',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Deletes a saved search and any alerts attached to it.',
        successDescription: 'Successful response',
      })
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
      ),
  getV1OrganizationsOrganizationIdPostgres: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/postgres',
      tags: ['Postgres'],
      summary: 'List of organization Postgres services',
      description: 'Returns a list of all Postgres services in the organization.',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdPostgres: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/postgres',
      tags: ['Postgres'],
      summary: 'Create new Postgres service',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Creates a new Postgres service in the organization and returns it. The service is started asynchronously.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdPostgresPrometheus: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/postgres/prometheus',
      tags: ['Prometheus'],
      summary: 'Get organization PostgreSQL metrics',
      description:
        'Returns Prometheus metrics for all PostgreSQL services in an organization. Maximum 100 services supported.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        organizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV1OrganizationsOrganizationIdPostgresPostgresId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}',
      tags: ['Postgres'],
      summary: 'Get PostgreSQL service details',
      description: 'Returns a Postgres service that belongs to the organization',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdPostgresPostgresId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}',
      tags: ['Postgres'],
      summary: 'Delete a PostgreSQL service',
      description:
        'Deletes a Postgres service that belongs to the organization. Returns 409 if deletion protection is enabled for the service.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdPostgresPostgresId: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}',
      tags: ['Postgres'],
      summary: 'Update a PostgreSQL service',
      description:
        'Update a Postgres service that belongs to the organization. **WARNING:** Changing the name also updates the host name and certificates for the service.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificates: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/caCertificates',
      tags: ['Postgres'],
      summary: 'Get Postgres CA certs',
      description: 'Download CA certificates for a PostgreSQL service',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdPostgresPostgresIdRestoredService: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/restoredService',
      tags: ['Postgres'],
      summary: 'Restore a Postgres service',
      description:
        'Restore a Postgres database from continuous backup, optionally at a specific point in time.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdPassword: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/password',
      tags: ['Postgres'],
      summary: 'Update Postgres superuser password',
      description: "Sets a new password for a Postgres service's superuser account.",
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdState: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/state',
      tags: ['Postgres'],
      summary: 'Update Postgres service state',
      description:
        'Initiate a process for a Postgres service:\n* restart: Initiates a service restart\n* promote: Promotes a read replica to primary\n* switchover: Switch a primary over to a standby. If there is no standby, replace the primary with a newly provisioned server and switch over to it.\n',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdPostgresPostgresIdReadReplica: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/readReplica',
      tags: ['Postgres'],
      summary: 'Create a read replica for a Postgres service',
      description: 'Initiate the process to create a new read replica for a Postgres service.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdPostgresPostgresIdConfig: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/config',
      tags: ['Postgres'],
      summary: 'Get PostgreSQL service configuration',
      description:
        'Returns the configuration data for a Postgres service and its PgBouncer service.',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdPostgresPostgresIdConfig: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/config',
      tags: ['Postgres'],
      summary: 'Replace Postgres service configuration',
      description: 'Replace the existing Postgres service and pgBouncer configuration.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdConfig: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/config',
      tags: ['Postgres'],
      summary: 'Update Postgres service configuration',
      description: 'Update the existing Postgres service and pgBouncer configuration.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheus: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/prometheus',
      tags: ['Prometheus'],
      summary: 'Get PostgreSQL service metrics',
      description: 'Returns Prometheus metrics for a PostgreSQL service.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdPostgresPostgresIdMetrics: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/metrics',
      tags: ['Postgres'],
      summary: 'Get Postgres time-series metrics',
      description:
        'Returns bucketed time-series metrics for a PostgreSQL service over the requested window (CPU, memory, disk, network, connections, cache hit ratio, throughput, transactions, wait events, lock waits, and more). Use this to chart or analyze how a service behaved over time.',
      successDescription: 'Successful response',
    })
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
        bucket_size_seconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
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
          result: PostgresMetricsSchema,
        }),
      ),
    ),
  getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
      tags: ['Postgres'],
      summary: 'Get the PostgreSQL private endpoint',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the AWS private endpoint service of a Postgres service, or 404 if it has not been created. Private endpoints are available only for AWS Postgres services, and only for organizations with the feature enabled.',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
      tags: ['Postgres'],
      summary: 'Create the PostgreSQL private endpoint',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Creates the AWS private endpoint service of a Postgres service. Creation takes about 5 to 10 minutes: `state` is `creating` until the service is `available`. A VPC endpoint can connect only after its ID is approved with the update endpoint. Returns 409 if the service already has a private endpoint. Private endpoints are available only for AWS Postgres services, and only for organizations with the feature enabled. Available on the Scale and Enterprise plans; Basic organizations get a 403.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
      tags: ['Postgres'],
      summary: 'Delete the PostgreSQL private endpoint',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Deletes the AWS private endpoint service of a Postgres service. Connections through approved VPC endpoints stop working. Private endpoints are available only for AWS Postgres services, and only for organizations with the feature enabled.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
      tags: ['Postgres'],
      summary: 'Update the PostgreSQL private endpoint',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Approves VPC endpoints by ID and sets the supported regions. At least one of `allowedVpcEndpoints` and `supportedRegions` is required, and each one provided replaces the existing list in full, so include every entry to keep. Private endpoints are available only for AWS Postgres services, and only for organizations with the feature enabled. Available on the Scale and Enterprise plans; Basic organizations get a 403.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdPostgresPostgresIdBackups: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/backups',
      tags: ['Postgres'],
      summary: 'List of Postgres service backups',
      description:
        "Returns a list of the base backups retained for a Postgres service, ordered by last modified date, newest first. Results are capped at `limit` (default and maximum 100) per page. Every response carries `limit`, `totalCount` and `nextCursor`; pass `nextCursor` as the `cursor` query parameter to fetch the next page, repeating until it is null. A Postgres service is recovered to a point in time rather than to a single backup, so restore it with the restore endpoint and a timestamp between the service's `earliestRestoreTime` and now, rather than with a backup key from this list.",
      successDescription: 'Successful response',
    })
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
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
    ),
  getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatterns: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/slowQueryPatterns',
      tags: ['Postgres'],
      summary: 'List Postgres slow query patterns',
      description:
        'Returns aggregate metrics for the slowest query patterns observed on a Postgres service during the given time window. Use this to discover which queries dominate total execution time, CPU, I/O, or WAL generation.',
      successDescription: 'Successful response',
    })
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
          v.optional(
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
        ),
        sort_order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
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
          result: v.array(PostgresSlowQueryPatternSchema),
        }),
      ),
    ),
  getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/slowQueryPatterns/{queryId}',
      tags: ['Postgres'],
      summary: 'Get a Postgres slow query pattern with recent executions',
      description:
        'Returns aggregate metrics for a single slow query pattern together with its most recent individual executions.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueries: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/blockingQueries',
      tags: ['Postgres'],
      summary: 'List Postgres blocking queries',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns which queries waited on locks held by other queries on a Postgres service during the given time window. Each item groups one waiting query with one direct blocker, most-sampled first. Groups come only from periods when blocking query collection was on for the service; turn it on in the console. Results are paginated with `limit`/`offset` and include `totalCount`. The time range must not exceed 31 days, and `to_date` must be after `from_date`.',
      successDescription: 'Successful response',
    })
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
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(2000),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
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
          result: v.array(PostgresBlockingQuerySchema),
        }),
      ),
    ),
  getV1OrganizationsOrganizationIdPostgresPostgresIdLogs: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/postgres/{postgresId}/logs',
      tags: ['Postgres'],
      summary: 'List Postgres server logs',
      description:
        'Returns PostgreSQL server log entries for a Postgres service within the given time window, most recent first by default (override with `sort_order`). Results are paginated with `limit`/`offset`; advance `offset` until a page returns fewer than `limit` entries to read the full window. The time range must not exceed 30 days, and `to_date` must be after `from_date`.',
      successDescription: 'Successful response',
    })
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
        sort_order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(2000),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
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
          result: v.array(PostgresLogEntrySchema),
        }),
      ),
    ),
  getV1OrganizationsOrganizationIdPrivateEndpointConfig: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/privateEndpointConfig',
      tags: ['Organization'],
      summary:
        'Get private endpoint configuration for region within cloud provider for an organization',
      description:
        'Deprecated. Please follow [documentation](https://clickhouse.com/docs/manage/security/aws-privatelink#add-endpoint-id-to-services-allow-list) for the updated process.',
      deprecated: true,
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdByocInfrastructure: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/byocInfrastructure',
      tags: ['Organization'],
      summary: 'Create BYOC Infrastructure',
      description:
        'Create a new BYOC Infrastructure in the organization. Returns the configuration of the newly created infrastructure',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdByocInfrastructureValidate: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/byocInfrastructure/validate',
      tags: ['Organization'],
      summary: 'Validate BYOC infrastructure prerequisites',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Preflight-validates that a cloud account is ready for BYOC infrastructure creation: simulates the cloud permissions ClickHouse needs (and, for BYO-VPC, checks the provided network resources) without creating anything. Takes the same parameters as infrastructure creation, so a payload that passes validation will not be rejected by create for the same inputs.',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentToken: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/enrollmentToken',
      tags: ['Organization'],
      summary: 'Create BYOC infrastructure enrollment token',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Restricted access only. Mints a token the connector enrolls the infrastructure with. Every call mints a new token; earlier tokens stay valid until they expire. Answers 409 until ClickHouse has admitted the roles the infrastructure registered, which follows creation within minutes.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}',
      tags: ['Organization'],
      summary: 'Get BYOC infrastructure details',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the full configuration of a BYOC infrastructure, including private link and load balancer state, network layout, and BYO-VPC settings read from the data plane.',
      successDescription: 'Successful response',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}',
      tags: ['Organization'],
      summary: 'Remove a BYOC infrastructure',
      description: 'Removes a BYOC Infrastructure from the organization',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId: oc
    .route({
      method: 'PATCH',
      path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}',
      tags: ['Organization'],
      summary: 'Update BYOC Infrastructure',
      description:
        'Update configuration of the BYOC infrastructure: rename it, toggle private link and load balancers, or replace its tags. The request is validated as a whole before anything is applied. If applying a field then fails in the data plane, client errors name the fields already applied, while internal errors return a generic message; retrying the same request is safe either way and converges the infrastructure to the requested state. Returns the modified infrastructure',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgress: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/progress',
      tags: ['Organization'],
      summary: 'Get BYOC infrastructure provisioning progress',
      description:
        '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the stage-by-stage provisioning progress of a BYOC infrastructure, more granular than the `state` field: overall status plus a tree of provisioning stages down to individual cloud resources.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTags: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/tags',
      tags: ['Organization'],
      summary: 'Get BYOC infrastructure tags',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the additional tags currently applied to the cloud resources of the BYOC infrastructure. Tags are replaced as a whole through the infrastructure update endpoint.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfig: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/privateEndpointConfig',
      tags: ['Organization'],
      summary: 'Get BYOC infrastructure private endpoint configuration',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the private link endpoint service details of a BYOC infrastructure. For BYOC organizations this replaces the deprecated organization-level `privateEndpointConfig` endpoint.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/customerAuthorizedAccess',
      tags: ['Organization'],
      summary: 'Get BYOC infrastructure customer-authorized access',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the customer setting that controls when ClickHouse personnel may access the BYOC infrastructure, together with the data plane verdict at the time of the request.',
      successDescription: 'Successful response',
    })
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
    ),
  patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess:
    oc
      .route({
        method: 'PATCH',
        path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/customerAuthorizedAccess',
        tags: ['Organization'],
        summary: 'Update BYOC infrastructure customer-authorized access',
        description:
          '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Replaces the customer setting that controls when ClickHouse personnel may access the BYOC infrastructure. Allow access with `mode: always`, deny it with `mode: never`, or allow it for a single window with `mode: window`, `startTimestamp` and `durationSeconds`. Returns the stored setting together with the data plane verdict.',
        successDescription: 'Successful response',
      })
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
      ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints',
      tags: ['ClickPipes'],
      summary: 'List reverse private endpoints',
      description: 'Returns a list of reverse private endpoints for the specified service.',
      successDescription: 'Successful response',
    })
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints',
      tags: ['ClickPipes'],
      summary: 'Create reverse private endpoint',
      description: 'Create a new reverse private endpoint.',
      successDescription: 'Successful response',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId:
    oc
      .route({
        method: 'GET',
        path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints/{reversePrivateEndpointId}',
        tags: ['ClickPipes'],
        summary: 'Get reverse private endpoint',
        description: 'Returns the reverse private endpoint with the specified ID.',
        successDescription: 'Successful response',
      })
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
      ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId:
    oc
      .route({
        method: 'DELETE',
        path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints/{reversePrivateEndpointId}',
        tags: ['ClickPipes'],
        summary: 'Delete reverse private endpoint',
        description: 'Delete the reverse private endpoint with the specified ID.',
        successDescription: 'Successful response',
      })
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
      ),
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId:
    oc
      .route({
        method: 'PATCH',
        path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints/{reversePrivateEndpointId}',
        tags: ['ClickPipes'],
        summary: 'Update reverse private endpoint',
        description:
          'Update mutable fields for an existing reverse private endpoint. customPrivateDnsMappings is a full replacement list. Use an empty array to clear mappings.',
        successDescription: 'Successful response',
      })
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
      ),
  getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints',
      tags: ['Query API endpoints'],
      summary: 'List Query API endpoints',
      description: 'Returns all active Query API endpoints for the service.',
      successDescription: 'Successful response.',
    })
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
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(100),
              ),
              '100',
            ),
            v.description(
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            ),
            v.metadata({ default: 100 }),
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints',
      tags: ['Query API endpoints'],
      summary: 'Create a Query API endpoint',
      description: 'Creates a Query API endpoint.',
      successStatus: 201,
      successDescription: 'The Query API endpoint was created.',
    })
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
        parameters: v.optional(
          v.pipe(
            v.optional(v.record(v.string(), v.string()), {}),
            v.description('Default query parameters.'),
          ),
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
        allowedOrigins: v.optional(
          v.pipe(
            v.optional(v.array(v.string()), []),
            v.description('Origins allowed by the endpoint CORS policy.'),
          ),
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints/{endpointId}',
      tags: ['Query API endpoints'],
      summary: 'Get a Query API endpoint',
      description: 'Returns a Query API endpoint.',
      successDescription: 'Successful response.',
    })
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
    ),
  putV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: oc
    .route({
      method: 'PUT',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints/{endpointId}',
      tags: ['Query API endpoints'],
      summary: 'Update a Query API endpoint',
      description: 'Updates a Query API endpoint.',
      successDescription: 'The Query API endpoint was updated.',
    })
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
        parameters: v.optional(
          v.pipe(
            v.optional(v.record(v.string(), v.string()), {}),
            v.description('Default query parameters.'),
          ),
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
        allowedOrigins: v.optional(
          v.pipe(
            v.optional(v.array(v.string()), []),
            v.description('Origins allowed by the endpoint CORS policy.'),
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
        result: PublicQueryApiEndpointSchema,
      }),
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints/{endpointId}',
      tags: ['Query API endpoints'],
      summary: 'Delete a Query API endpoint',
      description: 'Deletes a Query API endpoint.',
      successDescription: 'The Query API endpoint was deleted.',
    })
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdSavedQueries: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries',
      tags: ['Saved queries'],
      summary: 'List saved queries',
      description: 'Returns saved queries for the service.',
      successDescription: 'Successful response.',
    })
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
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(100),
              ),
              '100',
            ),
            v.description(
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            ),
            v.metadata({ default: 100 }),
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
    ),
  postV1OrganizationsOrganizationIdServicesServiceIdSavedQueries: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries',
      tags: ['Saved queries'],
      summary: 'Create a saved query',
      description: 'Creates a saved query.',
      successStatus: 201,
      successDescription: 'The saved query was created.',
    })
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
        parameters: v.optional(
          v.pipe(
            v.optional(v.record(v.string(), v.string()), {}),
            v.description('Default query parameters.'),
          ),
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
    ),
  getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries/{queryId}',
      tags: ['Saved queries'],
      summary: 'Get a saved query',
      description: 'Returns a saved query.',
      successDescription: 'Successful response.',
    })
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
    ),
  putV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: oc
    .route({
      method: 'PUT',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries/{queryId}',
      tags: ['Saved queries'],
      summary: 'Update a saved query',
      description: 'Updates a saved query.',
      successDescription: 'The saved query was updated.',
    })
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
        parameters: v.optional(
          v.pipe(
            v.optional(v.record(v.string(), v.string()), {}),
            v.description('Default query parameters.'),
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
        result: PublicSavedQuerySchema,
      }),
    ),
  deleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries/{queryId}',
      tags: ['Saved queries'],
      summary: 'Delete a saved query',
      description: 'Deletes a saved query.',
      successDescription: 'The saved query was deleted.',
    })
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
    ),
  postV1OrganizationsOrganizationIdUdfUploadsUrl: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/udfUploads/url',
      tags: ['UDF'],
      summary: 'Create UDF upload URL',
      description:
        'Creates an org-scoped presigned application/zip upload URL. Callers must use an upload ID for only one create or version attempt and request a new upload URL when retrying.',
      successStatus: 201,
      successDescription: 'Upload URL created.',
    })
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
    ),
  getV1OrganizationsOrganizationIdUdfs: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/udfs',
      tags: ['UDF'],
      summary: 'List UDFs',
      description: 'Returns the latest version of each UDF in the organization.',
      successDescription: 'Successful response.',
    })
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
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(100),
              ),
              '100',
            ),
            v.description(
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            ),
            v.metadata({ default: 100 }),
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
    ),
  postV1OrganizationsOrganizationIdUdfs: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/udfs',
      tags: ['UDF'],
      summary: 'Create UDF',
      description:
        'Creates a new UDF. See [User-defined functions in Cloud](https://clickhouse.com/docs/products/cloud/features/sql-console-features/user-defined-functions).',
      successStatus: 201,
      successDescription: 'UDF created and building.',
    })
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
        result: UdfSchema,
      }),
    ),
  getV1OrganizationsOrganizationIdUdfsFunctionName: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/udfs/{functionName}',
      tags: ['UDF'],
      summary: 'Get UDF',
      description: 'Returns the latest version of a UDF.',
      successDescription: 'Successful response.',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdUdfsFunctionName: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/udfs/{functionName}',
      tags: ['UDF'],
      summary: 'Delete UDF',
      description:
        'Deletes every version of a UDF and detaches it from all services. Removal from services completes asynchronously.',
      successDescription: 'UDF deleted.',
    })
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
    ),
  getV1OrganizationsOrganizationIdUdfsFunctionNameAttachments: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/udfs/{functionName}/attachments',
      tags: ['UDF'],
      summary: 'List UDF attachments',
      description:
        'Returns the current service attachments for a UDF, with at most one attachment per service.',
      successDescription: 'Successful response.',
    })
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
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(100),
              ),
              '100',
            ),
            v.description(
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            ),
            v.metadata({ default: 100 }),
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
    ),
  getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/udfs/{functionName}/attachments/{serviceId}',
      tags: ['UDF'],
      summary: 'Get UDF attachment',
      description: 'Returns the current attachment of a UDF to one service.',
      successDescription: 'Successful response.',
    })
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
    ),
  putV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: oc
    .route({
      method: 'PUT',
      path: '/v1/organizations/{organizationId}/udfs/{functionName}/attachments/{serviceId}',
      tags: ['UDF'],
      summary: 'Attach UDF to service',
      description:
        'Attaches one UDF version to a service, replacing the current version when necessary. When version is omitted, the latest ready version is attached.',
      successDescription: 'Current attachment state.',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/udfs/{functionName}/attachments/{serviceId}',
      tags: ['UDF'],
      summary: 'Detach UDF from service',
      description: 'Detaches a UDF from a service.',
      successDescription: 'UDF detached.',
    })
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
    ),
  getV1OrganizationsOrganizationIdUdfsFunctionNameVersions: oc
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/udfs/{functionName}/versions',
      tags: ['UDF'],
      summary: 'List UDF versions',
      description: 'Returns all versions of a UDF.',
      successDescription: 'Successful response.',
    })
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
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(100),
              ),
              '100',
            ),
            v.description(
              'Maximum number of records to return per page. Defaults to 100. Maximum is 100.',
            ),
            v.metadata({ default: 100 }),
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
    ),
  postV1OrganizationsOrganizationIdUdfsFunctionNameVersions: oc
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/udfs/{functionName}/versions',
      tags: ['UDF'],
      summary: 'Create UDF version',
      description:
        'Consumes a source archive, assigns a version, and starts the UDF build. Optional configuration fields omitted from the request use the defaults documented in the request schema; values are not inherited from the previous version. Retry by requesting a new upload URL and re-uploading.',
      successStatus: 201,
      successDescription: 'UDF version created and building.',
    })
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
    ),
  deleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersion: oc
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/udfs/{functionName}/versions/{version}',
      tags: ['UDF'],
      summary: 'Delete UDF version',
      description: 'Deletes a UDF version. The UDF must not be attached to any services.',
      successDescription: 'UDF version deleted.',
    })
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
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.gtValue(0),
          ),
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
    ),
}

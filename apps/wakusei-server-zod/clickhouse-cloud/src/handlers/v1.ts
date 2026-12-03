import { os } from '@orpc/server'
import * as z from 'zod'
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
} from '../components'

export const getV1Whoami = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Organizations = os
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(250)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}',
    tags: ['Organization'],
    summary: 'Get organization details',
    description:
      'Returns details of a single organization. In order to get the details, the auth key must belong to the organization.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationId = os
  .route({
    method: 'PATCH',
    path: '/v1/organizations/{organizationId}',
    tags: ['Organization'],
    summary: 'Update organization details',
    description: 'Updates organization fields. Requires ADMIN auth key role.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPrometheus = os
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
  .input(z.object({ organizationId: z.uuid(), filtered_metrics: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPrometheusDiscovery = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/prometheus/discovery',
    tags: ['Prometheus'],
    summary: 'Get Prometheus service discovery targets',
    description:
      'Returns one Prometheus scrape target per service in the organization, in the [HTTP service discovery](https://prometheus.io/docs/prometheus/latest/http_sd/) (`http_sd`) format. Only services the API key is authorized to view are included; services that are being deleted or have been deleted are omitted.\n\nPoint an [`http_sd_configs`](https://prometheus.io/docs/prometheus/latest/configuration/configuration/#http_sd_config) job at this endpoint to discover and scrape all services in the organization automatically. Prometheus refreshes the target list on every discovery poll, so newly created and deleted services are picked up without configuration changes.\n\nFilter targets in `relabel_configs` by `__meta_clickhouse_region`, `__meta_clickhouse_provider` or `__meta_clickhouse_tag_<key>`. Invalid label name characters in tag keys become `_`. `__meta_clickhouse_tagpresent_<key>` is `true` for every tag, including tags without a value.\n\nDiscovered targets scrape with `filtered_metrics=true` by default; pass `?filtered_metrics=false` to this endpoint to discover unfiltered targets. See the [Prometheus integration guide](https://clickhouse.com/docs/integrations/prometheus) for more on the exported metrics.',
    successDescription: 'Successful response',
  })
  .input(z.object({ organizationId: z.uuid(), filtered_metrics: z.string().exactOptional() }))
  .output(z.array(PrometheusDiscoveryTargetGroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdRoles = os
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
    z.object({
      organizationId: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(250)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdRoles = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdRolesRoleId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/roles/{roleId}',
    tags: ['Role Management'],
    summary: 'Get role details',
    description: 'Returns details for a specific role.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdRolesRoleId = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/roles/{roleId}',
    tags: ['Role Management'],
    summary: 'Delete a role',
    description:
      'Deletes an existing custom role. System roles cannot be deleted. This operation will remove the role and all its associated policies.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdRolesRoleId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdQuotas = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/quotas',
    tags: ['Organization'],
    summary: 'Get organization quotas',
    description:
      '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the resource quotas enforced for the organization together with their current usage where available. Quotas that do not apply to the organization are omitted. Quota values reflect the limits currently enforced, so they can be polled to detect changes, for example after a billing status change. The response contains one entry per quota code; quotas enforced per resource may additionally appear under resource-scoped endpoints in the future.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdQuotasQuotaCode = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/quotas/{quotaCode}',
    tags: ['Organization'],
    summary: 'Get organization quota details',
    description:
      '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns a single organization quota identified by its quota code. Responds with a not found error when the quota code is unknown or the quota does not apply to the organization.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServiceProfiles = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPreviews = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/previews',
    tags: ['Organization'],
    summary: 'Get list of organization preview features',
    description:
      '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the preview features offered to the organization, with whether each one is on and whether the caller can switch it.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdPreviewsPreviewId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServices = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services',
    tags: ['Service'],
    summary: 'List of organization services',
    description: 'Returns a list of all services in the organization.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      organizationId: z.uuid(),
      filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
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
      result: z.array(ServiceSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServices = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}',
    tags: ['Service'],
    summary: 'Get service details',
    description: 'Returns a service that belongs to the organization',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceId = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/services/{serviceId}',
    tags: ['Service'],
    summary: 'Delete service',
    description:
      'Deletes the service. The service must be in stopped state and is deleted asynchronously after this method call. Returns 409 if deletion protection is enabled for the service.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceId = os
  .route({
    method: 'PATCH',
    path: '/v1/organizations/{organizationId}/services/{serviceId}',
    tags: ['Service'],
    summary: 'Update service basic details',
    description: 'Updates basic service details like service name or IP access list.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfig = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/privateEndpointConfig',
    tags: ['Service'],
    summary: 'Get private endpoint configuration',
    description: 'Information required to set up a private endpoint',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/serviceQueryEndpoint',
    tags: ['Service'],
    summary: 'Get the service query endpoint for a given instance',
    description:
      'Get the configuration for the service query endpoint that allows executing queries via API.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint = os
  .route({
    method: 'POST',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/serviceQueryEndpoint',
    tags: ['Service'],
    summary: 'Upsert the service query endpoint for a given instance',
    description: 'Create the service query endpoint that allows executing queries via API.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpoint = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/serviceQueryEndpoint',
    tags: ['Service'],
    summary: 'Delete the service query endpoint for a given instance',
    description: 'Removes the service query endpoint.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceIdState = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceIdScaling = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceIdReplicaScaling = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceIdPassword = os
  .route({
    method: 'PATCH',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/password',
    tags: ['Service'],
    summary: 'Update service password',
    description: 'Sets a new password for the service',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpoint = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdPrometheus = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/prometheus',
    tags: ['Prometheus'],
    summary: 'Get service metrics',
    description: 'Returns prometheus metrics for a service.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      filtered_metrics: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/scalingSchedule',
    tags: ['Service'],
    summary: 'Get service autoscaling schedule',
    description:
      'Returns the autoscaling schedule for a service. Returns 404 if no schedule has been configured or if the schedule was cleared. Requires the scheduled autoscaling feature to be enabled for the organization. On a Gen 2 (v2-default) service, no entry has a memory range, a replica range or idling on; fields an entry leaves to the base config are omitted.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdScalingSchedule = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/scalingSchedule',
    tags: ['Service'],
    summary: 'Delete service scheduled scaling',
    description:
      'Deletes the autoscaling schedule for a service. If a schedule entry is currently active, the base scaling config is restored to the instance before the schedule is removed. Returns 404 if no schedule exists. Requires the scheduled autoscaling feature to be enabled for the organization.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/upgradeWindow',
    tags: ['Service'],
    summary: 'Get service upgrade window',
    description:
      'Returns the configured upgrade window for a service.\n\nErrors:\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:view` on the service.\n- 404: service does not exist, is not visible to the caller, or no upgrade window has been configured.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindow = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/upgradeWindow',
    tags: ['Service'],
    summary: 'Delete service upgrade window',
    description:
      'Deletes the upgrade window for a service, restoring the default scheduling behaviour. The upgrade window can only be deleted on primary services. Deletion succeeds even if the organization has lost the scheduled upgrades entitlement, so a window can be cleared after entitlement loss.\n\nErrors:\n- 400: the service is a secondary service.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service.\n- 404: service does not exist, is not visible to the caller, or no upgrade window is configured.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdJwtProviders = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders',
    tags: ['Service'],
    summary: 'List service JWT providers',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the JWT authentication providers configured on the service. A service has at most 5 providers.\n\nErrors:\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist or is not visible to the caller.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdJwtProviders = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders/{jwtProviderName}',
    tags: ['Service'],
    summary: 'Get service JWT provider',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns a single JWT authentication provider of the service.\n\nErrors:\n- 400: invalid provider name.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist, is not visible to the caller, or has no provider with this name.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderName = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/jwtProviders/{jwtProviderName}',
    tags: ['Service'],
    summary: 'Delete service JWT provider',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Removes a JWT authentication provider from the service. Tokens issued by the provider are no longer accepted.\n\nErrors:\n- 400: invalid provider name.\n- 401: missing, invalid, or disabled API key.\n- 403: caller lacks `control-plane:service:manage` on the service, or the organization does not have the JWT authentication providers feature (Enterprise tier).\n- 404: service does not exist, is not visible to the caller, or has no provider with this name.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings',
    tags: ['Service'],
    summary: 'List ClickHouse settings',
    description:
      '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the configured ClickHouse settings for the service. Only settings that have been explicitly set are included.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettings = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchema = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/schema',
    tags: ['Service'],
    summary: 'Get ClickHouse settings schema',
    description:
      '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the schema of all configurable ClickHouse settings, including types, valid values, descriptions, and warnings.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/{settingName}',
    tags: ['Service'],
    summary: 'Get ClickHouse setting',
    description:
      '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the current value of a ClickHouse setting for the service. Use the [schema endpoint](#tag/Service/operation/serviceClickhouseSettingsSchemaGet) to discover which settings are configurable.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingName = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/{settingName}',
    tags: ['Service'],
    summary: 'Reset ClickHouse setting to default',
    description:
      "**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Removes a previously-configured ClickHouse setting, reverting its effective value to the platform default. The reset is applied before this endpoint responds, so the response `warnings` describe what happens next and cannot prevent it. To find out beforehand, check the setting's `warning` field in the [schema endpoint](#tag/Service/operation/serviceClickhouseSettingsSchemaGet) (`GET /v1/organizations/{organizationId}/services/{serviceId}/clickhouseSettings/schema`, one entry per setting in `settings`). It says whether changing or resetting the setting triggers a ClickHouse server rollout restart (e.g. `compatibility`, `keep_alive_timeout`, `mark_cache_ram_ratio`) or takes effect after a short delay. When the setting was configured, the response `warnings` repeat that same message. Deleting a setting that was never configured is a no-op (200 OK) and returns no warnings.",
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackups = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/backups',
    tags: ['Backup'],
    summary: 'List of service backups',
    description:
      'Returns a list of all backups for the service. The most recent backups comes first in the list.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/backups/{backupId}',
    tags: ['Backup'],
    summary: 'Get backup details',
    description: 'Returns a single backup info.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshots = os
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
    z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(250)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/snapshots/{snapshotId}',
    tags: ['Snapshot'],
    summary: 'Get snapshot details',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns a single snapshot info.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/backupConfiguration',
    tags: ['Backup'],
    summary: 'Get service backup configuration',
    description: 'Returns the service backup configuration.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceIdBackupConfiguration = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/snapshotConfiguration',
    tags: ['Snapshot'],
    summary: 'Get service snapshot configuration',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the service snapshot configuration.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfiguration = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/replicaAwareRouting',
    tags: ['Service'],
    summary: 'Get replica aware routing',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns whether replica aware routing (sticky routing) is enabled for HTTP and native connections on the service.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRouting = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdBackupBucket = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
    tags: ['Backup'],
    summary: 'Get service backup bucket',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the service backup bucket.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdBackupBucket = os
  .route({
    method: 'POST',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
    tags: ['Backup'],
    summary: 'Create service backup bucket',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Create service backup bucket. Requires ADMIN auth key role.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucket = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
    tags: ['Backup'],
    summary: 'Delete service backup bucket',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Delete service backup bucket. Requires ADMIN auth key role.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceIdBackupBucket = os
  .route({
    method: 'PATCH',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/backupBucket',
    tags: ['Backup'],
    summary: 'Update service backup bucket',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Update service backup bucket. Requires ADMIN auth key role. The secrets of the specified bucket provider are always required',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdKeys = os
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
    z.object({
      organizationId: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(250)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdKeys = os
  .route({
    method: 'POST',
    path: '/v1/organizations/{organizationId}/keys',
    tags: ['API keys'],
    summary: 'Create key',
    description: 'Creates new API key.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdKeysKeyId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/keys/{keyId}',
    tags: ['API keys'],
    summary: 'Get key details',
    description: 'Returns a single key details.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/keys/{keyId}',
    tags: ['API keys'],
    summary: 'Delete key',
    description:
      'Deletes API key. Only a key not used to authenticate the active request can be deleted.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdKeysKeyId = os
  .route({
    method: 'PATCH',
    path: '/v1/organizations/{organizationId}/keys/{keyId}',
    tags: ['API keys'],
    summary: 'Update key',
    description: 'Updates API key properties.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdMembers = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/members',
    tags: ['User management'],
    summary: 'List organization members',
    description: 'Returns a list of all members in the organization.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdMembersUserId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/members/{userId}',
    tags: ['User management'],
    summary: 'Get member details',
    description: 'Returns a single organization member details.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdMembersUserId = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/members/{userId}',
    tags: ['User management'],
    summary: 'Remove an organization member',
    description: 'Removes a user from the organization',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdMembersUserId = os
  .route({
    method: 'PATCH',
    path: '/v1/organizations/{organizationId}/members/{userId}',
    tags: ['User management'],
    summary: 'Update organization member',
    description: 'Updates organization member role.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdInvitations = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/invitations',
    tags: ['User management'],
    summary: 'List all invitations',
    description: 'Returns list of all organization invitations.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdInvitations = os
  .route({
    method: 'POST',
    path: '/v1/organizations/{organizationId}/invitations',
    tags: ['User management'],
    summary: 'Create an invitation',
    description: 'Creates organization invitation.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdInvitationsInvitationId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/invitations/{invitationId}',
    tags: ['User management'],
    summary: 'Get invitation details',
    description: 'Returns details for a single organization invitation.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdInvitationsInvitationId = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/invitations/{invitationId}',
    tags: ['User management'],
    summary: 'Delete organization invitation',
    description: 'Deletes a single organization invitation.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdActivities = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/activities',
    tags: ['Organization'],
    summary: 'List of organization activities',
    description: 'Returns a list of all organization activities.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdActivitiesActivityId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/activities/{activityId}',
    tags: ['Organization'],
    summary: 'Organization activity',
    description: 'Returns a single organization activity by ID.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdNotifications = os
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
    z.object({
      organizationId: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(100)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdNotificationTypes = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/notificationTypes',
    tags: ['Notifications'],
    summary: 'List notification types',
    description:
      '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns every notification type the organization is entitled to, each flagged with whether the caller may use it. Types the organization is not entitled to are omitted; types the caller lacks permission to use are returned with `isAvailable` set to false. Every type supports the `ui`, `email` and `slack` channels, so channels are a property of the API rather than of a type. The effective delivery default is a function of type, role and channel, so no per-type default is reported here.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdMembersUserIdNotificationSettings = os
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
    z.object({
      organizationId: z.uuid(),
      userId: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(100)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdMembersUserIdNotificationSettings = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdUsageCost = os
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
    z.object({
      organizationId: z.uuid(),
      from_date: z.iso.date(),
      to_date: z.iso.date(),
      filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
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
      result: UsageCostSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdInferenceUsageCost = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/inferenceUsageCost',
    tags: ['Billing'],
    summary: 'Get organization AI inference usage costs',
    description:
      '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns a grand total and a list of daily AI inference usage cost records for the organization in the queried time period (maximum 31 days). There is one record per day, provider and model. Each record lists the tokens used, the average price and the cost for each metric, such as input, output, cache read and each cache write duration. All costs are at list price. All days in both the request and the response are evaluated based on the UTC timezone.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdActiveBalances = os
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
    z.object({
      organizationId: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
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
      result: ActiveBalancesSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdCreditBalances = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/creditBalances',
    tags: ['Billing'],
    summary: 'Get organization active credit balances',
    description:
      '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the active credit balances for the organization, each with its own balance ID, type and remaining credits, along with the total remaining credits across all of them. A balance is active when it has started, has not expired, and has credits remaining. Balances are ordered by expiration date, soonest first. The list is always present and is empty when the organization has no active balances.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipes = os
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
    z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipes = os
  .route({
    method: 'POST',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes',
    tags: ['ClickPipes'],
    summary: 'Create ClickPipe',
    description: 'Create a new ClickPipe.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContext = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/context',
    tags: ['ClickPipes'],
    summary: 'Get ClickPipes service context',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns service-level ClickPipes capabilities and Beta workload identity context, including the GCP service account to grant access to customer source resources.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}',
    tags: ['ClickPipes'],
    summary: 'Get ClickPipe',
    description: 'Returns the specified ClickPipe.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}',
    tags: ['ClickPipes'],
    summary: 'Delete ClickPipe',
    description: 'Delete the specified ClickPipe.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipes/{clickPipeId}/settings',
    tags: ['ClickPipes'],
    summary: 'Get ClickPipe settings',
    description: 'Returns the advanced settings for the specified ClickPipe.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettings = os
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
          description: 'Kafka Read Committed. Whether Kafka consumers read only committed messages',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscovery = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScaling = os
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
        .meta({ description: 'CPU in millicores for each replica. Use to scale streaming pipes.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdState = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesCdcScaling',
    tags: ['ClickPipes'],
    summary: 'Get CDC ClickPipes scaling',
    description:
      'Get scaling settings for database ClickPipes (PostgreSQL, MySQL, MongoDB, BigQuery).\n\nThe infrastructure is shared between all database ClickPipes in the service, both for initial load and CDC. For billing purposes, 2 CPU cores and 8 GB of RAM [correspond](https://clickhouse.com/docs/cloud/manage/billing/overview#clickpipes-for-postgres-cdc) to one compute unit.\n\n**Note:** For Kafka, Kinesis, and object storage pipes (S3, GCS, Azure Blob), see [Get ClickPipe](#tag/ClickPipes/operation/clickPipeGet).\n\n**This endpoint becomes available once at least one database ClickPipe was provisioned.**',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScaling = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/dashboards',
    tags: ['ClickStack'],
    summary: 'ClickStack: List Dashboards',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a list of all dashboards for the authenticated team',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboards = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardId =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidate = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts = os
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
    z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(1000)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      tag: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(32)).max(50),
        )
        .exactOptional(),
      search: z.string().max(512).exactOptional(),
      source: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['saved_search', 'tile', 'inline'])),
        )
        .exactOptional(),
      state: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['ALERT', 'OK', 'INSUFFICIENT_DATA', 'DISABLED', 'PENDING'])),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlerts = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSources = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources',
    tags: ['ClickStack'],
    summary: 'ClickStack: List Sources',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a list of all sources for the authenticated team',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackSources = os
  .route({
    method: 'POST',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/sources',
    tags: ['ClickStack'],
    summary: 'ClickStack: Create Source',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Creates a new source.  The request body is a source object without the `id` field. If an `id` is sent anyway it is silently ignored (stripped before validation — the request is never rejected because of it). Granularity fields (`materializedViews[].minGranularity` and `metadataMaterializedViews.granularity`) accept the same short format the API returns (e.g. `5m`, `15s`, `1h`, `1d`).',
    successDescription: 'Successful response',
  })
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
      result: ClickStackSourceSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceId =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/alerts/{clickStackAlertId}',
    tags: ['ClickStack'],
    summary: 'ClickStack: Get Alert',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific alert by ID',
    successDescription: 'Successful response',
  })
  .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackAlertId: z.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertId =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilenced =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks = os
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
    z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(1000)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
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
      result: z.array(ClickStackWebhookSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooks = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidate = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookId =
  os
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
      z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackWebhookId: z.string() }),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles',
    tags: ['ClickStack'],
    summary: 'ClickStack: List Roles',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves all roles for the authenticated team, including predefined roles.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackRoles = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickstack/roles/{clickStackRoleId}',
    tags: ['ClickStack'],
    summary: 'ClickStack: Get Role',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> ClickStack: Retrieves a specific role by ID.',
    successDescription: 'Successful response',
  })
  .input(z.object({ organizationId: z.uuid(), serviceId: z.uuid(), clickStackRoleId: z.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleId =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches = os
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
    z.object({
      organizationId: z.uuid(),
      serviceId: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(1000)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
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
      result: z.array(ClickStackSavedSearchSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearches = os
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
          examples: [['{"type":"sql","condition":"ServiceName IN (\'checkout\', \'payments\')"}']],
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchId =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPostgres = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/postgres',
    tags: ['Postgres'],
    summary: 'List of organization Postgres services',
    description: 'Returns a list of all Postgres services in the organization.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdPostgres = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPostgresPrometheus = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/postgres/prometheus',
    tags: ['Prometheus'],
    summary: 'Get organization PostgreSQL metrics',
    description:
      'Returns Prometheus metrics for all PostgreSQL services in an organization. Maximum 100 services supported.',
    successDescription: 'Successful response',
  })
  .input(z.object({ organizationId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPostgresPostgresId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/postgres/{postgresId}',
    tags: ['Postgres'],
    summary: 'Get PostgreSQL service details',
    description: 'Returns a Postgres service that belongs to the organization',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdPostgresPostgresId = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/postgres/{postgresId}',
    tags: ['Postgres'],
    summary: 'Delete a PostgreSQL service',
    description:
      'Deletes a Postgres service that belongs to the organization. Returns 409 if deletion protection is enabled for the service.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdPostgresPostgresId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificates = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/postgres/{postgresId}/caCertificates',
    tags: ['Postgres'],
    summary: 'Get Postgres CA certs',
    description: 'Download CA certificates for a PostgreSQL service',
    successDescription: 'Successful response',
  })
  .input(z.object({ organizationId: z.uuid(), postgresId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdPostgresPostgresIdRestoredService = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdPassword = os
  .route({
    method: 'PATCH',
    path: '/v1/organizations/{organizationId}/postgres/{postgresId}/password',
    tags: ['Postgres'],
    summary: 'Update Postgres superuser password',
    description: "Sets a new password for a Postgres service's superuser account.",
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdState = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdPostgresPostgresIdReadReplica = os
  .route({
    method: 'POST',
    path: '/v1/organizations/{organizationId}/postgres/{postgresId}/readReplica',
    tags: ['Postgres'],
    summary: 'Create a read replica for a Postgres service',
    description: 'Initiate the process to create a new read replica for a Postgres service.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdConfig = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/postgres/{postgresId}/config',
    tags: ['Postgres'],
    summary: 'Get PostgreSQL service configuration',
    description: 'Returns the configuration data for a Postgres service and its PgBouncer service.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdPostgresPostgresIdConfig = os
  .route({
    method: 'POST',
    path: '/v1/organizations/{organizationId}/postgres/{postgresId}/config',
    tags: ['Postgres'],
    summary: 'Replace Postgres service configuration',
    description: 'Replace the existing Postgres service and pgBouncer configuration.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdConfig = os
  .route({
    method: 'PATCH',
    path: '/v1/organizations/{organizationId}/postgres/{postgresId}/config',
    tags: ['Postgres'],
    summary: 'Update Postgres service configuration',
    description: 'Update the existing Postgres service and pgBouncer configuration.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheus = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/postgres/{postgresId}/prometheus',
    tags: ['Prometheus'],
    summary: 'Get PostgreSQL service metrics',
    description: 'Returns Prometheus metrics for a PostgreSQL service.',
    successDescription: 'Successful response',
  })
  .input(z.object({ organizationId: z.uuid(), postgresId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdMetrics = os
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
    z.object({
      organizationId: z.uuid(),
      postgresId: z.uuid(),
      from_date: z.iso.datetime({ offset: true }),
      to_date: z.iso.datetime({ offset: true }),
      bucket_size_seconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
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
      result: PostgresMetricsSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
    tags: ['Postgres'],
    summary: 'Get the PostgreSQL private endpoint',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the AWS private endpoint service of a Postgres service, or 404 if it has not been created. Private endpoints are available only for AWS Postgres services, and only for organizations with the feature enabled.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/postgres/{postgresId}/privateEndpoint',
    tags: ['Postgres'],
    summary: 'Delete the PostgreSQL private endpoint',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Deletes the AWS private endpoint service of a Postgres service. Connections through approved VPC endpoints stop working. Private endpoints are available only for AWS Postgres services, and only for organizations with the feature enabled.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpoint = os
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
    z.object({
      organizationId: z.uuid(),
      postgresId: z.uuid(),
      allowedVpcEndpoints: z
        .array(PostgresPrivateEndpointVpcEndpointSchema)
        .max(50)
        .meta({
          description:
            'Full replacement of the approved VPC endpoints: endpoints not listed are no longer allowed to connect. Each endpoint ID must be unique.',
          examples: [[{ vpcEndpointId: 'vpce-0123456789abcdef0', description: 'Production VPC' }]],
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdBackups = os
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
    z.object({
      organizationId: z.uuid(),
      postgresId: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatterns = os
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(20)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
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
      result: z.array(PostgresSlowQueryPatternSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueries = os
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
    z.object({
      organizationId: z.uuid(),
      postgresId: z.uuid(),
      from_date: z.iso.datetime({ offset: true }),
      to_date: z.iso.datetime({ offset: true }),
      db_name: z.string().exactOptional(),
      db_user: z.string().exactOptional(),
      app: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2000),
        )
        .default(50)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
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
      result: z.array(PostgresBlockingQuerySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPostgresPostgresIdLogs = os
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2000),
        )
        .default(50)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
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
      result: z.array(PostgresLogEntrySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdPrivateEndpointConfig = os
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
  .input(z.object({ organizationId: z.uuid(), cloud_provider: z.string(), region_id: z.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdByocInfrastructure = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdByocInfrastructureValidate = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentToken =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}',
    tags: ['Organization'],
    summary: 'Get BYOC infrastructure details',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the full configuration of a BYOC infrastructure, including private link and load balancer state, network layout, and BYO-VPC settings read from the data plane.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}',
    tags: ['Organization'],
    summary: 'Remove a BYOC infrastructure',
    description: 'Removes a BYOC Infrastructure from the organization',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgress = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/progress',
    tags: ['Organization'],
    summary: 'Get BYOC infrastructure provisioning progress',
    description:
      '**Disclaimer:** This beta endpoint is evolving; the API contract may change. <br /><br /> Returns the stage-by-stage provisioning progress of a BYOC infrastructure, more granular than the `state` field: overall status plus a tree of provisioning stages down to individual cloud resources.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTags = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/tags',
    tags: ['Organization'],
    summary: 'Get BYOC infrastructure tags',
    description:
      '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the additional tags currently applied to the cloud resources of the BYOC infrastructure. Tags are replaced as a whole through the infrastructure update endpoint.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfig =
  os
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/privateEndpointConfig',
      tags: ['Organization'],
      summary: 'Get BYOC infrastructure private endpoint configuration',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the private link endpoint service details of a BYOC infrastructure. For BYOC organizations this replaces the deprecated organization-level `privateEndpointConfig` endpoint.',
      successDescription: 'Successful response',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess =
  os
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/byocInfrastructure/{byocInfrastructureId}/customerAuthorizedAccess',
      tags: ['Organization'],
      summary: 'Get BYOC infrastructure customer-authorized access',
      description:
        '**This endpoint is in beta.** API contract is stable, and no breaking changes are expected in the future. <br /><br /> Returns the customer setting that controls when ClickHouse personnel may access the BYOC infrastructure, together with the data plane verdict at the time of the request.',
      successDescription: 'Successful response',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccess =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints',
    tags: ['ClickPipes'],
    summary: 'List reverse private endpoints',
    description: 'Returns a list of reverse private endpoints for the specified service.',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpoints =
  os
    .route({
      method: 'POST',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints',
      tags: ['ClickPipes'],
      summary: 'Create reverse private endpoint',
      description: 'Create a new reverse private endpoint.',
      successDescription: 'Successful response',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId =
  os
    .route({
      method: 'GET',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints/{reversePrivateEndpointId}',
      tags: ['ClickPipes'],
      summary: 'Get reverse private endpoint',
      description: 'Returns the reverse private endpoint with the specified ID.',
      successDescription: 'Successful response',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId =
  os
    .route({
      method: 'DELETE',
      path: '/v1/organizations/{organizationId}/services/{serviceId}/clickpipesReversePrivateEndpoints/{reversePrivateEndpointId}',
      tags: ['ClickPipes'],
      summary: 'Delete reverse private endpoint',
      description: 'Delete the reverse private endpoint with the specified ID.',
      successDescription: 'Successful response',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointId =
  os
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints',
    tags: ['Query API endpoints'],
    summary: 'List Query API endpoints',
    description: 'Returns all active Query API endpoints for the service.',
    successDescription: 'Successful response.',
  })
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
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0).max(100),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpoints = os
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
      name: z.string().regex(/\S/).min(1).meta({ description: 'Name of the Query API endpoint.' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints/{endpointId}',
    tags: ['Query API endpoints'],
    summary: 'Get a Query API endpoint',
    description: 'Returns a Query API endpoint.',
    successDescription: 'Successful response.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId = os
  .route({
    method: 'PUT',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints/{endpointId}',
    tags: ['Query API endpoints'],
    summary: 'Update a Query API endpoint',
    description: 'Updates a Query API endpoint.',
    successDescription: 'The Query API endpoint was updated.',
  })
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
      name: z.string().regex(/\S/).min(1).meta({ description: 'Name of the Query API endpoint.' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointId = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/query-api-endpoints/{endpointId}',
    tags: ['Query API endpoints'],
    summary: 'Delete a Query API endpoint',
    description: 'Deletes a Query API endpoint.',
    successDescription: 'The Query API endpoint was deleted.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdSavedQueries = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries',
    tags: ['Saved queries'],
    summary: 'List saved queries',
    description: 'Returns saved queries for the service.',
    successDescription: 'Successful response.',
  })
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
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0).max(100),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdServicesServiceIdSavedQueries = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries/{queryId}',
    tags: ['Saved queries'],
    summary: 'Get a saved query',
    description: 'Returns a saved query.',
    successDescription: 'Successful response.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId = os
  .route({
    method: 'PUT',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries/{queryId}',
    tags: ['Saved queries'],
    summary: 'Update a saved query',
    description: 'Updates a saved query.',
    successDescription: 'The saved query was updated.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryId = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/services/{serviceId}/saved-queries/{queryId}',
    tags: ['Saved queries'],
    summary: 'Delete a saved query',
    description: 'Deletes a saved query.',
    successDescription: 'The saved query was deleted.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdUdfUploadsUrl = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdUdfs = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/udfs',
    tags: ['UDF'],
    summary: 'List UDFs',
    description: 'Returns the latest version of each UDF in the organization.',
    successDescription: 'Successful response.',
  })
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
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0).max(100),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdUdfs = os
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
      result: UdfSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdUdfsFunctionName = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/udfs/{functionName}',
    tags: ['UDF'],
    summary: 'Get UDF',
    description: 'Returns the latest version of a UDF.',
    successDescription: 'Successful response.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdUdfsFunctionName = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdUdfsFunctionNameAttachments = os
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
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0).max(100),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/udfs/{functionName}/attachments/{serviceId}',
    tags: ['UDF'],
    summary: 'Get UDF attachment',
    description: 'Returns the current attachment of a UDF to one service.',
    successDescription: 'Successful response.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceId = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/udfs/{functionName}/attachments/{serviceId}',
    tags: ['UDF'],
    summary: 'Detach UDF from service',
    description: 'Detaches a UDF from a service.',
    successDescription: 'UDF detached.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1OrganizationsOrganizationIdUdfsFunctionNameVersions = os
  .route({
    method: 'GET',
    path: '/v1/organizations/{organizationId}/udfs/{functionName}/versions',
    tags: ['UDF'],
    summary: 'List UDF versions',
    description: 'Returns all versions of a UDF.',
    successDescription: 'Successful response.',
  })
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
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0).max(100),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OrganizationsOrganizationIdUdfsFunctionNameVersions = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersion = os
  .route({
    method: 'DELETE',
    path: '/v1/organizations/{organizationId}/udfs/{functionName}/versions/{version}',
    tags: ['UDF'],
    summary: 'Delete UDF version',
    description: 'Deletes a UDF version. The UDF must not be attached to any services.',
    successDescription: 'UDF version deleted.',
  })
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
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

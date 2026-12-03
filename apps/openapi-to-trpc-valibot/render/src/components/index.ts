import * as v from 'valibot'

export const CursorSchema = v.string()

export type CursorSchema = v.InferOutput<typeof CursorSchema>

export const AuditLogActorSchema = v.object({
  type: v.pipe(
    v.picklist(['user', 'rest_api', 'system']),
    v.description('The type of actor that performed the action'),
    v.metadata({ examples: ['user'] }),
  ),
  email: v.optional(
    v.pipe(
      v.string(),
      v.description('Email address of the actor (if applicable)'),
      v.metadata({ examples: ['user@example.com'] }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('Unique identifier of the actor (if applicable)'),
      v.metadata({ examples: ['usr-123456789'] }),
    ),
  ),
})

export type AuditLogActorSchema = v.InferOutput<typeof AuditLogActorSchema>

export const AuditLogSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Unique identifier for the audit log entry'),
    v.metadata({ examples: ['aud-123456789'] }),
  ),
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the event occurred (ISO 8601 format)'),
    v.metadata({ examples: ['2023-10-01T12:00:00Z'] }),
  ),
  event: v.pipe(
    v.picklist([
      'AcceptOrgInviteEvent',
      'AcceptTeamInviteEvent',
      'AddOrgMemberEvent',
      'ApplyBlueprintEvent',
      'ChangeEnvironmentProtectionEvent',
      'ChangeOrg2FAEnforcementEvent',
      'ChangeOrgAllowedLoginMethodsEvent',
      'ChangeOrgNameEvent',
      'ChangeOrgRoleEvent',
      'ChangeTeam2FAEnforcementEvent',
      'ChangeTeamAllowedLoginMethodsEvent',
      'ChangeTeamMemberRoleEvent',
      'ChangeWorkspaceDeployHandlingEvent',
      'ChangeWorkspacePrivacyEvent',
      'CreateBuildSourceEvent',
      'DeleteBuildSourceEvent',
      'UpdateBuildSourceEvent',
      'CreateCronJobEvent',
      'CreateEnvVarsEvent',
      'CreateEnvironmentEvent',
      'CreateOrgDomainEvent',
      'CreateOtelIntegrationEvent',
      'CreatePostgresEvent',
      'CreatePrivateLinkEvent',
      'CreateProjectEvent',
      'CreateRedisEvent',
      'CreateSSOConnectionEvent',
      'CreateSavedSearchEvent',
      'CreateServerDiskEvent',
      'CreateServerEvent',
      'CreateWebhookEvent',
      'CreateWorkspaceEvent',
      'DeleteCronJobEvent',
      'DeleteEnvGroupEvent',
      'DeleteEnvVarsEvent',
      'DeleteEnvironmentEvent',
      'DeleteOrgDomainEvent',
      'DeleteOtelIntegrationEvent',
      'DeletePostgresEvent',
      'DeletePrivateLinkEvent',
      'DeleteProjectEvent',
      'DeleteRedisEvent',
      'DeleteSSOConnectionEvent',
      'DeleteSavedSearchEvent',
      'DeleteServerDiskEvent',
      'DeleteServerEvent',
      'DeleteWebhookEvent',
      'DeleteWorkspaceEvent',
      'DocumentDownloadEvent',
      'DownloadDatabaseBackupEvent',
      'EnableRedisInternalAuthEvent',
      'InviteToOrgEvent',
      'InviteToTeamEvent',
      'JoinTeamEvent',
      'LinkBuildSourceEnvGroupEvent',
      'LoginEvent',
      'LogoutEvent',
      'MaintenanceModeEnabledEvent',
      'MaintenanceModeURIUpdatedEvent',
      'MoveEnvironmentResourceEvent',
      'ProvisionOrganizationSCIMToken',
      'RemoveOrgMemberEvent',
      'RemoveUserFromTeamEvent',
      'RestoreDiskSnapshotEvent',
      'ResumePostgresEvent',
      'ResumeServiceEvent',
      'RevokeOrganizationSCIMToken',
      'SignNDAEvent',
      'EndShellEvent',
      'StartShellEvent',
      'SuspendPostgresEvent',
      'SuspendServiceEvent',
      'UnlinkBuildSourceEnvGroupEvent',
      'UpdateEnvVarsEvent',
      'UpdateIPAllowListEvent',
      'UpdateOrgPaymentMethodEvent',
      'UpdateOtelIntegrationEvent',
      'UpdateSSOConnectionEvent',
      'UpdateServiceBuildSourceEvent',
      'UpdateServiceNameEvent',
      'UpdateWebhookEvent',
      'UpdateWorkspacePaymentMethodEvent',
      'VerifyOrgDomainEvent',
      'ViewConnectionInfoEvent',
      'ViewEnvVarValuesEvent',
      'GrantOAuthAccessEvent',
      'RevokeOAuthAccessEvent',
    ]),
    v.description('The type of event that occurred'),
    v.metadata({ examples: ['CreateServerEvent'] }),
  ),
  status: v.pipe(
    v.picklist(['success', 'error']),
    v.description('The status of the event'),
    v.metadata({ examples: ['success'] }),
  ),
  actor: AuditLogActorSchema,
  metadata: v.pipe(
    v.record(v.string(), v.string()),
    v.description('Additional context information about the event'),
    v.metadata({ examples: [{ service: 'srv-123456789', field: 'env_vars' }] }),
  ),
})

export type AuditLogSchema = v.InferOutput<typeof AuditLogSchema>

export const AuditLogWithCursorSchema = v.object({ cursor: CursorSchema, auditLog: AuditLogSchema })

export type AuditLogWithCursorSchema = v.InferOutput<typeof AuditLogWithCursorSchema>

export const AutoDeploySchema = v.pipe(
  v.optional(v.picklist(['yes', 'no']), 'yes'),
  v.description(
    "Deprecated: use `autoDeployTrigger` instead. You can't set both `autoDeploy` and `autoDeployTrigger` in the same request.\n\n- `yes` is equivalent to `autoDeployTrigger: commit`.\n- `no` is equivalent to `autoDeployTrigger: off`.\n",
  ),
  v.metadata({ deprecated: true }),
)

export type AutoDeploySchema = v.InferOutput<typeof AutoDeploySchema>

export const BuildFilterSchema = v.object({
  paths: v.array(v.string()),
  ignoredPaths: v.array(v.string()),
})

export type BuildFilterSchema = v.InferOutput<typeof BuildFilterSchema>

export const NotifySettingSchema = v.picklist(['default', 'notify', 'ignore'])

export type NotifySettingSchema = v.InferOutput<typeof NotifySettingSchema>

export const RegistryCredentialSummarySchema = v.object({ id: v.string(), name: v.string() })

export type RegistryCredentialSummarySchema = v.InferOutput<typeof RegistryCredentialSummarySchema>

export const SuspenderTypeSchema = v.picklist([
  'admin',
  'billing',
  'user',
  'parent_service',
  'stuck_crashlooping',
  'hipaa_enablement',
  'unknown',
])

export type SuspenderTypeSchema = v.InferOutput<typeof SuspenderTypeSchema>

export const ServiceTypeSchema = v.picklist([
  'static_site',
  'web_service',
  'private_service',
  'background_worker',
  'cron_job',
])

export type ServiceTypeSchema = v.InferOutput<typeof ServiceTypeSchema>

export const CidrBlockAndDescriptionSchema = v.object({
  cidrBlock: v.string(),
  description: v.pipe(v.string(), v.description('User-provided description of the CIDR block')),
})

export type CidrBlockAndDescriptionSchema = v.InferOutput<typeof CidrBlockAndDescriptionSchema>

export const ResourceSchema = v.object({ id: v.string(), name: v.string() })

export type ResourceSchema = v.InferOutput<typeof ResourceSchema>

export const PullRequestPreviewsEnabledSchema = v.pipe(
  v.optional(v.picklist(['yes', 'no']), 'no'),
  v.description('This field has been deprecated. previews.generation should be used in its place.'),
  v.metadata({ deprecated: true }),
)

export type PullRequestPreviewsEnabledSchema = v.InferOutput<
  typeof PullRequestPreviewsEnabledSchema
>

export const PreviewsSchema = v.object({
  generation: v.pipe(
    v.optional(v.picklist(['off', 'manual', 'automatic']), 'off'),
    v.description('Defaults to "off"'),
  ),
})

export type PreviewsSchema = v.InferOutput<typeof PreviewsSchema>

export const BuildPlanSchema = v.optional(v.picklist(['starter', 'performance']), 'starter')

export type BuildPlanSchema = v.InferOutput<typeof BuildPlanSchema>

export const RenderSubdomainPolicySchema = v.pipe(
  v.picklist(['enabled', 'disabled']),
  v.description('Controls whether render.com subdomains are available for the service'),
)

export type RenderSubdomainPolicySchema = v.InferOutput<typeof RenderSubdomainPolicySchema>

export const StaticSiteDetailsSchema = v.object({
  buildCommand: v.string(),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
  parentServer: v.optional(ResourceSchema),
  publishPath: v.string(),
  pullRequestPreviewsEnabled: v.optional(PullRequestPreviewsEnabledSchema),
  previews: v.optional(PreviewsSchema),
  url: v.string(),
  buildPlan: BuildPlanSchema,
  renderSubdomainPolicy: v.optional(RenderSubdomainPolicySchema),
})

export type StaticSiteDetailsSchema = v.InferOutput<typeof StaticSiteDetailsSchema>

export const CacheSchema = v.object({
  profile: v.optional(
    v.picklist(['no-cache', 'origin-controlled', 'origin-controlled-all']),
    'no-cache',
  ),
})

export type CacheSchema = v.InferOutput<typeof CacheSchema>

export const ServiceEnvSchema = v.pipe(
  v.picklist(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust', 'image']),
  v.description('This field has been deprecated, runtime should be used in its place.'),
  v.metadata({ deprecated: true }),
)

export type ServiceEnvSchema = v.InferOutput<typeof ServiceEnvSchema>

export const RegistryCredentialRegistrySchema = v.pipe(
  v.picklist(['GITHUB', 'GITLAB', 'DOCKER', 'GOOGLE_ARTIFACT', 'AWS_ECR']),
  v.description('The registry to use this credential with'),
)

export type RegistryCredentialRegistrySchema = v.InferOutput<
  typeof RegistryCredentialRegistrySchema
>

export const RegistryCredentialSchema = v.object({
  id: v.pipe(v.string(), v.description('Unique identifier for this credential')),
  name: v.pipe(v.string(), v.description('Descriptive name for this credential')),
  registry: RegistryCredentialRegistrySchema,
  username: v.pipe(v.string(), v.description('The username associated with the credential')),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Last updated time for the credential'),
  ),
})

export type RegistryCredentialSchema = v.InferOutput<typeof RegistryCredentialSchema>

export const DockerDetailsSchema = v.object({
  dockerCommand: v.string(),
  dockerContext: v.string(),
  dockerfilePath: v.string(),
  preDeployCommand: v.optional(v.string()),
  registryCredential: v.optional(RegistryCredentialSchema),
})

export type DockerDetailsSchema = v.InferOutput<typeof DockerDetailsSchema>

export const NativeEnvironmentDetailsSchema = v.object({
  buildCommand: v.string(),
  startCommand: v.string(),
  preDeployCommand: v.optional(v.string()),
})

export type NativeEnvironmentDetailsSchema = v.InferOutput<typeof NativeEnvironmentDetailsSchema>

export const EnvSpecificDetailsSchema = v.union([
  DockerDetailsSchema,
  NativeEnvironmentDetailsSchema,
])

export type EnvSpecificDetailsSchema = v.InferOutput<typeof EnvSpecificDetailsSchema>

export const MaintenanceModeSchema = v.object({
  enabled: v.boolean(),
  uri: v.pipe(
    v.string(),
    v.description(
      'The page to be served when [maintenance mode](https://render.com/docs/maintenance-mode) is enabled. When empty, the default maintenance mode page is served.',
    ),
  ),
})

export type MaintenanceModeSchema = v.InferOutput<typeof MaintenanceModeSchema>

export const ServerPortSchema = v.object({
  port: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10000] })),
  protocol: v.picklist(['TCP', 'UDP']),
})

export type ServerPortSchema = v.InferOutput<typeof ServerPortSchema>

export const PlanSchema = v.pipe(
  v.picklist([
    'starter',
    'starter_plus',
    'standard',
    'standard_plus',
    'pro',
    'pro_plus',
    'pro_max',
    'pro_ultra',
    'free',
    'custom',
    'starter_legacy',
    'standard_legacy',
    'standard_plus_legacy',
    'pro_legacy',
    'pro_plus_legacy',
    '0.5c-512mb',
    '1c-2g',
    '2c-4g',
    '2c-8g',
    '2c-16g',
    '4c-8g',
    '4c-16g',
    '4c-32g',
    '8c-16g',
    '8c-32g',
    '8c-64g',
    '12c-24g',
    '12c-48g',
    '12c-96g',
  ]),
  v.description(
    "The compute plan to use. Legacy variants (`*_legacy`) identify grandfathered plans no longer offered for new services. Note that base services on any paid compute plan can't create preview instances with the `free` plan.",
  ),
  v.metadata({ examples: ['starter'] }),
)

export type PlanSchema = v.InferOutput<typeof PlanSchema>

export const RegionSchema = v.pipe(
  v.optional(v.picklist(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia']), 'oregon'),
  v.description('Defaults to "oregon"'),
)

export type RegionSchema = v.InferOutput<typeof RegionSchema>

export const ServiceRuntimeSchema = v.pipe(
  v.picklist(['docker', 'elixir', 'go', 'node', 'python', 'ruby', 'rust', 'image']),
  v.description('Runtime'),
)

export type ServiceRuntimeSchema = v.InferOutput<typeof ServiceRuntimeSchema>

export const SshAddressSchema = v.pipe(
  v.string(),
  v.description(
    'The SSH address for the service. Only present for services that have SSH enabled.',
  ),
)

export type SshAddressSchema = v.InferOutput<typeof SshAddressSchema>

export const MaxShutdownDelaySecondsSchema = v.pipe(
  v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)), 30),
  v.description(
    'The maximum amount of time (in seconds) that Render waits for your application process to exit gracefully after sending it a SIGTERM signal.',
  ),
)

export type MaxShutdownDelaySecondsSchema = v.InferOutput<typeof MaxShutdownDelaySecondsSchema>

export const WebServiceDetailsSchema = v.object({
  autoscaling: v.optional(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  cache: v.optional(CacheSchema),
  disk: v.optional(
    v.object({
      id: Paths1disks1DiskIdParameters0Schema,
      name: v.string(),
      sizeGB: v.pipe(v.number(), v.integer()),
      mountPath: v.string(),
    }),
  ),
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  healthCheckPath: v.string(),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
  maintenanceMode: v.optional(MaintenanceModeSchema),
  numInstances: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
    ),
  ),
  openPorts: v.array(ServerPortSchema),
  parentServer: v.optional(ResourceSchema),
  plan: PlanSchema,
  pullRequestPreviewsEnabled: v.optional(PullRequestPreviewsEnabledSchema),
  previews: v.optional(PreviewsSchema),
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  sshAddress: v.optional(SshAddressSchema),
  url: v.string(),
  buildPlan: BuildPlanSchema,
  maxShutdownDelaySeconds: v.optional(MaxShutdownDelaySecondsSchema),
  renderSubdomainPolicy: v.optional(RenderSubdomainPolicySchema),
})

export type WebServiceDetailsSchema = v.InferOutput<typeof WebServiceDetailsSchema>

export const PrivateServiceDetailsSchema = v.object({
  autoscaling: v.optional(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: v.optional(v.unknown()),
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  numInstances: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
    ),
  ),
  openPorts: v.array(ServerPortSchema),
  parentServer: v.optional(ResourceSchema),
  plan: PlanSchema,
  pullRequestPreviewsEnabled: v.optional(PullRequestPreviewsEnabledSchema),
  previews: v.optional(PreviewsSchema),
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  sshAddress: v.optional(SshAddressSchema),
  url: v.string(),
  buildPlan: BuildPlanSchema,
  maxShutdownDelaySeconds: v.optional(MaxShutdownDelaySecondsSchema),
})

export type PrivateServiceDetailsSchema = v.InferOutput<typeof PrivateServiceDetailsSchema>

export const BackgroundWorkerDetailsSchema = v.object({
  autoscaling: v.optional(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: v.optional(v.unknown()),
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  numInstances: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
    ),
  ),
  parentServer: v.optional(ResourceSchema),
  plan: PlanSchema,
  pullRequestPreviewsEnabled: v.optional(PullRequestPreviewsEnabledSchema),
  previews: v.optional(PreviewsSchema),
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  sshAddress: v.optional(SshAddressSchema),
  buildPlan: BuildPlanSchema,
  maxShutdownDelaySeconds: v.optional(MaxShutdownDelaySecondsSchema),
})

export type BackgroundWorkerDetailsSchema = v.InferOutput<typeof BackgroundWorkerDetailsSchema>

export const CronJobDetailsSchema = v.object({
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  lastSuccessfulRunAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  plan: PlanSchema,
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  schedule: v.string(),
  buildPlan: BuildPlanSchema,
})

export type CronJobDetailsSchema = v.InferOutput<typeof CronJobDetailsSchema>

export const ServiceSchema = v.object({
  id: v.string(),
  buildSourceId: v.optional(
    v.pipe(
      Paths1buildSources1BuildSourceIdParameters0Schema,
      v.description(
        'The ID of the Build Source the service builds and deploys from, if any. A git-backed Build Source must be in the same region as the service.',
      ),
    ),
  ),
  autoDeploy: AutoDeploySchema,
  autoDeployTrigger: v.optional(v.unknown()),
  branch: v.optional(v.string()),
  buildFilter: v.optional(BuildFilterSchema),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  dashboardUrl: v.pipe(
    v.string(),
    v.description('The URL to view the service in the Render Dashboard'),
  ),
  environmentId: v.optional(v.string()),
  imagePath: v.optional(v.string()),
  name: v.string(),
  notifyOnFail: NotifySettingSchema,
  ownerId: v.string(),
  registryCredential: v.optional(RegistryCredentialSummarySchema),
  repo: v.optional(
    v.pipe(
      v.string(),
      v.metadata({ examples: ['https://github.com/render-examples/flask-hello-world'] }),
    ),
  ),
  rootDir: v.string(),
  slug: v.string(),
  suspended: v.picklist(['suspended', 'not_suspended']),
  suspenders: v.array(SuspenderTypeSchema),
  type: ServiceTypeSchema,
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  serviceDetails: v.union([
    StaticSiteDetailsSchema,
    WebServiceDetailsSchema,
    PrivateServiceDetailsSchema,
    BackgroundWorkerDetailsSchema,
    CronJobDetailsSchema,
  ]),
})

export type ServiceSchema = v.InferOutput<typeof ServiceSchema>

export const DeployStatusSchema = v.picklist([
  'created',
  'queued',
  'build_in_progress',
  'update_in_progress',
  'live',
  'deactivated',
  'build_failed',
  'update_failed',
  'canceled',
  'pre_deploy_in_progress',
  'pre_deploy_failed',
])

export type DeployStatusSchema = v.InferOutput<typeof DeployStatusSchema>

export const DeploySchema = v.object({
  id: v.string(),
  buildId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ID of the build this deploy shipped. Only present for deploys of a build from a Build Source.',
      ),
    ),
  ),
  commit: v.optional(
    v.partial(
      v.object({
        id: v.string(),
        message: v.string(),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  ),
  image: v.optional(
    v.pipe(
      v.partial(
        v.object({
          ref: v.pipe(v.string(), v.description('Image reference used when creating the deploy')),
          sha: v.pipe(
            v.string(),
            v.description('SHA that the image reference was resolved to when creating the deploy'),
          ),
          registryCredential: v.pipe(
            v.string(),
            v.description('Name of credential used to pull the image, if provided'),
          ),
        }),
      ),
      v.description(
        'Image information used when creating the deploy. Not present for Git-backed deploys',
      ),
    ),
  ),
  status: v.optional(DeployStatusSchema),
  trigger: v.optional(
    v.picklist([
      'api',
      'blueprint_sync',
      'deploy_hook',
      'deployed_by_render',
      'manual',
      'other',
      'new_commit',
      'rollback',
      'service_resumed',
      'service_updated',
    ]),
  ),
  startedAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  finishedAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  createdAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type DeploySchema = v.InferOutput<typeof DeploySchema>

export const DeployWithCursorSchema = v.partial(
  v.object({ deploy: DeploySchema, cursor: CursorSchema }),
)

export type DeployWithCursorSchema = v.InferOutput<typeof DeployWithCursorSchema>

export const DeployListSchema = v.array(DeployWithCursorSchema)

export type DeployListSchema = v.InferOutput<typeof DeployListSchema>

export const WorkflowVersionWithCursorSchema = v.object({
  workflowVersion:
    Paths1workflowversions1WorkflowVersionIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WorkflowVersionWithCursorSchema = v.InferOutput<typeof WorkflowVersionWithCursorSchema>

export const WorkflowWithCursorSchema = v.object({
  workflow: Paths1workflowsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WorkflowWithCursorSchema = v.InferOutput<typeof WorkflowWithCursorSchema>

export const TaskWithCursorSchema = v.object({
  task: Paths1tasks1TaskIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type TaskWithCursorSchema = v.InferOutput<typeof TaskWithCursorSchema>

export const ServiceAndDeploySchema = v.partial(
  v.object({ service: ServiceSchema, deployId: v.string() }),
)

export type ServiceAndDeploySchema = v.InferOutput<typeof ServiceAndDeploySchema>

export const DedicatedIPStatusSchema = v.pipe(
  v.picklist(['UNKNOWN', 'CREATING', 'PENDING', 'RUNNING', 'FAILED', 'DELETING', 'DELETED']),
  v.description('Current status of a dedicated IP set.'),
)

export type DedicatedIPStatusSchema = v.InferOutput<typeof DedicatedIPStatusSchema>

export const DedicatedIPSchema = v.object({
  id: v.pipe(v.string(), v.description('Unique identifier for this dedicated IP set.')),
  name: v.pipe(v.string(), v.description('Descriptive name for this dedicated IP set.')),
  description: v.pipe(
    v.string(),
    v.description('Free-form description for this dedicated IP set.'),
  ),
  ownerId: v.pipe(
    v.string(),
    v.description('The ID of the workspace that owns this dedicated IP set.'),
  ),
  region: RegionSchema,
  environmentIds: v.pipe(
    v.array(v.string()),
    v.description(
      'Environments this dedicated IP set applies to. If empty, it applies to all services in the workspace within its region.\n',
    ),
  ),
  ips: v.pipe(
    v.array(v.string()),
    v.description('The IPv4 addresses assigned to this dedicated IP set.\n'),
  ),
  status: DedicatedIPStatusSchema,
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Time the dedicated IP set was created.'),
  ),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time the dedicated IP set was last updated.'),
    ),
  ),
})

export type DedicatedIPSchema = v.InferOutput<typeof DedicatedIPSchema>

export const DedicatedIPPOSTSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Name for the dedicated IP set.')),
    description: v.optional(
      v.pipe(v.string(), v.description('Free-form description for the dedicated IP set.')),
    ),
    ownerId: v.pipe(
      v.string(),
      v.description('The ID of the workspace that will own this dedicated IP set.'),
    ),
    region: RegionSchema,
    environmentIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Environments to scope the dedicated IP set to. If omitted or empty, it applies to all services in the workspace within its region.\n',
        ),
      ),
    ),
  }),
  v.description('Input for creating a dedicated IP set.'),
)

export type DedicatedIPPOSTSchema = v.InferOutput<typeof DedicatedIPPOSTSchema>

export const DedicatedIPPATCHSchema = v.pipe(
  v.partial(
    v.object({ name: v.string(), description: v.string(), environmentIds: v.array(v.string()) }),
  ),
  v.description(
    'Input for updating a dedicated IP set. All fields are optional. Omitted fields are left unchanged. Provide `environmentIds: []` to switch from environment-scoped to workspace-scoped.\n',
  ),
)

export type DedicatedIPPATCHSchema = v.InferOutput<typeof DedicatedIPPATCHSchema>

export const ImageSchema = v.object({
  ownerId: v.pipe(
    v.string(),
    v.description(
      'The ID of the owner for this image. This should match the owner of the service as well as the owner of any specified registry credential.',
    ),
  ),
  registryCredentialId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional reference to the registry credential passed to the image repository to retrieve this image.',
      ),
    ),
  ),
  imagePath: v.pipe(
    v.string(),
    v.description('Path to the image used for this server (e.g docker.io/library/nginx:latest).'),
  ),
})

export type ImageSchema = v.InferOutput<typeof ImageSchema>

export const DockerDetailsPATCHSchema = v.partial(
  v.object({
    dockerCommand: v.string(),
    dockerContext: v.string(),
    dockerfilePath: v.string(),
    registryCredentialId: v.pipe(
      v.string(),
      v.description(
        'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.',
      ),
    ),
  }),
)

export type DockerDetailsPATCHSchema = v.InferOutput<typeof DockerDetailsPATCHSchema>

export const NativeEnvironmentDetailsPATCHSchema = v.partial(
  v.object({ buildCommand: v.string(), startCommand: v.string() }),
)

export type NativeEnvironmentDetailsPATCHSchema = v.InferOutput<
  typeof NativeEnvironmentDetailsPATCHSchema
>

export const EnvSpecificDetailsPATCHSchema = v.union([
  DockerDetailsPATCHSchema,
  NativeEnvironmentDetailsPATCHSchema,
])

export type EnvSpecificDetailsPATCHSchema = v.InferOutput<typeof EnvSpecificDetailsPATCHSchema>

export const DockerDetailsPOSTSchema = v.partial(
  v.object({
    dockerCommand: v.string(),
    dockerContext: v.string(),
    dockerfilePath: v.pipe(v.string(), v.description('Defaults to "./Dockerfile"')),
    registryCredentialId: v.string(),
  }),
)

export type DockerDetailsPOSTSchema = v.InferOutput<typeof DockerDetailsPOSTSchema>

export const NativeEnvironmentDetailsPOSTSchema = v.pipe(
  v.object({ buildCommand: v.string(), startCommand: v.string() }),
  v.description('Fields for native environment (runtime) services'),
)

export type NativeEnvironmentDetailsPOSTSchema = v.InferOutput<
  typeof NativeEnvironmentDetailsPOSTSchema
>

export const EnvSpecificDetailsPOSTSchema = v.union([
  DockerDetailsPOSTSchema,
  NativeEnvironmentDetailsPOSTSchema,
])

export type EnvSpecificDetailsPOSTSchema = v.InferOutput<typeof EnvSpecificDetailsPOSTSchema>

export const ServiceDiskSchema = v.object({
  name: v.string(),
  mountPath: v.string(),
  sizeGB: v.optional(
    v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Defaults to 1')),
  ),
})

export type ServiceDiskSchema = v.InferOutput<typeof ServiceDiskSchema>

export const DiskWithCursorSchema = v.object({
  disk: Paths1disksPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type DiskWithCursorSchema = v.InferOutput<typeof DiskWithCursorSchema>

export const InstanceIdSchema = v.pipe(
  v.string(),
  v.description(
    "When a service with a disk is scaled, the instanceId is used to identify the instance that the disk is attached to. Each instance's disks get their own snapshots, and can be restored separately.",
  ),
)

export type InstanceIdSchema = v.InferOutput<typeof InstanceIdSchema>

export const DiskSnapshotSchema = v.partial(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    snapshotKey: v.string(),
    instanceId: InstanceIdSchema,
  }),
)

export type DiskSnapshotSchema = v.InferOutput<typeof DiskSnapshotSchema>

export const SnapshotRestorePOSTSchema = v.object({
  snapshotKey: v.string(),
  instanceId: v.optional(InstanceIdSchema),
})

export type SnapshotRestorePOSTSchema = v.InferOutput<typeof SnapshotRestorePOSTSchema>

export const ServiceWithCursorSchema = v.object({ service: ServiceSchema, cursor: CursorSchema })

export type ServiceWithCursorSchema = v.InferOutput<typeof ServiceWithCursorSchema>

export const ServiceListSchema = v.array(ServiceWithCursorSchema)

export type ServiceListSchema = v.InferOutput<typeof ServiceListSchema>

export const HeaderInputSchema = v.object({
  path: v.pipe(
    v.string(),
    v.description(
      'The request path to add the header to. Wildcards will cause headers to be applied to all matching paths.',
    ),
    v.metadata({ examples: ['/static/*'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Header name'),
    v.metadata({ examples: ['Cache-Control'] }),
  ),
  value: v.pipe(
    v.string(),
    v.description('Header value'),
    v.metadata({ examples: ['public, max-age=604800'] }),
  ),
})

export type HeaderInputSchema = v.InferOutput<typeof HeaderInputSchema>

export const RouteTypeSchema = v.picklist(['redirect', 'rewrite'])

export type RouteTypeSchema = v.InferOutput<typeof RouteTypeSchema>

export const RoutePostSchema = v.object({
  type: RouteTypeSchema,
  source: v.pipe(v.string(), v.metadata({ examples: ['/:bar/foo'] })),
  destination: v.pipe(v.string(), v.metadata({ examples: ['/foo/:bar'] })),
  priority: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list.',
      ),
    ),
  ),
})

export type RoutePostSchema = v.InferOutput<typeof RoutePostSchema>

export const StaticSiteDetailsPOSTSchema = v.partial(
  v.object({
    buildCommand: v.string(),
    headers: v.array(HeaderInputSchema),
    publishPath: v.pipe(v.string(), v.description('Defaults to "public"')),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema,
    previews: PreviewsSchema,
    routes: v.array(RoutePostSchema),
    renderSubdomainPolicy: RenderSubdomainPolicySchema,
    ipAllowList: v.array(CidrBlockAndDescriptionSchema),
  }),
)

export type StaticSiteDetailsPOSTSchema = v.InferOutput<typeof StaticSiteDetailsPOSTSchema>

export const WebServiceDetailsPOSTSchema = v.object({
  buildSourceId: v.optional(
    v.pipe(
      Paths1buildSources1BuildSourceIdParameters0Schema,
      v.description(
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
      ),
    ),
  ),
  autoscaling: v.optional(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: v.optional(ServiceDiskSchema),
  env: v.optional(ServiceEnvSchema),
  runtime: v.optional(
    v.pipe(
      ServiceRuntimeSchema,
      v.description(
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
      ),
    ),
  ),
  envSpecificDetails: v.optional(EnvSpecificDetailsPOSTSchema),
  healthCheckPath: v.optional(v.string()),
  maintenanceMode: v.optional(MaintenanceModeSchema),
  numInstances: v.optional(
    v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Defaults to 1')),
  ),
  plan: v.pipe(
    v.optional(PlanSchema, '0.5c-512mb'),
    v.description(
      'The compute plan to use. If omitted, defaults to `0.5c-512mb` when creating a new service.',
    ),
  ),
  preDeployCommand: v.optional(v.string()),
  pullRequestPreviewsEnabled: v.optional(PullRequestPreviewsEnabledSchema),
  previews: v.optional(PreviewsSchema),
  region: v.optional(RegionSchema),
  maxShutdownDelaySeconds: v.optional(MaxShutdownDelaySecondsSchema),
  renderSubdomainPolicy: v.optional(RenderSubdomainPolicySchema),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
})

export type WebServiceDetailsPOSTSchema = v.InferOutput<typeof WebServiceDetailsPOSTSchema>

export const PaidPlanSchema = v.pipe(
  v.optional(
    v.picklist([
      'starter',
      'standard',
      'pro',
      'pro_plus',
      'pro_max',
      'pro_ultra',
      '0.5c-512mb',
      '1c-2g',
      '2c-4g',
      '2c-8g',
      '2c-16g',
      '4c-8g',
      '4c-16g',
      '4c-32g',
      '8c-16g',
      '8c-32g',
      '8c-64g',
      '12c-24g',
      '12c-48g',
      '12c-96g',
    ]),
    '0.5c-512mb',
  ),
  v.description('Defaults to `0.5c-512mb` when creating a new service.'),
)

export type PaidPlanSchema = v.InferOutput<typeof PaidPlanSchema>

export const PrivateServiceDetailsPOSTSchema = v.object({
  buildSourceId: v.optional(
    v.pipe(
      Paths1buildSources1BuildSourceIdParameters0Schema,
      v.description(
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
      ),
    ),
  ),
  autoscaling: v.optional(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: v.optional(ServiceDiskSchema),
  env: v.optional(ServiceEnvSchema),
  runtime: v.optional(
    v.pipe(
      ServiceRuntimeSchema,
      v.description(
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
      ),
    ),
  ),
  envSpecificDetails: v.optional(EnvSpecificDetailsPOSTSchema),
  numInstances: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
    v.description('Defaults to 1'),
  ),
  plan: v.optional(PaidPlanSchema),
  preDeployCommand: v.optional(v.string()),
  pullRequestPreviewsEnabled: v.optional(PullRequestPreviewsEnabledSchema),
  previews: v.optional(PreviewsSchema),
  region: v.optional(RegionSchema),
  maxShutdownDelaySeconds: v.optional(MaxShutdownDelaySecondsSchema),
})

export type PrivateServiceDetailsPOSTSchema = v.InferOutput<typeof PrivateServiceDetailsPOSTSchema>

export const BackgroundWorkerDetailsPOSTSchema = v.object({
  buildSourceId: v.optional(
    v.pipe(
      Paths1buildSources1BuildSourceIdParameters0Schema,
      v.description(
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
      ),
    ),
  ),
  autoscaling: v.optional(
    Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  ),
  disk: v.optional(ServiceDiskSchema),
  env: v.optional(ServiceEnvSchema),
  runtime: v.optional(
    v.pipe(
      ServiceRuntimeSchema,
      v.description(
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
      ),
    ),
  ),
  envSpecificDetails: v.optional(EnvSpecificDetailsPOSTSchema),
  numInstances: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
    v.description('Defaults to 1'),
  ),
  plan: v.optional(PaidPlanSchema),
  preDeployCommand: v.optional(v.string()),
  pullRequestPreviewsEnabled: v.optional(PullRequestPreviewsEnabledSchema),
  previews: v.optional(PreviewsSchema),
  region: v.optional(RegionSchema),
  maxShutdownDelaySeconds: v.optional(MaxShutdownDelaySecondsSchema),
})

export type BackgroundWorkerDetailsPOSTSchema = v.InferOutput<
  typeof BackgroundWorkerDetailsPOSTSchema
>

export const CronJobDetailsPOSTSchema = v.object({
  buildSourceId: v.optional(
    v.pipe(
      Paths1buildSources1BuildSourceIdParameters0Schema,
      v.description(
        'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
      ),
    ),
  ),
  env: v.optional(ServiceEnvSchema),
  runtime: v.optional(
    v.pipe(
      ServiceRuntimeSchema,
      v.description(
        'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
      ),
    ),
  ),
  envSpecificDetails: v.optional(EnvSpecificDetailsSchema),
  plan: v.optional(PaidPlanSchema),
  region: v.optional(RegionSchema),
  schedule: v.string(),
})

export type CronJobDetailsPOSTSchema = v.InferOutput<typeof CronJobDetailsPOSTSchema>

export const ServicePOSTSchema = v.object({
  type: ServiceTypeSchema,
  name: v.pipe(
    v.string(),
    v.description("The service's name. Must be unique within the workspace."),
  ),
  ownerId: v.pipe(
    v.string(),
    v.description(
      "The ID of the workspace the service belongs to. Obtain your workspace's ID from its Settings page in the Render Dashboard.",
    ),
  ),
  repo: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The service's repository URL. Do not specify a branch in this string (use the `branch` parameter instead).",
      ),
      v.metadata({ examples: ['https://github.com/render-examples/flask-hello-world'] }),
    ),
  ),
  autoDeploy: v.optional(AutoDeploySchema),
  autoDeployTrigger: v.optional(
    v.pipe(
      v.picklist(['commit', 'off', 'checksPass']),
      v.description(
        "Controls autodeploy behavior.\n\n- `commit`: Deploy each time a commit is pushed to the service's linked branch.\n- `checksPass`: Deploy each time a commit is pushed to the linked branch, but only after the commit's CI checks pass.\n- `off`: Disable autodeploys.\n",
      ),
    ),
  ),
  branch: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The repo branch to pull, build, and deploy. If omitted, uses the repository's default branch.",
      ),
    ),
  ),
  image: v.optional(ImageSchema),
  buildFilter: v.optional(BuildFilterSchema),
  rootDir: v.optional(v.string()),
  envVars: v.optional(Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema),
  secretFiles: v.optional(
    v.array(
      v.lazy(
        () => Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      ),
    ),
  ),
  environmentId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The ID of the environment the service belongs to, if any. Obtain an environment's ID from its Settings page in the Render Dashboard.",
      ),
    ),
  ),
  serviceDetails: v.optional(
    v.union([
      StaticSiteDetailsPOSTSchema,
      WebServiceDetailsPOSTSchema,
      PrivateServiceDetailsPOSTSchema,
      BackgroundWorkerDetailsPOSTSchema,
      CronJobDetailsPOSTSchema,
    ]),
  ),
})

export type ServicePOSTSchema = v.InferOutput<typeof ServicePOSTSchema>

export const StaticSiteDetailsPATCHSchema = v.partial(
  v.object({
    buildCommand: v.string(),
    publishPath: v.string(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema,
    previews: PreviewsSchema,
    renderSubdomainPolicy: RenderSubdomainPolicySchema,
    ipAllowList: v.array(CidrBlockAndDescriptionSchema),
  }),
)

export type StaticSiteDetailsPATCHSchema = v.InferOutput<typeof StaticSiteDetailsPATCHSchema>

export const WebServiceDetailsPATCHSchema = v.partial(
  v.object({
    envSpecificDetails: EnvSpecificDetailsPATCHSchema,
    healthCheckPath: v.string(),
    maintenanceMode: MaintenanceModeSchema,
    plan: PlanSchema,
    preDeployCommand: v.string(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema,
    previews: PreviewsSchema,
    runtime: ServiceRuntimeSchema,
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema,
    renderSubdomainPolicy: RenderSubdomainPolicySchema,
    ipAllowList: v.array(CidrBlockAndDescriptionSchema),
    cache: CacheSchema,
  }),
)

export type WebServiceDetailsPATCHSchema = v.InferOutput<typeof WebServiceDetailsPATCHSchema>

export const PrivateServiceDetailsPATCHSchema = v.partial(
  v.object({
    envSpecificDetails: EnvSpecificDetailsPATCHSchema,
    plan: PaidPlanSchema,
    preDeployCommand: v.string(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema,
    previews: PreviewsSchema,
    runtime: ServiceRuntimeSchema,
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema,
  }),
)

export type PrivateServiceDetailsPATCHSchema = v.InferOutput<
  typeof PrivateServiceDetailsPATCHSchema
>

export const BackgroundWorkerDetailsPATCHSchema = v.partial(
  v.object({
    envSpecificDetails: EnvSpecificDetailsPATCHSchema,
    plan: PaidPlanSchema,
    preDeployCommand: v.string(),
    pullRequestPreviewsEnabled: PullRequestPreviewsEnabledSchema,
    previews: PreviewsSchema,
    runtime: ServiceRuntimeSchema,
    maxShutdownDelaySeconds: MaxShutdownDelaySecondsSchema,
  }),
)

export type BackgroundWorkerDetailsPATCHSchema = v.InferOutput<
  typeof BackgroundWorkerDetailsPATCHSchema
>

export const CronJobDetailsPATCHSchema = v.partial(
  v.object({
    envSpecificDetails: EnvSpecificDetailsPATCHSchema,
    plan: PaidPlanSchema,
    schedule: v.string(),
    runtime: ServiceRuntimeSchema,
  }),
)

export type CronJobDetailsPATCHSchema = v.InferOutput<typeof CronJobDetailsPATCHSchema>

export const ServicePATCHSchema = v.partial(
  v.object({
    buildSourceId: v.pipe(
      Paths1buildSources1BuildSourceIdParameters0Schema,
      v.description(
        'The ID of the Build Source to link this service to. Cannot be combined with build-configuration changes or other `serviceDetails` fields, except `startCommand`. Linking to a Build Source with a native runtime requires a start command, either in this request or already set on the service. Linking to a Build Source with a Docker or image runtime rejects a start command. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
      ),
    ),
    autoDeploy: AutoDeploySchema,
    autoDeployTrigger: v.unknown(),
    repo: v.string(),
    branch: v.string(),
    image: ImageSchema,
    name: v.string(),
    buildFilter: BuildFilterSchema,
    rootDir: v.string(),
    serviceDetails: v.union([
      StaticSiteDetailsPATCHSchema,
      WebServiceDetailsPATCHSchema,
      PrivateServiceDetailsPATCHSchema,
      BackgroundWorkerDetailsPATCHSchema,
      CronJobDetailsPATCHSchema,
    ]),
  }),
)

export type ServicePATCHSchema = v.InferOutput<typeof ServicePATCHSchema>

export const EnvVarValueSchema = v.object({ value: v.string() })

export type EnvVarValueSchema = v.InferOutput<typeof EnvVarValueSchema>

export const EnvVarGenerateValueSchema = v.object({ generateValue: v.boolean() })

export type EnvVarGenerateValueSchema = v.InferOutput<typeof EnvVarGenerateValueSchema>

export const AddUpdateEnvVarInputSchema = v.union([EnvVarValueSchema, EnvVarGenerateValueSchema])

export type AddUpdateEnvVarInputSchema = v.InferOutput<typeof AddUpdateEnvVarInputSchema>

export const PreviewInputSchema = v.object({
  imagePath: v.pipe(
    v.string(),
    v.description(
      "Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary).",
    ),
    v.metadata({ examples: ['docker.io/library/nginx:latest'] }),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA.",
      ),
      v.metadata({ examples: ['preview'] }),
    ),
  ),
  plan: v.optional(PlanSchema),
})

export type PreviewInputSchema = v.InferOutput<typeof PreviewInputSchema>

export const HeaderSchema = v.object({
  id: v.string(),
  path: v.string(),
  name: v.string(),
  value: v.string(),
})

export type HeaderSchema = v.InferOutput<typeof HeaderSchema>

export const NotificationOverrideWithCursorSchema = v.object({
  override: v.object({
    serviceId: v.string(),
    previewNotificationsEnabled: v.lazy(
      () =>
        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
    ),
    notificationsToSend: v.lazy(
      () =>
        Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
    ),
  }),
  cursor: CursorSchema,
})

export type NotificationOverrideWithCursorSchema = v.InferOutput<
  typeof NotificationOverrideWithCursorSchema
>

export const OwnerSchema = v.object({
  id: v.string(),
  name: v.string(),
  email: v.string(),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
  twoFactorAuthEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether two-factor authentication is enabled for the owner. Only present if `type` is `user`.',
      ),
    ),
  ),
  type: v.picklist(['user', 'team']),
})

export type OwnerSchema = v.InferOutput<typeof OwnerSchema>

export const TeamMemberRoleSchema = v.pipe(
  v.picklist([
    'ADMIN',
    'DEVELOPER',
    'WORKSPACE_CONTRIBUTOR',
    'WORKSPACE_BILLING',
    'WORKSPACE_VIEWER',
  ]),
  v.description("The member's workspace role. Values are always returned in uppercase."),
  v.metadata({ examples: ['DEVELOPER'] }),
)

export type TeamMemberRoleSchema = v.InferOutput<typeof TeamMemberRoleSchema>

export const TeamMemberSchema = v.object({
  userId: v.string(),
  name: v.string(),
  email: v.string(),
  status: v.picklist(['active', 'inactive']),
  role: TeamMemberRoleSchema,
  mfaEnabled: v.boolean(),
})

export type TeamMemberSchema = v.InferOutput<typeof TeamMemberSchema>

export const TeamMembersSchema = v.array(TeamMemberSchema)

export type TeamMembersSchema = v.InferOutput<typeof TeamMembersSchema>

export const OwnerWithCursorSchema = v.partial(
  v.object({ owner: OwnerSchema, cursor: CursorSchema }),
)

export type OwnerWithCursorSchema = v.InferOutput<typeof OwnerWithCursorSchema>

export const RouteSchema = v.object({
  id: v.string(),
  type: RouteTypeSchema,
  source: v.string(),
  destination: v.string(),
  priority: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Redirect and Rewrite Rules are applied in priority order starting at 0'),
  ),
})

export type RouteSchema = v.InferOutput<typeof RouteSchema>

export const HeaderWithCursorSchema = v.object({ header: HeaderSchema, cursor: v.string() })

export type HeaderWithCursorSchema = v.InferOutput<typeof HeaderWithCursorSchema>

export const RouteWithCursorSchema = v.object({ route: RouteSchema, cursor: v.string() })

export type RouteWithCursorSchema = v.InferOutput<typeof RouteWithCursorSchema>

export const RoutePatchSchema = v.object({
  priority: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
    ),
  ),
})

export type RoutePatchSchema = v.InferOutput<typeof RoutePatchSchema>

export const RoutePutSchema = v.object({
  type: RouteTypeSchema,
  source: v.pipe(v.string(), v.metadata({ examples: ['/:bar/foo'] })),
  destination: v.pipe(v.string(), v.metadata({ examples: ['/foo/:bar'] })),
})

export type RoutePutSchema = v.InferOutput<typeof RoutePutSchema>

export const ServiceTypeShortSchema = v.picklist(['static', 'web', 'pserv', 'worker', 'cron'])

export type ServiceTypeShortSchema = v.InferOutput<typeof ServiceTypeShortSchema>

export const EnvVarSchema = v.object({ key: v.string(), value: v.string() })

export type EnvVarSchema = v.InferOutput<typeof EnvVarSchema>

export const EnvVarWithCursorSchema = v.object({ envVar: EnvVarSchema, cursor: CursorSchema })

export type EnvVarWithCursorSchema = v.InferOutput<typeof EnvVarWithCursorSchema>

export const CustomDomainSchema = v.object({
  id: v.string(),
  name: v.string(),
  domainType: v.picklist(['apex', 'subdomain']),
  publicSuffix: v.string(),
  redirectForName: v.string(),
  verificationStatus: v.picklist(['verified', 'unverified']),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  server: v.optional(v.partial(v.object({ id: v.string(), name: v.string() }))),
})

export type CustomDomainSchema = v.InferOutput<typeof CustomDomainSchema>

export const CustomDomainWithCursorSchema = v.object({
  customDomain: CustomDomainSchema,
  cursor: CursorSchema,
})

export type CustomDomainWithCursorSchema = v.InferOutput<typeof CustomDomainWithCursorSchema>

export const ErrorSchema = v.partial(
  v.object({
    id: v.string(),
    message: v.string(),
    code: v.pipe(
      v.string(),
      v.description(
        'A stable, machine-readable identifier present on specific errors that clients can handle specially. Each endpoint documents the codes it can return. The errorCode schema lists the full vocabulary of codes.',
      ),
    ),
  }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const ErrorCodeSchema = v.pipe(
  v.picklist([
    'insufficient_token_scope',
    'multiple_regions',
    'duplicate_saved_search_name',
    'too_many_resources',
    'preauth_consent_required',
    'preauth_declined',
    'preauth_attempt_spent',
    'preauth_no_payment_method',
    'preauth_unavailable',
    'cursor_origin_receipt_expired',
    'cursor_origin_receipt_invalid',
    'sandbox_not_running',
    'snapshot_creating',
    'snapshot_not_available',
    'snapshot_plan_mismatch',
    'snapshot_not_found',
    'build_not_found',
    'build_not_succeeded',
    'invalid_sandbox_group_id',
    'invalid_snapshot_id',
    'invalid_owner_id',
    'invalid_status',
    'invalid_cursor',
    'invalid_limit',
    'invalid_snapshot_name',
    'invalid_sandbox_name',
    'sandbox_group_suspended',
    'sandbox_group_limit_reached',
    'default_sandbox_group_not_deletable',
    'invalid_sandbox_plan',
    'invalid_timeout_seconds',
    'build_source_region_mismatch',
    'image_in_use',
  ]),
  v.description(
    'The machine-readable codes that can appear in the error object\'s "code" field. The field is a plain string so new codes are not breaking changes; this vocabulary exists so generated clients get typed constants. OpenAPI cannot deprecate individual enum values, so deprecation notes live in x-enum-descriptions.',
  ),
)

export type ErrorCodeSchema = v.InferOutput<typeof ErrorCodeSchema>

export const KeyValuePlanSchema = v.picklist([
  'free',
  'starter',
  'standard',
  'pro',
  'pro_plus',
  'custom',
  '256mb',
  '1g',
  '5g',
  '10g',
  '20g',
  '40g',
])

export type KeyValuePlanSchema = v.InferOutput<typeof KeyValuePlanSchema>

export const MaxmemoryPolicySchema = v.pipe(
  v.picklist([
    'noeviction',
    'allkeys_lfu',
    'allkeys_lru',
    'allkeys_random',
    'volatile_lfu',
    'volatile_lru',
    'volatile_random',
    'volatile_ttl',
  ]),
  v.description('The eviction policy for the Key Value instance'),
)

export type MaxmemoryPolicySchema = v.InferOutput<typeof MaxmemoryPolicySchema>

export const PersistenceModeSchema = v.pipe(
  v.picklist(['journal_snapshot', 'snapshot', 'off']),
  v.description(
    "The persistence mode for the Key Value instance. The default for paid instances is journal_snapshot (both journaling and snapshots). Only turn off persistence if you're using this Key Value instance as a cache and are okay with losing data. Free instances do not have persistence.",
  ),
)

export type PersistenceModeSchema = v.InferOutput<typeof PersistenceModeSchema>

export const KeyValuePOSTInputSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the Key Value instance')),
    ownerId: v.pipe(v.string(), v.description('The ID of the owner of the Key Value instance')),
    plan: KeyValuePlanSchema,
    region: v.optional(RegionSchema),
    environmentId: v.optional(v.string()),
    maxmemoryPolicy: v.optional(MaxmemoryPolicySchema),
    persistenceMode: v.optional(PersistenceModeSchema),
    ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
  }),
  v.description('Input type for creating a Key Value instance'),
)

export type KeyValuePOSTInputSchema = v.InferOutput<typeof KeyValuePOSTInputSchema>

export const KeyValuePATCHInputSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the Key Value instance')),
      plan: KeyValuePlanSchema,
      maxmemoryPolicy: MaxmemoryPolicySchema,
      persistenceMode: PersistenceModeSchema,
      ipAllowList: v.array(CidrBlockAndDescriptionSchema),
    }),
  ),
  v.description('Input type for updating a Key Value instance'),
)

export type KeyValuePATCHInputSchema = v.InferOutput<typeof KeyValuePATCHInputSchema>

export const DatabaseStatusSchema = v.picklist([
  'creating',
  'available',
  'unavailable',
  'config_restart',
  'suspended',
  'maintenance_scheduled',
  'maintenance_in_progress',
  'recovery_failed',
  'recovery_in_progress',
  'unknown',
  'updating_instance',
])

export type DatabaseStatusSchema = v.InferOutput<typeof DatabaseStatusSchema>

export const KeyValueOptionsSchema = v.pipe(
  v.partial(v.object({ maxmemoryPolicy: v.string(), persistenceMode: PersistenceModeSchema })),
  v.description('Options for a Key Value instance'),
)

export type KeyValueOptionsSchema = v.InferOutput<typeof KeyValueOptionsSchema>

export const KeyValueSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the Key Value instance')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation time of the Key Value instance'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last updated time of the Key Value instance'),
    ),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: KeyValuePlanSchema,
    name: v.pipe(v.string(), v.description('The name of the Key Value instance')),
    owner: OwnerSchema,
    options: KeyValueOptionsSchema,
    ipAllowList: v.pipe(
      v.array(CidrBlockAndDescriptionSchema),
      v.description('The IP allow list for the Key Value instance'),
    ),
    environmentId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the environment the Key Value instance is associated with'),
      ),
    ),
    version: v.pipe(v.string(), v.description('The version of Key Value')),
    dashboardUrl: v.pipe(
      v.string(),
      v.description('The URL to view the Key Value instance in the Render Dashboard'),
    ),
  }),
  v.description('A Key Value instance'),
)

export type KeyValueSchema = v.InferOutput<typeof KeyValueSchema>

export const KeyValueWithCursorSchema = v.object({ keyValue: KeyValueSchema, cursor: CursorSchema })

export type KeyValueWithCursorSchema = v.InferOutput<typeof KeyValueWithCursorSchema>

export const KeyValueDetailSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the Key Value instance')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation time of the Key Value instance'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last updated time of the Key Value instance'),
    ),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: KeyValuePlanSchema,
    name: v.pipe(v.string(), v.description('The name of the Key Value instance')),
    owner: OwnerSchema,
    options: KeyValueOptionsSchema,
    ipAllowList: v.pipe(
      v.array(CidrBlockAndDescriptionSchema),
      v.description('The IP allow list for the Key Value instance'),
    ),
    environmentId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the environment the Key Value instance is associated with'),
      ),
    ),
    version: v.pipe(v.string(), v.description('The version of Key Value')),
    maintenance: v.optional(v.unknown()),
  }),
  v.description('A Key Value instance'),
)

export type KeyValueDetailSchema = v.InferOutput<typeof KeyValueDetailSchema>

export const KeyValueConnectionInfoSchema = v.pipe(
  v.object({
    internalConnectionString: v.pipe(
      v.string(),
      v.description('The connection string to use from within Render'),
    ),
    externalConnectionString: v.pipe(
      v.string(),
      v.description('The connection string to use from outside Render'),
    ),
    cliCommand: v.pipe(
      v.string(),
      v.description(
        'The CLI (redis-cli or valkey-cli) command to connect to the Key Value instance',
      ),
    ),
  }),
  v.description('A Key Value instance'),
)

export type KeyValueConnectionInfoSchema = v.InferOutput<typeof KeyValueConnectionInfoSchema>

export const RedisPlanSchema = v.picklist([
  'free',
  'starter',
  'standard',
  'pro',
  'pro_plus',
  'custom',
  '256mb',
  '1g',
  '5g',
  '10g',
  '20g',
  '40g',
])

export type RedisPlanSchema = v.InferOutput<typeof RedisPlanSchema>

export const RedisPOSTInputSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the Redis instance')),
    ownerId: v.pipe(v.string(), v.description('The ID of the owner of the Redis instance')),
    plan: RedisPlanSchema,
    region: v.optional(RegionSchema),
    environmentId: v.optional(v.string()),
    maxmemoryPolicy: v.optional(MaxmemoryPolicySchema),
    persistenceMode: v.optional(PersistenceModeSchema),
    ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
  }),
  v.description('Input type for creating a Redis instance'),
)

export type RedisPOSTInputSchema = v.InferOutput<typeof RedisPOSTInputSchema>

export const RedisPATCHInputSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the Redis instance')),
      plan: RedisPlanSchema,
      maxmemoryPolicy: MaxmemoryPolicySchema,
      persistenceMode: PersistenceModeSchema,
      ipAllowList: v.array(CidrBlockAndDescriptionSchema),
    }),
  ),
  v.description('Input type for updating a Redis instance'),
)

export type RedisPATCHInputSchema = v.InferOutput<typeof RedisPATCHInputSchema>

export const RedisOptionsSchema = v.pipe(
  v.partial(v.object({ maxmemoryPolicy: v.string(), persistenceMode: PersistenceModeSchema })),
  v.description('Options for a Redis instance'),
)

export type RedisOptionsSchema = v.InferOutput<typeof RedisOptionsSchema>

export const RedisSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the Redis instance')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation time of the Redis instance'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last updated time of the Redis instance'),
    ),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: RedisPlanSchema,
    name: v.pipe(v.string(), v.description('The name of the Redis instance')),
    owner: OwnerSchema,
    options: RedisOptionsSchema,
    ipAllowList: v.pipe(
      v.array(CidrBlockAndDescriptionSchema),
      v.description('The IP allow list for the Redis instance'),
    ),
    environmentId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the environment the Redis instance is associated with'),
      ),
    ),
    version: v.pipe(v.string(), v.description('The version of Redis')),
    dashboardUrl: v.pipe(
      v.string(),
      v.description('The URL to view the Redis instance in the Render Dashboard'),
    ),
  }),
  v.description('A Redis instance'),
)

export type RedisSchema = v.InferOutput<typeof RedisSchema>

export const RedisWithCursorSchema = v.object({ redis: RedisSchema, cursor: CursorSchema })

export type RedisWithCursorSchema = v.InferOutput<typeof RedisWithCursorSchema>

export const RedisDetailSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the Redis instance')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation time of the Redis instance'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The last updated time of the Redis instance'),
    ),
    status: DatabaseStatusSchema,
    region: RegionSchema,
    plan: RedisPlanSchema,
    name: v.pipe(v.string(), v.description('The name of the Redis instance')),
    owner: OwnerSchema,
    options: RedisOptionsSchema,
    ipAllowList: v.pipe(
      v.array(CidrBlockAndDescriptionSchema),
      v.description('The IP allow list for the Redis instance'),
    ),
    environmentId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the environment the Redis instance is associated with'),
      ),
    ),
    version: v.pipe(v.string(), v.description('The version of Redis')),
    maintenance: v.optional(
      v.object({
        id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
        type: v.string(),
        scheduledAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        pendingMaintenanceBy: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'If present, the maintenance run cannot be scheduled for later than this date-time.',
            ),
          ),
        ),
        state: v.lazy(() => Paths1maintenanceGetParameters2SchemaItems),
      }),
    ),
  }),
  v.description('A Redis instance'),
)

export type RedisDetailSchema = v.InferOutput<typeof RedisDetailSchema>

export const RedisConnectionInfoSchema = v.pipe(
  v.object({
    internalConnectionString: v.pipe(
      v.string(),
      v.description('The connection string to use from within Render'),
    ),
    externalConnectionString: v.pipe(
      v.string(),
      v.description('The connection string to use from outside Render'),
    ),
    redisCLICommand: v.pipe(
      v.string(),
      v.description('The Redis CLI command to connect to the Redis instance'),
    ),
  }),
  v.description('A Redis instance'),
)

export type RedisConnectionInfoSchema = v.InferOutput<typeof RedisConnectionInfoSchema>

export const DeployModeSchema = v.pipe(
  v.optional(v.picklist(['deploy_only', 'build_and_deploy']), 'build_and_deploy'),
  v.description(
    'Controls deployment behavior when triggering a deploy.\n\n- `deploy_only`: Deploy the last successful build without rebuilding (minimizes downtime)\n- `build_and_deploy`: Build new code and deploy it (default behavior when not specified)\n\n**Note:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with\n`commitId`, `imageUrl`, or `clearCache`, as those are build related fields.\n',
  ),
)

export type DeployModeSchema = v.InferOutput<typeof DeployModeSchema>

export const ProjectSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the project')),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the project')),
    owner: OwnerSchema,
    environmentIds: v.pipe(
      v.array(v.pipe(v.string(), v.description('The ID of the environment'))),
      v.description('The environments associated with the project'),
    ),
  }),
  v.description('A project is a collection of environments'),
)

export type ProjectSchema = v.InferOutput<typeof ProjectSchema>

export const ProjectWithCursorSchema = v.object({ project: ProjectSchema, cursor: CursorSchema })

export type ProjectWithCursorSchema = v.InferOutput<typeof ProjectWithCursorSchema>

export const ProtectedStatusSchema = v.pipe(
  v.picklist(['unprotected', 'protected']),
  v.description(
    'Indicates whether an environment is `unprotected` or `protected`. Only admin users can perform destructive actions in `protected` environments.',
  ),
)

export type ProtectedStatusSchema = v.InferOutput<typeof ProtectedStatusSchema>

export const NetworkIsolationEnabledSchema = v.pipe(
  v.boolean(),
  v.description('Indicates whether network connections across environments are allowed.'),
)

export type NetworkIsolationEnabledSchema = v.InferOutput<typeof NetworkIsolationEnabledSchema>

export const ProjectPOSTEnvironmentInputSchema = v.object({
  name: v.string(),
  protectedStatus: v.optional(ProtectedStatusSchema),
  networkIsolationEnabled: v.optional(NetworkIsolationEnabledSchema),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
})

export type ProjectPOSTEnvironmentInputSchema = v.InferOutput<
  typeof ProjectPOSTEnvironmentInputSchema
>

export const ProjectPOSTInputSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the project')),
  ownerId: v.pipe(v.string(), v.description('The ID of the owner that the project belongs to')),
  environments: v.pipe(
    v.array(ProjectPOSTEnvironmentInputSchema),
    v.description('The environments to create when creating the project'),
  ),
})

export type ProjectPOSTInputSchema = v.InferOutput<typeof ProjectPOSTInputSchema>

export const ProjectPATCHInputSchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.description('Input type for updating a project'),
)

export type ProjectPATCHInputSchema = v.InferOutput<typeof ProjectPATCHInputSchema>

export const EnvironmentPOSTInputSchema = v.object({
  name: v.string(),
  projectId: v.string(),
  protectedStatus: v.optional(ProtectedStatusSchema),
  networkIsolationEnabled: v.optional(NetworkIsolationEnabledSchema),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
})

export type EnvironmentPOSTInputSchema = v.InferOutput<typeof EnvironmentPOSTInputSchema>

export const EnvironmentResourcesPOSTInputSchema = v.object({
  resourceIds: v.array(
    v.pipe(
      v.string(),
      v.description('The ID of an env group, a service, a Postgres database, or a Redis instance'),
    ),
  ),
})

export type EnvironmentResourcesPOSTInputSchema = v.InferOutput<
  typeof EnvironmentResourcesPOSTInputSchema
>

export const EnvironmentPATCHInputSchema = v.partial(
  v.object({
    name: v.string(),
    networkIsolationEnabled: NetworkIsolationEnabledSchema,
    protectedStatus: ProtectedStatusSchema,
    ipAllowList: v.array(CidrBlockAndDescriptionSchema),
  }),
)

export type EnvironmentPATCHInputSchema = v.InferOutput<typeof EnvironmentPATCHInputSchema>

export const EnvironmentSchema = v.object({
  id: v.string(),
  name: v.string(),
  projectId: v.string(),
  databasesIds: v.array(v.string()),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
  redisIds: v.array(v.string()),
  serviceIds: v.array(v.string()),
  envGroupIds: v.array(v.string()),
  protectedStatus: ProtectedStatusSchema,
  networkIsolationEnabled: NetworkIsolationEnabledSchema,
})

export type EnvironmentSchema = v.InferOutput<typeof EnvironmentSchema>

export const EnvironmentWithCursorSchema = v.pipe(
  v.object({ environment: EnvironmentSchema, cursor: CursorSchema }),
  v.description('An environment with a cursor'),
)

export type EnvironmentWithCursorSchema = v.InferOutput<typeof EnvironmentWithCursorSchema>

export const EnvGroupPOSTInputSchema = v.object({
  name: v.string(),
  ownerId: v.string(),
  envVars: Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
  secretFiles: v.optional(
    v.array(
      v.lazy(
        () => Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
      ),
    ),
  ),
  serviceIds: v.optional(
    v.array(v.pipe(v.string(), v.description('List of serviceIds to link the envGroup to'))),
  ),
  environmentId: v.optional(v.string()),
})

export type EnvGroupPOSTInputSchema = v.InferOutput<typeof EnvGroupPOSTInputSchema>

export const EnvGroupPATCHInputSchema = v.object({ name: v.string() })

export type EnvGroupPATCHInputSchema = v.InferOutput<typeof EnvGroupPATCHInputSchema>

export const EnvGroupLinkSchema = v.object({
  id: v.string(),
  name: v.string(),
  type: ServiceTypeShortSchema,
})

export type EnvGroupLinkSchema = v.InferOutput<typeof EnvGroupLinkSchema>

export const EnvGroupMetaSchema = v.object({
  id: v.string(),
  name: v.string(),
  ownerId: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  serviceLinks: v.pipe(
    v.array(EnvGroupLinkSchema),
    v.description('List of serviceIds linked to the envGroup'),
  ),
  environmentId: v.optional(v.string()),
})

export type EnvGroupMetaSchema = v.InferOutput<typeof EnvGroupMetaSchema>

export const SecretFileSchema = v.object({ name: v.string(), content: v.string() })

export type SecretFileSchema = v.InferOutput<typeof SecretFileSchema>

export const EnvGroupSchema = v.intersect([
  EnvGroupMetaSchema,
  v.partial(
    v.object({
      envVars: v.pipe(
        v.array(EnvVarSchema),
        v.description(
          "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
        ),
      ),
      secretFiles: v.pipe(
        v.array(SecretFileSchema),
        v.description(
          "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
        ),
      ),
    }),
  ),
])

export type EnvGroupSchema = v.InferOutput<typeof EnvGroupSchema>

export const SecretFileWithCursorSchema = v.object({
  secretFile: SecretFileSchema,
  cursor: CursorSchema,
})

export type SecretFileWithCursorSchema = v.InferOutput<typeof SecretFileWithCursorSchema>

export const ReadReplicaInputSchema = v.object({
  name: v.pipe(v.string(), v.description('The display name of the replica instance.')),
})

export type ReadReplicaInputSchema = v.InferOutput<typeof ReadReplicaInputSchema>

export const ReadReplicasInputSchema = v.array(ReadReplicaInputSchema)

export type ReadReplicasInputSchema = v.InferOutput<typeof ReadReplicasInputSchema>

export const PostgresVersionSchema = v.pipe(
  v.picklist(['11', '12', '13', '14', '15', '16', '17', '18']),
  v.description('The PostgreSQL version'),
)

export type PostgresVersionSchema = v.InferOutput<typeof PostgresVersionSchema>

export const PostgresPOSTInputSchema = v.pipe(
  v.object({
    databaseName: v.optional(v.string(), 'randomly generated'),
    databaseUser: v.optional(v.string(), 'randomly generated'),
    datadogAPIKey: v.optional(
      v.pipe(
        v.string(),
        v.description('The Datadog API key for the Datadog agent to monitor the new database.'),
      ),
    ),
    datadogSite: v.optional(
      v.pipe(
        v.string(),
        v.description("Datadog region to use for monitoring the new database. Defaults to 'US1'."),
        v.metadata({ examples: ['US1'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the database as it will appear in the Render Dashboard'),
    ),
    enableHighAvailability: v.optional(v.boolean(), false),
    environmentId: v.optional(v.string()),
    ownerId: v.pipe(
      v.string(),
      v.description('The ID of the workspace to create the database for'),
    ),
    plan: v.picklist([
      'free',
      'starter',
      'standard',
      'pro',
      'pro_plus',
      'custom',
      'basic_256mb',
      'basic_1gb',
      'basic_4gb',
      'pro_4gb',
      'pro_8gb',
      'pro_16gb',
      'pro_32gb',
      'pro_64gb',
      'pro_128gb',
      'pro_192gb',
      'pro_256gb',
      'pro_384gb',
      'pro_512gb',
      'accelerated_16gb',
      'accelerated_32gb',
      'accelerated_64gb',
      'accelerated_128gb',
      'accelerated_256gb',
      'accelerated_384gb',
      'accelerated_512gb',
      'accelerated_768gb',
      'accelerated_1024gb',
      '0.1c-256mb',
      '0.5c-1g',
      '1c-2g',
      '1c-4g',
      '2c-4g',
      '2c-8g',
      '2c-16g',
      '4c-16g',
      '4c-32g',
      '8c-32g',
      '8c-64g',
      '16c-64g',
      '16c-128g',
      '32c-128g',
      '32c-256g',
      '48c-192g',
      '48c-384g',
      '64c-256g',
      '64c-512g',
      '96c-384g',
      '96c-768g',
      '128c-512g',
      '128c-1024g',
    ]),
    diskSizeGB: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of gigabytes of disk space to allocate for the database'),
      ),
    ),
    enableDiskAutoscaling: v.optional(v.boolean(), false),
    connectionPool: v.pipe(
      v.optional(v.string(), 'none'),
      v.description("What connection pool to use (if any) out of 'pgbouncer' and 'none'"),
    ),
    region: v.optional(RegionSchema),
    ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
    readReplicas: v.optional(ReadReplicasInputSchema),
    version: PostgresVersionSchema,
  }),
  v.description('Input for creating a database'),
)

export type PostgresPOSTInputSchema = v.InferOutput<typeof PostgresPOSTInputSchema>

export const PostgresPATCHInputSchema = v.object({
  name: v.optional(v.string()),
  plan: v.optional(v.unknown()),
  diskSizeGB: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of gigabytes of disk space to allocate for the database'),
    ),
  ),
  enableDiskAutoscaling: v.optional(v.boolean()),
  connectionPool: v.pipe(
    v.optional(v.string(), 'none'),
    v.description("What connection pool to use (if any) out of 'pgbouncer' and 'none'"),
  ),
  enableHighAvailability: v.optional(v.boolean()),
  datadogAPIKey: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
      ),
    ),
  ),
  datadogSite: v.optional(
    v.pipe(
      v.string(),
      v.description("Datadog region to use for monitoring the new database. Defaults to 'US1'."),
      v.metadata({ examples: ['US1'] }),
    ),
  ),
  ipAllowList: v.optional(v.array(CidrBlockAndDescriptionSchema)),
  readReplicas: v.optional(ReadReplicasInputSchema),
})

export type PostgresPATCHInputSchema = v.InferOutput<typeof PostgresPATCHInputSchema>

export const ReadReplicaSchema = v.object({
  id: v.pipe(v.string(), v.description('The replica instance identifier.')),
  name: v.pipe(v.string(), v.description('The display name of the replica instance.')),
})

export type ReadReplicaSchema = v.InferOutput<typeof ReadReplicaSchema>

export const ReadReplicasSchema = v.array(ReadReplicaSchema)

export type ReadReplicasSchema = v.InferOutput<typeof ReadReplicasSchema>

export const PostgresConnectionInfoSchema = v.object({
  password: v.string(),
  internalConnectionString: v.string(),
  externalConnectionString: v.string(),
  internalConnectionPoolString: v.optional(v.string()),
  externalConnectionPoolString: v.optional(v.string()),
  psqlCommand: v.string(),
})

export type PostgresConnectionInfoSchema = v.InferOutput<typeof PostgresConnectionInfoSchema>

export const DatabaseRoleSchema = v.picklist(['primary', 'replica'])

export type DatabaseRoleSchema = v.InferOutput<typeof DatabaseRoleSchema>

export const PostgresSchema = v.object({
  id: v.string(),
  ipAllowList: v.array(CidrBlockAndDescriptionSchema),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiresAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time at which the database will be expire. Applies to free tier databases only.',
      ),
    ),
  ),
  databaseName: v.string(),
  databaseUser: v.string(),
  environmentId: v.optional(v.string()),
  highAvailabilityEnabled: v.boolean(),
  name: v.string(),
  owner: OwnerSchema,
  plan: v.unknown(),
  diskSizeGB: v.optional(v.pipe(v.number(), v.integer())),
  primaryPostgresID: v.optional(v.string()),
  region: RegionSchema,
  readReplicas: ReadReplicasSchema,
  role: DatabaseRoleSchema,
  status: DatabaseStatusSchema,
  version: PostgresVersionSchema,
  suspended: v.picklist(['suspended', 'not_suspended']),
  suspenders: v.array(SuspenderTypeSchema),
  dashboardUrl: v.pipe(
    v.string(),
    v.description('The URL to view the Postgres instance in the Render Dashboard'),
  ),
  diskAutoscalingEnabled: v.boolean(),
  connectionPool: v.pipe(
    v.string(),
    v.description("What connection pool to use (if any) out of 'pgbouncer' and 'none'"),
  ),
})

export type PostgresSchema = v.InferOutput<typeof PostgresSchema>

export const PostgresWithCursorSchema = v.object({ postgres: PostgresSchema, cursor: CursorSchema })

export type PostgresWithCursorSchema = v.InferOutput<typeof PostgresWithCursorSchema>

export const PostgresDetailSchema = v.object({
  id: v.string(),
  ipAllowList: v.array(CidrBlockAndDescriptionSchema),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiresAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time at which the database will be expire. Applies to free tier databases only.',
      ),
    ),
  ),
  dashboardUrl: v.pipe(
    v.string(),
    v.description('The URL to view the Postgres instance in the Render Dashboard'),
  ),
  databaseName: v.string(),
  databaseUser: v.string(),
  environmentId: v.optional(v.string()),
  highAvailabilityEnabled: v.boolean(),
  maintenance: v.optional(v.unknown()),
  name: v.string(),
  owner: OwnerSchema,
  plan: v.unknown(),
  diskSizeGB: v.optional(v.pipe(v.number(), v.integer())),
  primaryPostgresID: v.optional(v.string()),
  region: RegionSchema,
  readReplicas: ReadReplicasSchema,
  role: DatabaseRoleSchema,
  status: DatabaseStatusSchema,
  version: PostgresVersionSchema,
  suspended: v.picklist(['suspended', 'not_suspended']),
  suspenders: v.array(SuspenderTypeSchema),
  diskAutoscalingEnabled: v.boolean(),
  connectionPool: v.pipe(
    v.string(),
    v.description("What connection pool to use (if any) out of 'pgbouncer' and 'none'"),
  ),
})

export type PostgresDetailSchema = v.InferOutput<typeof PostgresDetailSchema>

export const CronJobRunSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the run')),
    status: v.picklist(['pending', 'successful', 'unsuccessful', 'canceled']),
    startedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
      ),
    ),
    finishedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-07-15T07:20:05.777035-07:00'] }),
      ),
    ),
    triggeredBy: v.optional(
      v.pipe(v.string(), v.description('user who triggered the cron job run')),
    ),
    canceledBy: v.optional(v.pipe(v.string(), v.description('user who canceled the cron job run'))),
  }),
  v.description('A run of a cron job'),
)

export type CronJobRunSchema = v.InferOutput<typeof CronJobRunSchema>

export const SandboxWithCursorSchema = v.pipe(
  v.object({
    sandbox: v.lazy(() => Paths1sandboxesPostResponses201ContentApplication1jsonSchemaAllOf0),
    cursor: CursorSchema,
  }),
  v.description('A sandbox with a cursor for fetching the next page of results.'),
)

export type SandboxWithCursorSchema = v.InferOutput<typeof SandboxWithCursorSchema>

export const ExecutionWithCursorSchema = v.pipe(
  v.object({
    execution: Paths1sandboxes1SandboxId1execs1ExecIdGetResponses200ContentApplication1jsonSchema,
    cursor: CursorSchema,
  }),
  v.description('A sandbox execution with a cursor for fetching the next page of results.'),
)

export type ExecutionWithCursorSchema = v.InferOutput<typeof ExecutionWithCursorSchema>

export const SandboxSnapshotWithCursorSchema = v.pipe(
  v.object({
    snapshot: Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema,
    cursor: CursorSchema,
  }),
  v.description('A sandbox snapshot with a cursor for fetching the next page of results.'),
)

export type SandboxSnapshotWithCursorSchema = v.InferOutput<typeof SandboxSnapshotWithCursorSchema>

export const SandboxBuildWithCursorSchema = v.pipe(
  v.object({
    build: Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema,
    cursor: CursorSchema,
  }),
  v.description('A sandbox build with a cursor for fetching the next page of results.'),
)

export type SandboxBuildWithCursorSchema = v.InferOutput<typeof SandboxBuildWithCursorSchema>

export const SandboxGroupWithCursorSchema = v.pipe(
  v.object({
    sandboxGroup: Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
    cursor: CursorSchema,
  }),
  v.description('A sandbox group with a cursor for fetching the next page of results.'),
)

export type SandboxGroupWithCursorSchema = v.InferOutput<typeof SandboxGroupWithCursorSchema>

export const BlueprintWithCursorSchema = v.pipe(
  v.object({
    blueprint: Paths1blueprints1BlueprintIdPatchResponses200ContentApplication1jsonSchema,
    cursor: CursorSchema,
  }),
  v.description('A Blueprint with a cursor'),
)

export type BlueprintWithCursorSchema = v.InferOutput<typeof BlueprintWithCursorSchema>

export const SyncWithCursorSchema = v.pipe(
  v.object({
    sync: v.object({
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^exe-[0-9a-z]{20}$/)),
        v.metadata({ examples: ['exe-cph1rs3idesc73a2b2mg'] }),
      ),
      commit: v.object({ id: v.string() }),
      startedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      completedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      state: v.picklist(['created', 'pending', 'running', 'error', 'success']),
    }),
    cursor: CursorSchema,
  }),
  v.description('A Blueprint sync with a cursor'),
)

export type SyncWithCursorSchema = v.InferOutput<typeof SyncWithCursorSchema>

export const ServiceEventWithCursorSchema = v.pipe(
  v.object({
    event: v.object({
      id: Paths1events1EventIdParameters0Schema,
      timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      serviceId: v.string(),
      type: EventTypeParamSchemaAnyOf0ParamsSchema,
      details: v.lazy(
        () =>
          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0,
      ),
    }),
    cursor: CursorSchema,
  }),
  v.description('A service event with a cursor'),
)

export type ServiceEventWithCursorSchema = v.InferOutput<typeof ServiceEventWithCursorSchema>

export const JobWithCursorSchema = v.object({
  job: Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type JobWithCursorSchema = v.InferOutput<typeof JobWithCursorSchema>

export const UserSchema = v.object({
  id: v.pipe(v.string(), v.description("The authenticated user's ID.")),
  email: v.string(),
  name: v.string(),
})

export type UserSchema = v.InferOutput<typeof UserSchema>

export const WebhookWithCursorSchema = v.object({
  webhook: Paths1webhooksPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WebhookWithCursorSchema = v.InferOutput<typeof WebhookWithCursorSchema>

export const WebhookEventWithCursorSchema = v.object({
  webhookEvent: v.object({
    id: v.pipe(v.string(), v.description('the id of the webhook event')),
    eventId: v.pipe(v.string(), v.description('the id of the event that triggered the webhook')),
    eventType: v.lazy(
      () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
    ),
    sentAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    statusCode: v.optional(v.pipe(v.number(), v.integer())),
    responseBody: v.optional(v.string()),
    error: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'error is populated when an error occurs without a response such as a timeout',
        ),
      ),
    ),
  }),
  cursor: CursorSchema,
})

export type WebhookEventWithCursorSchema = v.InferOutput<typeof WebhookEventWithCursorSchema>

export const ServiceInstanceSchema = v.object({
  id: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type ServiceInstanceSchema = v.InferOutput<typeof ServiceInstanceSchema>

export const OutboundIpsSchema = v.object({
  type: v.pipe(
    v.picklist(['shared', 'dedicated']),
    v.description(
      '`dedicated` if a dedicated IP set applies to the resource, `shared` if its traffic originates from the shared Render IPs for its region.\n',
    ),
  ),
  dedicatedIpId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The dedicated IP set the traffic originates from. Only present when `type` is `dedicated`.',
      ),
      v.metadata({ examples: ['egs-abc123'] }),
    ),
  ),
  ips: v.pipe(
    v.array(v.string()),
    v.description("The IP addresses the resource's outbound traffic originates from."),
  ),
})

export type OutboundIpsSchema = v.InferOutput<typeof OutboundIpsSchema>

export const TaskRunWithCursorSchema = v.object({
  taskRun: Paths1taskRunsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type TaskRunWithCursorSchema = v.InferOutput<typeof TaskRunWithCursorSchema>

export const FlowWithCursorSchema = v.object({
  flow: Paths1flows1FlowIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type FlowWithCursorSchema = v.InferOutput<typeof FlowWithCursorSchema>

export const FlowRunWithCursorSchema = v.object({
  flowRun: Paths1flowRunsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type FlowRunWithCursorSchema = v.InferOutput<typeof FlowRunWithCursorSchema>

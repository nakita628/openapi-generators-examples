import { type } from 'arktype'

export const CursorSchema = type('string')

export type CursorSchema = typeof CursorSchema.infer

export const AuditLogActorSchema = type({
  type: type("'user' | 'rest_api' | 'system'").describe(
    'The type of actor that performed the action',
  ),
  'email?': type('string').describe('Email address of the actor (if applicable)'),
  'id?': type('string').describe('Unique identifier of the actor (if applicable)'),
})

export type AuditLogActorSchema = typeof AuditLogActorSchema.infer

export const AuditLogSchema = type({
  id: type('string').describe('Unique identifier for the audit log entry'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the event occurred (ISO 8601 format)'),
  event: type
    .enumerated(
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
    )
    .describe('The type of event that occurred'),
  status: type("'success' | 'error'").describe('The status of the event'),
  actor: AuditLogActorSchema,
  metadata: type({ '[string]': 'string' }).describe(
    'Additional context information about the event',
  ),
})

export type AuditLogSchema = typeof AuditLogSchema.infer

export const AuditLogWithCursorSchema = type({ cursor: CursorSchema, auditLog: AuditLogSchema })

export type AuditLogWithCursorSchema = typeof AuditLogWithCursorSchema.infer

export const AutoDeploySchema = type("'yes' | 'no'").describe(
  "Deprecated: use `autoDeployTrigger` instead. You can't set both `autoDeploy` and `autoDeployTrigger` in the same request.\n\n- `yes` is equivalent to `autoDeployTrigger: commit`.\n- `no` is equivalent to `autoDeployTrigger: off`.\n",
)

export type AutoDeploySchema = typeof AutoDeploySchema.infer

export const BuildFilterSchema = type({ paths: 'string[]', ignoredPaths: 'string[]' })

export type BuildFilterSchema = typeof BuildFilterSchema.infer

export const NotifySettingSchema = type("'default' | 'notify' | 'ignore'")

export type NotifySettingSchema = typeof NotifySettingSchema.infer

export const RegistryCredentialSummarySchema = type({ id: 'string', name: 'string' })

export type RegistryCredentialSummarySchema = typeof RegistryCredentialSummarySchema.infer

export const SuspenderTypeSchema = type(
  "'admin' | 'billing' | 'user' | 'parent_service' | 'stuck_crashlooping' | 'hipaa_enablement' | 'unknown'",
)

export type SuspenderTypeSchema = typeof SuspenderTypeSchema.infer

export const ServiceTypeSchema = type(
  "'static_site' | 'web_service' | 'private_service' | 'background_worker' | 'cron_job'",
)

export type ServiceTypeSchema = typeof ServiceTypeSchema.infer

export const CidrBlockAndDescriptionSchema = type({
  cidrBlock: 'string',
  description: type('string').describe('User-provided description of the CIDR block'),
})

export type CidrBlockAndDescriptionSchema = typeof CidrBlockAndDescriptionSchema.infer

export const ResourceSchema = type({ id: 'string', name: 'string' })

export type ResourceSchema = typeof ResourceSchema.infer

export const PullRequestPreviewsEnabledSchema = type("'yes' | 'no'").describe(
  'This field has been deprecated. previews.generation should be used in its place.',
)

export type PullRequestPreviewsEnabledSchema = typeof PullRequestPreviewsEnabledSchema.infer

export const PreviewsSchema = type({
  'generation?': type("'off' | 'manual' | 'automatic'").describe('Defaults to "off"'),
})

export type PreviewsSchema = typeof PreviewsSchema.infer

export const BuildPlanSchema = type("'starter' | 'performance'")

export type BuildPlanSchema = typeof BuildPlanSchema.infer

export const RenderSubdomainPolicySchema = type("'enabled' | 'disabled'").describe(
  'Controls whether render.com subdomains are available for the service',
)

export type RenderSubdomainPolicySchema = typeof RenderSubdomainPolicySchema.infer

export const StaticSiteDetailsSchema = type({
  buildCommand: 'string',
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
  'parentServer?': ResourceSchema,
  publishPath: 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  url: 'string',
  buildPlan: BuildPlanSchema,
  'renderSubdomainPolicy?': RenderSubdomainPolicySchema,
})

export type StaticSiteDetailsSchema = typeof StaticSiteDetailsSchema.infer

export const CacheSchema = type({
  profile: "'no-cache' | 'origin-controlled' | 'origin-controlled-all'",
})

export type CacheSchema = typeof CacheSchema.infer

export const ServiceEnvSchema = type(
  "'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust' | 'image'",
).describe('This field has been deprecated, runtime should be used in its place.')

export type ServiceEnvSchema = typeof ServiceEnvSchema.infer

export const RegistryCredentialRegistrySchema = type(
  "'GITHUB' | 'GITLAB' | 'DOCKER' | 'GOOGLE_ARTIFACT' | 'AWS_ECR'",
).describe('The registry to use this credential with')

export type RegistryCredentialRegistrySchema = typeof RegistryCredentialRegistrySchema.infer

export const RegistryCredentialSchema = type({
  id: type('string').describe('Unique identifier for this credential'),
  name: type('string').describe('Descriptive name for this credential'),
  registry: RegistryCredentialRegistrySchema,
  username: type('string').describe('The username associated with the credential'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last updated time for the credential'),
})

export type RegistryCredentialSchema = typeof RegistryCredentialSchema.infer

export const DockerDetailsSchema = type({
  dockerCommand: 'string',
  dockerContext: 'string',
  dockerfilePath: 'string',
  'preDeployCommand?': 'string',
  'registryCredential?': RegistryCredentialSchema,
})

export type DockerDetailsSchema = typeof DockerDetailsSchema.infer

export const NativeEnvironmentDetailsSchema = type({
  buildCommand: 'string',
  startCommand: 'string',
  'preDeployCommand?': 'string',
})

export type NativeEnvironmentDetailsSchema = typeof NativeEnvironmentDetailsSchema.infer

export const EnvSpecificDetailsSchema = type(DockerDetailsSchema).or(NativeEnvironmentDetailsSchema)

export type EnvSpecificDetailsSchema = typeof EnvSpecificDetailsSchema.infer

export const MaintenanceModeSchema = type({
  enabled: 'boolean',
  uri: type('string').describe(
    'The page to be served when [maintenance mode](https://render.com/docs/maintenance-mode) is enabled. When empty, the default maintenance mode page is served.',
  ),
})

export type MaintenanceModeSchema = typeof MaintenanceModeSchema.infer

export const ServerPortSchema = type({ port: 'number.integer', protocol: "'TCP' | 'UDP'" })

export type ServerPortSchema = typeof ServerPortSchema.infer

export const PlanSchema = type
  .enumerated(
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
  )
  .describe(
    "The compute plan to use. Legacy variants (`*_legacy`) identify grandfathered plans no longer offered for new services. Note that base services on any paid compute plan can't create preview instances with the `free` plan.",
  )

export type PlanSchema = typeof PlanSchema.infer

export const RegionSchema = type(
  "'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'",
).describe('Defaults to "oregon"')

export type RegionSchema = typeof RegionSchema.infer

export const ServiceRuntimeSchema = type(
  "'docker' | 'elixir' | 'go' | 'node' | 'python' | 'ruby' | 'rust' | 'image'",
).describe('Runtime')

export type ServiceRuntimeSchema = typeof ServiceRuntimeSchema.infer

export const SshAddressSchema = type('string').describe(
  'The SSH address for the service. Only present for services that have SSH enabled.',
)

export type SshAddressSchema = typeof SshAddressSchema.infer

export const MaxShutdownDelaySecondsSchema = type(
  'number.integer >= 1 & number.integer <= 300',
).describe(
  'The maximum amount of time (in seconds) that Render waits for your application process to exit gracefully after sending it a SIGTERM signal.',
)

export type MaxShutdownDelaySecondsSchema = typeof MaxShutdownDelaySecondsSchema.infer

export const WebServiceDetailsSchema = type({
  'autoscaling?': Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  'cache?': CacheSchema,
  'disk?': type({
    id: Paths1disks1DiskIdParameters0Schema,
    name: 'string',
    sizeGB: 'number.integer',
    mountPath: 'string',
  }),
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  healthCheckPath: 'string',
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
  'maintenanceMode?': MaintenanceModeSchema,
  numInstances: type('number.integer').describe(
    'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
  ),
  openPorts: type(ServerPortSchema).array(),
  'parentServer?': ResourceSchema,
  plan: PlanSchema,
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  'sshAddress?': SshAddressSchema,
  url: 'string',
  buildPlan: BuildPlanSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
  'renderSubdomainPolicy?': RenderSubdomainPolicySchema,
})

export type WebServiceDetailsSchema = typeof WebServiceDetailsSchema.infer

export const PrivateServiceDetailsSchema = type({
  'autoscaling?': Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  'disk?': 'unknown',
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  numInstances: type('number.integer').describe(
    'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
  ),
  openPorts: type(ServerPortSchema).array(),
  'parentServer?': ResourceSchema,
  plan: PlanSchema,
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  'sshAddress?': SshAddressSchema,
  url: 'string',
  buildPlan: BuildPlanSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
})

export type PrivateServiceDetailsSchema = typeof PrivateServiceDetailsSchema.infer

export const BackgroundWorkerDetailsSchema = type({
  'autoscaling?': Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  'disk?': 'unknown',
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  numInstances: type('number.integer').describe(
    'For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service.',
  ),
  'parentServer?': ResourceSchema,
  plan: PlanSchema,
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  'sshAddress?': SshAddressSchema,
  buildPlan: BuildPlanSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
})

export type BackgroundWorkerDetailsSchema = typeof BackgroundWorkerDetailsSchema.infer

export const CronJobDetailsSchema = type({
  env: ServiceEnvSchema,
  envSpecificDetails: EnvSpecificDetailsSchema,
  'lastSuccessfulRunAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  plan: PlanSchema,
  region: RegionSchema,
  runtime: ServiceRuntimeSchema,
  schedule: 'string',
  buildPlan: BuildPlanSchema,
})

export type CronJobDetailsSchema = typeof CronJobDetailsSchema.infer

export const ServiceSchema = type({
  id: 'string',
  'buildSourceId?': Paths1buildSources1BuildSourceIdParameters0Schema.describe(
    'The ID of the Build Source the service builds and deploys from, if any. A git-backed Build Source must be in the same region as the service.',
  ),
  autoDeploy: AutoDeploySchema,
  'autoDeployTrigger?': 'unknown',
  'branch?': 'string',
  'buildFilter?': BuildFilterSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dashboardUrl: type('string').describe('The URL to view the service in the Render Dashboard'),
  'environmentId?': 'string',
  'imagePath?': 'string',
  name: 'string',
  notifyOnFail: NotifySettingSchema,
  ownerId: 'string',
  'registryCredential?': RegistryCredentialSummarySchema,
  'repo?': 'string',
  rootDir: 'string',
  slug: 'string',
  suspended: "'suspended' | 'not_suspended'",
  suspenders: type(SuspenderTypeSchema).array(),
  type: ServiceTypeSchema,
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  serviceDetails: type(
    type(
      type(type(StaticSiteDetailsSchema).or(WebServiceDetailsSchema)).or(
        PrivateServiceDetailsSchema,
      ),
    ).or(BackgroundWorkerDetailsSchema),
  ).or(CronJobDetailsSchema),
})

export type ServiceSchema = typeof ServiceSchema.infer

export const DeployStatusSchema = type(
  "'created' | 'queued' | 'build_in_progress' | 'update_in_progress' | 'live' | 'deactivated' | 'build_failed' | 'update_failed' | 'canceled' | 'pre_deploy_in_progress' | 'pre_deploy_failed'",
)

export type DeployStatusSchema = typeof DeployStatusSchema.infer

export const DeploySchema = type({
  id: 'string',
  'buildId?': type('string').describe(
    'The ID of the build this deploy shipped. Only present for deploys of a build from a Build Source.',
  ),
  'commit?': type({
    'id?': 'string',
    'message?': 'string',
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  'image?': type({
    'ref?': type('string').describe('Image reference used when creating the deploy'),
    'sha?': type('string').describe(
      'SHA that the image reference was resolved to when creating the deploy',
    ),
    'registryCredential?': type('string').describe(
      'Name of credential used to pull the image, if provided',
    ),
  }).describe(
    'Image information used when creating the deploy. Not present for Git-backed deploys',
  ),
  'status?': DeployStatusSchema,
  'trigger?':
    "'api' | 'blueprint_sync' | 'deploy_hook' | 'deployed_by_render' | 'manual' | 'other' | 'new_commit' | 'rollback' | 'service_resumed' | 'service_updated'",
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'finishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DeploySchema = typeof DeploySchema.infer

export const DeployWithCursorSchema = type({ 'deploy?': DeploySchema, 'cursor?': CursorSchema })

export type DeployWithCursorSchema = typeof DeployWithCursorSchema.infer

export const DeployListSchema = type(DeployWithCursorSchema).array()

export type DeployListSchema = typeof DeployListSchema.infer

export const WorkflowVersionWithCursorSchema = type({
  workflowVersion:
    Paths1workflowversions1WorkflowVersionIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WorkflowVersionWithCursorSchema = typeof WorkflowVersionWithCursorSchema.infer

export const WorkflowWithCursorSchema = type({
  workflow: Paths1workflowsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WorkflowWithCursorSchema = typeof WorkflowWithCursorSchema.infer

export const TaskWithCursorSchema = type({
  task: Paths1tasks1TaskIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type TaskWithCursorSchema = typeof TaskWithCursorSchema.infer

export const ServiceAndDeploySchema = type({ 'service?': ServiceSchema, 'deployId?': 'string' })

export type ServiceAndDeploySchema = typeof ServiceAndDeploySchema.infer

export const DedicatedIPStatusSchema = type(
  "'UNKNOWN' | 'CREATING' | 'PENDING' | 'RUNNING' | 'FAILED' | 'DELETING' | 'DELETED'",
).describe('Current status of a dedicated IP set.')

export type DedicatedIPStatusSchema = typeof DedicatedIPStatusSchema.infer

export const DedicatedIPSchema = type({
  id: type('string').describe('Unique identifier for this dedicated IP set.'),
  name: type('string').describe('Descriptive name for this dedicated IP set.'),
  description: type('string').describe('Free-form description for this dedicated IP set.'),
  ownerId: type('string').describe('The ID of the workspace that owns this dedicated IP set.'),
  region: RegionSchema,
  environmentIds: type('string[]').describe(
    'Environments this dedicated IP set applies to. If empty, it applies to all services in the workspace within its region.\n',
  ),
  ips: type('string[]').describe('The IPv4 addresses assigned to this dedicated IP set.\n'),
  status: DedicatedIPStatusSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the dedicated IP set was created.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the dedicated IP set was last updated.'),
})

export type DedicatedIPSchema = typeof DedicatedIPSchema.infer

export const DedicatedIPPOSTSchema = type({
  name: type('string').describe('Name for the dedicated IP set.'),
  'description?': type('string').describe('Free-form description for the dedicated IP set.'),
  ownerId: type('string').describe('The ID of the workspace that will own this dedicated IP set.'),
  region: RegionSchema,
  'environmentIds?': type('string[]').describe(
    'Environments to scope the dedicated IP set to. If omitted or empty, it applies to all services in the workspace within its region.\n',
  ),
}).describe('Input for creating a dedicated IP set.')

export type DedicatedIPPOSTSchema = typeof DedicatedIPPOSTSchema.infer

export const DedicatedIPPATCHSchema = type({
  'name?': 'string',
  'description?': 'string',
  'environmentIds?': 'string[]',
}).describe(
  'Input for updating a dedicated IP set. All fields are optional. Omitted fields are left unchanged. Provide `environmentIds: []` to switch from environment-scoped to workspace-scoped.\n',
)

export type DedicatedIPPATCHSchema = typeof DedicatedIPPATCHSchema.infer

export const ImageSchema = type({
  ownerId: type('string').describe(
    'The ID of the owner for this image. This should match the owner of the service as well as the owner of any specified registry credential.',
  ),
  'registryCredentialId?': type('string').describe(
    'Optional reference to the registry credential passed to the image repository to retrieve this image.',
  ),
  imagePath: type('string').describe(
    'Path to the image used for this server (e.g docker.io/library/nginx:latest).',
  ),
})

export type ImageSchema = typeof ImageSchema.infer

export const DockerDetailsPATCHSchema = type({
  'dockerCommand?': 'string',
  'dockerContext?': 'string',
  'dockerfilePath?': 'string',
  'registryCredentialId?': type('string').describe(
    'Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it.',
  ),
})

export type DockerDetailsPATCHSchema = typeof DockerDetailsPATCHSchema.infer

export const NativeEnvironmentDetailsPATCHSchema = type({
  'buildCommand?': 'string',
  'startCommand?': 'string',
})

export type NativeEnvironmentDetailsPATCHSchema = typeof NativeEnvironmentDetailsPATCHSchema.infer

export const EnvSpecificDetailsPATCHSchema = type(DockerDetailsPATCHSchema).or(
  NativeEnvironmentDetailsPATCHSchema,
)

export type EnvSpecificDetailsPATCHSchema = typeof EnvSpecificDetailsPATCHSchema.infer

export const DockerDetailsPOSTSchema = type({
  'dockerCommand?': 'string',
  'dockerContext?': 'string',
  'dockerfilePath?': type('string').describe('Defaults to "./Dockerfile"'),
  'registryCredentialId?': 'string',
})

export type DockerDetailsPOSTSchema = typeof DockerDetailsPOSTSchema.infer

export const NativeEnvironmentDetailsPOSTSchema = type({
  buildCommand: 'string',
  startCommand: 'string',
}).describe('Fields for native environment (runtime) services')

export type NativeEnvironmentDetailsPOSTSchema = typeof NativeEnvironmentDetailsPOSTSchema.infer

export const EnvSpecificDetailsPOSTSchema = type(DockerDetailsPOSTSchema).or(
  NativeEnvironmentDetailsPOSTSchema,
)

export type EnvSpecificDetailsPOSTSchema = typeof EnvSpecificDetailsPOSTSchema.infer

export const ServiceDiskSchema = type({
  name: 'string',
  mountPath: 'string',
  'sizeGB?': type('number.integer >= 1').describe('Defaults to 1'),
})

export type ServiceDiskSchema = typeof ServiceDiskSchema.infer

export const DiskWithCursorSchema = type({
  disk: Paths1disksPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type DiskWithCursorSchema = typeof DiskWithCursorSchema.infer

export const InstanceIdSchema = type('string').describe(
  "When a service with a disk is scaled, the instanceId is used to identify the instance that the disk is attached to. Each instance's disks get their own snapshots, and can be restored separately.",
)

export type InstanceIdSchema = typeof InstanceIdSchema.infer

export const DiskSnapshotSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'snapshotKey?': 'string',
  'instanceId?': InstanceIdSchema,
})

export type DiskSnapshotSchema = typeof DiskSnapshotSchema.infer

export const SnapshotRestorePOSTSchema = type({
  snapshotKey: 'string',
  'instanceId?': InstanceIdSchema,
})

export type SnapshotRestorePOSTSchema = typeof SnapshotRestorePOSTSchema.infer

export const ServiceWithCursorSchema = type({ service: ServiceSchema, cursor: CursorSchema })

export type ServiceWithCursorSchema = typeof ServiceWithCursorSchema.infer

export const ServiceListSchema = type(ServiceWithCursorSchema).array()

export type ServiceListSchema = typeof ServiceListSchema.infer

export const HeaderInputSchema = type({
  path: type('string').describe(
    'The request path to add the header to. Wildcards will cause headers to be applied to all matching paths.',
  ),
  name: type('string').describe('Header name'),
  value: type('string').describe('Header value'),
})

export type HeaderInputSchema = typeof HeaderInputSchema.infer

export const RouteTypeSchema = type("'redirect' | 'rewrite'")

export type RouteTypeSchema = typeof RouteTypeSchema.infer

export const RoutePostSchema = type({
  type: RouteTypeSchema,
  source: 'string',
  destination: 'string',
  'priority?': type('number.integer').describe(
    'Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list.',
  ),
})

export type RoutePostSchema = typeof RoutePostSchema.infer

export const StaticSiteDetailsPOSTSchema = type({
  'buildCommand?': 'string',
  'headers?': type(HeaderInputSchema).array(),
  'publishPath?': type('string').describe('Defaults to "public"'),
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'routes?': type(RoutePostSchema).array(),
  'renderSubdomainPolicy?': RenderSubdomainPolicySchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
})

export type StaticSiteDetailsPOSTSchema = typeof StaticSiteDetailsPOSTSchema.infer

export const WebServiceDetailsPOSTSchema = type({
  'buildSourceId?': Paths1buildSources1BuildSourceIdParameters0Schema.describe(
    'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
  ),
  'autoscaling?': Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  'disk?': ServiceDiskSchema,
  'env?': ServiceEnvSchema,
  'runtime?': ServiceRuntimeSchema.describe(
    'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
  ),
  'envSpecificDetails?': EnvSpecificDetailsPOSTSchema,
  'healthCheckPath?': 'string',
  'maintenanceMode?': MaintenanceModeSchema,
  'numInstances?': type('number.integer >= 1').describe('Defaults to 1'),
  'plan?': PlanSchema.describe(
    'The compute plan to use. If omitted, defaults to `0.5c-512mb` when creating a new service.',
  ),
  'preDeployCommand?': 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'region?': RegionSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
  'renderSubdomainPolicy?': RenderSubdomainPolicySchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
})

export type WebServiceDetailsPOSTSchema = typeof WebServiceDetailsPOSTSchema.infer

export const PaidPlanSchema = type
  .enumerated(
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
  )
  .describe('Defaults to `0.5c-512mb` when creating a new service.')

export type PaidPlanSchema = typeof PaidPlanSchema.infer

export const PrivateServiceDetailsPOSTSchema = type({
  'buildSourceId?': Paths1buildSources1BuildSourceIdParameters0Schema.describe(
    'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
  ),
  'autoscaling?': Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  'disk?': ServiceDiskSchema,
  'env?': ServiceEnvSchema,
  'runtime?': ServiceRuntimeSchema.describe(
    'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
  ),
  'envSpecificDetails?': EnvSpecificDetailsPOSTSchema,
  'numInstances?': type('number.integer >= 1').describe('Defaults to 1'),
  'plan?': PaidPlanSchema,
  'preDeployCommand?': 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'region?': RegionSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
})

export type PrivateServiceDetailsPOSTSchema = typeof PrivateServiceDetailsPOSTSchema.infer

export const BackgroundWorkerDetailsPOSTSchema = type({
  'buildSourceId?': Paths1buildSources1BuildSourceIdParameters0Schema.describe(
    'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
  ),
  'autoscaling?': Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchema,
  'disk?': ServiceDiskSchema,
  'env?': ServiceEnvSchema,
  'runtime?': ServiceRuntimeSchema.describe(
    'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
  ),
  'envSpecificDetails?': EnvSpecificDetailsPOSTSchema,
  'numInstances?': type('number.integer >= 1').describe('Defaults to 1'),
  'plan?': PaidPlanSchema,
  'preDeployCommand?': 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'region?': RegionSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
})

export type BackgroundWorkerDetailsPOSTSchema = typeof BackgroundWorkerDetailsPOSTSchema.infer

export const CronJobDetailsPOSTSchema = type({
  'buildSourceId?': Paths1buildSources1BuildSourceIdParameters0Schema.describe(
    'The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
  ),
  'env?': ServiceEnvSchema,
  'runtime?': ServiceRuntimeSchema.describe(
    'Required unless `buildSourceId` is set, since the build source provides its own runtime.',
  ),
  'envSpecificDetails?': EnvSpecificDetailsSchema,
  'plan?': PaidPlanSchema,
  'region?': RegionSchema,
  schedule: 'string',
})

export type CronJobDetailsPOSTSchema = typeof CronJobDetailsPOSTSchema.infer

export const ServicePOSTSchema = type({
  type: ServiceTypeSchema,
  name: type('string').describe("The service's name. Must be unique within the workspace."),
  ownerId: type('string').describe(
    "The ID of the workspace the service belongs to. Obtain your workspace's ID from its Settings page in the Render Dashboard.",
  ),
  'repo?': type('string').describe(
    "The service's repository URL. Do not specify a branch in this string (use the `branch` parameter instead).",
  ),
  'autoDeploy?': AutoDeploySchema,
  'autoDeployTrigger?': type("'commit' | 'off' | 'checksPass'").describe(
    "Controls autodeploy behavior.\n\n- `commit`: Deploy each time a commit is pushed to the service's linked branch.\n- `checksPass`: Deploy each time a commit is pushed to the linked branch, but only after the commit's CI checks pass.\n- `off`: Disable autodeploys.\n",
  ),
  'branch?': type('string').describe(
    "The repo branch to pull, build, and deploy. If omitted, uses the repository's default branch.",
  ),
  'image?': ImageSchema,
  'buildFilter?': BuildFilterSchema,
  'rootDir?': 'string',
  'envVars?': Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
  'secretFiles?': type(
    Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
  ).array(),
  'environmentId?': type('string').describe(
    "The ID of the environment the service belongs to, if any. Obtain an environment's ID from its Settings page in the Render Dashboard.",
  ),
  'serviceDetails?': type(
    type(
      type(type(StaticSiteDetailsPOSTSchema).or(WebServiceDetailsPOSTSchema)).or(
        PrivateServiceDetailsPOSTSchema,
      ),
    ).or(BackgroundWorkerDetailsPOSTSchema),
  ).or(CronJobDetailsPOSTSchema),
})

export type ServicePOSTSchema = typeof ServicePOSTSchema.infer

export const StaticSiteDetailsPATCHSchema = type({
  'buildCommand?': 'string',
  'publishPath?': 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'renderSubdomainPolicy?': RenderSubdomainPolicySchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
})

export type StaticSiteDetailsPATCHSchema = typeof StaticSiteDetailsPATCHSchema.infer

export const WebServiceDetailsPATCHSchema = type({
  'envSpecificDetails?': EnvSpecificDetailsPATCHSchema,
  'healthCheckPath?': 'string',
  'maintenanceMode?': MaintenanceModeSchema,
  'plan?': PlanSchema,
  'preDeployCommand?': 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'runtime?': ServiceRuntimeSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
  'renderSubdomainPolicy?': RenderSubdomainPolicySchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
  'cache?': CacheSchema,
})

export type WebServiceDetailsPATCHSchema = typeof WebServiceDetailsPATCHSchema.infer

export const PrivateServiceDetailsPATCHSchema = type({
  'envSpecificDetails?': EnvSpecificDetailsPATCHSchema,
  'plan?': PaidPlanSchema,
  'preDeployCommand?': 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'runtime?': ServiceRuntimeSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
})

export type PrivateServiceDetailsPATCHSchema = typeof PrivateServiceDetailsPATCHSchema.infer

export const BackgroundWorkerDetailsPATCHSchema = type({
  'envSpecificDetails?': EnvSpecificDetailsPATCHSchema,
  'plan?': PaidPlanSchema,
  'preDeployCommand?': 'string',
  'pullRequestPreviewsEnabled?': PullRequestPreviewsEnabledSchema,
  'previews?': PreviewsSchema,
  'runtime?': ServiceRuntimeSchema,
  'maxShutdownDelaySeconds?': MaxShutdownDelaySecondsSchema,
})

export type BackgroundWorkerDetailsPATCHSchema = typeof BackgroundWorkerDetailsPATCHSchema.infer

export const CronJobDetailsPATCHSchema = type({
  'envSpecificDetails?': EnvSpecificDetailsPATCHSchema,
  'plan?': PaidPlanSchema,
  'schedule?': 'string',
  'runtime?': ServiceRuntimeSchema,
})

export type CronJobDetailsPATCHSchema = typeof CronJobDetailsPATCHSchema.infer

export const ServicePATCHSchema = type({
  'buildSourceId?': Paths1buildSources1BuildSourceIdParameters0Schema.describe(
    'The ID of the Build Source to link this service to. Cannot be combined with build-configuration changes or other `serviceDetails` fields, except `startCommand`. Linking to a Build Source with a native runtime requires a start command, either in this request or already set on the service. Linking to a Build Source with a Docker or image runtime rejects a start command. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`.',
  ),
  'autoDeploy?': AutoDeploySchema,
  'autoDeployTrigger?': 'unknown',
  'repo?': 'string',
  'branch?': 'string',
  'image?': ImageSchema,
  'name?': 'string',
  'buildFilter?': BuildFilterSchema,
  'rootDir?': 'string',
  'serviceDetails?': type(
    type(
      type(type(StaticSiteDetailsPATCHSchema).or(WebServiceDetailsPATCHSchema)).or(
        PrivateServiceDetailsPATCHSchema,
      ),
    ).or(BackgroundWorkerDetailsPATCHSchema),
  ).or(CronJobDetailsPATCHSchema),
})

export type ServicePATCHSchema = typeof ServicePATCHSchema.infer

export const EnvVarValueSchema = type({ value: 'string' })

export type EnvVarValueSchema = typeof EnvVarValueSchema.infer

export const EnvVarGenerateValueSchema = type({ generateValue: 'boolean' })

export type EnvVarGenerateValueSchema = typeof EnvVarGenerateValueSchema.infer

export const AddUpdateEnvVarInputSchema = type(EnvVarValueSchema).or(EnvVarGenerateValueSchema)

export type AddUpdateEnvVarInputSchema = typeof AddUpdateEnvVarInputSchema.infer

export const PreviewInputSchema = type({
  imagePath: type('string').describe(
    "Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary).",
  ),
  'name?': type('string').describe(
    "A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA.",
  ),
  'plan?': PlanSchema,
})

export type PreviewInputSchema = typeof PreviewInputSchema.infer

export const HeaderSchema = type({ id: 'string', path: 'string', name: 'string', value: 'string' })

export type HeaderSchema = typeof HeaderSchema.infer

export const NotificationOverrideWithCursorSchema = type({
  override: type({
    serviceId: 'string',
    previewNotificationsEnabled:
      Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPreviewNotificationsEnabled,
    notificationsToSend:
      Paths1notificationSettings1overrides1services1ServiceIdPatchRequestBodyContentApplication1jsonSchemaPropertiesNotificationsToSend,
  }),
  cursor: CursorSchema,
})

export type NotificationOverrideWithCursorSchema = typeof NotificationOverrideWithCursorSchema.infer

export const OwnerSchema = type({
  id: 'string',
  name: 'string',
  email: 'string',
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
  'twoFactorAuthEnabled?': type('boolean').describe(
    'Whether two-factor authentication is enabled for the owner. Only present if `type` is `user`.',
  ),
  type: "'user' | 'team'",
})

export type OwnerSchema = typeof OwnerSchema.infer

export const TeamMemberRoleSchema = type(
  "'ADMIN' | 'DEVELOPER' | 'WORKSPACE_CONTRIBUTOR' | 'WORKSPACE_BILLING' | 'WORKSPACE_VIEWER'",
).describe("The member's workspace role. Values are always returned in uppercase.")

export type TeamMemberRoleSchema = typeof TeamMemberRoleSchema.infer

export const TeamMemberSchema = type({
  userId: 'string',
  name: 'string',
  email: 'string',
  status: "'active' | 'inactive'",
  role: TeamMemberRoleSchema,
  mfaEnabled: 'boolean',
})

export type TeamMemberSchema = typeof TeamMemberSchema.infer

export const TeamMembersSchema = type(TeamMemberSchema).array()

export type TeamMembersSchema = typeof TeamMembersSchema.infer

export const OwnerWithCursorSchema = type({ 'owner?': OwnerSchema, 'cursor?': CursorSchema })

export type OwnerWithCursorSchema = typeof OwnerWithCursorSchema.infer

export const RouteSchema = type({
  id: 'string',
  type: RouteTypeSchema,
  source: 'string',
  destination: 'string',
  priority: type('number.integer').describe(
    'Redirect and Rewrite Rules are applied in priority order starting at 0',
  ),
})

export type RouteSchema = typeof RouteSchema.infer

export const HeaderWithCursorSchema = type({ header: HeaderSchema, cursor: 'string' })

export type HeaderWithCursorSchema = typeof HeaderWithCursorSchema.infer

export const RouteWithCursorSchema = type({ route: RouteSchema, cursor: 'string' })

export type RouteWithCursorSchema = typeof RouteWithCursorSchema.infer

export const RoutePatchSchema = type({
  priority: type('number.integer').describe(
    'Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly.',
  ),
})

export type RoutePatchSchema = typeof RoutePatchSchema.infer

export const RoutePutSchema = type({
  type: RouteTypeSchema,
  source: 'string',
  destination: 'string',
})

export type RoutePutSchema = typeof RoutePutSchema.infer

export const ServiceTypeShortSchema = type("'static' | 'web' | 'pserv' | 'worker' | 'cron'")

export type ServiceTypeShortSchema = typeof ServiceTypeShortSchema.infer

export const EnvVarSchema = type({ key: 'string', value: 'string' })

export type EnvVarSchema = typeof EnvVarSchema.infer

export const EnvVarWithCursorSchema = type({ envVar: EnvVarSchema, cursor: CursorSchema })

export type EnvVarWithCursorSchema = typeof EnvVarWithCursorSchema.infer

export const CustomDomainSchema = type({
  id: 'string',
  name: 'string',
  domainType: "'apex' | 'subdomain'",
  publicSuffix: 'string',
  redirectForName: 'string',
  verificationStatus: "'verified' | 'unverified'",
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'server?': type({ 'id?': 'string', 'name?': 'string' }),
})

export type CustomDomainSchema = typeof CustomDomainSchema.infer

export const CustomDomainWithCursorSchema = type({
  customDomain: CustomDomainSchema,
  cursor: CursorSchema,
})

export type CustomDomainWithCursorSchema = typeof CustomDomainWithCursorSchema.infer

export const ErrorSchema = type({
  'id?': 'string',
  'message?': 'string',
  'code?': type('string').describe(
    'A stable, machine-readable identifier present on specific errors that clients can handle specially. Each endpoint documents the codes it can return. The errorCode schema lists the full vocabulary of codes.',
  ),
})

export type ErrorSchema = typeof ErrorSchema.infer

export const ErrorCodeSchema = type
  .enumerated(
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
  )
  .describe(
    'The machine-readable codes that can appear in the error object\'s "code" field. The field is a plain string so new codes are not breaking changes; this vocabulary exists so generated clients get typed constants. OpenAPI cannot deprecate individual enum values, so deprecation notes live in x-enum-descriptions.',
  )

export type ErrorCodeSchema = typeof ErrorCodeSchema.infer

export const KeyValuePlanSchema = type(
  "'free' | 'starter' | 'standard' | 'pro' | 'pro_plus' | 'custom' | '256mb' | '1g' | '5g' | '10g' | '20g' | '40g'",
)

export type KeyValuePlanSchema = typeof KeyValuePlanSchema.infer

export const MaxmemoryPolicySchema = type(
  "'noeviction' | 'allkeys_lfu' | 'allkeys_lru' | 'allkeys_random' | 'volatile_lfu' | 'volatile_lru' | 'volatile_random' | 'volatile_ttl'",
).describe('The eviction policy for the Key Value instance')

export type MaxmemoryPolicySchema = typeof MaxmemoryPolicySchema.infer

export const PersistenceModeSchema = type("'journal_snapshot' | 'snapshot' | 'off'").describe(
  "The persistence mode for the Key Value instance. The default for paid instances is journal_snapshot (both journaling and snapshots). Only turn off persistence if you're using this Key Value instance as a cache and are okay with losing data. Free instances do not have persistence.",
)

export type PersistenceModeSchema = typeof PersistenceModeSchema.infer

export const KeyValuePOSTInputSchema = type({
  name: type('string').describe('The name of the Key Value instance'),
  ownerId: type('string').describe('The ID of the owner of the Key Value instance'),
  plan: KeyValuePlanSchema,
  'region?': RegionSchema,
  'environmentId?': 'string',
  'maxmemoryPolicy?': MaxmemoryPolicySchema,
  'persistenceMode?': PersistenceModeSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
}).describe('Input type for creating a Key Value instance')

export type KeyValuePOSTInputSchema = typeof KeyValuePOSTInputSchema.infer

export const KeyValuePATCHInputSchema = type({
  'name?': type('string').describe('The name of the Key Value instance'),
  'plan?': KeyValuePlanSchema,
  'maxmemoryPolicy?': MaxmemoryPolicySchema,
  'persistenceMode?': PersistenceModeSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
}).describe('Input type for updating a Key Value instance')

export type KeyValuePATCHInputSchema = typeof KeyValuePATCHInputSchema.infer

export const DatabaseStatusSchema = type(
  "'creating' | 'available' | 'unavailable' | 'config_restart' | 'suspended' | 'maintenance_scheduled' | 'maintenance_in_progress' | 'recovery_failed' | 'recovery_in_progress' | 'unknown' | 'updating_instance'",
)

export type DatabaseStatusSchema = typeof DatabaseStatusSchema.infer

export const KeyValueOptionsSchema = type({
  'maxmemoryPolicy?': 'string',
  'persistenceMode?': PersistenceModeSchema,
}).describe('Options for a Key Value instance')

export type KeyValueOptionsSchema = typeof KeyValueOptionsSchema.infer

export const KeyValueSchema = type({
  id: type('string').describe('The ID of the Key Value instance'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation time of the Key Value instance'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last updated time of the Key Value instance'),
  status: DatabaseStatusSchema,
  region: RegionSchema,
  plan: KeyValuePlanSchema,
  name: type('string').describe('The name of the Key Value instance'),
  owner: OwnerSchema,
  options: KeyValueOptionsSchema,
  ipAllowList: type(CidrBlockAndDescriptionSchema)
    .array()
    .describe('The IP allow list for the Key Value instance'),
  'environmentId?': type('string').describe(
    'The ID of the environment the Key Value instance is associated with',
  ),
  version: type('string').describe('The version of Key Value'),
  dashboardUrl: type('string').describe(
    'The URL to view the Key Value instance in the Render Dashboard',
  ),
}).describe('A Key Value instance')

export type KeyValueSchema = typeof KeyValueSchema.infer

export const KeyValueWithCursorSchema = type({ keyValue: KeyValueSchema, cursor: CursorSchema })

export type KeyValueWithCursorSchema = typeof KeyValueWithCursorSchema.infer

export const KeyValueDetailSchema = type({
  id: type('string').describe('The ID of the Key Value instance'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation time of the Key Value instance'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last updated time of the Key Value instance'),
  status: DatabaseStatusSchema,
  region: RegionSchema,
  plan: KeyValuePlanSchema,
  name: type('string').describe('The name of the Key Value instance'),
  owner: OwnerSchema,
  options: KeyValueOptionsSchema,
  ipAllowList: type(CidrBlockAndDescriptionSchema)
    .array()
    .describe('The IP allow list for the Key Value instance'),
  'environmentId?': type('string').describe(
    'The ID of the environment the Key Value instance is associated with',
  ),
  version: type('string').describe('The version of Key Value'),
  'maintenance?': 'unknown',
}).describe('A Key Value instance')

export type KeyValueDetailSchema = typeof KeyValueDetailSchema.infer

export const KeyValueConnectionInfoSchema = type({
  internalConnectionString: type('string').describe(
    'The connection string to use from within Render',
  ),
  externalConnectionString: type('string').describe(
    'The connection string to use from outside Render',
  ),
  cliCommand: type('string').describe(
    'The CLI (redis-cli or valkey-cli) command to connect to the Key Value instance',
  ),
}).describe('A Key Value instance')

export type KeyValueConnectionInfoSchema = typeof KeyValueConnectionInfoSchema.infer

export const RedisPlanSchema = type(
  "'free' | 'starter' | 'standard' | 'pro' | 'pro_plus' | 'custom' | '256mb' | '1g' | '5g' | '10g' | '20g' | '40g'",
)

export type RedisPlanSchema = typeof RedisPlanSchema.infer

export const RedisPOSTInputSchema = type({
  name: type('string').describe('The name of the Redis instance'),
  ownerId: type('string').describe('The ID of the owner of the Redis instance'),
  plan: RedisPlanSchema,
  'region?': RegionSchema,
  'environmentId?': 'string',
  'maxmemoryPolicy?': MaxmemoryPolicySchema,
  'persistenceMode?': PersistenceModeSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
}).describe('Input type for creating a Redis instance')

export type RedisPOSTInputSchema = typeof RedisPOSTInputSchema.infer

export const RedisPATCHInputSchema = type({
  'name?': type('string').describe('The name of the Redis instance'),
  'plan?': RedisPlanSchema,
  'maxmemoryPolicy?': MaxmemoryPolicySchema,
  'persistenceMode?': PersistenceModeSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
}).describe('Input type for updating a Redis instance')

export type RedisPATCHInputSchema = typeof RedisPATCHInputSchema.infer

export const RedisOptionsSchema = type({
  'maxmemoryPolicy?': 'string',
  'persistenceMode?': PersistenceModeSchema,
}).describe('Options for a Redis instance')

export type RedisOptionsSchema = typeof RedisOptionsSchema.infer

export const RedisSchema = type({
  id: type('string').describe('The ID of the Redis instance'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation time of the Redis instance'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last updated time of the Redis instance'),
  status: DatabaseStatusSchema,
  region: RegionSchema,
  plan: RedisPlanSchema,
  name: type('string').describe('The name of the Redis instance'),
  owner: OwnerSchema,
  options: RedisOptionsSchema,
  ipAllowList: type(CidrBlockAndDescriptionSchema)
    .array()
    .describe('The IP allow list for the Redis instance'),
  'environmentId?': type('string').describe(
    'The ID of the environment the Redis instance is associated with',
  ),
  version: type('string').describe('The version of Redis'),
  dashboardUrl: type('string').describe(
    'The URL to view the Redis instance in the Render Dashboard',
  ),
}).describe('A Redis instance')

export type RedisSchema = typeof RedisSchema.infer

export const RedisWithCursorSchema = type({ redis: RedisSchema, cursor: CursorSchema })

export type RedisWithCursorSchema = typeof RedisWithCursorSchema.infer

export const RedisDetailSchema = type({
  id: type('string').describe('The ID of the Redis instance'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation time of the Redis instance'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last updated time of the Redis instance'),
  status: DatabaseStatusSchema,
  region: RegionSchema,
  plan: RedisPlanSchema,
  name: type('string').describe('The name of the Redis instance'),
  owner: OwnerSchema,
  options: RedisOptionsSchema,
  ipAllowList: type(CidrBlockAndDescriptionSchema)
    .array()
    .describe('The IP allow list for the Redis instance'),
  'environmentId?': type('string').describe(
    'The ID of the environment the Redis instance is associated with',
  ),
  version: type('string').describe('The version of Redis'),
  'maintenance?': type({
    id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
    type: 'string',
    scheduledAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'pendingMaintenanceBy?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'If present, the maintenance run cannot be scheduled for later than this date-time.',
    ),
    state: Paths1maintenanceGetParameters2SchemaItems,
  }),
}).describe('A Redis instance')

export type RedisDetailSchema = typeof RedisDetailSchema.infer

export const RedisConnectionInfoSchema = type({
  internalConnectionString: type('string').describe(
    'The connection string to use from within Render',
  ),
  externalConnectionString: type('string').describe(
    'The connection string to use from outside Render',
  ),
  redisCLICommand: type('string').describe(
    'The Redis CLI command to connect to the Redis instance',
  ),
}).describe('A Redis instance')

export type RedisConnectionInfoSchema = typeof RedisConnectionInfoSchema.infer

export const DeployModeSchema = type("'deploy_only' | 'build_and_deploy'").describe(
  'Controls deployment behavior when triggering a deploy.\n\n- `deploy_only`: Deploy the last successful build without rebuilding (minimizes downtime)\n- `build_and_deploy`: Build new code and deploy it (default behavior when not specified)\n\n**Note:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with\n`commitId`, `imageUrl`, or `clearCache`, as those are build related fields.\n',
)

export type DeployModeSchema = typeof DeployModeSchema.infer

export const ProjectSchema = type({
  id: type('string').describe('The ID of the project'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: type('string').describe('The name of the project'),
  owner: OwnerSchema,
  environmentIds: type(type('string').describe('The ID of the environment'))
    .array()
    .describe('The environments associated with the project'),
}).describe('A project is a collection of environments')

export type ProjectSchema = typeof ProjectSchema.infer

export const ProjectWithCursorSchema = type({ project: ProjectSchema, cursor: CursorSchema })

export type ProjectWithCursorSchema = typeof ProjectWithCursorSchema.infer

export const ProtectedStatusSchema = type("'unprotected' | 'protected'").describe(
  'Indicates whether an environment is `unprotected` or `protected`. Only admin users can perform destructive actions in `protected` environments.',
)

export type ProtectedStatusSchema = typeof ProtectedStatusSchema.infer

export const NetworkIsolationEnabledSchema = type('boolean').describe(
  'Indicates whether network connections across environments are allowed.',
)

export type NetworkIsolationEnabledSchema = typeof NetworkIsolationEnabledSchema.infer

export const ProjectPOSTEnvironmentInputSchema = type({
  name: 'string',
  'protectedStatus?': ProtectedStatusSchema,
  'networkIsolationEnabled?': NetworkIsolationEnabledSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
})

export type ProjectPOSTEnvironmentInputSchema = typeof ProjectPOSTEnvironmentInputSchema.infer

export const ProjectPOSTInputSchema = type({
  name: type('string').describe('The name of the project'),
  ownerId: type('string').describe('The ID of the owner that the project belongs to'),
  environments: type(ProjectPOSTEnvironmentInputSchema)
    .array()
    .describe('The environments to create when creating the project'),
})

export type ProjectPOSTInputSchema = typeof ProjectPOSTInputSchema.infer

export const ProjectPATCHInputSchema = type({ 'name?': 'string' }).describe(
  'Input type for updating a project',
)

export type ProjectPATCHInputSchema = typeof ProjectPATCHInputSchema.infer

export const EnvironmentPOSTInputSchema = type({
  name: 'string',
  projectId: 'string',
  'protectedStatus?': ProtectedStatusSchema,
  'networkIsolationEnabled?': NetworkIsolationEnabledSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
})

export type EnvironmentPOSTInputSchema = typeof EnvironmentPOSTInputSchema.infer

export const EnvironmentResourcesPOSTInputSchema = type({
  resourceIds: type(
    type('string').describe(
      'The ID of an env group, a service, a Postgres database, or a Redis instance',
    ),
  ).array(),
})

export type EnvironmentResourcesPOSTInputSchema = typeof EnvironmentResourcesPOSTInputSchema.infer

export const EnvironmentPATCHInputSchema = type({
  'name?': 'string',
  'networkIsolationEnabled?': NetworkIsolationEnabledSchema,
  'protectedStatus?': ProtectedStatusSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
})

export type EnvironmentPATCHInputSchema = typeof EnvironmentPATCHInputSchema.infer

export const EnvironmentSchema = type({
  id: 'string',
  name: 'string',
  projectId: 'string',
  databasesIds: 'string[]',
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
  redisIds: 'string[]',
  serviceIds: 'string[]',
  envGroupIds: 'string[]',
  protectedStatus: ProtectedStatusSchema,
  networkIsolationEnabled: NetworkIsolationEnabledSchema,
})

export type EnvironmentSchema = typeof EnvironmentSchema.infer

export const EnvironmentWithCursorSchema = type({
  environment: EnvironmentSchema,
  cursor: CursorSchema,
}).describe('An environment with a cursor')

export type EnvironmentWithCursorSchema = typeof EnvironmentWithCursorSchema.infer

export const EnvGroupPOSTInputSchema = type({
  name: 'string',
  ownerId: 'string',
  envVars: Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
  'secretFiles?': type(
    Paths1services1ServiceId1secretFilesPutRequestBodyContentApplication1jsonSchemaItems,
  ).array(),
  'serviceIds?': type(
    type('string').describe('List of serviceIds to link the envGroup to'),
  ).array(),
  'environmentId?': 'string',
})

export type EnvGroupPOSTInputSchema = typeof EnvGroupPOSTInputSchema.infer

export const EnvGroupPATCHInputSchema = type({ name: 'string' })

export type EnvGroupPATCHInputSchema = typeof EnvGroupPATCHInputSchema.infer

export const EnvGroupLinkSchema = type({
  id: 'string',
  name: 'string',
  type: ServiceTypeShortSchema,
})

export type EnvGroupLinkSchema = typeof EnvGroupLinkSchema.infer

export const EnvGroupMetaSchema = type({
  id: 'string',
  name: 'string',
  ownerId: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  serviceLinks: type(EnvGroupLinkSchema)
    .array()
    .describe('List of serviceIds linked to the envGroup'),
  'environmentId?': 'string',
})

export type EnvGroupMetaSchema = typeof EnvGroupMetaSchema.infer

export const SecretFileSchema = type({ name: 'string', content: 'string' })

export type SecretFileSchema = typeof SecretFileSchema.infer

export const EnvGroupSchema = type(EnvGroupMetaSchema).and(
  type({
    'envVars?': type(EnvVarSchema)
      .array()
      .describe(
        "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
      ),
    'secretFiles?': type(SecretFileSchema)
      .array()
      .describe(
        "Omitted if the caller doesn't have the permission to read the environment group's secret values.",
      ),
  }),
)

export type EnvGroupSchema = typeof EnvGroupSchema.infer

export const SecretFileWithCursorSchema = type({
  secretFile: SecretFileSchema,
  cursor: CursorSchema,
})

export type SecretFileWithCursorSchema = typeof SecretFileWithCursorSchema.infer

export const ReadReplicaInputSchema = type({
  name: type('string').describe('The display name of the replica instance.'),
})

export type ReadReplicaInputSchema = typeof ReadReplicaInputSchema.infer

export const ReadReplicasInputSchema = type(ReadReplicaInputSchema).array()

export type ReadReplicasInputSchema = typeof ReadReplicasInputSchema.infer

export const PostgresVersionSchema = type(
  "'11' | '12' | '13' | '14' | '15' | '16' | '17' | '18'",
).describe('The PostgreSQL version')

export type PostgresVersionSchema = typeof PostgresVersionSchema.infer

export const PostgresPOSTInputSchema = type({
  'databaseName?': 'string',
  'databaseUser?': 'string',
  'datadogAPIKey?': type('string').describe(
    'The Datadog API key for the Datadog agent to monitor the new database.',
  ),
  'datadogSite?': type('string').describe(
    "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
  ),
  name: type('string').describe(
    'The name of the database as it will appear in the Render Dashboard',
  ),
  'enableHighAvailability?': 'boolean',
  'environmentId?': 'string',
  ownerId: type('string').describe('The ID of the workspace to create the database for'),
  plan: type.enumerated(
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
  ),
  'diskSizeGB?': type('number.integer').describe(
    'The number of gigabytes of disk space to allocate for the database',
  ),
  'enableDiskAutoscaling?': 'boolean',
  'connectionPool?': type('string').describe(
    "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
  ),
  'region?': RegionSchema,
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
  'readReplicas?': ReadReplicasInputSchema,
  version: PostgresVersionSchema,
}).describe('Input for creating a database')

export type PostgresPOSTInputSchema = typeof PostgresPOSTInputSchema.infer

export const PostgresPATCHInputSchema = type({
  'name?': 'string',
  'plan?': 'unknown',
  'diskSizeGB?': type('number.integer').describe(
    'The number of gigabytes of disk space to allocate for the database',
  ),
  'enableDiskAutoscaling?': 'boolean',
  'connectionPool?': type('string').describe(
    "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
  ),
  'enableHighAvailability?': 'boolean',
  'datadogAPIKey?': type('string').describe(
    'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
  ),
  'datadogSite?': type('string').describe(
    "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
  ),
  'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
  'readReplicas?': ReadReplicasInputSchema,
})

export type PostgresPATCHInputSchema = typeof PostgresPATCHInputSchema.infer

export const ReadReplicaSchema = type({
  id: type('string').describe('The replica instance identifier.'),
  name: type('string').describe('The display name of the replica instance.'),
})

export type ReadReplicaSchema = typeof ReadReplicaSchema.infer

export const ReadReplicasSchema = type(ReadReplicaSchema).array()

export type ReadReplicasSchema = typeof ReadReplicasSchema.infer

export const PostgresConnectionInfoSchema = type({
  password: 'string',
  internalConnectionString: 'string',
  externalConnectionString: 'string',
  'internalConnectionPoolString?': 'string',
  'externalConnectionPoolString?': 'string',
  psqlCommand: 'string',
})

export type PostgresConnectionInfoSchema = typeof PostgresConnectionInfoSchema.infer

export const DatabaseRoleSchema = type("'primary' | 'replica'")

export type DatabaseRoleSchema = typeof DatabaseRoleSchema.infer

export const PostgresSchema = type({
  id: 'string',
  ipAllowList: type(CidrBlockAndDescriptionSchema).array(),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the database will be expire. Applies to free tier databases only.'),
  databaseName: 'string',
  databaseUser: 'string',
  'environmentId?': 'string',
  highAvailabilityEnabled: 'boolean',
  name: 'string',
  owner: OwnerSchema,
  plan: 'unknown',
  'diskSizeGB?': 'number.integer',
  'primaryPostgresID?': 'string',
  region: RegionSchema,
  readReplicas: ReadReplicasSchema,
  role: DatabaseRoleSchema,
  status: DatabaseStatusSchema,
  version: PostgresVersionSchema,
  suspended: "'suspended' | 'not_suspended'",
  suspenders: type(SuspenderTypeSchema).array(),
  dashboardUrl: type('string').describe(
    'The URL to view the Postgres instance in the Render Dashboard',
  ),
  diskAutoscalingEnabled: 'boolean',
  connectionPool: type('string').describe(
    "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
  ),
})

export type PostgresSchema = typeof PostgresSchema.infer

export const PostgresWithCursorSchema = type({ postgres: PostgresSchema, cursor: CursorSchema })

export type PostgresWithCursorSchema = typeof PostgresWithCursorSchema.infer

export const PostgresDetailSchema = type({
  id: 'string',
  ipAllowList: type(CidrBlockAndDescriptionSchema).array(),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the database will be expire. Applies to free tier databases only.'),
  dashboardUrl: type('string').describe(
    'The URL to view the Postgres instance in the Render Dashboard',
  ),
  databaseName: 'string',
  databaseUser: 'string',
  'environmentId?': 'string',
  highAvailabilityEnabled: 'boolean',
  'maintenance?': 'unknown',
  name: 'string',
  owner: OwnerSchema,
  plan: 'unknown',
  'diskSizeGB?': 'number.integer',
  'primaryPostgresID?': 'string',
  region: RegionSchema,
  readReplicas: ReadReplicasSchema,
  role: DatabaseRoleSchema,
  status: DatabaseStatusSchema,
  version: PostgresVersionSchema,
  suspended: "'suspended' | 'not_suspended'",
  suspenders: type(SuspenderTypeSchema).array(),
  diskAutoscalingEnabled: 'boolean',
  connectionPool: type('string').describe(
    "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
  ),
})

export type PostgresDetailSchema = typeof PostgresDetailSchema.infer

export const CronJobRunSchema = type({
  id: type('string').describe('The ID of the run'),
  status: "'pending' | 'successful' | 'unsuccessful' | 'canceled'",
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'finishedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'triggeredBy?': type('string').describe('user who triggered the cron job run'),
  'canceledBy?': type('string').describe('user who canceled the cron job run'),
}).describe('A run of a cron job')

export type CronJobRunSchema = typeof CronJobRunSchema.infer

export const SandboxWithCursorSchema = type({
  sandbox: Paths1sandboxesPostResponses201ContentApplication1jsonSchemaAllOf0,
  cursor: CursorSchema,
}).describe('A sandbox with a cursor for fetching the next page of results.')

export type SandboxWithCursorSchema = typeof SandboxWithCursorSchema.infer

export const ExecutionWithCursorSchema = type({
  execution: Paths1sandboxes1SandboxId1execs1ExecIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).describe('A sandbox execution with a cursor for fetching the next page of results.')

export type ExecutionWithCursorSchema = typeof ExecutionWithCursorSchema.infer

export const SandboxSnapshotWithCursorSchema = type({
  snapshot: Paths1sandboxes1SandboxId1snapshotsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).describe('A sandbox snapshot with a cursor for fetching the next page of results.')

export type SandboxSnapshotWithCursorSchema = typeof SandboxSnapshotWithCursorSchema.infer

export const SandboxBuildWithCursorSchema = type({
  build: Paths1sandboxGroups1SandboxGroupId1buildsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).describe('A sandbox build with a cursor for fetching the next page of results.')

export type SandboxBuildWithCursorSchema = typeof SandboxBuildWithCursorSchema.infer

export const SandboxGroupWithCursorSchema = type({
  sandboxGroup: Paths1sandboxGroupsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).describe('A sandbox group with a cursor for fetching the next page of results.')

export type SandboxGroupWithCursorSchema = typeof SandboxGroupWithCursorSchema.infer

export const BlueprintWithCursorSchema = type({
  blueprint: Paths1blueprints1BlueprintIdPatchResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
}).describe('A Blueprint with a cursor')

export type BlueprintWithCursorSchema = typeof BlueprintWithCursorSchema.infer

export const SyncWithCursorSchema = type({
  sync: type({
    id: type('string').and(/^exe-[0-9a-z]{20}$/),
    commit: type({ id: 'string' }),
    'startedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'completedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    state: "'created' | 'pending' | 'running' | 'error' | 'success'",
  }),
  cursor: CursorSchema,
}).describe('A Blueprint sync with a cursor')

export type SyncWithCursorSchema = typeof SyncWithCursorSchema.infer

export const ServiceEventWithCursorSchema = type({
  event: type({
    id: Paths1events1EventIdParameters0Schema,
    timestamp: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    serviceId: 'string',
    type: EventTypeParamSchemaAnyOf0ParamsSchema,
    details:
      Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesDetailsOneOf0,
  }),
  cursor: CursorSchema,
}).describe('A service event with a cursor')

export type ServiceEventWithCursorSchema = typeof ServiceEventWithCursorSchema.infer

export const JobWithCursorSchema = type({
  job: Paths1services1ServiceId1jobsPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type JobWithCursorSchema = typeof JobWithCursorSchema.infer

export const UserSchema = type({
  id: type('string').describe("The authenticated user's ID."),
  email: 'string',
  name: 'string',
})

export type UserSchema = typeof UserSchema.infer

export const WebhookWithCursorSchema = type({
  webhook: Paths1webhooksPostResponses201ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type WebhookWithCursorSchema = typeof WebhookWithCursorSchema.infer

export const WebhookEventWithCursorSchema = type({
  webhookEvent: type({
    id: type('string').describe('the id of the webhook event'),
    eventId: type('string').describe('the id of the event that triggered the webhook'),
    eventType: Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
    sentAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'statusCode?': 'number.integer',
    'responseBody?': 'string',
    'error?': type('string').describe(
      'error is populated when an error occurs without a response such as a timeout',
    ),
  }),
  cursor: CursorSchema,
})

export type WebhookEventWithCursorSchema = typeof WebhookEventWithCursorSchema.infer

export const ServiceInstanceSchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ServiceInstanceSchema = typeof ServiceInstanceSchema.infer

export const OutboundIpsSchema = type({
  type: type("'shared' | 'dedicated'").describe(
    '`dedicated` if a dedicated IP set applies to the resource, `shared` if its traffic originates from the shared Render IPs for its region.\n',
  ),
  'dedicatedIpId?': type('string').describe(
    'The dedicated IP set the traffic originates from. Only present when `type` is `dedicated`.',
  ),
  ips: type('string[]').describe(
    "The IP addresses the resource's outbound traffic originates from.",
  ),
})

export type OutboundIpsSchema = typeof OutboundIpsSchema.infer

export const TaskRunWithCursorSchema = type({
  taskRun: Paths1taskRunsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type TaskRunWithCursorSchema = typeof TaskRunWithCursorSchema.infer

export const FlowWithCursorSchema = type({
  flow: Paths1flows1FlowIdGetResponses200ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type FlowWithCursorSchema = typeof FlowWithCursorSchema.infer

export const FlowRunWithCursorSchema = type({
  flowRun: Paths1flowRunsPostResponses202ContentApplication1jsonSchema,
  cursor: CursorSchema,
})

export type FlowRunWithCursorSchema = typeof FlowRunWithCursorSchema.infer

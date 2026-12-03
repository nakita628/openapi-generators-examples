import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AIConfigSchema,
  AIProviderConfigSchema,
  AIProviderModelSchema,
  AISessionBackupCursorSchema,
  AISessionBackupListingSchema,
  AISessionBackupPushSchema,
  AISessionBackupSchema,
  AITokenUsageBucketSchema,
  AITokenUsageEventSchema,
  AIWebSearchConfigSchema,
  AclChangeSchema,
  AclPlanSchema,
  AclTargetSchema,
  AmqpExchangeSchema,
  AmqpOptionsSchema,
  AmqpTriggerSchema,
  AppDeployedSchema,
  AppHistorySchema,
  AppWithLastVersionSchema,
  AssetGraphSchema,
  AssetKindSchema,
  AssetProgressSchema,
  AssetSchemaVersionSchema,
  AssetUsageAccessTypeSchema,
  AssetUsageKindSchema,
  AuditLogSchema,
  AuthenticationMethodSchema,
  AutoInviteConfigSchema,
  AutoscalingDiagnosticsSchema,
  AutoscalingEventSchema,
  AwsAuthResourceTypeSchema,
  AwsSecretsManagerSettingsSchema,
  AzureArmResourceSchema,
  AzureKeyVaultSettingsSchema,
  AzureModeSchema,
  AzureTriggerSchema,
  CaptureConfigSchema,
  CaptureSchema,
  CaptureTriggerKindSchema,
  CiTestResultSchema,
  ClientIpDiagnosticsSchema,
  CompletedJobSchema,
  ConcurrencyGroupSchema,
  ConfigSchema,
  ConfigsSchema,
  ContextualVariableSchema,
  ContractWarningSchema,
  CreateTriggerResponseSchema,
  CreateVariableSchema,
  CreateWorkspaceSchema,
  CriticalAlertSchema,
  CustomInstanceDbSchema,
  CustomInstanceDbTagSchema,
  DataMetricSchema,
  DataTableSchemaSchema,
  DataTableSettingsSchema,
  DataTableTableSchemaSchema,
  DataTableTablesSchema,
  DatatableAclInfoSchema,
  DatatableMigrationSchema,
  DatatableMigrationWithStatusSchema,
  DatatablePermissionsSchema,
  DatatableRoleClusterSchema,
  DatatableRoleTenantsSchema,
  DbtColumnLineageSchema,
  DbtWarehouseConnectionSchema,
  DbtWarehousesSchema,
  DeliveryTypeSchema,
  DependencyDependentSchema,
  DependencyMapSchema,
  DependentsAmountSchema,
  DeploymentRequestCommentSchema,
  DeploymentRequestEligibleDeployerSchema,
  DeploymentRequestSchema,
  DetailedHealthResponseSchema,
  DraftItemRefSchema,
  DucklakeSettingsSchema,
  EmailTriggerSchema,
  EmbedTokenResponseSchema,
  EndpointToolSchema,
  ErrorHandlerConfigSchema,
  EvalCaseSchema,
  EvalDatasetSchema,
  EvalExperimentSchema,
  EvalSubjectSchema,
  ExperimentRowSchema,
  ExportableCompletedJobSchema,
  ExportableQueuedJobSchema,
  ExportedInstanceGroupSchema,
  ExportedUserSchema,
  ExtendedJobsSchema,
  ExternalInstancePgSetupReportSchema,
  ExternalInstancePgStatusSchema,
  ExternalJwtTokenSchema,
  FlowConversationMessageSchema,
  FlowConversationSchema,
  FlowSchema,
  FlowStatusSchema,
  FlowValueSchema,
  FlowVersionSchema,
  FolderDefaultPermissionedAsSchema,
  FolderSchema,
  ForkRoleMappingSchema,
  FreeTierInfoSchema,
  GcpTriggerSchema,
  GitRepositorySettingsSchema,
  GithubInstallationsSchema,
  GithubRepoEntrySchema,
  GitlabProjectSchema,
  GlobalOffboardPreviewSchema,
  GlobalSettingSchema,
  GlobalUserInfoSchema,
  GoogleCalendarEntrySchema,
  GoogleDriveFilesResponseSchema,
  GroupSchema,
  GuestEntrySchema,
  GuestListSchema,
  GuestUsageSchema,
  HealthStatusResponseSchema,
  HttpMethodSchema,
  HttpRequestTypeSchema,
  HttpStoreSettingsSchema,
  HttpTriggerSchema,
  HubProjectSlugSchema,
  HubScriptKindSchema,
  InputSchema,
  InputTransformSchema,
  InstanceAISummarySchema,
  InstanceConfigSchema,
  InstanceDatatableRoleSchema,
  InstanceGroupSchema,
  InstanceGroupWithWorkspacesSchema,
  JobSchema,
  JobSearchHitSchema,
  JobTriggerKindSchema,
  JwksResponseSchema,
  KafkaTriggerSchema,
  LanguageSchema,
  LargeFileStorageSchema,
  ListableAppSchema,
  ListableRawAppSchema,
  ListableResourceSchema,
  ListableScriptSchema,
  ListableVariableSchema,
  LogSearchHitSchema,
  LoginSchema,
  MaterializedPartitionSchema,
  MetricMetadataSchema,
  ModelPriceOverrideSchema,
  MqttClientVersionSchema,
  MqttSubscribeTopicSchema,
  MqttTriggerSchema,
  MqttV3ConfigSchema,
  MqttV5ConfigSchema,
  NativeServiceNameSchema,
  NativeTriggerConnectionSchema,
  NativeTriggerSchema,
  NativeTriggerWithExternalSchema,
  NatsTriggerSchema,
  NewEvalCaseSchema,
  NewTokenImpersonateSchema,
  NewTokenSchema,
  NextCloudEventTypeSchema,
  OffboardPreviewSchema,
  OffboardResponseSchema,
  OpenFlowSchema,
  OpenapiHttpRouteFiltersSchema,
  OpenapiSpecFormatSchema,
  OpenapiV3InfoSchema,
  OperatorSettingsSchema,
  PartitionsInRangeSchema,
  PasswordResetResponseSchema,
  PolarsClientKwargsSchema,
  PolicySchema,
  PostgresTriggerSchema,
  PrincipalAccessSchema,
  ProtectionRulesSchema,
  ProtectionRulesetSchema,
  PublicationDataSchema,
  PublishFlowInnerSchema,
  PublishMigrationBodySchema,
  PublishResourceBodySchema,
  PublishTriggerBodySchema,
  PushConfigSchema,
  QueuedJobSchema,
  QuotaInfoSchema,
  RawScriptForDependenciesSchema,
  RecentRunHiddenItemSchema,
  RecentRunStatusSchema,
  RelationsSchema,
  RemoteDeployConnectionSchema,
  RemoteDeployStatusSchema,
  RemoteDeployTargetSchema,
  ResourceTypeSchema,
  ResourceVersionSchema,
  RestartedFromSchema,
  RetrySchema,
  RuleBypasserGroupsSchema,
  RuleBypasserUsersSchema,
  RunnableItemSchema,
  RunnableKindSchema,
  RunnableStatsSchema,
  RunnableTypeSchema,
  S3ObjectSchema,
  S3ResourceSchema,
  SaveEvalCaseSchema,
  ScalarMetricSchema,
  ScheduleSchema,
  ScheduleWJobsSchema,
  ScopeDomainSchema,
  ScorerMeanSchema,
  ScorerSchema,
  ScriptArgsSchema,
  ScriptHistorySchema,
  ScriptLangSchema,
  ScriptModuleSchema,
  ScriptSchema,
  SecretMigrationReportSchema,
  SharedAiArtifactInfoSchema,
  SharedAiSessionInfoSchema,
  SharedDriveEntrySchema,
  SlackAgentChannelSchema,
  SlotListSchema,
  SqsTriggerSchema,
  StorageFileSchema,
  StorageFolderSchema,
  SubscriptionModeSchema,
  SuccessHandlerConfigSchema,
  TimeseriesMetricSchema,
  TokenAdminRelianceSchema,
  TokenForReviewSchema,
  TokenIntrospectionSchema,
  TokenResponseSchema,
  TokenRiskCountsSchema,
  TrashItemSchema,
  TrashItemWithDataSchema,
  TriggerFilterSchema,
  TriggerHistoryEntrySchema,
  TriggerModeSchema,
  TriggersCountSchema,
  TruncatedTokenSchema,
  UserDraftItemKindSchema,
  UserDraftOverlaySchema,
  UserSchema,
  UserUsageSchema,
  UserWorkspaceListSchema,
  VariableExpirationHandlerConfigSchema,
  VaultSettingsSchema,
  VolumeSchema,
  WebhookFiltersSchema,
  WebsocketHeartbeatSchema,
  WebsocketTriggerInitialMessageSchema,
  WebsocketTriggerSchema,
  WindmillFileMetadataSchema,
  WindmillFilePreviewSchema,
  WindmillLargeFileSchema,
  WorkerPingSchema,
  WorkflowStatusSchema,
  WorkspaceComparisonSchema,
  WorkspaceDefaultScriptsSchema,
  WorkspaceDependenciesSchema,
  WorkspaceDeployUISettingsSchema,
  WorkspaceGitSyncSettingsSchema,
  WorkspaceIntegrationsSchema,
  WorkspaceInviteSchema,
  WorkspaceReassignmentSchema,
  WorkspaceRolesSchema,
  WorkspaceSchema,
  WorkspaceWebhookEventTypeSchema,
} from './components'

export const contract = {
  getVersion: oc.route({
    method: 'GET',
    path: '/version',
    tags: ['settings'],
    summary: 'get backend version',
    successDescription: 'git version of backend',
  }),
  getClientIp: oc.route({
    method: 'GET',
    path: '/client_ip',
    tags: ['settings'],
    summary: "get the caller's IP address",
    description:
      "The address of the client making the request, as token IP allowlists see it: forwarding\nheaders are believed only from the proxies in TRUSTED_PROXIES, or, when it is unset, from\nloopback and the private ranges, never from Cloudflare. Behind a proxy that is not trusted,\nthis is the proxy's address. Empty when the server cannot tell.\n",
    successDescription: "the caller's IP address",
  }),
  getHealthStatus: oc
    .route({
      method: 'GET',
      path: '/health/status',
      tags: ['health'],
      summary: 'health status',
      description:
        'Health status endpoint. Returns cached health status (database connectivity, worker count).\nCache TTL is fixed at 5 seconds. Use force=true query parameter to bypass cache.\nNote: This endpoint is intentionally different from Kubernetes probes to avoid confusion.\nFor k8s liveness/readiness probes, use /version endpoint.\n',
      successDescription: 'server is healthy or degraded',
    })
    .input(
      v.object({
        force: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(HealthStatusResponseSchema),
  getHealthDetailed: oc
    .route({
      method: 'GET',
      path: '/health/detailed',
      tags: ['health'],
      summary: 'detailed health status',
      description:
        'Returns detailed health information including database pool stats, worker details, and queue status.\nRequires authentication. Use for monitoring dashboards and debugging.\nThis endpoint always returns fresh data (no caching).\n',
      successDescription: 'server is healthy or degraded',
    })
    .output(DetailedHealthResponseSchema),
  getUptodate: oc.route({
    method: 'GET',
    path: '/uptodate',
    tags: ['settings'],
    summary: 'is backend up to date',
    successDescription: 'is backend up to date',
  }),
  getEeLicense: oc.route({
    method: 'GET',
    path: '/ee_license',
    tags: ['settings'],
    summary: 'get license id',
    successDescription: 'get license id (empty if not ee)',
  }),
  getDocsSearch: oc
    .route({
      method: 'GET',
      path: '/docs/search',
      tags: ['documentation'],
      summary:
        'Full-text search across the entire Windmill documentation. Provide one or more keywords; returns the most relevant docs pages, each with its Source URL and short matching snippets. Use this FIRST to find relevant pages by their content (a flag, function, error message, config key or concept). If the snippets answer the question, answer directly; otherwise call readDocsPage with a returned Source URL to read more.',
      successDescription: 'matching documentation pages',
    })
    .input(v.object({ query: v.string() }))
    .output(
      v.object({
        text: v.pipe(v.string(), v.description('Model-ready rendering of the results')),
        results: v.array(
          v.object({
            url: v.string(),
            title: v.string(),
            score: v.pipe(v.number(), v.integer()),
            snippets: v.array(v.string()),
          }),
        ),
      }),
    ),
  getDocsPage: oc
    .route({
      method: 'GET',
      path: '/docs/page',
      tags: ['documentation'],
      summary:
        'Fetch the markdown of a single Windmill documentation page. Provide the `url` of a page found via searchDocs (its Source URL). If the page is large, this returns its list of section headings instead of the full content; call again with the `section` argument set to one of those headings to read that section.',
      successDescription: 'documentation page content',
    })
    .input(v.object({ url: v.string(), section: v.optional(v.string()) }))
    .output(v.object({ text: v.string(), source_url: v.string() })),
  getOpenapiYaml: oc.route({
    method: 'GET',
    path: '/openapi.yaml',
    tags: ['settings'],
    summary: 'get openapi yaml spec',
    successDescription: 'openapi yaml file content',
  }),
  getWWorkspaceAuditGetId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/audit/get/{id}',
      tags: ['audit'],
      summary: 'get audit log (requires admin privilege)',
      successDescription: 'an audit log',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(AuditLogSchema),
  getWWorkspaceAuditList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/audit/list',
      tags: ['audit'],
      summary: 'list audit logs (requires admin privilege)',
      successDescription: 'a list of audit logs',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        username: v.optional(v.string()),
        operation: v.optional(v.string()),
        operations: v.optional(v.string()),
        exclude_operations: v.optional(v.string()),
        resource: v.optional(v.string()),
        action_kind: v.optional(v.picklist(['Create', 'Update', 'Delete', 'Execute'])),
        before_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        before_id_timestamp: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        all_workspaces: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(AuditLogSchema)),
  getWWorkspaceTrashList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/trash/list',
      tags: ['trash'],
      summary: 'list the workspace trashbin (requires admin privilege)',
      successDescription: 'the trashed items, most recently deleted first',
    })
    .input(
      v.object({
        workspace: v.string(),
        item_kind: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(TrashItemSchema)),
  getWWorkspaceTrashGetId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/trash/get/{id}',
      tags: ['trash'],
      summary: 'get a trashed item with the data it was deleted with (requires admin privilege)',
      successDescription: 'the trashed item',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(TrashItemWithDataSchema),
  postWWorkspaceTrashRestoreId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/trash/restore/{id}',
      tags: ['trash'],
      summary: 'restore a trashed item to its path (requires admin privilege)',
      successDescription: 'item restored',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  deleteWWorkspaceTrashDeleteId: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/trash/delete/{id}',
      tags: ['trash'],
      summary: 'permanently delete a trashed item (requires admin privilege)',
      successDescription: 'item permanently deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  postWWorkspaceTrashEmpty: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/trash/empty',
      tags: ['trash'],
      summary: 'permanently delete every item in the workspace trashbin (requires admin privilege)',
      successDescription: 'trashbin emptied',
    })
    .input(v.object({ workspace: v.string() })),
  postAuthLogin: oc
    .route({
      method: 'POST',
      path: '/auth/login',
      tags: ['user'],
      summary: 'login with password',
      successDescription:
        'Successfully authenticated. The session ID is returned in a cookie named `token` and as plaintext response. Preferred method of authorization is through the bearer token. The cookie is only for browser convenience.\n',
    })
    .input(LoginSchema),
  postAuthLoginTotpSetup: oc
    .route({
      method: 'POST',
      path: '/auth/login/totp/setup',
      tags: ['user'],
      summary: 'start the two-factor setup an instance requires, before a session exists',
      successDescription: 'the secret to register in an authenticator app',
    })
    .input(v.object({ email: v.string(), password: v.string() }))
    .output(v.object({ secret: v.string(), otpauth_url: v.string() })),
  postAuthLoginTotpEnable: oc
    .route({
      method: 'POST',
      path: '/auth/login/totp/enable',
      tags: ['user'],
      summary: 'turn on the second factor started by loginTotpSetup and log in',
      successDescription:
        'Two-factor authentication is on and the session cookie is set. Returns the recovery codes, shown only once.\n',
    })
    .input(v.object({ email: v.string(), password: v.string(), code: v.string() }))
    .output(v.object({ recovery_codes: v.array(v.string()) })),
  postAuthLogout: oc.route({
    method: 'POST',
    path: '/auth/logout',
    tags: ['user'],
    summary: 'logout',
    successDescription: 'clear cookies and clear token (if applicable)',
  }),
  getAuthIsSmtpConfigured: oc
    .route({
      method: 'GET',
      path: '/auth/is_smtp_configured',
      tags: ['user'],
      summary: 'check if SMTP is configured for password reset',
      successDescription: 'returns true if SMTP is configured',
    })
    .output(v.boolean()),
  getAuthIsPasswordLoginDisabled: oc
    .route({
      method: 'GET',
      path: '/auth/is_password_login_disabled',
      tags: ['user'],
      summary: 'check if password login is disabled instance-wide',
      successDescription: 'returns true if password login is disabled',
    })
    .output(v.boolean()),
  postAuthRequestPasswordReset: oc
    .route({
      method: 'POST',
      path: '/auth/request_password_reset',
      tags: ['user'],
      summary: 'request password reset email',
      successDescription: 'password reset email sent (if user exists)',
    })
    .input(v.object({ email: v.pipe(v.string(), v.email()) }))
    .output(PasswordResetResponseSchema),
  getAuthLoginLinkToken: oc
    .route({
      method: 'GET',
      path: '/auth/login_link/{token}',
      tags: ['user'],
      summary: 'consume a single-use login link, set the session cookie and redirect',
    })
    .input(v.object({ token: v.string(), rd: v.optional(v.string()) })),
  postAuthResetPassword: oc
    .route({
      method: 'POST',
      path: '/auth/reset_password',
      tags: ['user'],
      summary: 'reset password using token',
      successDescription: 'password reset successfully',
    })
    .input(v.object({ token: v.string(), new_password: v.string() }))
    .output(PasswordResetResponseSchema),
  getWWorkspaceUsersGetUsername: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/get/{username}',
      tags: ['user', 'admin'],
      summary: 'get user (require admin privilege)',
      successDescription: 'user created',
    })
    .input(v.object({ workspace: v.string(), username: v.string() }))
    .output(UserSchema),
  postWWorkspaceUsersUpdateUsername: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/users/update/{username}',
      tags: ['user', 'admin'],
      summary: 'update user (require admin privilege)',
      successDescription: 'edited user',
    })
    .input(
      v.object({
        workspace: v.string(),
        username: v.string(),
        is_admin: v.optional(v.boolean()),
        operator: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Legacy role selector, true for the `operator` role and false for `developer`.',
            ),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The member's workspace role, one of the workspace's roles. Wins over `operator`.",
            ),
          ),
        ),
        disabled: v.optional(v.boolean()),
      }),
    ),
  getWWorkspaceUsersIsOwnerPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/is_owner/{path}',
      tags: ['user'],
      summary: 'is owner of path',
      successDescription: 'is owner',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  postUsersSetpassword: oc
    .route({
      method: 'POST',
      path: '/users/setpassword',
      tags: ['user'],
      summary: 'set password',
      successDescription: 'password set',
    })
    .input(v.object({ password: v.string() })),
  getUsersTotp: oc
    .route({
      method: 'GET',
      path: '/users/totp',
      tags: ['user'],
      summary: 'get whether two-factor authentication is enabled for the current user',
      successDescription: 'two-factor status',
    })
    .output(
      v.object({
        enabled: v.boolean(),
        required: v.pipe(
          v.boolean(),
          v.description(
            'whether the instance requires two-factor authentication for password logins',
          ),
        ),
      }),
    ),
  postUsersTotpSetup: oc
    .route({
      method: 'POST',
      path: '/users/totp/setup',
      tags: ['user'],
      summary: 'start two-factor setup by generating a new authenticator secret',
      successDescription: 'the secret to register in an authenticator app',
    })
    .input(v.object({ password: v.string() }))
    .output(v.object({ secret: v.string(), otpauth_url: v.string() })),
  postUsersTotpEnable: oc
    .route({
      method: 'POST',
      path: '/users/totp/enable',
      tags: ['user'],
      summary: 'enable two-factor authentication with a code from the secret generated by setup',
      successDescription: 'two-factor authentication enabled, with its recovery codes',
    })
    .input(v.object({ code: v.string() }))
    .output(
      v.object({
        recovery_codes: v.pipe(
          v.array(v.string()),
          v.description(
            'single-use codes accepted in place of an authenticator code, shown only once',
          ),
        ),
      }),
    ),
  postUsersTotpRecoveryCodes: oc
    .route({
      method: 'POST',
      path: '/users/totp/recovery_codes',
      tags: ['user'],
      summary: 'replace the recovery codes, with a current code or a recovery code',
      successDescription: 'the new recovery codes',
    })
    .input(v.object({ code: v.string() }))
    .output(
      v.object({
        recovery_codes: v.pipe(
          v.array(v.string()),
          v.description(
            'single-use codes accepted in place of an authenticator code, shown only once',
          ),
        ),
      }),
    ),
  postUsersTotpDisable: oc
    .route({
      method: 'POST',
      path: '/users/totp/disable',
      tags: ['user'],
      summary: 'disable two-factor authentication with a current code or a recovery code',
      successDescription: 'two-factor authentication disabled',
    })
    .input(v.object({ code: v.string() })),
  postUsersTotpResetUser: oc
    .route({
      method: 'POST',
      path: '/users/totp/reset/{user}',
      tags: ['user'],
      summary: 'remove the two-factor authentication of a user (require super admin)',
      successDescription: 'two-factor authentication removed',
    })
    .input(v.object({ user: v.string() })),
  getUsersTotpEnabled: oc
    .route({
      method: 'GET',
      path: '/users/totp/enabled',
      tags: ['user'],
      summary: 'list the users who have two-factor authentication (require super admin)',
      successDescription: 'the emails of the users with two-factor authentication on',
    })
    .output(
      v.object({
        required: v.pipe(
          v.boolean(),
          v.description(
            'whether the instance requires two-factor authentication for password logins',
          ),
        ),
        users: v.array(v.string()),
      }),
    ),
  postUsersSetPasswordOfUser: oc
    .route({
      method: 'POST',
      path: '/users/set_password_of/{user}',
      tags: ['user'],
      summary: 'set password for a specific user (require super admin)',
      successDescription: 'password set',
    })
    .input(v.object({ user: v.string(), password: v.string() })),
  postUsersSetLoginTypeUser: oc
    .route({
      method: 'POST',
      path: '/users/set_login_type/{user}',
      tags: ['user'],
      summary: 'set login type for a specific user (require super admin)',
      successDescription: 'login type set',
    })
    .input(v.object({ user: v.string(), login_type: v.string() })),
  postUsersCreate: oc
    .route({
      method: 'POST',
      path: '/users/create',
      tags: ['user'],
      summary: 'create user',
      successStatus: 201,
      successDescription: 'user created',
    })
    .input(
      v.object({
        email: v.string(),
        password: v.optional(v.string()),
        super_admin: v.boolean(),
        name: v.optional(v.string()),
        company: v.optional(v.string()),
        skip_email: v.optional(
          v.pipe(v.boolean(), v.description('Skip sending email notifications to the user')),
        ),
        login_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'password (default, requires `password`), pending_oauth (no credential until the first OAuth login proving the address adopts the account), or a configured OAuth login client key',
            ),
          ),
        ),
      }),
    ),
  postUsersUpdateEmail: oc
    .route({
      method: 'POST',
      path: '/users/update/{email}',
      tags: ['user'],
      summary: 'global update user (require super admin)',
      successDescription: 'user updated',
    })
    .input(
      v.object({
        email: v.string(),
        is_super_admin: v.optional(v.boolean()),
        is_devops: v.optional(v.boolean()),
        name: v.optional(v.string()),
        disabled: v.optional(v.boolean()),
      }),
    ),
  getUsersUsernameInfoEmail: oc
    .route({
      method: 'GET',
      path: '/users/username_info/{email}',
      tags: ['user'],
      summary: 'global username info (require super admin)',
      successDescription: 'user renamed',
    })
    .input(v.object({ email: v.string() }))
    .output(
      v.object({
        username: v.string(),
        workspace_usernames: v.array(v.object({ workspace_id: v.string(), username: v.string() })),
      }),
    ),
  postUsersRenameEmail: oc
    .route({
      method: 'POST',
      path: '/users/rename/{email}',
      tags: ['user'],
      summary: 'global rename user (require super admin)',
      successDescription: 'user renamed',
    })
    .input(v.object({ email: v.string(), new_username: v.string() })),
  postUsersChangeEmailEmail: oc
    .route({
      method: 'POST',
      path: '/users/change_email/{email}',
      tags: ['user'],
      summary: 'global change user email (require super admin)',
      successDescription: 'user email changed',
    })
    .input(v.object({ email: v.string(), new_email: v.string() })),
  deleteUsersDeleteEmail: oc
    .route({
      method: 'DELETE',
      path: '/users/delete/{email}',
      tags: ['user'],
      summary: 'global delete user (require super admin)',
      successDescription: 'user deleted',
    })
    .input(v.object({ email: v.string() })),
  postUsersOverwrite: oc
    .route({
      method: 'POST',
      path: '/users/overwrite',
      tags: ['user'],
      summary: 'global overwrite users (require super admin and EE)',
      successDescription: 'Success message',
    })
    .input(v.array(ExportedUserSchema)),
  getUsersExport: oc
    .route({
      method: 'GET',
      path: '/users/export',
      tags: ['user'],
      summary: 'global export users (require super admin and EE)',
      successDescription: 'exported users',
    })
    .output(v.array(ExportedUserSchema)),
  getUsersExtJwtTokens: oc
    .route({
      method: 'GET',
      path: '/users/ext_jwt_tokens',
      tags: ['user'],
      summary: 'list external JWT tokens (ee only)',
      successDescription: 'list of external JWT tokens',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        active_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(ExternalJwtTokenSchema)),
  getUsersGuests: oc
    .route({
      method: 'GET',
      path: '/users/guests',
      tags: ['user'],
      summary: 'list the distinct guests of the trailing window (superadmin only)',
      description:
        "The set the guest allowance is counted on: every distinct email that held a guest session in the last `window_days`, with the workspaces it opened and the days it was first and last seen, most recently seen first. `usage` is the instance's standing against the allowance and the meter.",
      successDescription: 'the guests of the window and the allowance they count against',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(GuestListSchema),
  postUsersOnboarding: oc
    .route({
      method: 'POST',
      path: '/users/onboarding',
      tags: ['user'],
      summary: 'Submit user onboarding data',
      successDescription: 'Onboarding data submitted successfully',
    })
    .input(v.partial(v.object({ touch_point: v.string(), use_case: v.string() })))
    .output(v.string()),
  deleteWWorkspaceUsersDeleteUsername: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/users/delete/{username}',
      tags: ['user', 'admin'],
      summary:
        'delete user (require admin privilege, except for the creator of a fork removing a non-admin member of the fork)',
      successDescription: 'delete user',
    })
    .input(v.object({ workspace: v.string(), username: v.string() })),
  getWWorkspaceUsersOffboardPreviewUsername: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/offboard_preview/{username}',
      tags: ['user', 'admin'],
      summary: 'preview offboarding for a workspace user (require admin privilege)',
      successDescription: 'offboard preview with object counts',
    })
    .input(v.object({ workspace: v.string(), username: v.string() }))
    .output(OffboardPreviewSchema),
  postWWorkspaceUsersOffboardUsername: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/users/offboard/{username}',
      tags: ['user', 'admin'],
      summary: 'offboard a workspace user (reassign objects, optionally delete user)',
      successDescription: 'offboard response with conflicts or summary',
    })
    .input(
      v.object({
        workspace: v.string(),
        username: v.string(),
        reassign_to: v.pipe(
          v.string(),
          v.description("Target for reassignment: 'u/{username}' or 'f/{folder}'"),
        ),
        new_on_behalf_of_user: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required when reassign_to is a folder. The username whose identity will be used as permissioned_as for schedules and triggers.',
            ),
          ),
        ),
        delete_user: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Whether to also remove the user from the workspace'),
          ),
        ),
      }),
    )
    .output(OffboardResponseSchema),
  getUsersOffboardPreviewEmail: oc
    .route({
      method: 'GET',
      path: '/users/offboard_preview/{email}',
      tags: ['user'],
      summary: 'preview global offboarding for a user across all workspaces (require super admin)',
      successDescription: 'per-workspace offboard previews',
    })
    .input(v.object({ email: v.string() }))
    .output(GlobalOffboardPreviewSchema),
  postUsersOffboardEmail: oc
    .route({
      method: 'POST',
      path: '/users/offboard/{email}',
      tags: ['user'],
      summary: 'offboard a user globally (reassign objects across workspaces, optionally delete)',
      successDescription: 'offboard result',
    })
    .input(
      v.object({
        email: v.string(),
        reassignments: v.optional(
          v.pipe(
            v.record(v.string(), WorkspaceReassignmentSchema),
            v.description('Map of workspace_id to reassignment config'),
          ),
        ),
        delete_user: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Whether to also remove the user from the instance'),
          ),
        ),
      }),
    )
    .output(OffboardResponseSchema),
  postWWorkspaceUsersConvertToGroupUsername: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/users/convert_to_group/{username}',
      tags: ['user', 'admin'],
      summary: 'convert manual user to group user (require admin privilege)',
      successDescription: 'convert user to group user',
    })
    .input(v.object({ workspace: v.string(), username: v.string() })),
  getGithubAppConnectedRepositories: oc
    .route({
      method: 'GET',
      path: '/github_app/connected_repositories',
      tags: ['Git Sync'],
      summary: 'get connected repositories',
      successDescription: 'connected repositories',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(GithubInstallationsSchema),
  getWorkspacesList: oc
    .route({
      method: 'GET',
      path: '/workspaces/list',
      tags: ['workspace'],
      summary: 'list all workspaces visible to me',
      successDescription: 'all workspaces',
    })
    .output(v.array(WorkspaceSchema)),
  getWorkspacesAllowedDomainAutoInvite: oc
    .route({
      method: 'GET',
      path: '/workspaces/allowed_domain_auto_invite',
      tags: ['workspace'],
      summary: 'is domain allowed for auto invi',
      successDescription: 'domain allowed or not',
    })
    .output(v.boolean()),
  getWorkspacesUsers: oc
    .route({
      method: 'GET',
      path: '/workspaces/users',
      tags: ['workspace'],
      summary: 'list all workspaces visible to me with user info',
      successDescription: 'workspace with associated username',
    })
    .output(UserWorkspaceListSchema),
  postWorkspacesSessionWorkspaceStatus: oc
    .route({
      method: 'POST',
      path: '/workspaces/session_workspace_status',
      tags: ['workspace'],
      summary: 'get the lifecycle status of workspaces referenced by client-side sessions',
      successDescription: 'map of workspace id to status (active, archived, or deleted)',
    })
    .input(v.object({ workspace_ids: v.array(v.string()) }))
    .output(v.record(v.string(), v.picklist(['active', 'archived', 'deleted']))),
  postWorkspacesSessionWorkspaceRetention: oc
    .route({
      method: 'POST',
      path: '/workspaces/session_workspace_retention',
      tags: ['workspace'],
      summary: 'get the AI session retention of workspaces referenced by client-side sessions',
      successDescription:
        'map of workspace id to its `ai_config.sessions_retention_days`; a workspace without a retention, or one the caller cannot be authenticated into, is absent',
    })
    .input(v.object({ workspace_ids: v.array(v.string()) }))
    .output(v.record(v.string(), v.pipe(v.number(), v.integer()))),
  getWWorkspaceWorkspacesGetAsSuperadmin: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_as_superadmin',
      tags: ['workspace'],
      summary: 'get workspace as super admin (require to be super admin)',
      successDescription: 'workspace',
    })
    .input(v.object({ workspace: v.string() }))
    .output(WorkspaceSchema),
  getWorkspacesListAsSuperadmin: oc
    .route({
      method: 'GET',
      path: '/workspaces/list_as_superadmin',
      tags: ['workspace'],
      summary: 'list all workspaces as super admin (require to be super admin)',
      successDescription: 'workspaces',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(WorkspaceSchema)),
  postWorkspacesCreate: oc
    .route({
      method: 'POST',
      path: '/workspaces/create',
      tags: ['workspace'],
      summary: 'create workspace',
      successStatus: 201,
      successDescription: 'token created',
    })
    .input(CreateWorkspaceSchema),
  postWWorkspaceWorkspacesCreateWorkspaceForkBranch: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/create_workspace_fork_branch',
      tags: ['workspace'],
      summary: 'create forked workspace branch with git sync',
      successStatus: 201,
      successDescription: 'forked workspace branch created',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.string(),
        name: v.string(),
        color: v.optional(v.string()),
        forked_datatables: v.optional(
          v.array(
            v.object({
              name: v.pipe(v.string(), v.description('Datatable name')),
              new_dbname: v.pipe(v.string(), v.description('New database name for the fork')),
              fork_behavior: v.optional(
                v.pipe(
                  v.picklist(['schema_only', 'schema_and_data']),
                  v.description(
                    'What the fork request copies into `new_dbname`, which it creates — with the owners and grants of a data table under roles. This server refuses an entry without it; servers predating it expect `new_dbname` created and filled beforehand.',
                  ),
                ),
              ),
            }),
          ),
        ),
        shared_ducklakes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Lake names the fork SHARES with the parent (reads and writes the parent's lake directly). Every lake not listed gets the default isolated fork namespace with read-defer to the parent.",
            ),
          ),
        ),
        shared_storages: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Workspace storages the fork SHARES with the parent (`_default_` for the primary one): it reads and writes the parent's objects directly. Every storage not listed is isolated: the fork writes under its own prefix and reads through to the parent's objects.",
            ),
          ),
        ),
        is_dev_workspace: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Create the fork as a persistent dev workspace (id not required to carry the wm-fork- prefix; at most one per parent)',
            ),
          ),
        ),
        lock_prod_deploy: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When creating a dev workspace, lock the parent (prod) against direct deployment',
            ),
          ),
        ),
        lock_prod_forking: v.optional(
          v.pipe(
            v.boolean(),
            v.description('When creating a dev workspace, prevent forking the parent (prod)'),
          ),
        ),
        copy_members: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Copy the parent's members (users + group memberships) into the fork so the team can work in it",
            ),
          ),
        ),
        dev_workspace_label: v.optional(
          v.pipe(
            v.picklist(['dev', 'qa', 'test', 'uat', 'staging', 'demo', 'sandbox', 'preprod']),
            v.description(
              "Environment label for the dev workspace: its badge text and the branch it deploys to. Ignored for non-dev forks. Omitted defaults to 'dev'",
            ),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
  postWWorkspaceWorkspacesCreateFork: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/create_fork',
      tags: ['workspace'],
      summary: 'create forked workspace',
      successStatus: 201,
      successDescription:
        'forked workspace created, or with background set, the id of its creation',
    })
    .input(
      v.object({
        workspace: v.string(),
        background: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        id: v.string(),
        name: v.string(),
        color: v.optional(v.string()),
        forked_datatables: v.optional(
          v.array(
            v.object({
              name: v.pipe(v.string(), v.description('Datatable name')),
              new_dbname: v.pipe(v.string(), v.description('New database name for the fork')),
              fork_behavior: v.optional(
                v.pipe(
                  v.picklist(['schema_only', 'schema_and_data']),
                  v.description(
                    'What the fork request copies into `new_dbname`, which it creates — with the owners and grants of a data table under roles. This server refuses an entry without it; servers predating it expect `new_dbname` created and filled beforehand.',
                  ),
                ),
              ),
            }),
          ),
        ),
        shared_ducklakes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Lake names the fork SHARES with the parent (reads and writes the parent's lake directly). Every lake not listed gets the default isolated fork namespace with read-defer to the parent.",
            ),
          ),
        ),
        shared_storages: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Workspace storages the fork SHARES with the parent (`_default_` for the primary one): it reads and writes the parent's objects directly. Every storage not listed is isolated: the fork writes under its own prefix and reads through to the parent's objects.",
            ),
          ),
        ),
        is_dev_workspace: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Create the fork as a persistent dev workspace (id not required to carry the wm-fork- prefix; at most one per parent)',
            ),
          ),
        ),
        lock_prod_deploy: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When creating a dev workspace, lock the parent (prod) against direct deployment',
            ),
          ),
        ),
        lock_prod_forking: v.optional(
          v.pipe(
            v.boolean(),
            v.description('When creating a dev workspace, prevent forking the parent (prod)'),
          ),
        ),
        copy_members: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Copy the parent's members (users + group memberships) into the fork so the team can work in it",
            ),
          ),
        ),
        dev_workspace_label: v.optional(
          v.pipe(
            v.picklist(['dev', 'qa', 'test', 'uat', 'staging', 'demo', 'sandbox', 'preprod']),
            v.description(
              "Environment label for the dev workspace: its badge text and the branch it deploys to. Ignored for non-dev forks. Omitted defaults to 'dev'",
            ),
          ),
        ),
      }),
    ),
  getWWorkspaceWorkspacesForkCreationStatusCreationId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/fork_creation_status/{creation_id}',
      tags: ['workspace'],
      summary: 'get the status of a fork created in the background',
      successDescription: 'fork creation status',
    })
    .input(
      v.object({
        workspace: v.string(),
        creation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.object({
        status: v.picklist(['running', 'completed', 'failed']),
        step: v.optional(
          v.pipe(v.string(), v.description('the part of the copy a running fork is in')),
        ),
        error: v.optional(v.string()),
      }),
    ),
  postWWorkspaceWorkspacesAttachDevWorkspace: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/attach_dev_workspace',
      tags: ['workspace'],
      summary: 'attach an existing workspace as the dev workspace of this (prod) workspace',
      successDescription: 'dev workspace attached',
    })
    .input(
      v.object({
        workspace: v.string(),
        dev_workspace_id: v.string(),
        lock_prod_deploy: v.optional(v.boolean()),
        lock_prod_forking: v.optional(v.boolean()),
        dev_workspace_label: v.optional(
          v.pipe(
            v.picklist(['dev', 'qa', 'test', 'uat', 'staging', 'demo', 'sandbox', 'preprod']),
            v.description(
              "Environment label; also names the branch the dev workspace deploys to. Omitted defaults to 'dev'",
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceWorkspacesDetachDevWorkspace: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/detach_dev_workspace',
      tags: ['workspace'],
      summary: 'detach the dev workspace from this (prod) workspace',
      successDescription: 'dev workspace detached',
    })
    .input(v.object({ workspace: v.string(), dev_workspace_id: v.string() })),
  getWWorkspaceWorkspacesGetDevWorkspace: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_dev_workspace',
      tags: ['workspace'],
      summary: "this workspace's active canonical dev workspace, if any",
      successDescription: 'the dev workspace, or null if none',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.nullable(
        v.object({
          id: v.string(),
          name: v.string(),
          dev_workspace_label: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description("Environment label, e.g. 'dev' or 'staging'; null defaults to 'dev'"),
            ),
          ),
        }),
      ),
    ),
  postWorkspacesExists: oc
    .route({
      method: 'POST',
      path: '/workspaces/exists',
      tags: ['workspace'],
      summary: 'exists workspace',
      successDescription: 'status',
    })
    .input(v.object({ id: v.string() })),
  postWorkspacesExistsUsername: oc
    .route({
      method: 'POST',
      path: '/workspaces/exists_username',
      tags: ['workspace'],
      summary: 'exists username',
      successDescription: 'status',
    })
    .input(v.object({ id: v.string(), username: v.string() })),
  postSettingsRefreshCustomInstanceUserPwd: oc
    .route({
      method: 'POST',
      path: '/settings/refresh_custom_instance_user_pwd',
      tags: ['setting'],
      summary:
        'Refreshes the passwords for the custom_instance_user and the custom_instance_replication_user (used by postgres triggers)',
      successDescription: 'Success',
    })
    .output(v.object({})),
  getSettingsExternalInstancePgStatus: oc
    .route({
      method: 'GET',
      path: '/settings/external_instance_pg/status',
      tags: ['setting'],
      summary:
        'Returns whether the external instance cluster is configured and how its last setup went',
      successDescription: 'external instance cluster status',
    })
    .output(ExternalInstancePgStatusSchema),
  postSettingsExternalInstancePgSetup: oc
    .route({
      method: 'POST',
      path: '/settings/external_instance_pg/setup',
      tags: ['setting'],
      summary:
        'Sets up the external instance cluster with its saved admin login, optionally rotating the passwords Windmill manages on it (enterprise edition only)',
      successDescription: 'the setup report, also stored as the last setup',
    })
    .input(v.partial(v.object({ rotate_passwords: v.boolean() })))
    .output(ExternalInstancePgSetupReportSchema),
  getSettingsExternalInstancePgDatabases: oc
    .route({
      method: 'GET',
      path: '/settings/external_instance_pg/databases',
      tags: ['setting'],
      summary:
        'Lists the databases Windmill created on the external instance cluster, with the workspaces whose data tables, Ducklake catalogs or pending fork cleanups use each',
      successDescription: 'databases by name',
    })
    .output(v.record(v.string(), CustomInstanceDbSchema)),
  postSettingsExternalInstancePgDatabasesName: oc
    .route({
      method: 'POST',
      path: '/settings/external_instance_pg/databases/{name}',
      tags: ['setting'],
      summary: 'Creates a database on the external instance cluster (enterprise edition only)',
      successDescription: 'database created',
    })
    .input(v.object({ name: v.string(), tag: v.optional(CustomInstanceDbTagSchema) }))
    .output(v.any()),
  deleteSettingsExternalInstancePgDatabasesName: oc
    .route({
      method: 'DELETE',
      path: '/settings/external_instance_pg/databases/{name}',
      tags: ['setting'],
      summary:
        'Drops a database Windmill created on the external instance cluster, refused while a data table, Ducklake catalog or pending fork cleanup uses it',
      successDescription: 'database dropped',
    })
    .input(v.object({ name: v.string() }))
    .output(v.any()),
  postSettingsListCustomInstancePgDatabases: oc
    .route({
      method: 'POST',
      path: '/settings/list_custom_instance_pg_databases',
      tags: ['setting'],
      summary: 'Returns the set-up statuses of custom instance pg databases',
      successDescription: 'Statuses of all custom instance dbs',
    })
    .output(v.record(v.string(), CustomInstanceDbSchema)),
  getSettingsDatatableRoles: oc
    .route({
      method: 'GET',
      path: '/settings/datatable_roles',
      tags: ['setting'],
      summary: 'list the data table roles of one Windmill-managed Postgres cluster',
      successDescription: "the cluster's role catalog",
    })
    .input(v.object({ cluster: v.optional(DatatableRoleClusterSchema) }))
    .output(v.array(InstanceDatatableRoleSchema)),
  postSettingsDatatableRoles: oc
    .route({
      method: 'POST',
      path: '/settings/datatable_roles',
      tags: ['setting'],
      summary: 'create a data table role on a Windmill-managed Postgres cluster',
      successDescription: 'the created role',
    })
    .input(
      v.object({
        name: v.string(),
        cluster: v.optional(DatatableRoleClusterSchema),
        take_over: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'manage a Postgres role of that name that already exists on the cluster, replacing its password, instead of refusing it. A role with cluster-wide attributes or memberships is refused either way\n',
            ),
          ),
        ),
      }),
    )
    .output(InstanceDatatableRoleSchema),
  postSettingsDatatableRolesId: oc
    .route({
      method: 'POST',
      path: '/settings/datatable_roles/{id}',
      tags: ['setting'],
      summary: 'rename a data table role or turn its login on and off',
      successDescription: 'the updated role',
    })
    .input(
      v.object({ id: v.string(), name: v.optional(v.string()), enabled: v.optional(v.boolean()) }),
    )
    .output(InstanceDatatableRoleSchema),
  deleteSettingsDatatableRolesId: oc
    .route({
      method: 'DELETE',
      path: '/settings/datatable_roles/{id}',
      tags: ['setting'],
      summary: 'drop a data table role from the cluster and from every workspace that named it',
      successDescription: 'deleted',
    })
    .input(v.object({ id: v.string() })),
  postSettingsSetupCustomInstancePgDatabaseName: oc
    .route({
      method: 'POST',
      path: '/settings/setup_custom_instance_pg_database/{name}',
      tags: ['setting'],
      summary:
        'Runs CREATE DATABASE on the Windmill Postgres and grants access to the custom_instance_user',
      successDescription: 'status',
    })
    .input(v.object({ name: v.string(), tag: v.optional(CustomInstanceDbTagSchema) }))
    .output(CustomInstanceDbSchema),
  postSettingsDropCustomInstancePgDatabaseName: oc
    .route({
      method: 'POST',
      path: '/settings/drop_custom_instance_pg_database/{name}',
      tags: ['setting'],
      summary: 'Drops a custom instance database (superadmin only, irreversible)',
      successDescription: 'status',
    })
    .input(v.object({ name: v.string() })),
  getSettingsGlobalKey: oc
    .route({
      method: 'GET',
      path: '/settings/global/{key}',
      tags: ['setting'],
      summary: 'get global settings',
      successDescription: 'status',
    })
    .input(
      v.object({
        key: v.string(),
        dangerously_reveal_secrets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.any()),
  postSettingsGlobalKey: oc
    .route({
      method: 'POST',
      path: '/settings/global/{key}',
      tags: ['setting'],
      summary: 'post global settings',
      successDescription: 'status',
    })
    .input(v.object({ key: v.string(), value: v.optional(v.any()) })),
  getSettingsInstanceUi: oc
    .route({
      method: 'GET',
      path: '/settings/instance_ui',
      tags: ['setting'],
      summary: 'get the instance-wide announcement banner, accent color and API base url',
      description:
        'Readable by any authenticated user; every page load reads it. Each value\nis the raw stored setting, or null when unset.\n',
      successDescription:
        'the instance_banner, accent_color, api_base_url and api_base_url_applies_to settings',
    })
    .output(
      v.partial(
        v.object({
          instance_banner: v.any(),
          accent_color: v.any(),
          api_base_url: v.any(),
          api_base_url_applies_to: v.any(),
        }),
      ),
    ),
  getSettingsURuffConfig: oc.route({
    method: 'GET',
    path: '/settings_u/ruff_config',
    tags: ['setting'],
    summary: 'get instance ruff config (unauthenticated)',
    description:
      'Returns the instance-level ruff.toml content as plain text.\nIntentionally unauthenticated so the LSP extra container can poll it\nacross any deployment topology. Responds with an empty body when the\ninstance config is unset. Ruff configuration is lint/format policy,\nnot a credential.\n',
    successDescription: 'ruff.toml content (may be empty)',
  }),
  getSettingsLocal: oc
    .route({
      method: 'GET',
      path: '/settings/local',
      tags: ['setting'],
      summary: 'get local settings',
      successDescription: 'status',
    })
    .output(v.any()),
  getSettingsClientIpTrust: oc
    .route({
      method: 'GET',
      path: '/settings/client_ip_trust',
      tags: ['setting'],
      summary: 'whether a whole private range is trusted as proxies',
      description:
        "Any signed-in user. True while a whole private range is trusted as proxies (the default\nwith nothing configured, `private`, or a range such as 10.0.0.0/8): a host on the\ninstance's private network can then claim an address a token's allowlist accepts.\n",
      successDescription: 'whether a whole private range is trusted as proxies',
    })
    .output(v.object({ private_ranges_trusted: v.boolean() })),
  getSettingsClientIpDiagnostics: oc
    .route({
      method: 'GET',
      path: '/settings/client_ip_diagnostics',
      tags: ['setting'],
      summary: "what the server believes about the caller's client IP and the proxies it has seen",
      description:
        'Superadmin only. How the server resolves the client address of this very request, which\nproxies it trusts for token IP allowlists (enforced) and, when it differs by Cloudflare, for\naudit entries and login rate limits (attributed), and the peers whose forwarding headers\nwere not believed, as seen by the server process answering.\n',
      successDescription: 'client IP diagnostics',
    })
    .output(ClientIpDiagnosticsSchema),
  getSettingsSmtpConfigured: oc
    .route({
      method: 'GET',
      path: '/settings/smtp_configured',
      tags: ['setting'],
      summary: 'whether instance SMTP is configured',
      description:
        'Readable by any authenticated user. True when this build can send email\nand SMTP is set, either in the smtp_settings instance setting or through\nthe SMTP_* environment variables.\n',
      successDescription: 'whether email notifications can be sent',
    })
    .output(v.boolean()),
  postSettingsTestSmtp: oc
    .route({
      method: 'POST',
      path: '/settings/test_smtp',
      tags: ['setting'],
      summary: 'test smtp',
      successDescription: 'status',
    })
    .input(
      v.object({
        to: v.string(),
        smtp: v.object({
          host: v.string(),
          username: v.string(),
          password: v.string(),
          port: v.pipe(v.number(), v.integer()),
          from: v.string(),
          tls_implicit: v.boolean(),
          disable_tls: v.boolean(),
        }),
      }),
    ),
  postSettingsTestCriticalChannels: oc
    .route({
      method: 'POST',
      path: '/settings/test_critical_channels',
      tags: ['setting'],
      summary: 'test critical channels',
      successDescription: 'status',
    })
    .input(v.array(v.partial(v.object({ email: v.string(), slack_channel: v.string() })))),
  getSettingsCriticalAlerts: oc
    .route({
      method: 'GET',
      path: '/settings/critical_alerts',
      tags: ['setting'],
      summary: 'Get all critical alerts',
      successDescription: 'Successfully retrieved all critical alerts',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.description('The page number to retrieve (minimum value is 1)'),
            v.metadata({ default: 1 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.description('Number of alerts per page (maximum is 100)'),
            v.metadata({ default: 10 }),
          ),
        ),
        acknowledged: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          alerts: v.array(CriticalAlertSchema),
          total_rows: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of rows matching the query.'),
            v.metadata({ examples: [100] }),
          ),
          total_pages: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of pages based on the page size.'),
            v.metadata({ examples: [10] }),
          ),
        }),
      ),
    ),
  postSettingsCriticalAlertsIdAcknowledge: oc
    .route({
      method: 'POST',
      path: '/settings/critical_alerts/{id}/acknowledge',
      tags: ['setting'],
      summary: 'Acknowledge a critical alert',
      successDescription: 'Successfully acknowledged the critical alert',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.pipe(v.string(), v.metadata({ examples: ['Critical alert acknowledged'] }))),
  postSettingsCriticalAlertsAcknowledgeAll: oc
    .route({
      method: 'POST',
      path: '/settings/critical_alerts/acknowledge_all',
      tags: ['setting'],
      summary: 'Acknowledge all unacknowledged critical alerts',
      successDescription: 'Successfully acknowledged all unacknowledged critical alerts.',
    })
    .output(
      v.pipe(
        v.string(),
        v.metadata({ examples: ['All unacknowledged critical alerts acknowledged'] }),
      ),
    ),
  postSettingsTestLicenseKey: oc
    .route({
      method: 'POST',
      path: '/settings/test_license_key',
      tags: ['setting'],
      summary: 'test license key',
      successDescription: 'status',
    })
    .input(v.object({ license_key: v.string() })),
  postSettingsTestObjectStorageConfig: oc
    .route({
      method: 'POST',
      path: '/settings/test_object_storage_config',
      tags: ['setting'],
      summary: 'test object storage config',
      successDescription: 'status',
    })
    .input(v.any()),
  getSettingsObjectStorageUsage: oc
    .route({
      method: 'GET',
      path: '/settings/object_storage_usage',
      tags: ['setting'],
      summary: 'get current or last object storage usage computation (null if never run)',
      successDescription: 'current or last storage-usage computation state',
    })
    .output(
      v.nullable(
        v.object({
          running: v.boolean(),
          started_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          finished_at: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          current_prefix: v.optional(v.nullable(v.string())),
          scanned_objects: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          folders: v.array(
            v.object({
              prefix: v.string(),
              size: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              partial: v.optional(v.boolean()),
            }),
          ),
          error: v.optional(v.nullable(v.string())),
        }),
      ),
    ),
  postSettingsObjectStorageUsage: oc.route({
    method: 'POST',
    path: '/settings/object_storage_usage',
    tags: ['setting'],
    summary: 'start a background computation of object storage usage by top-level folder',
    successStatus: 202,
    successDescription: 'computation started',
  }),
  postSettingsRunLogCleanup: oc.route({
    method: 'POST',
    path: '/settings/run_log_cleanup',
    tags: ['setting'],
    summary: 'start a manual cleanup of expired logs from object storage',
    successStatus: 202,
    successDescription: 'cleanup started',
  }),
  getSettingsLogCleanupStatus: oc
    .route({
      method: 'GET',
      path: '/settings/log_cleanup_status',
      tags: ['setting'],
      summary: 'get status of the manual log cleanup task',
      successDescription: 'current or last log cleanup status (null if never run)',
    })
    .output(
      v.nullable(
        v.object({
          running: v.boolean(),
          started_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          finished_at: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          phase: v.string(),
          total_service: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          processed_service: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          total_jobs: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          processed_jobs: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          s3_deleted: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          s3_not_found: v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          orphans_scanned: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          orphans_deleted: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          errors: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          last_error: v.optional(v.nullable(v.string())),
        }),
      ),
    ),
  getSettingsAuditLogsS3Status: oc
    .route({
      method: 'GET',
      path: '/settings/audit_logs_s3_status',
      tags: ['setting'],
      summary: 'get status of the audit-log object-store export cursor',
      successDescription: 'current export status (null if the feature was never enabled)',
    })
    .output(
      v.nullable(
        v.object({
          last_xmin: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          last_ts: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          bootstrapping: v.boolean(),
          last_exported_audit_ts: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          last_run_at: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          last_run_exported: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          updated_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          owner: v.optional(v.nullable(v.string())),
        }),
      ),
    ),
  postSettingsAuditLogsS3Backfill: oc
    .route({
      method: 'POST',
      path: '/settings/audit_logs_s3_backfill',
      tags: ['setting'],
      summary: 'start an opt-in historical backfill of audit logs to object storage',
      successStatus: 202,
      successDescription: 'backfill started',
    })
    .input(
      v.object({
        from: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('inclusive lower bound of the window to export'),
        ),
        to: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('exclusive upper bound of the window to export'),
        ),
      }),
    ),
  getSettingsAuditLogsS3BackfillStatus: oc
    .route({
      method: 'GET',
      path: '/settings/audit_logs_s3_backfill_status',
      tags: ['setting'],
      summary: 'get status of the audit-log object-store historical backfill',
      successDescription: 'current backfill status (null if never run)',
    })
    .output(
      v.nullable(
        v.object({
          running: v.boolean(),
          started_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          finished_at: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          phase: v.string(),
          from: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          rows_written: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          objects_written: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          last_ts: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          errors: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          last_error: v.optional(v.nullable(v.string())),
        }),
      ),
    ),
  postSettingsSendStats: oc.route({
    method: 'POST',
    path: '/settings/send_stats',
    tags: ['setting'],
    summary: 'send stats',
    successDescription: 'status',
  }),
  postSettingsRestartWorkerGroupWorkerGroup: oc
    .route({
      method: 'POST',
      path: '/settings/restart_worker_group/{worker_group}',
      tags: ['setting'],
      summary: 'restart worker group',
      description:
        'Send a restart signal to all workers in the specified worker group. Workers will gracefully shut down and are expected to be restarted by their supervisor. Requires devops role.',
      successDescription: 'restart signal sent',
    })
    .input(v.object({ worker_group: v.string() })),
  getSettingsGetStats: oc
    .route({
      method: 'GET',
      path: '/settings/get_stats',
      tags: ['setting'],
      summary: 'get telemetry stats with HMAC signature (EE only)',
      successDescription: 'telemetry stats JSON with signature',
    })
    .output(v.partial(v.object({ signature: v.string(), data: v.string() }))),
  getSettingsLatestKeyRenewalAttempt: oc
    .route({
      method: 'GET',
      path: '/settings/latest_key_renewal_attempt',
      tags: ['setting'],
      summary: 'get latest key renewal attempt',
      successDescription: 'status',
    })
    .output(
      v.nullable(
        v.object({
          result: v.string(),
          attempted_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
  postSettingsRenewLicenseKey: oc
    .route({
      method: 'POST',
      path: '/settings/renew_license_key',
      tags: ['setting'],
      summary: 'renew license key',
      successDescription: 'status',
    })
    .input(v.object({ license_key: v.optional(v.string()) })),
  getSettingsOfflineLicenseStatus: oc
    .route({
      method: 'GET',
      path: '/settings/offline_license_status',
      tags: ['setting'],
      summary: 'get cap-usage status for the currently-loaded offline license',
      description:
        'Returns the live cap status (seats used vs cap, current CU vs cap) for\nthe offline license key currently in use. Returns `null` if no offline\nlicense is loaded. Super-admin only.\n',
      successDescription: 'cap status (or null when no offline license)',
    })
    .output(
      v.nullable(
        v.partial(
          v.object({
            seats_used: v.pipe(
              v.number(),
              v.description('Author-equivalent seats consumed (authors + 0.5 × operators)'),
            ),
            seats_cap: v.pipe(v.number(), v.integer()),
            author_count: v.pipe(v.number(), v.integer()),
            operator_count: v.pipe(v.number(), v.integer()),
            current_cu: v.pipe(
              v.number(),
              v.description('Sum of CU rate across workers that pinged in the last 2 minutes.'),
            ),
            cu_cap: v.number(),
            cu_over_cap: v.boolean(),
          }),
        ),
      ),
    ),
  getSettingsInstanceHash: oc
    .route({
      method: 'GET',
      path: '/settings/instance_hash',
      tags: ['setting'],
      summary: 'per-instance binding hash for offline license issuance',
      description:
        'Returns the hash a superadmin shares with Windmill support when\nrequesting an offline license. Super-admin only.\n',
      successDescription: 'instance hash',
    })
    .output(v.partial(v.object({ instance_hash: v.nullable(v.string()) }))),
  postSettingsCustomerPortal: oc
    .route({
      method: 'POST',
      path: '/settings/customer_portal',
      tags: ['setting'],
      summary: 'create customer portal session',
      successDescription: 'url to portal',
    })
    .input(v.object({ license_key: v.optional(v.string()) })),
  postSamlTestMetadata: oc
    .route({
      method: 'POST',
      path: '/saml/test_metadata',
      tags: ['setting'],
      summary: 'test metadata',
      successDescription: 'status',
    })
    .input(v.string()),
  getSettingsListGlobal: oc
    .route({
      method: 'GET',
      path: '/settings/list_global',
      tags: ['setting'],
      summary: 'list global settings',
      successDescription: 'list of settings',
    })
    .input(
      v.object({
        dangerously_reveal_secrets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(GlobalSettingSchema)),
  getSettingsGithubAppStaleWebhooks: oc
    .route({
      method: 'GET',
      path: '/settings/github_app_stale_webhooks',
      tags: ['setting'],
      summary: 'list git-sync repositories whose webhook still points at a previous receiver',
      successDescription: 'repositories needing their git sync settings re-saved',
    })
    .output(
      v.array(
        v.object({
          workspace_id: v.string(),
          git_repo_resource_path: v.string(),
          registered_url: v.optional(v.nullable(v.string())),
        }),
      ),
    ),
  getSettingsInstanceConfig: oc
    .route({
      method: 'GET',
      path: '/settings/instance_config',
      tags: ['setting'],
      summary: 'get full instance config (global settings + worker configs)',
      successDescription: 'full instance configuration',
    })
    .input(
      v.object({
        dangerously_reveal_secrets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(InstanceConfigSchema),
  putSettingsInstanceConfig: oc
    .route({
      method: 'PUT',
      path: '/settings/instance_config',
      tags: ['setting'],
      summary:
        'update instance config (bulk upsert, no deletes). Empty or missing global_settings/worker_configs are skipped.',
      successDescription: 'instance config updated',
    })
    .input(InstanceConfigSchema),
  getMinKeepAliveVersion: oc
    .route({
      method: 'GET',
      path: '/min_keep_alive_version',
      tags: ['setting'],
      summary: 'get minimum worker versions required to stay alive',
      successDescription: 'minimum keep-alive versions for workers and agents',
    })
    .output(
      v.object({
        worker: v.pipe(v.string(), v.description('minimum version for normal workers')),
        agent: v.pipe(v.string(), v.description('minimum version for agent workers')),
      }),
    ),
  getWellKnownJwksJson: oc
    .route({
      method: 'GET',
      path: '/.well-known/jwks.json',
      tags: ['setting'],
      summary: 'get JWKS for Vault JWT authentication',
      successDescription: 'JSON Web Key Set',
    })
    .output(JwksResponseSchema),
  postSettingsTestSecretBackend: oc
    .route({
      method: 'POST',
      path: '/settings/test_secret_backend',
      tags: ['setting'],
      summary: 'test secret backend connection (HashiCorp Vault)',
      successDescription: 'connection successful',
    })
    .input(VaultSettingsSchema),
  postSettingsMigrateSecretsToVault: oc
    .route({
      method: 'POST',
      path: '/settings/migrate_secrets_to_vault',
      tags: ['setting'],
      summary: 'migrate secrets from database to HashiCorp Vault',
      successDescription: 'migration report',
    })
    .input(VaultSettingsSchema)
    .output(SecretMigrationReportSchema),
  postSettingsMigrateSecretsToDatabase: oc
    .route({
      method: 'POST',
      path: '/settings/migrate_secrets_to_database',
      tags: ['setting'],
      summary: 'migrate secrets from HashiCorp Vault to database',
      successDescription: 'migration report',
    })
    .input(VaultSettingsSchema)
    .output(SecretMigrationReportSchema),
  postSettingsTestAzureKvBackend: oc
    .route({
      method: 'POST',
      path: '/settings/test_azure_kv_backend',
      tags: ['setting'],
      summary: 'test Azure Key Vault connection',
      successDescription: 'connection successful',
    })
    .input(AzureKeyVaultSettingsSchema),
  postSettingsMigrateSecretsToAzureKv: oc
    .route({
      method: 'POST',
      path: '/settings/migrate_secrets_to_azure_kv',
      tags: ['setting'],
      summary: 'migrate secrets from database to Azure Key Vault',
      successDescription: 'migration report',
    })
    .input(AzureKeyVaultSettingsSchema)
    .output(SecretMigrationReportSchema),
  postSettingsMigrateSecretsFromAzureKv: oc
    .route({
      method: 'POST',
      path: '/settings/migrate_secrets_from_azure_kv',
      tags: ['setting'],
      summary: 'migrate secrets from Azure Key Vault to database',
      successDescription: 'migration report',
    })
    .input(AzureKeyVaultSettingsSchema)
    .output(SecretMigrationReportSchema),
  postSettingsTestAwsSmBackend: oc
    .route({
      method: 'POST',
      path: '/settings/test_aws_sm_backend',
      tags: ['setting'],
      summary: 'test connection to AWS Secrets Manager',
      successDescription: 'connection test result',
    })
    .input(AwsSecretsManagerSettingsSchema),
  postSettingsMigrateSecretsToAwsSm: oc
    .route({
      method: 'POST',
      path: '/settings/migrate_secrets_to_aws_sm',
      tags: ['setting'],
      summary: 'migrate secrets from database to AWS Secrets Manager',
      successDescription: 'migration report',
    })
    .input(AwsSecretsManagerSettingsSchema)
    .output(SecretMigrationReportSchema),
  postSettingsMigrateSecretsFromAwsSm: oc
    .route({
      method: 'POST',
      path: '/settings/migrate_secrets_from_aws_sm',
      tags: ['setting'],
      summary: 'migrate secrets from AWS Secrets Manager to database',
      successDescription: 'migration report',
    })
    .input(AwsSecretsManagerSettingsSchema)
    .output(SecretMigrationReportSchema),
  postSettingsTestHttpStoreBackend: oc
    .route({
      method: 'POST',
      path: '/settings/test_http_store_backend',
      tags: ['setting'],
      summary: 'test the HTTP secret store by reading one secret',
      successDescription: 'connection test result',
    })
    .input(
      v.object({
        settings: HttpStoreSettingsSchema,
        workspace_id: v.pipe(
          v.string(),
          v.description('workspace of a variable whose secret exists in the store'),
        ),
        path: v.pipe(
          v.string(),
          v.description('path of a variable whose secret exists in the store'),
        ),
      }),
    ),
  postSettingsMigrateSecretsFromHttpStore: oc
    .route({
      method: 'POST',
      path: '/settings/migrate_secrets_from_http_store',
      tags: ['setting'],
      summary: 'copy the values of HTTP secret store references into the database',
      successDescription: 'migration report',
    })
    .input(HttpStoreSettingsSchema)
    .output(SecretMigrationReportSchema),
  getUsersEmail: oc.route({
    method: 'GET',
    path: '/users/email',
    tags: ['user'],
    summary: 'get current user email (if logged in)',
    successDescription: 'user email',
  }),
  getUsersRefreshToken: oc
    .route({
      method: 'GET',
      path: '/users/refresh_token',
      tags: ['user'],
      summary: 'refresh the current token',
      successDescription: 'new token',
    })
    .input(
      v.object({
        if_expiring_in_less_than_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  getUsersTutorialProgress: oc
    .route({
      method: 'GET',
      path: '/users/tutorial_progress',
      tags: ['user'],
      summary: 'get tutorial progress',
      successDescription: 'tutorial progress',
    })
    .output(
      v.partial(v.object({ progress: v.pipe(v.number(), v.integer()), skipped_all: v.boolean() })),
    ),
  postUsersTutorialProgress: oc
    .route({
      method: 'POST',
      path: '/users/tutorial_progress',
      tags: ['user'],
      summary: 'update tutorial progress',
      successDescription: 'tutorial progress',
    })
    .input(
      v.partial(v.object({ progress: v.pipe(v.number(), v.integer()), skipped_all: v.boolean() })),
    ),
  postUsersLeaveInstance: oc.route({
    method: 'POST',
    path: '/users/leave_instance',
    tags: ['user'],
    summary: 'leave instance',
    successDescription: 'status',
  }),
  getUsersUsage: oc.route({
    method: 'GET',
    path: '/users/usage',
    tags: ['user'],
    summary: 'get current usage outside of premium workspaces',
    successDescription: 'free usage',
  }),
  getUsersAllRunnables: oc
    .route({
      method: 'GET',
      path: '/users/all_runnables',
      tags: ['user'],
      summary: 'get all runnables in every workspace',
      successDescription: 'free all runnables',
    })
    .output(
      v.object({
        workspace: v.string(),
        endpoint_async: v.string(),
        endpoint_sync: v.string(),
        summary: v.string(),
        description: v.optional(v.string()),
        kind: v.string(),
      }),
    ),
  getUsersWhoami: oc
    .route({
      method: 'GET',
      path: '/users/whoami',
      tags: ['user'],
      summary: 'get current global whoami (if logged in)',
      successDescription: 'user email',
    })
    .output(GlobalUserInfoSchema),
  getUsersListInvites: oc
    .route({
      method: 'GET',
      path: '/users/list_invites',
      tags: ['user'],
      summary: 'list all workspace invites',
      successDescription: 'list all workspace invites',
    })
    .output(v.array(WorkspaceInviteSchema)),
  getWWorkspaceUsersWhoami: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/whoami',
      tags: ['user'],
      summary: 'whoami',
      successDescription: 'user',
    })
    .input(v.object({ workspace: v.string() }))
    .output(UserSchema),
  postWWorkspaceGithubAppToken: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/github_app/token',
      tags: ['workspace'],
      summary:
        'get the git credential for a git-sync job (GitHub App token, or the credential stored for the repository)',
      successDescription: 'git credential',
    })
    .input(v.object({ workspace: v.string(), job_token: v.string() }))
    .output(v.object({ token: v.string() })),
  getWWorkspaceGithubAppRepoArchivePath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/github_app/repo_archive/{path}',
      tags: ['workspace'],
      summary: 'download a gzipped tarball of a GitHub App repository',
      successDescription: 'gzipped tarball of the repository at the resolved commit',
    })
    .input(v.object({ workspace: v.string(), path: v.string(), ref: v.optional(v.string()) })),
  postWWorkspaceGithubAppInstallFromWorkspace: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/github_app/install_from_workspace',
      tags: ['Git Sync'],
      summary: 'Install a GitHub installation from another workspace',
      successDescription: 'Installation successfully copied',
    })
    .input(
      v.object({
        workspace: v.string(),
        source_workspace_id: v.pipe(
          v.string(),
          v.description('The ID of the workspace containing the installation to copy'),
        ),
        installation_id: v.pipe(
          v.number(),
          v.description('The ID of the GitHub installation to copy'),
        ),
      }),
    ),
  deleteWWorkspaceGithubAppInstallationInstallationId: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/github_app/installation/{installation_id}',
      tags: ['Git Sync'],
      summary: 'Delete a GitHub installation from a workspace',
      description:
        'Removes a GitHub installation from the specified workspace. Requires admin privileges.',
      successDescription: 'Installation successfully deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        installation_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getWWorkspaceGithubAppExportInstallationId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/github_app/export/{installationId}',
      tags: ['Git Sync'],
      summary: 'Export GitHub installation JWT token',
      description: 'Exports the JWT token for a specific GitHub installation in the workspace',
      successDescription: 'Successfully exported the JWT token',
    })
    .input(
      v.object({
        workspace: v.string(),
        installationId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ jwt_token: v.string() }))),
  postWWorkspaceGithubAppImport: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/github_app/import',
      tags: ['Git Sync'],
      summary: 'Import GitHub installation from JWT token',
      description: 'Imports a GitHub installation from a JWT token exported from another instance',
      successDescription: 'Successfully imported the installation',
    })
    .input(v.object({ workspace: v.string(), jwt_token: v.string() })),
  postWWorkspaceGitSyncGitlabProjects: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/git_sync/gitlab/projects',
      tags: ['Git Sync'],
      summary: 'List the GitLab projects a token can sync',
      description:
        'Lists the projects the supplied GitLab token can push to, so a git repository resource can be filled in without hand-writing a project path. The token is used for this call only and is never stored. Requires workspace admin.',
      successDescription: 'the projects the token can sync',
    })
    .input(
      v.object({
        workspace: v.string(),
        base_url: v.pipe(v.string(), v.description('The GitLab instance, e.g. https://gitlab.com')),
        token: v.pipe(
          v.string(),
          v.description(
            'A project access token with the api scope, or a group token that reaches the project',
          ),
        ),
        search: v.optional(
          v.pipe(v.string(), v.description('Narrow the list to projects matching this text')),
        ),
      }),
    )
    .output(v.array(GitlabProjectSchema)),
  getWWorkspaceGitSyncCredentialOrigin: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/git_sync/credential/origin',
      tags: ['Git Sync'],
      summary: "Where a repository's credential comes from",
      description:
        "Whether Windmill holds this repository's access token, and which host it talks to. `held` means this workspace stores it, `borrowed` means an ancestor does and it is not this workspace's to replace. Both absent means the repository authenticates with whatever its URL carries. Returns no secret. Requires workspace admin.",
      successDescription: 'where the credential comes from',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(
      v.partial(
        v.object({ origin: v.picklist(['held', 'borrowed']), provider: v.literal('gitlab') }),
      ),
    ),
  postWWorkspaceGitSyncCredential: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/git_sync/credential',
      tags: ['Git Sync'],
      summary: 'Store the credential for a git repository',
      description:
        'Stores the access token a git repository authenticates with, so it does not have to be written into the repository URL or a workspace variable. The token is write-only: it is served only to a git-sync job that presents its own job token, and a fork of this workspace reads this copy instead of holding one of its own. Requires workspace admin.',
      successDescription: 'the credential was stored',
    })
    .input(
      v.object({
        workspace: v.string(),
        repo_url: v.pipe(
          v.string(),
          v.description(
            'The repository the credential is for, and the key it is stored under. It is served for this repository and no other, so repointing a resource elsewhere cannot carry the token along.',
          ),
        ),
        token: v.pipe(v.string(), v.description('The access token, as pasted')),
      }),
    ),
  postWWorkspaceGithubAppGhesInstallationCallback: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/github_app/ghes_installation_callback',
      tags: ['Git Sync'],
      summary: 'GHES installation callback',
      description: 'Register a self-managed GitHub App installation from GitHub Enterprise Server',
      successDescription: 'GHES installation registered successfully',
    })
    .input(
      v.object({
        workspace: v.string(),
        installation_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The GitHub App installation ID from GHES'),
        ),
      }),
    ),
  getGithubAppGhesConfig: oc
    .route({
      method: 'GET',
      path: '/github_app/ghes_config',
      tags: ['Git Sync'],
      summary: 'Get GHES app config',
      description:
        'Returns the GitHub Enterprise Server app configuration (without private key) for constructing the installation URL',
      successDescription: 'GHES app configuration',
    })
    .output(
      v.object({
        base_url: v.string(),
        app_slug: v.string(),
        client_id: v.string(),
        app_owner: v.optional(v.nullable(v.string())),
      }),
    ),
  getGithubAppGhesDiscover: oc
    .route({
      method: 'GET',
      path: '/github_app/ghes/discover',
      tags: ['Git Sync'],
      summary: 'Discover GHES App installations',
      description:
        'Lists every installation the configured self-managed GitHub App can see,\nannotated with the workspaces in this Windmill instance the\ninstallation is currently assigned to. Super-admin only.\n',
      successDescription: 'Discovered installations',
    })
    .output(
      v.array(
        v.object({
          installation_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          account_id: v.pipe(
            v.string(),
            v.description("GitHub login of the installation's account (org or user)"),
          ),
          assigned_workspaces: v.array(
            v.object({ workspace_id: v.string(), provisioned_by_admin: v.boolean() }),
          ),
        }),
      ),
    ),
  postGithubAppGhesAssign: oc
    .route({
      method: 'POST',
      path: '/github_app/ghes/assign',
      tags: ['Git Sync'],
      summary: 'Assign GHES installation to a workspace',
      description:
        'Assigns a discovered GHES App installation to a workspace. The resulting\ninstallation is marked as admin-provisioned, so workspace admins cannot\nremove it. Super-admin only.\n',
      successDescription: 'Installation assigned',
    })
    .input(
      v.object({
        workspace_id: v.string(),
        installation_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteGithubAppGhesAssignWorkspaceIdInstallationId: oc
    .route({
      method: 'DELETE',
      path: '/github_app/ghes/assign/{workspace_id}/{installation_id}',
      tags: ['Git Sync'],
      summary: 'Unassign GHES installation from a workspace',
      description:
        'Removes an installation (admin-provisioned or otherwise) from a\nworkspace. Super-admin only. Does not affect the installation on the\nGitHub side.\n',
      successDescription: 'Installation unassigned',
    })
    .input(
      v.object({
        workspace_id: v.string(),
        installation_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postUsersAcceptInvite: oc
    .route({
      method: 'POST',
      path: '/users/accept_invite',
      tags: ['user'],
      summary: 'accept invite to workspace',
      successDescription: 'status',
    })
    .input(v.object({ workspace_id: v.string(), username: v.optional(v.string()) })),
  postUsersDeclineInvite: oc
    .route({
      method: 'POST',
      path: '/users/decline_invite',
      tags: ['user'],
      summary: 'decline invite to workspace',
      successDescription: 'status',
    })
    .input(v.object({ workspace_id: v.string() })),
  postWWorkspaceWorkspacesInviteUser: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/invite_user',
      tags: ['workspace'],
      summary: 'invite user to workspace',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        email: v.string(),
        is_admin: v.boolean(),
        operator: v.optional(
          v.pipe(v.boolean(), v.description('Legacy role selector, true for the `operator` role.')),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
            ),
          ),
        ),
        parent_workspace_id: v.optional(v.nullable(v.string())),
      }),
    ),
  postWWorkspaceWorkspacesAddUser: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/add_user',
      tags: ['workspace'],
      summary:
        'add user to workspace (require admin privilege, except for the creator of a fork adding a developer/admin of its parent workspace as a developer of the fork)',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        email: v.string(),
        is_admin: v.boolean(),
        username: v.optional(v.string()),
        operator: v.optional(
          v.pipe(v.boolean(), v.description('Legacy role selector, true for the `operator` role.')),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceWorkspacesCreateServiceAccount: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/create_service_account',
      tags: ['workspace'],
      summary: 'create a service account',
      successStatus: 201,
      successDescription: 'service account created',
    })
    .input(
      v.object({
        workspace: v.string(),
        username: v.string(),
        is_admin: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Grant the service account workspace admin. Defaults to false. Cannot be combined with operator=true.',
            ),
          ),
        ),
        operator: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Make the service account an operator. Defaults to true for backward compatibility. Set to false to count as a developer (1 seat) instead of 0.5 seat.',
            ),
          ),
        ),
        add_to_deployers: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Add the service account to the workspace `wm_deployers` group on creation. Recommended when the account will be used as a CLI sync / CI deploy identity so it can deploy on behalf of other users.',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceUsersImpersonateServiceAccount: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/users/impersonate_service_account',
      tags: ['user'],
      summary: 'impersonate a service account',
      successStatus: 201,
      successDescription: 'impersonation token',
    })
    .input(v.object({ workspace: v.string(), username: v.string() })),
  postWWorkspaceUsersExitImpersonation: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/users/exit_impersonation',
      tags: ['user'],
      summary: 'exit service account impersonation',
      successDescription: 'exited impersonation',
    })
    .input(v.object({ workspace: v.string(), token: v.string() })),
  postWWorkspaceWorkspacesDeleteInvite: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/delete_invite',
      tags: ['workspace'],
      summary: 'delete user invite',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        email: v.string(),
        is_admin: v.boolean(),
        operator: v.boolean(),
      }),
    ),
  postWWorkspaceWorkspacesArchive: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/archive',
      tags: ['workspace'],
      summary: 'archive workspace',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() })),
  postWorkspacesUnarchiveWorkspace: oc
    .route({
      method: 'POST',
      path: '/workspaces/unarchive/{workspace}',
      tags: ['workspace'],
      summary: 'unarchive workspace',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() })),
  deleteWorkspacesDeleteWorkspace: oc
    .route({
      method: 'DELETE',
      path: '/workspaces/delete/{workspace}',
      tags: ['workspace'],
      summary: 'delete workspace (require super admin)',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        only_delete_forks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  postWWorkspaceWorkspacesLeave: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/leave',
      tags: ['workspace'],
      summary: 'leave workspace',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() })),
  getWWorkspaceWorkspacesGetWorkspaceName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_workspace_name',
      tags: ['workspace'],
      summary: 'get workspace name',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() })),
  postWWorkspaceWorkspacesChangeWorkspaceName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/change_workspace_name',
      tags: ['workspace'],
      summary: 'change workspace name',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string(), new_name: v.optional(v.string()) })),
  postWWorkspaceWorkspacesChangeWorkspaceId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/change_workspace_id',
      tags: ['workspace'],
      summary: 'change workspace id',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        new_id: v.optional(v.string()),
        new_name: v.optional(v.string()),
      }),
    ),
  postWWorkspaceWorkspacesChangeWorkspaceColor: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/change_workspace_color',
      tags: ['workspace'],
      summary: 'change workspace id',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string(), color: v.optional(v.string()) })),
  getWWorkspaceUsersWhoisUsername: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/whois/{username}',
      tags: ['user'],
      summary: 'whois',
      successDescription: 'user',
    })
    .input(v.object({ workspace: v.string(), username: v.string() }))
    .output(UserSchema),
  postWWorkspaceWorkspacesOperatorSettings: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/operator_settings',
      tags: ['workspace'],
      summary: 'Update operator settings for a workspace',
      description:
        'Updates the operator settings for a specific workspace. Requires workspace admin privileges.',
      successDescription: 'Operator settings updated successfully',
    })
    .input(
      v.object({
        workspace: v.string(),
        runs: v.pipe(v.boolean(), v.description('Whether operators can view runs')),
        schedules: v.pipe(v.boolean(), v.description('Whether operators can view schedules')),
        resources: v.pipe(v.boolean(), v.description('Whether operators can view resources')),
        variables: v.pipe(v.boolean(), v.description('Whether operators can view variables')),
        assets: v.pipe(v.boolean(), v.description('Whether operators can view assets')),
        audit_logs: v.pipe(v.boolean(), v.description('Whether operators can view audit logs')),
        triggers: v.pipe(v.boolean(), v.description('Whether operators can view triggers')),
        groups: v.pipe(v.boolean(), v.description('Whether operators can view groups page')),
        folders: v.pipe(v.boolean(), v.description('Whether operators can view folders page')),
        workers: v.pipe(v.boolean(), v.description('Whether operators can view workers page')),
        builder_flows: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether operators can compose flows out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
            ),
          ),
        ),
        builder_apps: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether operators can compose full-code apps out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
            ),
          ),
        ),
        manage_schedules: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether operators can create, edit and delete schedules. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
            ),
          ),
        ),
        manage_triggers: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether operators can create, edit and delete triggers. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
            ),
          ),
        ),
      }),
    ),
  getWWorkspaceWorkspacesRoles: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/roles',
      tags: ['workspace'],
      summary: "List the workspace's roles",
      description:
        "The roles members of this workspace can hold, as they apply here (instance definition with the workspace's override applied, then workspace-only roles), the stored overrides, and the caller's own role and capabilities.",
      successDescription: 'workspace roles',
    })
    .input(v.object({ workspace: v.string() }))
    .output(WorkspaceRolesSchema),
  postWWorkspaceWorkspacesRoleOverrides: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/role_overrides',
      tags: ['workspace'],
      summary: "Replace the workspace's role overrides",
      description:
        "Replaces the workspace's overrides of instance roles, and its workspace-only roles (EE). Refuses removing a workspace-only role still held or referenced, and a change exceeding an offline license's seat cap. Requires workspace admin privileges.",
      successDescription: 'role overrides updated',
    })
    .input(v.object({ workspace: v.string() })),
  getWWorkspaceWorkspacesCompareTargetWorkspaceId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/compare/{target_workspace_id}',
      tags: ['workspace'],
      summary: 'Compare two workspaces',
      description:
        'Compares the current workspace with a target workspace to find differences in scripts, flows, apps, resources, and variables. Returns information about items that are ahead, behind, or in conflict.',
      successDescription: 'Workspace comparison results',
    })
    .input(v.object({ workspace: v.string(), target_workspace_id: v.string() }))
    .output(WorkspaceComparisonSchema),
  postWWorkspaceWorkspacesSeedFullDiffTargetWorkspaceId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/seed_full_diff/{target_workspace_id}',
      tags: ['workspace'],
      summary: 'Seed the diff candidate set against an arbitrary workspace',
      description:
        'Enumerates every item of both workspaces as an undecided diff candidate so `compareWorkspaces` can compare a pair the fork lineage does not track. Requires being an admin of both workspaces, and is rejected for a pair already linked by the lineage (whose diff is tallied continuously). The comparison itself is what compares the candidates, and is the expensive step.',
      successDescription: 'Scan seeded',
    })
    .input(v.object({ workspace: v.string(), target_workspace_id: v.string() }))
    .output(
      v.object({
        candidates: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of candidate items the comparison will evaluate'),
        ),
        scanned_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  postWWorkspaceWorkspacesResetDiffTallyForkWorkspaceId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/reset_diff_tally/{fork_workspace_id}',
      tags: ['workspace'],
      summary: 'Resets the ahead and behind deployement counter after a deployement',
      description: 'This endpoint should be called after a fork deployement',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string(), fork_workspace_id: v.string() }))
    .output(v.any()),
  getUsersExistsEmail: oc
    .route({
      method: 'GET',
      path: '/users/exists/{email}',
      tags: ['user'],
      summary: 'exists email',
      successDescription: 'user',
    })
    .input(v.object({ email: v.string() }))
    .output(v.boolean()),
  getUsersListAsSuperAdmin: oc
    .route({
      method: 'GET',
      path: '/users/list_as_super_admin',
      tags: ['user'],
      summary: 'list all users as super admin (require to be super amdin)',
      successDescription: 'user',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        active_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(GlobalUserInfoSchema)),
  getWWorkspaceWorkspacesListPendingInvites: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/list_pending_invites',
      tags: ['workspace'],
      summary: 'list pending invites for a workspace',
      successDescription: 'user',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(WorkspaceInviteSchema)),
  getWWorkspaceWorkspacesGetPublicSettings: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_public_settings',
      tags: ['workspace'],
      summary: 'get public settings',
      description:
        'Returns the subset of workspace settings safe to expose to any workspace member. The full settings struct is admin-only via `getSettings`.',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.object({
        workspace_id: v.string(),
        slack_name: v.optional(v.string()),
        slack_team_id: v.optional(v.string()),
        teams_team_id: v.optional(v.string()),
        teams_team_name: v.optional(v.string()),
        teams_team_guid: v.optional(v.string()),
        large_file_storage: v.optional(LargeFileStorageSchema),
        datatable: v.optional(DataTableSettingsSchema),
        deploy_ui: v.optional(WorkspaceDeployUISettingsSchema),
        mute_critical_alerts: v.optional(v.boolean()),
        add_admins_and_developers_to_forks: v.pipe(
          v.boolean(),
          v.description(
            'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
          ),
        ),
      }),
    ),
  getWWorkspaceWorkspacesGetSettings: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_settings',
      tags: ['workspace'],
      summary: 'get settings (admin only)',
      description:
        'Returns the full workspace settings including admin-managed integration credentials. Admin-only — non-admin callers should use `getPublicSettings`.',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.partial(
        v.object({
          workspace_id: v.string(),
          slack_name: v.string(),
          slack_team_id: v.string(),
          slack_command_script: v.string(),
          slack_oauth_client_id: v.string(),
          slack_oauth_client_secret: v.string(),
          teams_team_id: v.string(),
          teams_command_script: v.string(),
          teams_team_name: v.string(),
          teams_team_guid: v.string(),
          auto_invite: AutoInviteConfigSchema,
          plan: v.string(),
          customer_id: v.string(),
          webhook: v.string(),
          webhook_events: v.pipe(
            v.array(WorkspaceWebhookEventTypeSchema),
            v.description('event types the webhook is sent; absent sends every event'),
          ),
          ai_config: AIConfigSchema,
          error_handler: ErrorHandlerConfigSchema,
          success_handler: SuccessHandlerConfigSchema,
          variable_expiration_handler: VariableExpirationHandlerConfigSchema,
          large_file_storage: LargeFileStorageSchema,
          ducklake: DucklakeSettingsSchema,
          dbt_warehouses: DbtWarehousesSchema,
          datatable: DataTableSettingsSchema,
          git_sync: WorkspaceGitSyncSettingsSchema,
          deploy_ui: WorkspaceDeployUISettingsSchema,
          default_app: v.string(),
          default_scripts: WorkspaceDefaultScriptsSchema,
          mute_critical_alerts: v.boolean(),
          color: v.string(),
          operator_settings: OperatorSettingsSchema,
          public_app_execution_limit_per_minute: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Rate limit for public app executions per minute per server. NULL or 0 means disabled.',
            ),
          ),
          error_handler_fallback_to_instance_alerts: v.pipe(
            v.boolean(),
            v.description(
              'Report failed jobs to the instance critical alert channels when no workspace error handler is set.',
            ),
          ),
          guest_jwt_public_key: v.pipe(
            v.string(),
            v.description(
              'PEM public key a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_jwks_url`.',
            ),
          ),
          guest_jwt_jwks_url: v.pipe(
            v.string(),
            v.description(
              'JWKS URL a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_public_key`.',
            ),
          ),
          add_admins_and_developers_to_forks: v.pipe(
            v.boolean(),
            v.description(
              'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
            ),
          ),
        }),
      ),
    ),
  getWWorkspaceWorkspacesGetDeployTo: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_deploy_to',
      tags: ['workspace'],
      summary: 'get the workspace this one deploys into (its fork parent)',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.partial(v.object({ deploy_to: v.string() }))),
  getWWorkspaceRemoteDeployTarget: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/remote_deploy/target',
      tags: ['workspace'],
      summary:
        "get the workspace's deploy target on another instance, and the caller's connection to it",
      description:
        "Once connected, deploy calls aimed at the target go through\n`/w/{workspace}/remote_deploy/proxy/{proxy_key}/{route}`, which forwards any method to\n`{base_url}/api/w/{target workspace}/{route}` with the caller's stored token.\n",
      successDescription: "remote deploy target and the caller's connection to it",
    })
    .input(v.object({ workspace: v.string() }))
    .output(RemoteDeployStatusSchema),
  postWWorkspaceRemoteDeployTarget: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/remote_deploy/target',
      tags: ['workspace'],
      summary: "set or clear the workspace's deploy target on another instance",
      description: 'Changing the target drops every token stored for the previous one.',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string(), target: v.optional(RemoteDeployTargetSchema) })),
  postWWorkspaceRemoteDeployConnect: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/remote_deploy/connect',
      tags: ['workspace'],
      summary: "store the caller's own token for the remote deploy target",
      description:
        "The token is checked against the target's whoami before it is stored. `target` names the\ntarget the token was obtained for, and the request is refused if the workspace now points\nelsewhere, so a token is never sent to an instance it was not meant for.\n",
      successDescription: 'the stored connection',
    })
    .input(v.object({ workspace: v.string(), token: v.string(), target: RemoteDeployTargetSchema }))
    .output(RemoteDeployConnectionSchema),
  postWWorkspaceRemoteDeployDisconnect: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/remote_deploy/disconnect',
      tags: ['workspace'],
      summary: "forget the caller's token for the remote deploy target",
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() })),
  getWWorkspaceWorkspacesIsPremium: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/is_premium',
      tags: ['workspace'],
      summary: 'get if workspace is premium',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.boolean()),
  getWWorkspaceWorkspacesBillableSeats: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/billable_seats',
      tags: ['workspace'],
      summary: 'get the billable seats of the workspace the plan is billed on',
      successDescription: 'billable seats',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.object({
        developers: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
            ),
          ),
        ),
        operators: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
            ),
          ),
        ),
        service_accounts: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Enabled service accounts, half a seat each like operators. Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
            ),
          ),
        ),
        seats: v.pipe(v.number(), v.integer()),
      }),
    ),
  getWWorkspaceWorkspacesPremiumInfo: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/premium_info',
      tags: ['workspace'],
      summary: 'get premium info',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        skip_subscription_fetch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.object({
        premium: v.boolean(),
        usage: v.optional(v.number()),
        owner: v.string(),
        status: v.optional(v.string()),
        is_past_due: v.boolean(),
        is_canceled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'the team plan was canceled this month; it stays premium until the month ends, capped at max_tolerated_executions',
            ),
          ),
        ),
        max_tolerated_executions: v.optional(v.number()),
      }),
    ),
  getWWorkspaceWorkspacesThresholdAlert: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/threshold_alert',
      tags: ['workspace'],
      summary: 'get threshold alert info',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.partial(
        v.object({
          threshold_alert_amount: v.number(),
          last_alert_sent: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
  postWWorkspaceWorkspacesThresholdAlert: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/threshold_alert',
      tags: ['workspace'],
      summary: 'set threshold alert info',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string(), threshold_alert_amount: v.optional(v.number()) })),
  postWWorkspaceWorkspacesRebuildDependencyMap: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/rebuild_dependency_map',
      tags: ['workspace'],
      summary: 'rebuild dependency map',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() })),
  getWWorkspaceWorkspacesGetDependentsImportedPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_dependents/{imported_path}',
      tags: ['workspace'],
      summary: 'get dependents of an imported path',
      successDescription: 'list of dependents',
    })
    .input(v.object({ workspace: v.string(), imported_path: v.string() }))
    .output(v.array(DependencyDependentSchema)),
  getWWorkspaceWorkspacesGetImportsImporterPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_imports/{importer_path}',
      tags: ['workspace'],
      summary: 'get script imports for an importer path',
      successDescription: 'list of imported script paths',
    })
    .input(v.object({ workspace: v.string(), importer_path: v.string() }))
    .output(v.array(v.string())),
  postWWorkspaceWorkspacesGetDependentsAmounts: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/get_dependents_amounts',
      tags: ['workspace'],
      summary: 'get dependents amounts for multiple imported paths',
      successDescription: 'list of dependents amounts',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(DependentsAmountSchema)),
  getWWorkspaceWorkspacesGetDependencyMap: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_dependency_map',
      tags: ['workspace'],
      summary: 'get dependency map',
      successDescription: 'dmap',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(DependencyMapSchema)),
  postWWorkspaceWorkspacesEditSlackCommand: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_slack_command',
      tags: ['workspace'],
      summary: 'edit slack command',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string(), slack_command_script: v.optional(v.string()) })),
  getWWorkspaceWorkspacesSlackOauthConfig: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/slack_oauth_config',
      tags: ['workspace'],
      summary: 'get workspace slack oauth config',
      successDescription: 'slack oauth config',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.partial(
        v.object({
          slack_oauth_client_id: v.nullable(v.string()),
          slack_oauth_client_secret: v.pipe(
            v.nullable(v.string()),
            v.description('Masked with *** if set'),
          ),
          slack_signing_secret: v.pipe(
            v.nullable(v.string()),
            v.description('Masked with *** if set'),
          ),
        }),
      ),
    ),
  postWWorkspaceWorkspacesSlackOauthConfig: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/slack_oauth_config',
      tags: ['workspace'],
      summary: 'set workspace slack oauth config',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        slack_oauth_client_id: v.string(),
        slack_oauth_client_secret: v.string(),
      }),
    ),
  deleteWWorkspaceWorkspacesSlackOauthConfig: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/workspaces/slack_oauth_config',
      tags: ['workspace'],
      summary: 'delete workspace slack oauth config',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() })),
  postWWorkspaceWorkspacesSlackSigningSecret: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/slack_signing_secret',
      tags: ['workspace'],
      summary: "set the signing secret of the workspace's own slack app",
      successDescription: 'status',
    })
    .input(
      v.object({ workspace: v.string(), slack_signing_secret: v.optional(v.nullable(v.string())) }),
    ),
  postWWorkspaceWorkspacesEditTeamsCommand: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_teams_command',
      tags: ['workspace'],
      summary: 'edit teams command',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string(), slack_command_script: v.optional(v.string()) })),
  getWWorkspaceWorkspacesAvailableTeamsIds: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/available_teams_ids',
      tags: ['workspace'],
      summary: 'list available teams ids',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        search: v.optional(v.string()),
        next_link: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          teams: v.array(v.partial(v.object({ team_name: v.string(), team_id: v.string() }))),
          total_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of teams across all pages'),
          ),
          per_page: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of teams per page (configurable via TEAMS_PER_PAGE env var)'),
          ),
          next_link: v.pipe(
            v.nullable(v.string()),
            v.description('URL to fetch next page of results. Null if no more pages.'),
          ),
        }),
      ),
    ),
  getWWorkspaceWorkspacesAvailableTeamsChannels: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/available_teams_channels',
      tags: ['workspace'],
      summary: 'list available channels for a specific team',
      successDescription: 'List of channels for the specified team',
    })
    .input(v.object({ workspace: v.string(), team_id: v.string() }))
    .output(
      v.partial(
        v.object({
          channels: v.array(
            v.partial(v.object({ channel_name: v.string(), channel_id: v.string() })),
          ),
          total_count: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
  postWWorkspaceWorkspacesConnectTeams: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/connect_teams',
      tags: ['workspace'],
      summary: 'connect teams',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        team_id: v.optional(v.string()),
        team_name: v.optional(v.string()),
      }),
    ),
  postWWorkspaceWorkspacesConnectSlack: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/connect_slack',
      tags: ['workspace'],
      summary: 'connect slack (non-interactive; pre-minted bot token)',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        bot_token: v.pipe(
          v.string(),
          v.description('xoxb-... bot token obtained at api.slack.com/apps'),
        ),
        team_id: v.string(),
        team_name: v.string(),
      }),
    ),
  postWWorkspaceWorkspacesRunSlackMessageTestJob: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/run_slack_message_test_job',
      tags: ['workspace'],
      summary: 'run a job that sends a message to Slack',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        hub_script_path: v.optional(v.string()),
        channel: v.optional(v.string()),
        test_msg: v.optional(v.string()),
      }),
    ),
  postWWorkspaceWorkspacesRunTeamsMessageTestJob: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/run_teams_message_test_job',
      tags: ['workspace'],
      summary: 'run a job that sends a message to Teams',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        hub_script_path: v.optional(v.string()),
        channel: v.optional(v.string()),
        test_msg: v.optional(v.string()),
      }),
    ),
  postWWorkspaceWorkspacesEditAutoInvite: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_auto_invite',
      tags: ['workspace'],
      summary: 'edit auto invite',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        operator: v.optional(v.boolean()),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
            ),
          ),
        ),
        invite_all: v.optional(v.boolean()),
        auto_add: v.optional(v.boolean()),
      }),
    ),
  postWWorkspaceWorkspacesEditInstanceGroups: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_instance_groups',
      tags: ['workspace'],
      summary: 'edit instance groups',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        groups: v.optional(v.array(v.string())),
        roles: v.optional(v.record(v.string(), v.string())),
      }),
    ),
  postWWorkspaceWorkspacesEditWebhook: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_webhook',
      tags: ['workspace'],
      summary: 'edit webhook',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        webhook: v.optional(
          v.pipe(
            v.string(),
            v.description('the URL to POST events to. Omitted or empty removes the webhook.'),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.nullable(v.array(WorkspaceWebhookEventTypeSchema)),
            v.description(
              'event types to send, at least one. Omitted keeps the stored filter, null sends every event.\n',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceWorkspacesEditCopilotConfig: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_copilot_config',
      tags: ['workspace'],
      summary: 'edit copilot config',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        providers: v.optional(v.record(v.string(), AIProviderConfigSchema)),
        default_model: v.optional(AIProviderModelSchema),
        metadata_model: v.optional(AIProviderModelSchema),
        code_completion_model: v.optional(AIProviderModelSchema),
        custom_prompts: v.optional(v.record(v.string(), v.string())),
        max_tokens_per_model: v.optional(
          v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2000000))),
        ),
        free_tier: v.optional(FreeTierInfoSchema),
        model_pricing: v.optional(v.record(v.string(), ModelPriceOverrideSchema)),
        context_window_per_model: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.number(), v.integer(), v.minValue(1024), v.maxValue(10000000)),
            ),
            v.description(
              'Context window in tokens per `provider:model`, overriding the built-in table the AI chat uses to decide when to compact its history.',
            ),
          ),
        ),
        copilot_disabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Hides the Windmill AI assistant (chat, sessions, code generation, completion, fixes) from the workspace UI. Read from the workspace's own settings even when the providers served fall back to the instance config. AI agent steps and the AI sandbox in flows are unaffected.",
            ),
          ),
        ),
        sessions_storage_disabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Stops browsers from backing their AI sessions up to the workspace's object storage. Read from the workspace's own settings like `copilot_disabled`.",
            ),
          ),
        ),
        sessions_retention_days: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3650)),
            v.description(
              "The server deletes the backup of a session no push has reached for this many days. Unset keeps backups until the user deletes the session. Read from the workspace's own settings like `copilot_disabled`.",
            ),
          ),
        ),
        web_search: v.optional(AIWebSearchConfigSchema),
      }),
    )
    .output(
      v.object({
        effective_ai_config: AIConfigSchema,
        has_instance_ai_config: v.boolean(),
        uses_instance_ai_config: v.boolean(),
        instance_ai_summary: v.optional(InstanceAISummarySchema),
      }),
    ),
  getWWorkspaceWorkspacesSettingsDocument: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/settings_document',
      tags: ['workspace'],
      summary: 'get the workspace settings document',
      description:
        "The workspace's settings in the layout of the settings.yaml that `wmill sync` writes. Admin only.",
      successDescription: 'the settings document',
    })
    .input(
      v.object({
        workspace: v.string(),
        secrets: v.optional(v.picklist(['redacted', 'encrypted'])),
      }),
    )
    .output(v.any()),
  postWWorkspaceWorkspacesSettingsDocument: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/settings_document',
      tags: ['workspace'],
      summary: 'apply a workspace settings document',
      description:
        'Applies a settings document, each setting through the endpoint that owns it. Admin only.',
      successDescription: 'the changes, applied unless dry_run',
    })
    .input(
      v.object({
        workspace: v.string(),
        document: v.pipe(
          v.any(),
          v.description(
            'The settings to apply, in the layout of the document. A secret given as `__SENSITIVE_AND_UNCHANGED__` keeps its stored value; one prefixed with `$encrypted:` is decrypted with the workspace key.',
          ),
        ),
        replace: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Clear the settings `wmill sync push` clears when settings.yaml omits them. Otherwise a setting the document omits is left as it is.',
            ),
          ),
        ),
        dry_run: v.optional(
          v.pipe(v.boolean(), v.description('Only compute the changes, without applying them.')),
        ),
      }),
    )
    .output(
      v.object({
        changes: v.array(v.object({ key: v.string(), before: v.any(), after: v.any() })),
        applied: v.boolean(),
        warnings: v.optional(v.array(v.string())),
      }),
    ),
  getWWorkspaceWorkspacesGetCopilotSettingsState: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_copilot_settings_state',
      tags: ['workspace'],
      summary: 'get copilot settings state',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.object({
        has_instance_ai_config: v.boolean(),
        uses_instance_ai_config: v.boolean(),
        instance_ai_summary: v.optional(InstanceAISummarySchema),
      }),
    ),
  getWWorkspaceWorkspacesGetCopilotInfo: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_copilot_info',
      tags: ['workspace'],
      summary: 'get copilot info',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() }))
    .output(AIConfigSchema),
  postWWorkspaceWorkspacesEditErrorHandler: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_error_handler',
      tags: ['workspace'],
      summary: 'edit error handler',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() })),
  postWWorkspaceWorkspacesEditVariableExpirationHandler: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_variable_expiration_handler',
      tags: ['workspace'],
      summary: 'edit variable expiration handler',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Path to the variable expiration handler script or flow'),
          ),
        ),
        extra_args: v.optional(ScriptArgsSchema),
        muted_on_user_path: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Do not run the handler for variables on a personal (u/) path'),
          ),
        ),
        notify_before_secs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              "How long before a variable's value expires the handler runs. 1 day when omitted.",
            ),
          ),
        ),
        remind_every_secs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Run the handler again at this interval until the value expires. No reminders when omitted or 0.',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceWorkspacesEditSuccessHandler: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_success_handler',
      tags: ['workspace'],
      summary: 'edit success handler',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() })),
  postWWorkspaceWorkspacesEditLargeFileStorageConfig: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_large_file_storage_config',
      tags: ['workspace'],
      summary: 'edit large file storage settings',
      successDescription: 'status',
    })
    .input(
      v.object({ workspace: v.string(), large_file_storage: v.optional(LargeFileStorageSchema) }),
    )
    .output(v.any()),
  postWWorkspaceWorkspacesEditDbtWarehouses: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_dbt_warehouses',
      tags: ['workspace'],
      summary: "edit the workspace's dbt warehouses",
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string(), dbt_warehouses: v.optional(DbtWarehousesSchema) }))
    .output(v.any()),
  postWWorkspaceDbtRunProgress: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/dbt/run_progress',
      tags: ['dbt'],
      summary: "record the running job's settled dbt nodes",
      description:
        'Job-scoped: needs a job token, and the job is taken from the token rather than the body. For workers with no database access.',
      successDescription: 'recorded',
    })
    .input(v.object({ workspace: v.string() })),
  getWWorkspaceDbtWarehouseName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/dbt/warehouse/{name}',
      tags: ['dbt'],
      summary: 'resolve a dbt warehouse to the connection it names',
      description:
        "Job-scoped: needs a job token, because the response carries the warehouse's credentials. dbt is unpermissioned by design, so a running job reaches any warehouse the workspace configures.",
      successDescription: 'the connection the warehouse names',
    })
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .output(DbtWarehouseConnectionSchema),
  getWWorkspaceDbtWarehouseExistsName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/dbt/warehouse_exists/{name}',
      tags: ['dbt'],
      summary: 'check that a dbt warehouse is configured, without resolving it',
      description:
        'Job-scoped: needs a job token. For a project bringing its own `profiles.yml`, which names a warehouse only to say where its assets belong and never opens the connection.',
      successDescription: 'the warehouse is configured',
    })
    .input(v.object({ workspace: v.string(), name: v.string() })),
  getWWorkspaceWorkspacesListDucklakes: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/list_ducklakes',
      tags: ['workspace'],
      summary: 'list ducklakes',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.string())),
  getWWorkspaceDataMetricsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/data_metrics/list',
      tags: ['data_metric'],
      summary: 'list declared measures and dimensions on DuckLake tables',
      description:
        "Call this before writing any aggregate query over a DuckLake table. A declared measure is the canonical definition of that number, and reproducing it yourself will silently disagree with it (a `revenue` measure typically excludes refunds or test rows). Filter by `table` for one table's declarations, or by `path_prefix` (e.g. `f/analytics`) for everything declared under a folder; omit both to browse the whole catalog. Results are keyset-paged: a full page may mean more remain, so continue with the `cursor_*` params rather than assuming a measure does not exist. Use each returned `expr` verbatim, and when a measure has a `filter` write it as `expr FILTER (WHERE filter)` so measures with different predicates can share one GROUP BY. If a number you need has no declared measure, write your own aggregate as usual. Results are limited to declarations whose producing script the caller can read.\n",
      successDescription: 'declared measures and dimensions',
    })
    .input(
      v.object({
        workspace: v.string(),
        table: v.optional(v.string()),
        path_prefix: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor_table: v.optional(v.string()),
        cursor_kind: v.optional(v.string()),
        cursor_name: v.optional(v.string()),
        cursor_script: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        metrics: v.array(DataMetricSchema),
        next_cursor: v.optional(
          v.pipe(
            v.object({
              table_path: v.string(),
              kind: v.string(),
              name: v.string(),
              script_path: v.string(),
            }),
            v.description(
              'Present when more rows may follow: pass its fields back as the `cursor_*` params. Absent means the catalog is exhausted.\n',
            ),
          ),
        ),
      }),
    ),
  getWWorkspaceWorkspacesListDatatables: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/list_datatables',
      tags: ['workspace'],
      summary: 'list Datatables',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.array(
        v.object({
          name: v.string(),
          resource_type: v.picklist(['postgres', 'instance', 'external_instance']),
          resource_path: v.string(),
          governing_workspace_id: v.optional(v.string()),
          database_workspace_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The workspace owning the database this entry points at, when it is not this workspace.',
              ),
            ),
          ),
          permissioned: v.boolean(),
        }),
      ),
    ),
  getWWorkspaceWorkspacesDatatablePermissionsDatatableName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/datatable_permissions/{datatable_name}',
      tags: ['workspace'],
      summary: 'get who may connect to a data table as which role',
      successDescription: "the data table's roles and their tenants",
    })
    .input(v.object({ workspace: v.string(), datatable_name: v.string() }))
    .output(DatatablePermissionsSchema),
  postWWorkspaceWorkspacesDatatablePermissionsDatatableName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/datatable_permissions/{datatable_name}',
      tags: ['workspace'],
      summary: 'set who may connect to a data table as which role',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        permissioned: v.boolean(),
        default_role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The id of one of `roles`, `admin` (the default), or `$none` for no default role: a connection that names no role then holds its viewer's roles only.",
            ),
          ),
        ),
        roles: v.optional(v.array(DatatableRoleTenantsSchema)),
      }),
    ),
  getWWorkspaceWorkspacesDatatableAclDatatableName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/datatable_acl/{datatable_name}',
      tags: ['workspace'],
      summary: "read the owner and grants of an instance data table's database, schema or table",
      successDescription: 'owner and grants',
    })
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        kind: v.picklist(['database', 'schema', 'table']),
        schema: v.optional(v.string()),
        table: v.optional(v.string()),
      }),
    )
    .output(DatatableAclInfoSchema),
  postWWorkspaceWorkspacesDatatableAclDatatableNamePlan: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/datatable_acl/{datatable_name}/plan',
      tags: ['workspace'],
      summary:
        'preview the SQL an ownership or grant change would run (data table administrators only)',
      successDescription: 'statements that would run, in a single transaction',
    })
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        target: AclTargetSchema,
        change: AclChangeSchema,
        statements: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The statements the plan showed. Required to apply, which plans again and refuses if the result differs.',
            ),
          ),
        ),
      }),
    )
    .output(AclPlanSchema),
  postWWorkspaceWorkspacesDatatableAclDatatableNameApply: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/datatable_acl/{datatable_name}/apply',
      tags: ['workspace'],
      summary:
        'run an ownership or grant change exactly as planned (data table administrators only)',
      successDescription: 'change applied',
    })
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        target: AclTargetSchema,
        change: AclChangeSchema,
        statements: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The statements the plan showed. Required to apply, which plans again and refuses if the result differs.',
            ),
          ),
        ),
      }),
    ),
  getWWorkspaceWorkspacesDatatableUsableRolesDatatableName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/datatable_usable_roles/{datatable_name}',
      tags: ['workspace'],
      summary: 'list the data table roles the caller may connect as',
      successDescription: 'usable roles',
    })
    .input(v.object({ workspace: v.string(), datatable_name: v.string() }))
    .output(
      v.object({ permissioned: v.boolean(), roles: v.array(v.string()), default_role: v.string() }),
    ),
  getWWorkspaceWorkspacesListDatatableSchemas: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/list_datatable_schemas',
      tags: ['workspace'],
      summary: 'list schemas of all connected Datatables',
      successDescription: 'schemas of all datatables',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(DataTableSchemaSchema)),
  getWWorkspaceWorkspacesTestDatatableConnectionDatatableName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/test_datatable_connection/{datatable_name}',
      tags: ['workspace'],
      summary: "check what the data table's database lets its role do",
      successDescription: 'connection and privilege report',
    })
    .input(v.object({ workspace: v.string(), datatable_name: v.string() }))
    .output(
      v.object({
        user: v.string(),
        schema: v.nullable(v.string()),
        can_create_table: v.boolean(),
        can_create_schema: v.boolean(),
        migrations_table_exists: v.boolean(),
        suggested_grants: v.array(v.string()),
        suggested_search_path: v.optional(v.string()),
      }),
    ),
  getWWorkspaceWorkspacesListDatatableTables: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/list_datatable_tables',
      tags: ['workspace'],
      summary: 'list tables of all connected Datatables',
      successDescription: 'table metadata of all datatables',
    })
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.optional(v.string()),
        role_for: v.optional(v.string()),
        role: v.optional(v.string()),
      }),
    )
    .output(v.array(DataTableTablesSchema)),
  getWWorkspaceWorkspacesGetDatatableTableSchema: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_datatable_table_schema',
      tags: ['workspace'],
      summary: 'get one Datatable table schema',
      successDescription: 'schema of one datatable table',
    })
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        schema_name: v.string(),
        table_name: v.string(),
        role: v.optional(v.string()),
      }),
    )
    .output(DataTableTableSchemaSchema),
  postWWorkspaceWorkspacesEditDucklakeConfig: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_ducklake_config',
      tags: ['workspace'],
      summary: 'edit ducklake settings',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string(), settings: DucklakeSettingsSchema }))
    .output(v.any()),
  postWWorkspaceWorkspacesEditDatatableConfig: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_datatable_config',
      tags: ['workspace'],
      summary: 'edit datatable settings',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        settings: DataTableSettingsSchema,
        renames: v.optional(
          v.pipe(
            v.array(v.object({ from: v.string(), to: v.string() })),
            v.description('data tables renamed in this save, so their migrations cascade'),
          ),
        ),
        deleted_datatables: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('data tables removed in this save, so their migrations are deleted'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          stranded_references: v.pipe(
            v.array(v.object({ workspace_id: v.string(), datatable: v.string() })),
            v.description(
              'Data tables in other workspaces that were governed by one this save deleted and no longer resolve.',
            ),
          ),
        }),
      ),
    ),
  postWWorkspaceWorkspacesRunDatatableMigrationsDatatableName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/run_datatable_migrations/{datatable_name}',
      tags: ['workspace'],
      summary: 'run pending datatable migrations against a datatable',
      successDescription: 'applied migrations',
    })
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        up_to: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        schema: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        applied: v.array(
          v.object({
            version: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            name: v.string(),
          }),
        ),
      }),
    ),
  postWWorkspaceWorkspacesRollbackDatatableMigrationsDatatableName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/rollback_datatable_migrations/{datatable_name}',
      tags: ['workspace'],
      summary: 'roll back the most recently applied migration on a datatable',
      successDescription: 'rolled back migrations',
    })
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(
      v.object({
        rolled_back: v.array(
          v.object({
            version: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            name: v.string(),
          }),
        ),
      }),
    ),
  getWWorkspaceWorkspacesListDatatableMigrations: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/list_datatable_migrations',
      tags: ['workspace'],
      summary: 'list datatable migrations for a workspace',
      successDescription: 'datatable migrations',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(DatatableMigrationSchema)),
  getWWorkspaceWorkspacesDatatableMigrationsStatusDatatableName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/datatable_migrations_status/{datatable_name}',
      tags: ['workspace'],
      summary: "list a datatable's migrations with their applied status",
      successDescription: 'migrations with status',
    })
    .input(v.object({ workspace: v.string(), datatable_name: v.string() }))
    .output(
      v.object({
        enabled: v.boolean(),
        migrations: v.array(DatatableMigrationWithStatusSchema),
        error: v.optional(v.string()),
      }),
    ),
  postWWorkspaceWorkspacesEnableDatatableMigrationsDatatableName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/enable_datatable_migrations/{datatable_name}',
      tags: ['workspace'],
      summary: 'opt a datatable in to migrations (admins / super admins only)',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string(), datatable_name: v.string() })),
  postWWorkspaceWorkspacesDisableDatatableMigrationsDatatableName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/disable_datatable_migrations/{datatable_name}',
      tags: ['workspace'],
      summary:
        'opt a datatable out of migrations, deleting all of them (admins / super admins only)',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string(), datatable_name: v.string() })),
  postWWorkspaceWorkspacesCreateDatatableMigrationDatatableName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/create_datatable_migration/{datatable_name}',
      tags: ['workspace'],
      summary: 'create a single datatable migration (version generated server-side)',
      successDescription: 'created migration',
    })
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        name: v.string(),
        code_up: v.string(),
        code_down: v.optional(v.string()),
      }),
    )
    .output(DatatableMigrationSchema),
  deleteWWorkspaceWorkspacesDeleteDatatableMigrationDatatableNameTimestamp: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/workspaces/delete_datatable_migration/{datatable_name}/{timestamp}',
      tags: ['workspace'],
      summary: 'delete a single datatable migration definition',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        timestamp: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postWWorkspaceWorkspacesUpsertDatatableMigrationDatatableName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/upsert_datatable_migration/{datatable_name}',
      tags: ['workspace'],
      summary: 'insert or update a single datatable migration at an explicit version',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.string(),
        code_up: v.string(),
        code_down: v.optional(v.string()),
      }),
    ),
  postWWorkspaceWorkspacesGenerateInitialDatatableMigrationDatatableName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/generate_initial_datatable_migration/{datatable_name}',
      tags: ['workspace'],
      summary: 'snapshot the current schema as an already-installed initial migration',
      successDescription: 'created migration',
    })
    .input(v.object({ workspace: v.string(), datatable_name: v.string() }))
    .output(DatatableMigrationSchema),
  postWWorkspaceWorkspacesCreatePgDatabase: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/create_pg_database',
      tags: ['workspace'],
      summary: 'create a new PostgreSQL database for a datatable',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        source: v.pipe(
          v.string(),
          v.description(
            "Datatable source to determine connection info: 'datatable://name' or '$res:path'",
          ),
        ),
        target_dbname: v.pipe(v.string(), v.description('Name for the new database')),
      }),
    ),
  postWWorkspaceWorkspacesDropForkedDatatableDatabases: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/drop_forked_datatable_databases',
      tags: ['workspace'],
      summary: 'drop forked datatable databases',
      successDescription: 'list of errors (empty if all succeeded)',
    })
    .input(v.object({ workspace: v.string(), datatable_names: v.array(v.string()) }))
    .output(v.array(v.string())),
  postWWorkspaceWorkspacesDropForkedDucklakeNamespaces: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/drop_forked_ducklake_namespaces',
      tags: ['workspace'],
      summary:
        "drop this fork workspace's ducklake namespaces (catalog metadata schemas + data files)",
      successDescription: 'list of errors (empty if all succeeded)',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.string())),
  postWWorkspaceWorkspacesImportPgDatabase: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/import_pg_database',
      tags: ['workspace'],
      summary: 'import a PostgreSQL database from source to target via pg_dump',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        source: v.pipe(
          v.string(),
          v.description("Source database: 'datatable://name' or '$res:path'"),
        ),
        target: v.pipe(
          v.string(),
          v.description("Target database: 'datatable://name' or '$res:path'"),
        ),
        target_dbname_override: v.optional(
          v.pipe(v.string(), v.description('Override the target database name')),
        ),
        fork_behavior: v.picklist(['schema_only', 'schema_and_data', 'keep_original']),
      }),
    ),
  postWWorkspaceWorkspacesExportPgSchema: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/export_pg_schema',
      tags: ['workspace'],
      summary: 'export the schema of a PostgreSQL database',
      successDescription: 'schema dump',
    })
    .input(
      v.object({
        workspace: v.string(),
        source: v.pipe(
          v.string(),
          v.description("Source database: 'datatable://name' or '$res:path'"),
        ),
      }),
    ),
  postWWorkspaceWorkspacesGetDatatableFullSchema: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/get_datatable_full_schema',
      tags: ['workspace'],
      summary: 'get the full schema of a datatable database as TableEditorValues',
      successDescription: 'Schema as { schema_name: { table_name: TableEditorValues } }',
    })
    .input(
      v.object({
        workspace: v.string(),
        source: v.pipe(v.string(), v.description("Source datatable, e.g. 'datatable://main'")),
      }),
    )
    .output(
      v.record(
        v.string(),
        v.record(
          v.string(),
          v.object({
            name: v.string(),
            columns: v.array(
              v.object({
                name: v.string(),
                datatype: v.string(),
                primary_key: v.optional(v.boolean()),
                default_value: v.optional(v.string()),
                nullable: v.optional(v.boolean()),
              }),
            ),
            foreign_keys: v.array(
              v.object({
                target_table: v.optional(v.string()),
                columns: v.array(
                  v.partial(v.object({ source_column: v.string(), target_column: v.string() })),
                ),
                on_delete: v.string(),
                on_update: v.string(),
                fk_constraint_name: v.optional(v.string()),
              }),
            ),
            pk_constraint_name: v.optional(v.string()),
          }),
        ),
      ),
    ),
  getWWorkspaceWorkspacesGitSyncEnabled: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/git_sync_enabled',
      tags: ['workspace'],
      summary: 'Check if git sync is available for this workspace',
      successDescription: 'Git sync availability status',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.partial(
        v.object({
          enabled: v.boolean(),
          reason: v.nullable(v.string()),
          max_repos: v.nullable(v.pipe(v.number(), v.integer())),
          user_count: v.nullable(v.pipe(v.number(), v.integer())),
          max_users: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
    ),
  getWWorkspaceWorkspacesGitSyncDeployMode: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/git_sync_deploy_mode',
      tags: ['workspace'],
      summary: 'Get how local changes deploy to this workspace via git sync',
      successDescription: 'Git sync deploy mode',
    })
    .input(v.object({ workspace: v.string(), branch: v.optional(v.string()) }))
    .output(
      v.object({
        configured: v.pipe(
          v.boolean(),
          v.description('At least one git-sync repository is configured.'),
        ),
        deploy_on_push: v.pipe(
          v.boolean(),
          v.description(
            'True means a `git push` is confirmed to deploy via auto-pull: exactly one licensed, deliverable repository tracks the branch. False is *not confirmed* rather than a definite no — it also covers unlicensed, ambiguous (several repos track it), and conservative false-negatives; determine the deploy path another way (CI `git push`, or `wmill sync push`).',
          ),
        ),
      }),
    ),
  postWWorkspaceWorkspacesEditGitSyncConfig: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_git_sync_config',
      tags: ['workspace'],
      summary: 'edit workspace git sync settings',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        git_sync_settings: v.optional(WorkspaceGitSyncSettingsSchema),
      }),
    )
    .output(v.any()),
  postWWorkspaceWorkspacesEditGitSyncRepository: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_git_sync_repository',
      tags: ['workspace'],
      summary: 'add or update individual git sync repository',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        git_repo_resource_path: v.pipe(
          v.string(),
          v.description('The resource path of the git repository to update'),
        ),
        repository: GitRepositorySettingsSchema,
      }),
    )
    .output(v.any()),
  deleteWWorkspaceWorkspacesDeleteGitSyncRepository: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/workspaces/delete_git_sync_repository',
      tags: ['workspace'],
      summary: 'delete individual git sync repository',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        git_repo_resource_path: v.pipe(
          v.string(),
          v.description('The resource path of the git repository to delete'),
        ),
      }),
    )
    .output(v.any()),
  postWWorkspaceWorkspacesEditDeployUiConfig: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_deploy_ui_config',
      tags: ['workspace'],
      summary: 'edit workspace deploy ui settings',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        deploy_ui_settings: v.optional(WorkspaceDeployUISettingsSchema),
      }),
    )
    .output(v.any()),
  postWWorkspaceWorkspacesEditDefaultApp: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_default_app',
      tags: ['workspace'],
      summary: 'edit default app for workspace',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string(), default_app_path: v.optional(v.string()) })),
  postWWorkspaceWorkspacesEditAddAdminsAndDevelopersToForks: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_add_admins_and_developers_to_forks',
      tags: ['workspace'],
      summary: 'choose whether new forks of this workspace start with its admins and developers',
      description:
        "When on, every fork created from this workspace gets the workspace's admins and developers as members, with the role they hold here; operators, disabled users and service accounts are left out. The setting is copied into each fork, so forks of a fork follow it too. Off by default. Workspace-admin gated.",
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string(), add_admins_and_developers_to_forks: v.boolean() })),
  postWWorkspaceWorkspacesEditGuestJwtKey: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_guest_jwt_key',
      tags: ['workspace'],
      summary: 'set the key guest JWTs are verified against for this workspace',
      description:
        "A guest JWT (`jwt_guest_`) is minted by the embedding customer's own backend and verified against this key: a PEM public key (RS/ES family, HS* refused) or a JWKS URL, at most one. Both empty clears the workspace key; off cloud, verification then falls back to the instance issuer (`JWT_EXT_JWKS_URL`) if one is set, else no guest JWT is accepted. Workspace-admin gated. The key is validated before it is stored. Setting a key is refused with a 400 where guests are unavailable (the shared cloud); clearing one always works.",
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        public_key: v.optional(
          v.pipe(v.string(), v.description('A PEM public key (RS or ES family).')),
        ),
        jwks_url: v.optional(
          v.pipe(v.string(), v.description('A JWKS URL whose keys are fetched and refreshed.')),
        ),
      }),
    ),
  getWWorkspaceWorkspacesGuestUsage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/guest_usage',
      tags: ['workspace'],
      summary: "the instance's standing against the guest allowance",
      description:
        'Instance-wide, since a licence is per instance and one email is one guest however many workspaces it opens. Read by workspace admins and app publishers to see how close the cap (Community and Pro) or the meter (Enterprise) is.',
      successDescription: 'guest usage',
    })
    .input(v.object({ workspace: v.string() }))
    .output(GuestUsageSchema),
  getWWorkspaceWorkspacesDefaultScripts: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/default_scripts',
      tags: ['workspace'],
      summary: 'get default scripts for workspace',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() }))
    .output(WorkspaceDefaultScriptsSchema),
  postWWorkspaceWorkspacesDefaultScripts: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/default_scripts',
      tags: ['workspace'],
      summary: 'edit default scripts for workspace',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        order: v.optional(v.array(v.string())),
        hidden: v.optional(v.array(v.string())),
        default_script_content: v.optional(v.record(v.string(), v.string())),
      }),
    ),
  postWWorkspaceWorkspacesSetEnvironmentVariable: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/set_environment_variable',
      tags: ['workspace'],
      summary: 'set environment variable',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        name: v.pipe(
          v.string(),
          v.description(
            'Environment variable name. New names must be a plain JS identifier (matching ^[A-Za-z_$][A-Za-z0-9_$]*$) since the name is spliced into the NativeTS/Bun worker prologue; otherwise the request is rejected with 400. Existing names can still be updated regardless of shape.',
          ),
        ),
        value: v.optional(v.string()),
      }),
    ),
  getWWorkspaceWorkspacesEncryptionKey: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/encryption_key',
      tags: ['workspace'],
      summary: 'retrieves the encryption key for this workspace',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.object({ key: v.string() })),
  postWWorkspaceWorkspacesEncryptionKey: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/encryption_key',
      tags: ['workspace'],
      summary: 'update the encryption key for this workspace',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        new_key: v.string(),
        skip_reencrypt: v.optional(v.boolean()),
      }),
    ),
  getWWorkspaceWorkspacesDefaultApp: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/default_app',
      tags: ['workspace'],
      summary: 'get default app for workspace',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.partial(v.object({ default_app_path: v.string(), default_app_raw: v.boolean() }))),
  getWWorkspaceWorkspacesUsage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/usage',
      tags: ['workspace'],
      summary: 'get usage',
      successDescription: 'usage',
    })
    .input(v.object({ workspace: v.string() })),
  getWWorkspaceWorkspacesUsedTriggers: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/used_triggers',
      tags: ['workspace'],
      summary: 'get used triggers',
      successDescription: 'status',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.object({
        http_routes_used: v.boolean(),
        websocket_used: v.boolean(),
        kafka_used: v.boolean(),
        nats_used: v.boolean(),
        postgres_used: v.boolean(),
        mqtt_used: v.boolean(),
        amqp_used: v.boolean(),
        gcp_used: v.boolean(),
        azure_used: v.boolean(),
        sqs_used: v.boolean(),
        email_used: v.boolean(),
        nextcloud_used: v.boolean(),
        google_used: v.boolean(),
        github_used: v.boolean(),
      }),
    ),
  getWWorkspaceUsersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/list',
      tags: ['user'],
      summary: 'list users',
      successDescription: 'user',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(UserSchema)),
  getWWorkspaceUsersListAddable: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/list_addable',
      tags: ['user'],
      summary:
        'list instance users that can still be added to this workspace (require to be super admin)',
      successDescription: 'addable instance users',
    })
    .input(
      v.object({
        workspace: v.string(),
        search: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(v.object({ email: v.string(), username: v.optional(v.string()) }))),
  getWWorkspaceUsersListUsage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/list_usage',
      tags: ['user'],
      summary: 'list users usage',
      successDescription: 'user',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(UserUsageSchema)),
  getWWorkspaceUsersListUsernames: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/list_usernames',
      tags: ['user'],
      summary: 'list usernames',
      successDescription: 'user',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.string())),
  getWWorkspaceUsersUsernameToEmailUsername: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/username_to_email/{username}',
      tags: ['user'],
      summary: 'get email from username',
      successDescription: 'email',
    })
    .input(v.object({ workspace: v.string(), username: v.string() })),
  getTokensListScopes: oc
    .route({
      method: 'GET',
      path: '/tokens/list/scopes',
      tags: ['token'],
      summary: 'list of available scopes',
      successDescription: 'list of available scopes',
    })
    .output(v.array(ScopeDomainSchema)),
  getTokensIntrospect: oc
    .route({
      method: 'GET',
      path: '/tokens/introspect',
      tags: ['token'],
      summary: 'describe the token presenting the request',
      description:
        'Reports what the bearer credential of this request is: its row (label, expiry, bound\nworkspace, scopes, carried admin rights), the identity it acts as in `workspace`, and\nwhether the route layer would admit it on `method` `path`. Only the presented token is\never described. Every token may call it, whatever its scopes.\n',
      successDescription: 'what the token is and may do',
    })
    .input(
      v.object({
        workspace: v.optional(v.string()),
        path: v.optional(v.string()),
        method: v.optional(v.string()),
      }),
    )
    .output(TokenIntrospectionSchema),
  postTokensAdminReliance: oc
    .route({
      method: 'POST',
      path: '/tokens/admin_reliance',
      tags: ['token'],
      summary: "what a token would lose without its owner's workspace admin rights",
      description:
        "For each workspace the caller administers among `workspace_ids` (every one when\nomitted), what a token with these scopes reaches only through the caller's admin\nrole: folders they are not a member of, other users' items not shared with them,\nresources the runnables the scopes name reference, and admin-only\nactions the scopes allow. Workspaces with nothing to report are left out. Refused to\na credential that is scoped or withholds admin rights.\n",
      successDescription: 'what each workspace would lose',
    })
    .input(
      v.partial(
        v.object({
          workspace_ids: v.array(v.string()),
          scopes: v.array(v.string()),
          read_only: v.boolean(),
        }),
      ),
    )
    .output(v.array(TokenAdminRelianceSchema)),
  postUsersTokensCreate: oc
    .route({
      method: 'POST',
      path: '/users/tokens/create',
      tags: ['user'],
      summary: 'create token',
      successStatus: 201,
      successDescription: 'token created',
    })
    .input(NewTokenSchema),
  postUsersTokensImpersonate: oc
    .route({
      method: 'POST',
      path: '/users/tokens/impersonate',
      tags: ['user'],
      summary: 'create token to impersonate a user (require superadmin)',
      successStatus: 201,
      successDescription: 'token created',
    })
    .input(NewTokenImpersonateSchema),
  postUsersLoginLinks: oc
    .route({
      method: 'POST',
      path: '/users/login_links',
      tags: ['user'],
      summary: 'mint a single-use login link for an account (require superadmin)',
      successStatus: 201,
      successDescription: 'login link minted',
    })
    .input(
      v.object({
        email: v.string(),
        expires_in_s: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('link lifetime in seconds, at most 900 (default 600)'),
          ),
        ),
        rd: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'same-origin path the browser lands on after login (default /user/workspaces)',
            ),
          ),
        ),
        require_login_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'mint only while the account still has this login type (for example pending_oauth), so a link stops working once the owner has set a password or signed in with a provider',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        url: v.string(),
        expires_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  getUsersCloudTrialOffer: oc
    .route({
      method: 'GET',
      path: '/users/cloud_trial_offer',
      tags: ['user'],
      summary:
        'whether the signed-in account holds an unconsumed pre-approved self-hosted trial offer (cloud only)',
      successDescription: 'offer state',
    })
    .output(v.object({ offered: v.boolean() })),
  postUsersCloudTrialOffer: oc
    .route({
      method: 'POST',
      path: '/users/cloud_trial_offer',
      tags: ['user'],
      summary:
        'record or consume a pre-approved self-hosted trial offer for a cloud account (require superadmin, cloud only)',
      successDescription: 'offer recorded or consumed',
    })
    .input(
      v.object({
        email: v.string(),
        consumed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'mark the offer used (a trial or subscription now exists) instead of recording it',
            ),
          ),
        ),
      }),
    ),
  postUsersCloudTrialOfferGo: oc
    .route({
      method: 'POST',
      path: '/users/cloud_trial_offer/go',
      tags: ['user'],
      summary:
        "start the signed-in account's pre-approved self-hosted trial on the customer portal (cloud only). A POST answered as JSON rather than a redirecting GET, so a cross-site navigation cannot start it; the browser navigates to `location` itself",
      successDescription:
        'where to go — the customer portal signed in with the trial being started, or the portal home with the reason the offer could not be used',
    })
    .output(
      v.object({
        location: v.string(),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'present when the portal refused (e.g. the account already has a subscription); the offer is then spent',
            ),
          ),
        ),
      }),
    ),
  getUsersOnboardingProfile: oc
    .route({
      method: 'GET',
      path: '/users/onboarding_profile',
      tags: ['user'],
      summary: 'the invite context recorded for the signed-in account, if any (cloud only)',
      successDescription: 'the profile, or null when none was recorded',
    })
    .output(v.partial(v.object({ profile: v.nullable(v.any()) }))),
  postUsersOnboardingProfile: oc
    .route({
      method: 'POST',
      path: '/users/onboarding_profile',
      tags: ['user'],
      summary:
        "record the invite context an account's onboarding tailors itself from (require superadmin, cloud only)",
      successDescription: 'profile recorded',
    })
    .input(
      v.object({
        email: v.string(),
        profile: v.pipe(
          v.object({}),
          v.description(
            "free-form context from the invite, every key optional. The frontend reads `touch_point` (answers onboarding's source question), `company` and `workspace_name` (prefill the first workspace's name), `hub_projects` (slugs surfaced first on an empty workspace), `tools` (integrations, used to pick hub projects when none are named) and `starter_prompts` (`[{label, prompt}]`, replacing the home page's example prompts); unknown keys are kept and ignored",
          ),
        ),
      }),
    ),
  deleteUsersTokensDeleteTokenPrefix: oc
    .route({
      method: 'DELETE',
      path: '/users/tokens/delete/{token_prefix}',
      tags: ['user'],
      summary: 'delete token',
      successDescription: 'delete token',
    })
    .input(v.object({ token_prefix: v.string() })),
  postUsersTokensUpdateScopesTokenPrefix: oc
    .route({
      method: 'POST',
      path: '/users/tokens/update_scopes/{token_prefix}',
      tags: ['user'],
      summary: 'update scopes of an existing token (owner only)',
      successDescription: 'scopes updated',
    })
    .input(
      v.object({ token_prefix: v.string(), scopes: v.optional(v.nullable(v.array(v.string()))) }),
    ),
  postUsersTokensUpdateLimitsTokenPrefix: oc
    .route({
      method: 'POST',
      path: '/users/tokens/update_limits/{token_prefix}',
      tags: ['user'],
      summary: 'update expiration and allowed IPs of an existing token (owner only)',
      description:
        'Tightening (an earlier expiration, a narrower IP list) is always allowed on a token you\ncreated. Widening is allowed only as far as the calling token could mint a new token\nwith the same rights, and a later expiration is capped by `max_token_expiration_days`.\n',
      successDescription: 'limits updated',
    })
    .input(
      v.object({
        token_prefix: v.string(),
        expiration: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('new expiration (null = never expires)'),
          ),
        ),
        allowed_ips: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('IPs or CIDRs the token may be used from (null = anywhere)'),
          ),
        ),
      }),
    ),
  postUsersTokensUpdateLabelTokenPrefix: oc
    .route({
      method: 'POST',
      path: '/users/tokens/update_label/{token_prefix}',
      tags: ['user'],
      summary: 'update label of an existing token (owner only)',
      successDescription: 'label updated',
    })
    .input(v.object({ token_prefix: v.string(), label: v.optional(v.nullable(v.string())) })),
  getUsersTokensList: oc
    .route({
      method: 'GET',
      path: '/users/tokens/list',
      tags: ['user'],
      summary: 'list token',
      successDescription: 'truncated token',
    })
    .input(
      v.object({
        exclude_ephemeral: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(TruncatedTokenSchema)),
  getUsersTokensRiskCounts: oc
    .route({
      method: 'GET',
      path: '/users/tokens/risk_counts',
      tags: ['user'],
      summary: "count the caller's tokens carrying each risk",
      successDescription: "count per risk, over all the caller's tokens",
    })
    .output(TokenRiskCountsSchema),
  getUsersTokensRiskCountsAsSuperAdmin: oc
    .route({
      method: 'GET',
      path: '/users/tokens/risk_counts_as_super_admin',
      tags: ['user'],
      summary: "count every user's tokens carrying each risk (superadmin only)",
      successDescription: 'count per risk, over the whole instance',
    })
    .output(TokenRiskCountsSchema),
  getUsersTokensListAsSuperAdmin: oc
    .route({
      method: 'GET',
      path: '/users/tokens/list_as_super_admin',
      tags: ['user'],
      summary: "list every user's tokens, least recently used first (superadmin only, EE)",
      description:
        "Tokens the server expires or renews on its own are left out. Pages are read with a cursor: pass the last row's `last_used_at` and `token_prefix` to get the next page.\n",
      successDescription: 'one page of tokens',
    })
    .input(
      v.object({
        flag: v.optional(
          v.picklist(['all', 'superadmin', 'admin', 'all_workspaces', 'never_expires', 'unused']),
        ),
        search: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        after_last_used_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_token_prefix: v.optional(v.string()),
      }),
    )
    .output(v.array(TokenForReviewSchema)),
  deleteUsersTokensDeleteAsSuperAdminEmailTokenPrefix: oc
    .route({
      method: 'DELETE',
      path: '/users/tokens/delete_as_super_admin/{email}/{token_prefix}',
      tags: ['user'],
      summary: "delete another user's token (superadmin only, EE)",
      successDescription: 'delete token',
    })
    .input(v.object({ email: v.string(), token_prefix: v.string() })),
  getOidcSigningStatus: oc
    .route({
      method: 'GET',
      path: '/oidc/signing_status',
      tags: ['oidc'],
      summary: 'what signs OIDC tokens and the keys the JWKS serves (ee only, superadmin)',
      successDescription: 'OIDC signing status',
    })
    .output(
      v.object({
        mode: v.picklist(['database', 'file', 'external']),
        keys: v.array(
          v.object({
            kid: v.optional(v.string()),
            alg: v.string(),
            state: v.picklist(['pending', 'active', 'retired', 'published']),
            source: v.picklist(['signer', 'database', 'file', 'publish_dir']),
          }),
        ),
        signer: v.optional(
          v.pipe(
            v.object({
              last_refresh_success: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              last_refresh_error: v.optional(v.string()),
              breaker: v.picklist(['closed', 'open', 'half_open']),
              max_rps: v.number(),
              current_rps: v.number(),
              keys_from_store: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'the keys served are those stored by the last accepted listing, the signer has not answered this server yet',
                  ),
                ),
              ),
              tls_files_error: v.optional(
                v.pipe(
                  v.string(),
                  v.description('why the mTLS files on disk are not the ones in use'),
                ),
              ),
            }),
            v.description('set when an external signer is configured'),
          ),
        ),
      }),
    ),
  postWWorkspaceOidcTokenAudience: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/oidc/token/{audience}',
      tags: ['oidc'],
      summary: 'get OIDC token (ee only)',
      successDescription: 'new oidc token',
    })
    .input(
      v.object({
        workspace: v.string(),
        audience: v.string(),
        expires_in: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
  postWWorkspaceVariablesCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/variables/create',
      tags: ['variable'],
      summary: 'create variable',
      successStatus: 201,
      successDescription: 'variable created',
    })
    .input(
      v.object({
        workspace: v.string(),
        already_encrypted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path: v.pipe(v.string(), v.description('The path to the variable')),
        value: v.pipe(
          v.string(),
          v.description(
            "The value of the variable. For a secret, `$external:vault://<path>#<key>` stores a reference to an existing secret in the instance's external HashiCorp Vault (path as `vault kv get` takes it) instead of a value; without `#<key>` it reads the whole secret as a JSON object of its fields. It is resolved on each read, only under the path prefixes a superadmin allowed for the workspace, and is returned as-is when the secret is not decrypted.\n",
          ),
        ),
        is_secret: v.pipe(v.boolean(), v.description('Whether the variable is a secret')),
        description: v.pipe(v.string(), v.description('The description of the variable')),
        account: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Ignored. A variable is linked to an OAuth account only when `createAccount` creates both.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        is_oauth: v.optional(
          v.pipe(v.boolean(), v.description('Whether the variable is an OAuth variable')),
        ),
        expires_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "When to garbage-collect the variable. Used for ephemeral secrets; the variable is deleted once this is reached. Not the value's expiry — see value_valid_until.\n",
            ),
          ),
        ),
        value_valid_until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "When the value stored in this variable stops working. Triggers the workspace's variable expiration handler ahead of it, by the handler's `notify_before_secs` (1 day by default); never causes the variable to be deleted.\n",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
        ws_specific: v.optional(v.boolean()),
      }),
    ),
  postWWorkspaceVariablesEncrypt: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/variables/encrypt',
      tags: ['variable'],
      summary: 'encrypt value',
      successDescription: 'encrypted value',
    })
    .input(v.object({ workspace: v.string() })),
  getWWorkspaceVariablesExternalSecretPrefixes: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/variables/external_secret_prefixes',
      tags: ['variable'],
      summary: 'list the external secret prefixes allowed for this workspace (admin only)',
      successDescription: 'allowed prefixes, such as vault://secret/team',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.string())),
  deleteWWorkspaceVariablesDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/variables/delete/{path}',
      tags: ['variable'],
      summary: 'delete variable',
      successDescription: 'variable deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  deleteWWorkspaceVariablesDeleteBulk: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/variables/delete_bulk',
      tags: ['variable'],
      summary: 'delete variables in bulk',
      successDescription: 'deleted paths',
    })
    .input(v.object({ workspace: v.string(), paths: v.array(v.string()) }))
    .output(v.array(v.string())),
  postWWorkspaceVariablesUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/variables/update/{path}',
      tags: ['variable'],
      summary: 'update variable',
      successDescription: 'variable updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        already_encrypted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The new value of the variable. Accepts an `$external:vault://<path>[#<key>]` reference for a secret, as in CreateVariable.',
            ),
          ),
        ),
        is_secret: v.optional(
          v.pipe(v.boolean(), v.description('Whether the variable is a secret')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The new description of the variable')),
        ),
        value_valid_until: v.optional(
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
              "When the value stored in this variable stops working. Omit to leave it unchanged; send null to clear it. Changing it re-arms the workspace's variable expiration handler.\n",
            ),
          ),
        ),
        unlink_account: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Detach the OAuth account the variable refreshes through, deleting it when no other variable uses it.',
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
        ws_specific: v.optional(v.boolean()),
      }),
    ),
  getWWorkspaceVariablesGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/variables/get/{path}',
      tags: ['variable'],
      summary: 'get variable',
      successDescription: 'variable',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        decrypt_secret: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_encrypted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([ListableVariableSchema, UserDraftOverlaySchema])),
  getWWorkspaceVariablesGetValuePath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/variables/get_value/{path}',
      tags: ['variable'],
      summary: 'get variable value',
      successDescription: 'variable',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        allow_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.string()),
  getWWorkspaceVariablesExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/variables/exists/{path}',
      tags: ['variable'],
      summary: 'does variable exists at path',
      successDescription: 'variable',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  getWWorkspaceVariablesList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/variables/list',
      tags: ['variable'],
      summary: 'list variables',
      successDescription: 'variable list',
    })
    .input(
      v.object({
        workspace: v.string(),
        path_start: v.optional(v.string()),
        path: v.optional(v.string()),
        description: v.optional(v.string()),
        value: v.optional(v.string()),
        broad_filter: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(ListableVariableSchema)),
  getWWorkspaceVariablesListContextual: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/variables/list_contextual',
      tags: ['variable'],
      summary: 'list contextual variables',
      successDescription: 'contextual variable list',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(ContextualVariableSchema)),
  getWWorkspaceWorkspacesGetSecondaryStorageNames: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_secondary_storage_names',
      tags: ['setting'],
      summary: 'get secondary storage names',
      successDescription: 'status',
    })
    .input(
      v.object({
        workspace: v.string(),
        include_default: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.array(v.string())),
  getWWorkspaceWorkspacesCriticalAlerts: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/critical_alerts',
      tags: ['setting'],
      summary: 'Get all critical alerts for this workspace',
      successDescription: 'Successfully retrieved all critical alerts',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.description('The page number to retrieve (minimum value is 1)'),
            v.metadata({ default: 1 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '10',
            ),
            v.description('Number of alerts per page (maximum is 100)'),
            v.metadata({ default: 10 }),
          ),
        ),
        acknowledged: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          alerts: v.array(CriticalAlertSchema),
          total_rows: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of rows matching the query.'),
            v.metadata({ examples: [100] }),
          ),
          total_pages: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of pages based on the page size.'),
            v.metadata({ examples: [10] }),
          ),
        }),
      ),
    ),
  postWWorkspaceWorkspacesCriticalAlertsIdAcknowledge: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/critical_alerts/{id}/acknowledge',
      tags: ['setting'],
      summary: 'Acknowledge a critical alert for this workspace',
      successDescription: 'Successfully acknowledged the critical alert',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.pipe(v.string(), v.metadata({ examples: ['Critical alert acknowledged'] }))),
  postWWorkspaceWorkspacesCriticalAlertsAcknowledgeAll: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/critical_alerts/acknowledge_all',
      tags: ['setting'],
      summary: 'Acknowledge all unacknowledged critical alerts for this workspace',
      successDescription: 'Successfully acknowledged all unacknowledged critical alerts.',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.pipe(
        v.string(),
        v.metadata({ examples: ['All unacknowledged critical alerts acknowledged'] }),
      ),
    ),
  postWWorkspaceWorkspacesCriticalAlertsMute: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/critical_alerts/mute',
      tags: ['setting'],
      summary: 'Mute critical alert UI for this workspace',
      successDescription: 'Successfully updated mute critical alert settings.',
    })
    .input(
      v.object({
        workspace: v.string(),
        mute_critical_alerts: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether critical alerts should be muted.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.string(),
        v.metadata({
          examples: ['Updated mute critical alert UI settings for workspace: workspace_id'],
        }),
      ),
    ),
  getWWorkspaceWorkspacesProtectionRules: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/protection_rules',
      tags: ['workspace'],
      summary: 'list all protection rules for a workspace',
      successDescription: 'list of protection rules',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(ProtectionRulesetSchema)),
  postWWorkspaceWorkspacesProtectionRules: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/protection_rules',
      tags: ['workspace'],
      summary: 'create a new protection rule',
      successDescription: 'protection rule created successfully',
    })
    .input(
      v.object({
        workspace: v.string(),
        name: v.pipe(
          v.string(),
          v.description('Unique name for the protection rule'),
          v.metadata({ examples: ['Production Protection'] }),
        ),
        rules: ProtectionRulesSchema,
        bypass_groups: RuleBypasserGroupsSchema,
        bypass_users: RuleBypasserUsersSchema,
        fork_role_mapping: v.optional(ForkRoleMappingSchema),
      }),
    ),
  getWWorkspaceWorkspacesPasswordLoginMembers: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/password_login_members',
      tags: ['workspace'],
      summary: 'list the members other than service accounts that sign in with a password',
      successDescription: 'members signing in with a password, with their groups',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.array(v.object({ username: v.string(), email: v.string(), groups: v.array(v.string()) })),
    ),
  postWWorkspaceWorkspacesProtectionRulesRuleName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/protection_rules/{rule_name}',
      tags: ['workspace'],
      summary: 'update an existing protection rule',
      successDescription: 'protection rule updated successfully',
    })
    .input(
      v.object({
        workspace: v.string(),
        rule_name: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'New name for the rule. Omit, or pass the current name, to leave it unchanged. The reserved `dev_workspace_lock` rule cannot be renamed, nor can another rule be renamed onto it.',
            ),
          ),
        ),
        rules: ProtectionRulesSchema,
        bypass_groups: RuleBypasserGroupsSchema,
        bypass_users: RuleBypasserUsersSchema,
        fork_role_mapping: v.optional(ForkRoleMappingSchema),
      }),
    ),
  deleteWWorkspaceWorkspacesProtectionRulesRuleName: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/workspaces/protection_rules/{rule_name}',
      tags: ['workspace'],
      summary: 'delete a protection rule',
      successDescription: 'protection rule deleted successfully',
    })
    .input(v.object({ workspace: v.string(), rule_name: v.string() })),
  getWWorkspaceDeploymentRequestEligibleDeployers: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/deployment_request/eligible_deployers',
      tags: ['workspace'],
      summary: 'list users eligible to be deployment request assignees',
      description:
        'Returns admins and members of wm_deployers in the parent workspace of the fork at `{workspace}`.',
      successDescription: 'list of eligible deployers',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(DeploymentRequestEligibleDeployerSchema)),
  getWWorkspaceDeploymentRequestOpen: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/deployment_request/open',
      tags: ['workspace'],
      summary: 'get the currently open deployment request for this fork',
      successDescription: 'the open request or null if none exists',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.nullable(DeploymentRequestSchema)),
  postWWorkspaceDeploymentRequest: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/deployment_request',
      tags: ['workspace'],
      summary: 'create a new deployment request',
      successDescription: 'request created',
    })
    .input(
      v.object({
        workspace: v.string(),
        assignees: v.pipe(
          v.array(v.string()),
          v.description('Usernames in the parent workspace. Must be admin or wm_deployers.'),
        ),
      }),
    )
    .output(DeploymentRequestSchema),
  postWWorkspaceDeploymentRequestIdCancel: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/deployment_request/{id}/cancel',
      tags: ['workspace'],
      summary: 'cancel an open deployment request',
      successDescription: 'cancelled',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postWWorkspaceDeploymentRequestIdCloseMerged: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/deployment_request/{id}/close_merged',
      tags: ['workspace'],
      summary: 'close a deployment request after a successful merge',
      description:
        'Called by the UI after the deploy loop completes. Closes the request and marks every comment obsolete. Idempotent.',
      successDescription: 'closed',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postWWorkspaceDeploymentRequestIdComment: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/deployment_request/{id}/comment',
      tags: ['workspace'],
      summary: 'append a comment to an open deployment request',
      successDescription: 'comment created',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.string(),
        parent_id: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        anchor_kind: v.optional(v.nullable(v.string())),
        anchor_path: v.optional(v.nullable(v.string())),
      }),
    )
    .output(DeploymentRequestCommentSchema),
  postWWorkspaceWorkspacesLogFeatureUsage: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/log_feature_usage',
      tags: ['workspace'],
      summary: 'log anonymous feature usage telemetry events',
      successStatus: 204,
      successDescription: 'logged',
    })
    .input(
      v.object({
        workspace: v.string(),
        events: v.array(
          v.object({
            feature: v.string(),
            kind: v.string(),
            key: v.optional(v.string()),
            entity_id: v.optional(v.string()),
            value: v.optional(v.pipe(v.number(), v.integer())),
          }),
        ),
      }),
    ),
  getWWorkspaceWorkspacesCloudQuotas: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/cloud_quotas',
      tags: ['workspace'],
      summary: 'get cloud quota usage and limits for workspace',
      successDescription: 'cloud quota usage and limits',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.object({
        scripts: QuotaInfoSchema,
        flows: QuotaInfoSchema,
        apps: QuotaInfoSchema,
        variables: QuotaInfoSchema,
        resources: QuotaInfoSchema,
        forks: QuotaInfoSchema,
      }),
    ),
  postWWorkspaceWorkspacesPruneVersions: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/prune_versions',
      tags: ['workspace'],
      summary: 'prune old versions of scripts, flows, apps, or resources',
      successDescription: 'number of pruned versions',
    })
    .input(
      v.object({
        workspace: v.string(),
        resource_type: v.picklist(['scripts', 'flows', 'apps', 'resources']),
      }),
    )
    .output(v.object({ pruned: v.pipe(v.number(), v.integer()) })),
  getWWorkspaceWorkspacesListWsSpecific: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/list_ws_specific',
      tags: ['workspace'],
      summary: 'list all workspace-specific items',
      successDescription: 'list of workspace-specific items',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.object({ item_kind: v.string(), path: v.string() }))),
  getWWorkspaceWorkspacesListWsSpecificVersions: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/list_ws_specific_versions',
      tags: ['workspace'],
      summary: 'list workspace ids that have a version of the given item',
      successDescription: 'list of workspace ids that have a version of the item',
    })
    .input(
      v.object({
        workspace: v.string(),
        kind: v.picklist(['resource', 'variable']),
        path: v.string(),
      }),
    )
    .output(v.array(v.string())),
  postWWorkspaceWorkspacesSetWsSpecific: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/set_ws_specific',
      tags: ['workspace'],
      summary: 'mark or unmark an item as workspace-specific',
      successDescription: 'workspace-specific flag updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        item_kind: v.picklist(['resource', 'variable']),
        path: v.string(),
        value: v.boolean(),
      }),
    ),
  postWWorkspaceWorkspacesPublicAppRateLimit: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/public_app_rate_limit',
      tags: ['setting'],
      summary: 'Set public app rate limit for this workspace',
      successDescription: 'Successfully updated public app rate limit settings.',
    })
    .input(
      v.object({
        workspace: v.string(),
        public_app_execution_limit_per_minute: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Rate limit for public app executions per minute per server. NULL or 0 to disable.',
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.string(),
        v.metadata({ examples: ['Updated public app rate limit for workspace: workspace_id'] }),
      ),
    ),
  postOauthLoginCallbackClientName: oc
    .route({
      method: 'POST',
      path: '/oauth/login_callback/{client_name}',
      tags: ['user'],
      summary: 'login with oauth authorization flow',
      successDescription:
        'Successfully authenticated. The session ID is returned in a cookie named `token` and as plaintext response. Preferred method of authorization is through the bearer token. The cookie is only for browser convenience.\n',
    })
    .input(
      v.object({
        client_name: v.string(),
        code: v.optional(v.string()),
        state: v.optional(v.string()),
      }),
    ),
  postWWorkspaceOauthConnectSlackCallback: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/oauth/connect_slack_callback',
      tags: ['oauth'],
      summary: 'connect slack callback',
      successDescription: 'slack token',
    })
    .input(v.object({ workspace: v.string(), code: v.string(), state: v.string() })),
  postOauthConnectSlackCallback: oc
    .route({
      method: 'POST',
      path: '/oauth/connect_slack_callback',
      tags: ['oauth'],
      summary: 'connect slack callback instance',
      successDescription: 'success message',
    })
    .input(v.object({ code: v.string(), state: v.string() })),
  postOauthConnectSlackInstance: oc
    .route({
      method: 'POST',
      path: '/oauth/connect_slack_instance',
      tags: ['oauth'],
      summary: 'connect slack instance (non-interactive; pre-minted bot token)',
      successDescription: 'status',
    })
    .input(
      v.object({
        bot_token: v.pipe(
          v.string(),
          v.description('xoxb-... bot token obtained at api.slack.com/apps'),
        ),
        team_id: v.string(),
        team_name: v.string(),
      }),
    ),
  postOauthConnectCallbackClientName: oc
    .route({
      method: 'POST',
      path: '/oauth/connect_callback/{client_name}',
      tags: ['oauth'],
      summary: 'connect callback',
      successDescription: 'oauth token',
    })
    .input(
      v.object({
        client_name: v.string(),
        code: v.string(),
        state: v.string(),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
            ),
          ),
        ),
      }),
    )
    .output(TokenResponseSchema),
  postWWorkspaceOauthCreateAccount: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/oauth/create_account',
      tags: ['oauth'],
      summary: 'create OAuth account',
      successDescription: 'account set',
    })
    .input(
      v.object({
        workspace: v.string(),
        refresh_token: v.pipe(
          v.string(),
          v.description(
            'OAuth refresh token. For authorization_code flow, this contains the actual refresh token. For client_credentials flow, this must be set to an empty string.',
          ),
        ),
        expires_in: v.pipe(v.number(), v.integer()),
        client: v.string(),
        grant_type: v.optional(v.optional(v.string(), 'authorization_code')),
        cc_client_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth client ID for resource-level credentials (client_credentials flow only)',
            ),
          ),
        ),
        cc_client_secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OAuth client secret for resource-level credentials (client_credentials flow only)',
            ),
          ),
        ),
        cc_instance: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side (client_credentials flow only). The token URL is never caller-supplied.',
            ),
          ),
        ),
        cc_token_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Bring-your-own token endpoint override (client_credentials flow only). Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; ignored/rejected on the shared-instance path.',
            ),
          ),
        ),
        mcp_server_url: v.optional(
          v.pipe(v.string(), v.description('MCP server URL for MCP OAuth token refresh')),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'OAuth scopes to use for token refresh. Overrides instance-level scopes.',
            ),
          ),
        ),
        variable: v.optional(CreateVariableSchema),
        is_workspace_integration: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Issued by the workspace's own OAuth app, with `client` naming its service (google, github, nextcloud).",
            ),
          ),
        ),
        replace: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Reconnect: swap the token and account of the existing variable at variable.path in place, keeping its sharing and description.',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceOauthConnectClientCredentialsClient: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/oauth/connect_client_credentials/{client}',
      tags: ['oauth'],
      summary: 'connect OAuth using client credentials',
      successDescription: 'OAuth token response',
    })
    .input(
      v.object({
        workspace: v.string(),
        client: v.string(),
        scopes: v.optional(v.array(v.string())),
        cc_client_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "OAuth client ID. Omit to use the credentials configured on the provider's instance OAuth entry.",
            ),
          ),
        ),
        cc_client_secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "OAuth client secret. Omit to use the credentials configured on the provider's instance OAuth entry.",
            ),
          ),
        ),
        cc_instance: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side. The token URL is never caller-supplied.',
            ),
          ),
        ),
        cc_token_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Bring-your-own token endpoint override. Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; rejected on the shared-instance path.',
            ),
          ),
        ),
      }),
    )
    .output(TokenResponseSchema),
  postWWorkspaceOauthRefreshTokenId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/oauth/refresh_token/{id}',
      tags: ['oauth'],
      summary: 'refresh token',
      successDescription: 'token refreshed',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        path: v.string(),
      }),
    ),
  postWWorkspaceOauthDisconnectId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/oauth/disconnect/{id}',
      tags: ['oauth'],
      summary: 'disconnect account',
      successDescription: 'disconnected client',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  postWWorkspaceOauthDisconnectSlack: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/oauth/disconnect_slack',
      tags: ['oauth'],
      summary: 'disconnect slack',
      successDescription: 'disconnected slack',
    })
    .input(v.object({ workspace: v.string() })),
  postWWorkspaceOauthDisconnectTeams: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/oauth/disconnect_teams',
      tags: ['oauth'],
      summary: 'disconnect teams',
      successDescription: 'disconnected teams',
    })
    .input(v.object({ workspace: v.string() })),
  getOauthListLogins: oc
    .route({
      method: 'GET',
      path: '/oauth/list_logins',
      tags: ['oauth'],
      summary: 'list oauth logins',
      successDescription: 'list of oauth and saml login clients',
    })
    .output(
      v.object({
        oauth: v.array(v.object({ type: v.string(), display_name: v.optional(v.string()) })),
        saml: v.optional(v.string()),
        auto_login: v.optional(
          v.pipe(
            v.string(),
            v.description('provider type to auto-redirect to on login (oauth key or "saml")'),
          ),
        ),
      }),
    ),
  getOauthListConnects: oc
    .route({
      method: 'GET',
      path: '/oauth/list_connects',
      tags: ['oauth'],
      summary: 'list oauth connects',
      successDescription: 'list of oauth connects clients',
    })
    .output(
      v.array(
        v.object({
          name: v.string(),
          supports_client_credentials: v.boolean(),
          supports_authorization_code: v.pipe(
            v.boolean(),
            v.description(
              'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
            ),
          ),
          has_shared_credentials: v.pipe(
            v.boolean(),
            v.description(
              'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
            ),
          ),
          shares_client_credentials: v.pipe(
            v.boolean(),
            v.description(
              "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
            ),
          ),
        }),
      ),
    ),
  getOauthGetConnectClient: oc
    .route({
      method: 'GET',
      path: '/oauth/get_connect/{client}',
      tags: ['oauth'],
      summary: 'get oauth connect',
      successDescription: 'get',
    })
    .input(v.object({ client: v.string() }))
    .output(
      v.partial(
        v.object({
          extra_params: v.object({}),
          scopes: v.array(v.string()),
          grant_types: v.array(v.string()),
          client_credentials_configured: v.pipe(
            v.boolean(),
            v.description(
              'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
            ),
          ),
        }),
      ),
    ),
  postOauthTestClientCredentials: oc
    .route({
      method: 'POST',
      path: '/oauth/test_client_credentials',
      tags: ['oauth'],
      summary: "test an instance OAuth entry's client credentials",
      description:
        'Runs the client-credentials token exchange with an instance OAuth entry, saved or not. Superadmin only.',
      successDescription: 'the exchange returned a token',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('client name, the key of the entry in the instance OAuth setting'),
        ),
        entry: v.pipe(
          v.object({}),
          v.description('the entry as stored in the instance OAuth setting'),
        ),
      }),
    ),
  postTeamsActivities: oc
    .route({
      method: 'POST',
      path: '/teams/activities',
      tags: ['teams'],
      summary: 'send update to Microsoft Teams activity',
      description: 'Respond to a Microsoft Teams activity after a workspace command is run',
      successDescription: 'Activity processed successfully',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('The ID of the Teams conversation/activity'),
        ),
        success: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Used for styling the card conditionally'),
        ),
        text: v.pipe(v.string(), v.description('The message text to be sent in the Teams card')),
        card_block: v.optional(
          v.pipe(v.object({}), v.description('The card block to be sent in the Teams card')),
        ),
      }),
    ),
  postWWorkspaceResourcesCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/resources/create',
      tags: ['resource'],
      summary: 'create resource',
      successStatus: 201,
      successDescription: 'resource created',
    })
    .input(
      v.object({
        workspace: v.string(),
        update_if_exists: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        skip_ci_tests: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path: v.pipe(v.string(), v.description('The path to the resource')),
        value: v.any(),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the resource')),
        ),
        resource_type: v.pipe(
          v.string(),
          v.description('The resource_type associated with the resource'),
        ),
        labels: v.optional(v.array(v.string())),
        ws_specific: v.optional(v.boolean()),
        preserve_on_behalf_of: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
            ),
          ),
        ),
      }),
    ),
  deleteWWorkspaceResourcesDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/resources/delete/{path}',
      tags: ['resource'],
      summary: 'delete resource',
      successDescription: 'resource deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  deleteWWorkspaceResourcesDeleteBulk: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/resources/delete_bulk',
      tags: ['resource'],
      summary: 'delete resources in bulk',
      successDescription: 'deleted paths',
    })
    .input(v.object({ workspace: v.string(), paths: v.array(v.string()) }))
    .output(v.array(v.string())),
  postWWorkspaceResourcesUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/resources/update/{path}',
      tags: ['resource'],
      summary: 'update resource',
      successDescription: 'resource updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        skip_ci_tests: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The new description of the resource')),
        ),
        value: v.optional(v.any()),
        resource_type: v.optional(
          v.pipe(
            v.string(),
            v.description('The new resource_type to be associated with the resource'),
          ),
        ),
        labels: v.optional(v.array(v.string())),
        ws_specific: v.optional(v.boolean()),
        preserve_on_behalf_of: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceResourcesUpdateValuePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/resources/update_value/{path}',
      tags: ['resource'],
      summary: 'update resource value',
      successDescription: 'resource value updated',
    })
    .input(v.object({ workspace: v.string(), path: v.string(), value: v.optional(v.any()) })),
  getWWorkspaceResourcesHistoryPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/history/p/{path}',
      tags: ['resource'],
      summary: 'get resource version history',
      successDescription: 'resource version history',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.object({ versions: v.array(ResourceVersionSchema), versioned: v.boolean() })),
  deleteWWorkspaceResourcesHistoryPPath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/resources/history/p/{path}',
      tags: ['resource'],
      summary: "clear a resource's past versions, keeping only the current value",
      successDescription: 'history cleared',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceResourcesHistoryVId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/history/v/{id}',
      tags: ['resource'],
      summary: 'get a single resource version, with its value',
      successDescription: 'resource version',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.intersect([
        ResourceVersionSchema,
        v.object({ value: v.optional(v.any()), missing_references: v.array(v.string()) }),
      ]),
    ),
  postWWorkspaceResourcesHistoryRestoreVId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/resources/history/restore/v/{id}',
      tags: ['resource'],
      summary: 'restore a resource to a previous version',
      successDescription: 'resource restored',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getWWorkspaceResourcesGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/get/{path}',
      tags: ['resource'],
      summary: 'get resource',
      successDescription: 'resource',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([ListableResourceSchema, UserDraftOverlaySchema])),
  getWWorkspaceResourcesGetValueInterpolatedPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/get_value_interpolated/{path}',
      tags: ['resource'],
      summary: 'get resource interpolated (variables and resources are fully unrolled)',
      successDescription: 'resource value',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        allow_cache: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.any()),
  getWWorkspaceResourcesGetValuePath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/get_value/{path}',
      tags: ['resource'],
      summary: 'get resource value',
      successDescription: 'resource value',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.any()),
  getWWorkspaceResourcesGitCommitHashPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/git_commit_hash/{path}',
      tags: ['resource'],
      summary: 'get git repository latest commit hash',
      successDescription: 'git commit hash',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        git_ssh_identity: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        commit_hash: v.pipe(v.string(), v.description('Latest commit hash from git ls-remote')),
      }),
    ),
  getWWorkspaceResourcesExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/exists/{path}',
      tags: ['resource'],
      summary: 'does resource exists',
      successDescription: 'does resource exists',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  getWWorkspaceResourcesList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/list',
      tags: ['resource'],
      summary: 'list resources',
      successDescription: 'resource list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        resource_type: v.optional(v.string()),
        resource_type_exclude: v.optional(v.string()),
        path_start: v.optional(v.string()),
        path: v.optional(v.string()),
        description: v.optional(v.string()),
        value: v.optional(v.string()),
        broad_filter: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        starred_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(ListableResourceSchema)),
  getWWorkspaceResourcesListSearch: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/list_search',
      tags: ['resource'],
      summary: 'list resources for search',
      successDescription: 'resource list',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.array(
        v.object({
          path: v.string(),
          value: v.pipe(
            v.string(),
            v.description(
              'pretty-printed JSON rendering of the resource value, capped at 4000 characters — a search preview, not the value itself (use get_value for that)',
            ),
          ),
          truncated: v.pipe(v.boolean(), v.description('whether value was cut short by that cap')),
        }),
      ),
    ),
  postWWorkspaceResourcesMcpToolsPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/resources/mcp_tools/{path}',
      tags: ['resource'],
      summary: 'get MCP tools from resource',
      successDescription: 'list of MCP tools',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(
      v.array(
        v.object({
          name: v.string(),
          description: v.optional(v.string()),
          inputSchema: v.object({}),
          annotations: v.optional(
            v.partial(
              v.object({
                title: v.string(),
                readOnlyHint: v.boolean(),
                destructiveHint: v.boolean(),
                idempotentHint: v.boolean(),
                openWorldHint: v.boolean(),
              }),
            ),
          ),
        }),
      ),
    ),
  postWWorkspaceResourcesMcpCallToolPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/resources/mcp_call_tool/{path}',
      tags: ['resource'],
      summary: 'call a tool on the MCP server described by the resource',
      successDescription:
        'the MCP tool result, forwarded verbatim. A tool that ran but failed\nreturns 200 with isError true.\n',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        tool: v.string(),
        arguments: v.optional(v.object({})),
        read_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "set when the caller ran the tool without asking the user to\nconfirm it; the call is refused unless the server's live\nlisting marks the tool read-only\n",
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          content: v.array(v.object({})),
          structuredContent: v.object({}),
          isError: v.boolean(),
        }),
      ),
    ),
  getWWorkspaceResourcesListNamesName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/list_names/{name}',
      tags: ['resource'],
      summary: 'list resource names',
      successDescription: 'resource list names',
    })
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .output(v.array(v.object({ name: v.string(), path: v.string() }))),
  postWWorkspaceResourcesTypeCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/resources/type/create',
      tags: ['resource'],
      summary: 'create resource_type',
      successStatus: 201,
      successDescription: 'resource_type created',
    })
    .input(
      v.object({
        workspace: v.string(),
        workspace_id: v.optional(v.string()),
        name: v.string(),
        schema: v.optional(v.any()),
        description: v.optional(v.string()),
        created_by: v.optional(v.string()),
        edited_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        format_extension: v.optional(v.string()),
        is_fileset: v.optional(v.boolean()),
        display_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name the product goes by, e.g. "Google Sheets" for gsheets. Absent where nobody named the type.',
            ),
          ),
        ),
      }),
    ),
  getWWorkspaceResourcesFileResourceTypeToFileExtMap: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/file_resource_type_to_file_ext_map',
      tags: ['resource'],
      summary: 'get map from resource type to format extension',
      successDescription: 'map from resource type to file resource info',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.record(
        v.string(),
        v.partial(v.object({ format_extension: v.nullable(v.string()), is_fileset: v.boolean() })),
      ),
    ),
  deleteWWorkspaceResourcesTypeDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/resources/type/delete/{path}',
      tags: ['resource'],
      summary: 'delete resource_type',
      successDescription: 'resource_type deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  postWWorkspaceResourcesTypeUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/resources/type/update/{path}',
      tags: ['resource'],
      summary: 'update resource_type',
      successDescription: 'resource_type updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        schema: v.optional(v.any()),
        description: v.optional(v.string()),
        is_fileset: v.optional(v.boolean()),
        format_extension: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'File extension for a type whose value is one file rather than a set of fields. Omit to leave it unchanged; send null to clear it.',
            ),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The name the product goes by. Omit to leave it unchanged; send null to clear it.',
            ),
          ),
        ),
      }),
    ),
  getWWorkspaceResourcesTypeGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/type/get/{path}',
      tags: ['resource'],
      summary: 'get resource_type',
      successDescription: 'resource_type deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(ResourceTypeSchema),
  getWWorkspaceResourcesTypeExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/type/exists/{path}',
      tags: ['resource'],
      summary: 'does resource_type exists',
      successDescription: 'does resource_type exist',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  getWWorkspaceResourcesTypeList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/type/list',
      tags: ['resource'],
      summary: 'list resource_types',
      successDescription: 'resource_type list',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(ResourceTypeSchema)),
  getWWorkspaceResourcesTypeListnames: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/type/listnames',
      tags: ['resource'],
      summary: 'list resource_types names',
      successDescription: 'resource_type list',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.string())),
  getWWorkspaceResourcesTypeResourceCounts: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/type/resource_counts',
      tags: ['resource'],
      summary: "count the workspace's resources per resource type",
      successDescription: 'resource count per resource_type',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.array(v.object({ resource_type: v.string(), count: v.pipe(v.number(), v.integer()) })),
    ),
  getWWorkspaceResourcesTypeHubInfo: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/type/hub/info',
      tags: ['resource'],
      summary: 'list what the hub knows about its resource types',
      successDescription:
        'each hub resource type with its integration and pick count, empty if the hub answers neither read',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.array(
        v.object({
          name: v.string(),
          app: v.pipe(
            v.string(),
            v.description(
              'the integration the resource type belongs to, which is not always its own name',
            ),
          ),
          picks: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
  postWWorkspaceResourcesTypeHubPickName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/resources/type/hub/pick/{name}',
      tags: ['resource'],
      summary: 'record a hub resource type pick',
      successDescription: 'whether the hub recorded the pick',
    })
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .output(v.object({ success: v.boolean() })),
  getWWorkspaceNpmProxyConfig: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/npm_proxy/config',
      tags: ['npm_proxy'],
      summary: 'get npm proxy configuration',
      successDescription: 'npm proxy configuration',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.object({ registry_configured: v.boolean() })),
  getWWorkspaceNpmProxyMetadataPackage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/npm_proxy/metadata/{package}',
      tags: ['npm_proxy'],
      summary: 'get npm package metadata from private registry',
      successDescription: 'package metadata',
    })
    .input(v.object({ workspace: v.string(), package: v.string() }))
    .output(
      v.partial(
        v.object({ tags: v.record(v.string(), v.string()), versions: v.array(v.string()) }),
      ),
    ),
  getWWorkspaceNpmProxyResolvePackage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/npm_proxy/resolve/{package}',
      tags: ['npm_proxy'],
      summary: 'resolve npm package version from private registry',
      successDescription: 'resolved version',
    })
    .input(v.object({ workspace: v.string(), package: v.string(), tag: v.optional(v.string()) }))
    .output(v.partial(v.object({ version: v.nullable(v.string()) }))),
  getWWorkspaceNpmProxyFiletreePackageVersion: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/npm_proxy/filetree/{package}/{version}',
      tags: ['npm_proxy'],
      summary: 'get npm package file tree from private registry',
      successDescription: 'package file tree',
    })
    .input(v.object({ workspace: v.string(), package: v.string(), version: v.string() }))
    .output(
      v.partial(
        v.object({
          default: v.string(),
          files: v.array(v.partial(v.object({ name: v.string() }))),
        }),
      ),
    ),
  getWWorkspaceNpmProxyFilePackageVersionFilepath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/npm_proxy/file/{package}/{version}/{filepath}',
      tags: ['npm_proxy'],
      summary: 'get specific file from npm package in private registry',
      successDescription: 'file content',
    })
    .input(
      v.object({
        workspace: v.string(),
        package: v.string(),
        version: v.string(),
        filepath: v.string(),
      }),
    ),
  getWWorkspaceNpmProxyTarballPackageVersion: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/npm_proxy/tarball/{package}/{version}',
      tags: ['npm_proxy'],
      summary: 'get npm package tarball from private registry',
      successDescription: 'package tarball',
    })
    .input(v.object({ workspace: v.string(), package: v.string(), version: v.string() })),
  getWWorkspaceEmbeddingsQueryResourceTypes: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/embeddings/query_resource_types',
      tags: ['resource'],
      summary: 'query resource types by similarity',
      successDescription: 'resource type details',
    })
    .input(
      v.object({
        workspace: v.string(),
        text: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(
      v.array(v.object({ name: v.string(), score: v.number(), schema: v.optional(v.any()) })),
    ),
  getIntegrationsHubList: oc
    .route({
      method: 'GET',
      path: '/integrations/hub/list',
      tags: ['integration'],
      summary: 'list hub integrations',
      successDescription: 'integrations details',
    })
    .input(v.object({ kind: v.optional(v.string()) }))
    .output(
      v.array(
        v.object({
          name: v.string(),
          documented: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'whether the integration carries provider knowledge checked against the live API, on top of the resource type and example scripts /integrations/hub/{app}/meta returns for any integration. Absent on a hub predating the flag.',
              ),
            ),
          ),
          picks: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'how often the integration has been picked, absent on a hub that does not count picks',
              ),
            ),
          ),
          display_name: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'the label the hub curates for the integration, null or absent where it names none',
              ),
            ),
          ),
        }),
      ),
    ),
  getIntegrationsHubAppMeta: oc
    .route({
      method: 'GET',
      path: '/integrations/hub/{app}/meta',
      tags: ['integration'],
      summary: 'get hub integration metadata',
      successDescription: 'integration metadata',
    })
    .input(v.object({ app: v.string() }))
    .output(
      v.object({
        app: v.string(),
        display_name: v.string(),
        description: v.optional(v.nullable(v.string())),
        docs_url: v.optional(v.nullable(v.string())),
        curated: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'whether the script set was pruned to idiomatic actions rather than generated one per endpoint; null when nobody has assessed it, which is distinct from a stated false',
            ),
          ),
        ),
        metadata_source: v.optional(
          v.pipe(
            v.picklist(['curated', 'derived']),
            v.description(
              'whether the provider knowledge was authored (curated) or inferred from the shipped scripts (derived)',
            ),
          ),
        ),
        meta: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              "the integration's authored meta.json verbatim; the content repo owns its schema, so it is passed through unvalidated",
            ),
          ),
        ),
        meta_updated_at: v.optional(v.nullable(v.string())),
        derived: v.optional(
          v.pipe(
            v.object({
              api_hosts: v.array(v.object({ host: v.string(), count: v.number() })),
              style: v.picklist(['fetch', 'sdk', 'mixed', 'unknown']),
              languages: v.record(v.string(), v.number()),
              script_counts: v.object({
                total: v.number(),
                by_kind: v.record(v.string(), v.number()),
              }),
              top_scripts: v.array(
                v.object({
                  path: v.string(),
                  ask_id: v.optional(v.number()),
                  version_id: v.optional(v.number()),
                  summary: v.string(),
                  description: v.optional(v.nullable(v.string())),
                  kind: v.string(),
                  language: v.optional(v.nullable(v.string())),
                  views: v.optional(v.number()),
                  votes: v.optional(v.number()),
                }),
              ),
            }),
            v.description("facts computed from the integration's shipped scripts"),
          ),
        ),
        resource_types: v.optional(
          v.array(
            v.object({
              id: v.optional(v.number()),
              name: v.string(),
              description: v.optional(v.nullable(v.string())),
              schema: v.pipe(
                v.any(),
                v.description(
                  "the resource type's JSON schema; the hub stores it as text and returns it as a JSON string, so a client must be ready for either that or an object",
                ),
              ),
            }),
          ),
        ),
      }),
    ),
  getFlowsHubList: oc
    .route({
      method: 'GET',
      path: '/flows/hub/list',
      tags: ['flow'],
      summary: 'list all hub flows',
      successDescription: 'hub flows list',
    })
    .output(
      v.partial(
        v.object({
          flows: v.array(
            v.object({
              id: v.number(),
              flow_id: v.number(),
              summary: v.string(),
              apps: v.array(v.string()),
              approved: v.boolean(),
              votes: v.number(),
            }),
          ),
        }),
      ),
    ),
  getFlowsHubGetId: oc
    .route({
      method: 'GET',
      path: '/flows/hub/get/{id}',
      tags: ['flow'],
      summary: 'get hub flow by id',
      successDescription: 'flow',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ flow: OpenFlowSchema }))),
  getAppsHubList: oc
    .route({
      method: 'GET',
      path: '/apps/hub/list',
      tags: ['app'],
      summary: 'list all hub apps',
      successDescription: 'hub apps list',
    })
    .output(
      v.partial(
        v.object({
          apps: v.array(
            v.object({
              id: v.number(),
              app_id: v.number(),
              summary: v.string(),
              apps: v.array(v.string()),
              approved: v.boolean(),
              votes: v.number(),
            }),
          ),
        }),
      ),
    ),
  getAppsHubGetId: oc
    .route({
      method: 'GET',
      path: '/apps/hub/get/{id}',
      tags: ['app'],
      summary: 'get hub app by id',
      successDescription: 'app',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.object({ app: v.object({ summary: v.string(), value: v.any() }) })),
  getAppsHubGetRawId: oc
    .route({
      method: 'GET',
      path: '/apps/hub/get_raw/{id}',
      tags: ['app'],
      summary: 'get hub raw app by id',
      successDescription: 'raw app',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.object({ app: v.object({ summary: v.string(), value: v.any() }) })),
  getAppsUGuestEntryByCustomPathCustomPath: oc
    .route({
      method: 'GET',
      path: '/apps_u/guest_entry_by_custom_path/{custom_path}',
      tags: ['app'],
      summary: 'whether the app behind a custom path admits guests',
      description:
        "The custom-path counterpart of `getGuestEntry`. Unauthenticated; 404 unless the app's execution mode is `guest`, and never on a deployment where guests are unavailable (the shared cloud). Returns the workspace too, since a custom URL may not carry it.",
      successDescription: 'the app is open to guests',
    })
    .input(v.object({ custom_path: v.string() }))
    .output(GuestEntrySchema),
  getAppsUPublicAppByCustomPathCustomPath: oc
    .route({
      method: 'GET',
      path: '/apps_u/public_app_by_custom_path/{custom_path}',
      tags: ['app'],
      summary: 'get public app by custom path',
      successDescription: 'app details',
    })
    .input(v.object({ custom_path: v.string() }))
    .output(
      v.intersect([AppWithLastVersionSchema, v.partial(v.object({ workspace_id: v.string() }))]),
    ),
  getAppsUEmbedTokenByCustomPathCustomPath: oc
    .route({
      method: 'GET',
      path: '/apps_u/embed_token_by_custom_path/{custom_path}',
      tags: ['app'],
      summary: 'get app embed token by custom path',
      successDescription: 'embed token',
    })
    .input(
      v.object({
        custom_path: v.string(),
        sdk_consent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(EmbedTokenResponseSchema),
  getScriptsHubGetPath: oc
    .route({
      method: 'GET',
      path: '/scripts/hub/get/{path}',
      tags: ['script'],
      summary: 'get hub script content by path',
      successDescription: 'script details',
    })
    .input(v.object({ path: v.string() })),
  getScriptsHubGetFullPath: oc
    .route({
      method: 'GET',
      path: '/scripts/hub/get_full/{path}',
      tags: ['script'],
      summary: 'get full hub script by path',
      successDescription: 'script details',
    })
    .input(v.object({ path: v.string() }))
    .output(
      v.object({
        content: v.string(),
        lockfile: v.optional(v.string()),
        schema: v.optional(v.any()),
        language: v.string(),
        summary: v.optional(v.string()),
      }),
    ),
  getScriptsHubPickPath: oc
    .route({
      method: 'GET',
      path: '/scripts/hub/pick/{path}',
      tags: ['script'],
      summary: 'record hub script pick',
      successDescription: 'script pick recorded',
    })
    .input(v.object({ path: v.string() }))
    .output(v.object({ success: v.boolean() })),
  getScriptsHubTop: oc
    .route({
      method: 'GET',
      path: '/scripts/hub/top',
      tags: ['script'],
      summary: 'get top hub scripts',
      successDescription: 'hub scripts list',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        app: v.optional(v.string()),
        kind: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          asks: v.array(
            v.object({
              id: v.number(),
              ask_id: v.number(),
              summary: v.string(),
              description: v.optional(v.nullable(v.string())),
              app: v.string(),
              version_id: v.number(),
              kind: HubScriptKindSchema,
              votes: v.number(),
              views: v.number(),
            }),
          ),
        }),
      ),
    ),
  getEmbeddingsQueryHubScripts: oc
    .route({
      method: 'GET',
      path: '/embeddings/query_hub_scripts',
      tags: ['script'],
      summary: 'query hub scripts by similarity',
      successDescription: 'script details',
    })
    .input(
      v.object({
        text: v.string(),
        kind: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        app: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.object({
          ask_id: v.number(),
          id: v.number(),
          version_id: v.number(),
          summary: v.string(),
          description: v.optional(v.string()),
          app: v.string(),
          kind: HubScriptKindSchema,
          score: v.number(),
        }),
      ),
    ),
  getWWorkspaceScriptsListSearch: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/list_search',
      tags: ['script'],
      summary: 'list scripts for search',
      successDescription: 'script list',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.object({ path: v.string(), content: v.string() }))),
  getWWorkspaceScriptsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/list',
      tags: ['script'],
      summary: 'list all scripts',
      successDescription: 'All scripts',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        order_desc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        created_by: v.optional(v.string()),
        path_start: v.optional(v.string()),
        path_exact: v.optional(v.string()),
        first_parent_hash: v.optional(v.string()),
        last_parent_hash: v.optional(v.string()),
        parent_hash: v.optional(v.string()),
        show_archived: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_without_main: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_template: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        kinds: v.optional(v.string()),
        starred_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        with_deployment_msg: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        languages: v.optional(v.string()),
        without_description: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dedicated_worker: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        label: v.optional(v.string()),
      }),
    )
    .output(v.array(ListableScriptSchema)),
  getWWorkspaceScriptsListPaths: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/list_paths',
      tags: ['script'],
      summary: 'list all scripts paths',
      successDescription: 'list of script paths',
    })
    .input(v.object({ workspace: v.string() })),
  getWWorkspaceDraftsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/drafts/list',
      tags: ['draft'],
      summary: 'list every draft the current user has in this workspace, across all kinds',
      successDescription: "the user's drafts",
    })
    .input(
      v.object({
        workspace: v.string(),
        all_users: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        compare_to_workspace: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.object({
          kind: UserDraftItemKindSchema,
          path: v.string(),
          summary: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "Best-effort, read from the draft JSON's `summary` field when the editor shape carries one, or its `description` for an agent's draft.",
              ),
            ),
          ),
          draft_path: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "User-typed friendly path from the draft JSON's `draft_path`, when set and different from the storage path (e.g. a never-deployed item parked at `u/{user}/draft_{uuid}`).",
              ),
            ),
          ),
          resource_type: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "A `resource` draft's type, the deployed row's when there is one, else the one the draft names. `ai_agent` marks an agent's draft.",
              ),
            ),
          ),
          draft_only: v.pipe(
            v.boolean(),
            v.description(
              'No deployed counterpart exists at this path — the draft is the whole item.',
            ),
          ),
          legacy_draft: v.pipe(
            v.boolean(),
            v.description(
              'The listed draft is a legacy workspace-level row (email NULL) predating the per-user drafts migration. Only true when no per-user draft exists at this path.',
            ),
          ),
          created_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          can_write: v.pipe(
            v.boolean(),
            v.description(
              'Whether the current user may deploy/discard this draft (same check the deploy/discard endpoints enforce).',
            ),
          ),
          mine: v.pipe(
            v.boolean(),
            v.description(
              "The row belongs to the current user (own draft or the legacy no-owner row) and is therefore actionable. Always true in the default listing; with `all_users=true`, other users' rows are false (view-only).",
            ),
          ),
          unchanged_from_parent: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "Only present when `compare_to_workspace` was passed. True when this draft is identical to the parent's draft at the same path/kind/owner (cloned in on fork and never edited here).",
              ),
            ),
          ),
          draft_users: v.optional(
            v.pipe(
              v.array(v.partial(v.object({ username: v.nullable(v.string()) }))),
              v.description(
                "Draft authors at this (path, kind) — the legacy NULL-email row surfaced as a null username.\nPopulated only for the shared full-page-editor kinds (script/flow/app/raw_app); omitted for\ndrawer kinds, which keep their drafts private. Feeds the Draft badge's owner-avatar circles.\n",
              ),
            ),
          ),
        }),
      ),
    ),
  getWWorkspaceDraftsGetKindPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/drafts/get/{kind}/{path}',
      tags: ['draft'],
      summary:
        "fetch a single draft's content by workspace username (or the legacy workspace-level row)",
      successDescription: 'draft content',
    })
    .input(
      v.object({
        workspace: v.string(),
        kind: UserDraftItemKindSchema,
        path: v.string(),
        username: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        value: v.any(),
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  getWWorkspaceDraftsGetOwnKindPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/drafts/get_own/{kind}/{path}',
      tags: ['draft'],
      summary: "fetch the current user's own draft content at a path (any kind)",
      successDescription: "the user's draft content, or null when none exists",
    })
    .input(v.object({ workspace: v.string(), kind: UserDraftItemKindSchema, path: v.string() }))
    .output(
      v.nullable(
        v.object({
          value: v.any(),
          created_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
  postWWorkspaceDraftsUpdateKindPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/drafts/update/{kind}/{path}',
      tags: ['draft'],
      summary: "upsert (or clear) the current user's draft at a path",
      successDescription: 'save result',
    })
    .input(
      v.object({
        workspace: v.string(),
        kind: UserDraftItemKindSchema,
        path: v.string(),
        value: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Draft content to save. `null` (or omitted) signals a delete — the row is removed under the same conflict rules.',
            ),
          ),
        ),
        last_sync: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Server timestamp of the client's last known sync for this draft. Omit on first save.",
            ),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Skip the conflict check and overwrite the server copy.'),
          ),
        ),
        legacy: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Delete-only. Target the legacy workspace-level row (email NULL) instead of the current user's row. Used to discard a legacy draft from the review page.",
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Upsert-only override for the stored creation timestamp. Normal saves omit it (stamped server-side); the localStorage→DB migration passes the draft's original write time so migrated drafts keep their age.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        status: v.picklist(['saved', 'conflict']),
        current_timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '`saved` only, upsert or delete: where the write landed. Differs from the URL path when the item had moved away from it; the editor follows it there. Absent when a delete found nothing to remove and the caller cannot read the path it moved to.',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceDraftsDeleteForUserKindPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/drafts/delete_for_user/{kind}/{path}',
      tags: ['draft'],
      summary: "delete another user's draft, or every draft at a path (admin only)",
      description:
        "Delete the draft a given user holds at a path, or, without `username`, every draft at that path (the legacy ownerless one and the caller's own included). Workspace admins / superadmins only, and only for script, flow, app and raw_app drafts. Unlike a discard of one's own draft through `drafts/update`, this returns 404 when nothing was deleted.",
      successDescription: 'draft(s) deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        kind: UserDraftItemKindSchema,
        path: v.string(),
        username: v.optional(v.string()),
      }),
    ),
  postWWorkspaceDraftsMoveKindPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/drafts/move/{kind}/{path}',
      tags: ['draft'],
      summary: "move the current user's draft-only item to another path",
      description:
        "Relocates the authed user's own draft row, along with both path keys inside its value (the typed path and the mirror the editors keep beside it). Only for draft-only items — a deployed item must be moved through its own deploy endpoint, which carries every draft with it. Restricted to script, flow, app and raw_app; any other kind is rejected with 400, because only these keep their deploy target where this endpoint rewrites it.",
      successDescription: 'move result',
    })
    .input(
      v.object({
        workspace: v.string(),
        kind: v.picklist(['script', 'flow', 'app', 'raw_app']),
        path: v.string(),
        new_path: v.string(),
        summary: v.optional(v.pipe(v.string(), v.description("Also restate the draft's summary."))),
      }),
    ),
  postWWorkspaceDraftsTransfer: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/drafts/transfer',
      tags: ['draft'],
      summary:
        "copy the current user's drafts into another workspace of the family and/or remove them here",
      description:
        "In one transaction, copies the authed user's own drafts of `items` into `target_workspace` (another workspace of this one's family, with the same root through `parent_workspace_id`) and, with `remove_from_source`, deletes them here. Without `target_workspace` it only removes. If the user already has a draft of any item in the target, nothing is written and the items are returned in `conflicts`, unless `replace_existing` is set. A user who can only compose flows or apps in the target is held to the same rules as a direct draft save there.",
      successDescription: 'transfer result',
    })
    .input(
      v.object({
        workspace: v.string(),
        target_workspace: v.optional(v.string()),
        items: v.array(DraftItemRefSchema),
        remove_from_source: v.optional(v.boolean()),
        replace_existing: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Overwrite the user's own drafts of `items` already in the target instead of returning them as conflicts.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        copied: v.array(DraftItemRefSchema),
        removed: v.array(DraftItemRefSchema),
        conflicts: v.array(DraftItemRefSchema),
      }),
    ),
  postWWorkspaceDraftsMigrateLegacyKindPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/drafts/migrate_legacy/{kind}/{path}',
      tags: ['draft'],
      summary: 'resolve a legacy (workspace-level) draft (admin only)',
      description:
        'Delete a legacy draft (email NULL) or assign it to the authed admin as a per-user draft. Workspace admins / superadmins only.',
      successDescription: 'migration result',
    })
    .input(
      v.object({
        workspace: v.string(),
        kind: UserDraftItemKindSchema,
        path: v.string(),
        action: v.pipe(
          v.picklist(['delete', 'assign_to_self']),
          v.description('delete the legacy draft, or take ownership of it.'),
        ),
      }),
    ),
  postWWorkspaceScriptsCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/create',
      tags: ['script'],
      summary: 'create script',
      description:
        "Creates a new script at a path that does not already hold one.\nSupplying `parent_hash` instead deploys a new version of the script that hash names, and a `path` differing from that version's moves the script there. `POST /w/{workspace}/scripts/update/{path}` does the same, naming the superseded version in its URL.\n",
      successStatus: 201,
      successDescription: 'script created',
    })
    .input(
      v.object({
        workspace: v.string(),
        skip_ci_tests: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path: v.string(),
        parent_hash: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The hash of the version this one supersedes: deploying with it archives that version and chains the new one onto its history, and a `path` differing from the superseded version's moves the script there.",
            ),
          ),
        ),
        auto_parent: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, the backend resolves the parent to the current deployed head for this path within the transaction (ignoring parent_hash), instead of failing with a "lineage must be linear" error when the supplied parent_hash is stale.',
            ),
          ),
        ),
        summary: v.string(),
        description: v.optional(v.string()),
        content: v.string(),
        schema: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "JSON Schema of the arguments of `main`, which is what a run form and an MCP tool offer. Omitted (or `{}`), it is inferred from `content` for TypeScript, Python, Go, Bash, PowerShell, SQL, GraphQL and Ansible scripts. For other languages, or code that does not parse, a new script gets none. A new version of an existing script also keeps what the previous version's schema says about each argument, or that whole schema when nothing can be inferred. A dbt script always takes its schema from its descriptor, whatever is sent.",
            ),
          ),
        ),
        is_template: v.optional(v.boolean()),
        lock: v.optional(v.string()),
        language: ScriptLangSchema,
        kind: v.optional(
          v.picklist(['script', 'failure', 'trigger', 'command', 'approval', 'preprocessor']),
        ),
        tag: v.optional(v.string()),
        envs: v.optional(v.array(v.string())),
        concurrent_limit: v.optional(v.pipe(v.number(), v.integer())),
        concurrency_time_window_s: v.optional(v.pipe(v.number(), v.integer())),
        on_concurrency_limit: v.optional(
          v.pipe(
            v.picklist(['queue', 'fail']),
            v.description(
              'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
            ),
          ),
        ),
        cache_ttl: v.optional(v.number()),
        cache_ignore_s3_path: v.optional(v.boolean()),
        dedicated_worker: v.optional(v.boolean()),
        ws_error_handler_muted: v.optional(v.boolean()),
        priority: v.optional(v.pipe(v.number(), v.integer())),
        restart_unless_cancelled: v.optional(v.boolean()),
        timeout: v.optional(v.pipe(v.number(), v.integer())),
        delete_after_secs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "If set, delete the job's args, result and logs after this many seconds following job completion",
            ),
          ),
        ),
        deployment_message: v.optional(v.string()),
        concurrency_key: v.optional(v.string()),
        debounce_key: v.optional(v.string()),
        debounce_delay_s: v.optional(v.pipe(v.number(), v.integer())),
        debounce_args_to_accumulate: v.optional(v.array(v.string())),
        max_total_debouncing_time: v.optional(v.pipe(v.number(), v.integer())),
        max_total_debounces_amount: v.optional(v.pipe(v.number(), v.integer())),
        visible_to_runner_only: v.optional(v.boolean()),
        auto_kind: v.optional(v.string()),
        codebase: v.optional(v.string()),
        has_preprocessor: v.optional(v.boolean()),
        on_behalf_of_email: v.optional(v.string()),
        on_behalf_of: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
            ),
          ),
        ),
        preserve_on_behalf_of: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
            ),
          ),
        ),
        assets: v.optional(
          v.array(
            v.object({
              path: v.string(),
              kind: AssetKindSchema,
              access_type: v.optional(v.picklist(['r', 'w', 'rw'])),
              alt_access_type: v.optional(v.picklist(['r', 'w', 'rw'])),
            }),
          ),
        ),
        modules: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), ScriptModuleSchema)),
            v.description('Additional script modules keyed by relative file path'),
          ),
        ),
        labels: v.optional(v.array(v.string())),
        job_token_scopes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
            ),
          ),
        ),
        skip_draft_deletion: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true (set by the CLI / git sync), deploying this script does not delete an existing user draft at the same path.',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceScriptsUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/update/{path}',
      tags: ['script'],
      summary: 'update script',
      description:
        "Deploys a new version of the script at `path`, which must already hold one.\nThe body's `path` is the destination: the same path leaves the script where it\nis, a different one moves it there and archives the old path.\n",
      successStatus: 201,
      successDescription: 'new script version created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        skip_ci_tests: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parent_hash: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The hash of the version this one supersedes: deploying with it archives that version and chains the new one onto its history, and a `path` differing from the superseded version's moves the script there.",
            ),
          ),
        ),
        auto_parent: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, the backend resolves the parent to the current deployed head for this path within the transaction (ignoring parent_hash), instead of failing with a "lineage must be linear" error when the supplied parent_hash is stale.',
            ),
          ),
        ),
        summary: v.string(),
        description: v.optional(v.string()),
        content: v.string(),
        schema: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "JSON Schema of the arguments of `main`, which is what a run form and an MCP tool offer. Omitted (or `{}`), it is inferred from `content` for TypeScript, Python, Go, Bash, PowerShell, SQL, GraphQL and Ansible scripts. For other languages, or code that does not parse, a new script gets none. A new version of an existing script also keeps what the previous version's schema says about each argument, or that whole schema when nothing can be inferred. A dbt script always takes its schema from its descriptor, whatever is sent.",
            ),
          ),
        ),
        is_template: v.optional(v.boolean()),
        lock: v.optional(v.string()),
        language: ScriptLangSchema,
        kind: v.optional(
          v.picklist(['script', 'failure', 'trigger', 'command', 'approval', 'preprocessor']),
        ),
        tag: v.optional(v.string()),
        envs: v.optional(v.array(v.string())),
        concurrent_limit: v.optional(v.pipe(v.number(), v.integer())),
        concurrency_time_window_s: v.optional(v.pipe(v.number(), v.integer())),
        on_concurrency_limit: v.optional(
          v.pipe(
            v.picklist(['queue', 'fail']),
            v.description(
              'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
            ),
          ),
        ),
        cache_ttl: v.optional(v.number()),
        cache_ignore_s3_path: v.optional(v.boolean()),
        dedicated_worker: v.optional(v.boolean()),
        ws_error_handler_muted: v.optional(v.boolean()),
        priority: v.optional(v.pipe(v.number(), v.integer())),
        restart_unless_cancelled: v.optional(v.boolean()),
        timeout: v.optional(v.pipe(v.number(), v.integer())),
        delete_after_secs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "If set, delete the job's args, result and logs after this many seconds following job completion",
            ),
          ),
        ),
        deployment_message: v.optional(v.string()),
        concurrency_key: v.optional(v.string()),
        debounce_key: v.optional(v.string()),
        debounce_delay_s: v.optional(v.pipe(v.number(), v.integer())),
        debounce_args_to_accumulate: v.optional(v.array(v.string())),
        max_total_debouncing_time: v.optional(v.pipe(v.number(), v.integer())),
        max_total_debounces_amount: v.optional(v.pipe(v.number(), v.integer())),
        visible_to_runner_only: v.optional(v.boolean()),
        auto_kind: v.optional(v.string()),
        codebase: v.optional(v.string()),
        has_preprocessor: v.optional(v.boolean()),
        on_behalf_of_email: v.optional(v.string()),
        on_behalf_of: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
            ),
          ),
        ),
        preserve_on_behalf_of: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
            ),
          ),
        ),
        assets: v.optional(
          v.array(
            v.object({
              path: v.string(),
              kind: AssetKindSchema,
              access_type: v.optional(v.picklist(['r', 'w', 'rw'])),
              alt_access_type: v.optional(v.picklist(['r', 'w', 'rw'])),
            }),
          ),
        ),
        modules: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), ScriptModuleSchema)),
            v.description('Additional script modules keyed by relative file path'),
          ),
        ),
        labels: v.optional(v.array(v.string())),
        job_token_scopes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
            ),
          ),
        ),
        skip_draft_deletion: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true (set by the CLI / git sync), deploying this script does not delete an existing user draft at the same path.',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceScriptsToggleWorkspaceErrorHandlerPPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/toggle_workspace_error_handler/p/{path}',
      tags: ['script'],
      summary: 'Toggle ON and OFF the workspace error handler for a given script',
      successDescription: 'error handler toggled',
    })
    .input(v.object({ workspace: v.string(), path: v.string(), muted: v.optional(v.boolean()) })),
  getWorkersCustomTags: oc
    .route({
      method: 'GET',
      path: '/workers/custom_tags',
      tags: ['worker'],
      summary:
        'get all instance custom tags (tags are used to dispatch jobs to different worker groups)',
      successDescription: 'list of custom tags',
    })
    .input(
      v.object({
        show_workspace_restriction: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(v.string())),
  getWWorkspaceWorkersCustomTags: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workers/custom_tags',
      tags: ['worker'],
      summary: 'get custom tags available for this workspace',
      successDescription: 'list of custom tags for workspace',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.string())),
  getWorkersGetDefaultTags: oc
    .route({
      method: 'GET',
      path: '/workers/get_default_tags',
      tags: ['worker'],
      summary: 'get all instance default tags',
      successDescription: 'list of default tags',
    })
    .output(v.array(v.string())),
  getWorkersIsDefaultTagsPerWorkspace: oc
    .route({
      method: 'GET',
      path: '/workers/is_default_tags_per_workspace',
      tags: ['worker'],
      summary: 'is default tags per workspace',
      successDescription: 'is the default tags per workspace',
    })
    .output(v.boolean()),
  getWorkersDevWorkspaceIsolation: oc
    .route({
      method: 'GET',
      path: '/workers/dev_workspace_isolation',
      tags: ['worker'],
      summary: 'get whether the jobs of dev workspaces and forks run on their own worker groups',
      successDescription: 'dev workspace isolation',
    })
    .output(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description('whether new jobs of dev workspaces and forks are queued on suffixed tags'),
        ),
        suffix: v.pipe(
          v.string(),
          v.description(
            'the suffix of those tags, which worker groups serving dev workspaces listen with',
          ),
        ),
        skip_non_dev_forks: v.pipe(
          v.boolean(),
          v.description(
            "whether forks of a workspace that is not a dev workspace, nor under one, run on their parent's workers instead",
          ),
        ),
      }),
    ),
  postWWorkspaceWorkspaceDependenciesCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspace_dependencies/create',
      tags: ['workspace_dependencies'],
      summary: 'create workspace dependencies',
      successStatus: 201,
      successDescription: 'workspace dependencies created',
    })
    .input(
      v.object({
        workspace: v.string(),
        workspace_id: v.pipe(
          v.string(),
          v.description('must equal the workspace in the request path'),
        ),
        language: ScriptLangSchema,
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        content: v.string(),
      }),
    ),
  postWWorkspaceWorkspaceDependenciesArchiveLanguage: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspace_dependencies/archive/{language}',
      tags: ['workspace_dependencies'],
      summary: 'archive workspace dependencies (require admin)',
      successDescription: 'result',
    })
    .input(
      v.object({ workspace: v.string(), language: ScriptLangSchema, name: v.optional(v.string()) }),
    )
    .output(v.any()),
  postWWorkspaceWorkspaceDependenciesDeleteLanguage: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspace_dependencies/delete/{language}',
      tags: ['workspace_dependencies'],
      summary: 'delete workspace dependencies (require admin)',
      successDescription: 'result',
    })
    .input(
      v.object({ workspace: v.string(), language: ScriptLangSchema, name: v.optional(v.string()) }),
    )
    .output(v.any()),
  getWWorkspaceWorkspaceDependenciesList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspace_dependencies/list',
      tags: ['workspace_dependencies'],
      summary: 'list all workspace dependencies',
      successDescription: 'All workspace dependencies',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(WorkspaceDependenciesSchema)),
  getWWorkspaceWorkspaceDependenciesGetLatestLanguage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspace_dependencies/get_latest/{language}',
      tags: ['workspace_dependencies'],
      summary: 'get latest workspace dependencies by language and name',
      successDescription: 'Latest workspace dependencies',
    })
    .input(
      v.object({ workspace: v.string(), language: ScriptLangSchema, name: v.optional(v.string()) }),
    )
    .output(WorkspaceDependenciesSchema),
  postWWorkspaceScriptsArchivePPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/archive/p/{path}',
      tags: ['script'],
      summary: 'archive script by path',
      successDescription: 'script archived',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  postWWorkspaceScriptsArchiveHHash: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/archive/h/{hash}',
      tags: ['script'],
      summary: 'archive script by hash',
      successDescription: 'script details',
    })
    .input(v.object({ workspace: v.string(), hash: v.string() }))
    .output(ScriptSchema),
  postWWorkspaceScriptsDeleteHHash: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/delete/h/{hash}',
      tags: ['script'],
      summary: 'delete script by hash (erase content but keep hash, require admin)',
      successDescription: 'script details',
    })
    .input(v.object({ workspace: v.string(), hash: v.string() }))
    .output(ScriptSchema),
  postWWorkspaceScriptsDeletePPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/delete/p/{path}',
      tags: ['script'],
      summary: 'delete script at a given path (require admin)',
      successDescription: 'script path',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        keep_captures: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.string()),
  deleteWWorkspaceScriptsDeleteBulk: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/scripts/delete_bulk',
      tags: ['script'],
      summary: 'delete scripts in bulk',
      successDescription: 'deleted paths',
    })
    .input(v.object({ workspace: v.string(), paths: v.array(v.string()) }))
    .output(v.array(v.string())),
  getWWorkspaceScriptsGetPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/get/p/{path}',
      tags: ['script'],
      summary: 'get script by path',
      successDescription: 'script details',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        with_starred_info: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([ScriptSchema, UserDraftOverlaySchema])),
  getWWorkspaceScriptsGetTriggersCountPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/get_triggers_count/{path}',
      tags: ['script'],
      summary: 'get triggers count of script',
      successDescription: 'triggers count',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(TriggersCountSchema),
  getWWorkspaceScriptsListTokensPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/list_tokens/{path}',
      tags: ['script'],
      summary: 'get tokens with script scope',
      successDescription: 'tokens list',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(TruncatedTokenSchema)),
  getWWorkspaceScriptsHistoryPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/history/p/{path}',
      tags: ['script'],
      summary: 'get history of a script by path',
      successDescription: 'script history',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(ScriptHistorySchema)),
  getWWorkspaceScriptsListPathsFromWorkspaceRunnablePath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/list_paths_from_workspace_runnable/{path}',
      tags: ['script'],
      summary: 'list script paths using provided script as a relative import',
      successDescription: 'list of script paths',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(v.string())),
  getWWorkspaceScriptsGetLatestVersionPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/get_latest_version/{path}',
      tags: ['script'],
      summary: "get scripts's latest version (hash)",
      successDescription: 'Script version/hash',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(ScriptHistorySchema),
  postWWorkspaceScriptsHistoryUpdateHHashPPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/history_update/h/{hash}/p/{path}',
      tags: ['script'],
      summary: 'update history of a script',
      successDescription: 'success',
    })
    .input(
      v.object({
        workspace: v.string(),
        hash: v.string(),
        path: v.string(),
        deployment_msg: v.optional(v.string()),
      }),
    ),
  getWWorkspaceScriptsListDedicatedWithDeps: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/list_dedicated_with_deps',
      tags: ['script'],
      summary: 'list dedicated worker scripts with workspace dependency annotations',
      successDescription: 'list of dedicated scripts with their workspace dependency names',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.array(
        v.object({
          path: v.string(),
          language: v.picklist([
            'python3',
            'deno',
            'go',
            'bash',
            'powershell',
            'postgresql',
            'mysql',
            'bigquery',
            'snowflake',
            'mssql',
            'graphql',
            'nativets',
            'bun',
            'bunnative',
            'php',
            'rust',
            'ansible',
            'csharp',
            'oracledb',
            'duckdb',
            'java',
            'ruby',
          ]),
          workspace_dep_names: v.array(v.string()),
        }),
      ),
    ),
  getWWorkspaceScriptsRawPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/raw/p/{path}',
      tags: ['script'],
      summary: 'raw script by path',
      successDescription: 'script content',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getScriptsUTokenedRawWorkspaceTokenPath: oc
    .route({
      method: 'GET',
      path: '/scripts_u/tokened_raw/{workspace}/{token}/{path}',
      tags: ['script'],
      summary:
        'raw script by path with a token (mostly used by lsp to be used with import maps to resolve scripts)',
      successDescription: 'script content',
    })
    .input(v.object({ workspace: v.string(), token: v.string(), path: v.string() })),
  getWWorkspaceScriptsExistsPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/exists/p/{path}',
      tags: ['script'],
      summary: 'exists script by path',
      successDescription: 'does it exists',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  getWWorkspaceScriptsGetHHash: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/get/h/{hash}',
      tags: ['script'],
      summary: 'get script by hash',
      successDescription: 'script details',
    })
    .input(
      v.object({
        workspace: v.string(),
        hash: v.string(),
        with_starred_info: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        authed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ScriptSchema),
  getWWorkspaceScriptsRawHPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/raw/h/{path}',
      tags: ['script'],
      summary: 'raw script by hash',
      successDescription: 'script content',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceScriptsDeploymentStatusHHash: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/deployment_status/h/{hash}',
      tags: ['script'],
      summary: 'get script deployment status',
      successDescription: 'script details',
    })
    .input(v.object({ workspace: v.string(), hash: v.string() }))
    .output(
      v.partial(
        v.object({
          lock: v.string(),
          lock_error_logs: v.string(),
          job_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
  getWWorkspaceScriptsCiTestResultsKindPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/ci_test_results/{kind}/{path}',
      tags: ['script'],
      summary: 'get CI test results for a script, flow, or resource',
      successDescription: 'CI test results',
    })
    .input(
      v.object({
        workspace: v.string(),
        kind: v.picklist(['script', 'flow', 'resource']),
        path: v.string(),
      }),
    )
    .output(v.array(CiTestResultSchema)),
  postWWorkspaceScriptsCiTestResultsBatch: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/ci_test_results_batch',
      tags: ['script'],
      summary: 'get CI test results for multiple items',
      successDescription: 'CI test results by item key',
    })
    .input(
      v.object({
        workspace: v.string(),
        items: v.array(
          v.object({ path: v.string(), kind: v.picklist(['script', 'flow', 'resource']) }),
        ),
      }),
    )
    .output(v.record(v.string(), v.array(CiTestResultSchema))),
  postWWorkspaceScriptsTriggerCiTestsBatch: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/trigger_ci_tests_batch',
      tags: ['script'],
      summary: 'queue the CI tests of a batch of deploys',
      description:
        'Queues the CI tests of items deployed with `skip_ci_tests`, plus those of the scripts\nimporting them, once nothing those tests read (the tested items, the test scripts and\ntheir imports) still has a dependency job queued or running. While one does, nothing is\nqueued and `pending` lists those paths: call again later, or pass `ignore_pending` to\nqueue them anyway. The tests run as the caller, who must be able to deploy each item.\n',
      successDescription: 'the paths still pending, and the CI test jobs queued',
    })
    .input(
      v.object({
        workspace: v.string(),
        items: v.array(
          v.object({ path: v.string(), kind: v.picklist(['script', 'flow', 'resource']) }),
        ),
        ignore_pending: v.optional(v.boolean()),
      }),
    )
    .output(
      v.object({
        pending: v.array(v.string()),
        job_ids: v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceScriptsCheckSchemaContracts: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/check_schema_contracts',
      tags: ['script'],
      summary: "check a script's asset references against captured producer schemas",
      description:
        "Save-time schema-contract check for data pipelines: validates the given\nscript content's asset references (body column reads, `// column` lineage,\n`// data_test relationships`) against the latest captured producer schemas\nand returns warnings. Warnings never block a save/deploy; an asset whose\nproducer declares `on_schema_change=ignore` is suppressed to a single\ninformational entry.\n",
      successDescription: 'contract warnings (empty when all references match)',
    })
    .input(
      v.object({
        workspace: v.string(),
        language: ScriptLangSchema,
        content: v.string(),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The script's path. A `// materialize` that names no table writes the\ntable named after the script, so without it such a target is not checked.\n",
            ),
          ),
        ),
      }),
    )
    .output(v.object({ warnings: v.array(ContractWarningSchema) })),
  postWWorkspaceScriptsRawTempStore: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/raw_temp/store',
      tags: ['script'],
      summary: 'store raw script content temporarily for CLI lock generation',
      successDescription: 'hash of stored content',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.string()),
  postWWorkspaceScriptsRawTempDiff: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/raw_temp/diff',
      tags: ['script'],
      summary: 'diff local script hashes against deployed versions',
      successDescription: 'list of paths that differ from deployed versions',
    })
    .input(
      v.object({
        workspace: v.string(),
        scripts: v.pipe(
          v.record(v.string(), v.string()),
          v.description('map of script path to SHA256 content hash'),
        ),
        workspace_deps: v.optional(
          v.pipe(
            v.array(
              v.object({
                path: v.pipe(
                  v.string(),
                  v.description('CLI path (e.g. dependencies/package.json)'),
                ),
                language: ScriptLangSchema,
                name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('named workspace dependency (null for default)'),
                  ),
                ),
                hash: v.pipe(v.string(), v.description('SHA256 content hash')),
              }),
            ),
            v.description('workspace dependencies to diff'),
          ),
        ),
      }),
    )
    .output(v.array(v.string())),
  postWWorkspaceJobsListSelectedJobGroups: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/list_selected_job_groups',
      tags: ['job'],
      summary: 'list selected jobs script/flow schemas grouped by (kind, path)',
      successDescription: 'result',
    })
    .input(v.object({ workspace: v.string() })),
  postWWorkspaceJobsRunPPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run/p/{path}',
      tags: ['job'],
      summary: 'run script by path',
      successStatus: 201,
      successDescription: 'job created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        scheduled_for: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        scheduled_in_secs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tag: v.optional(v.string()),
        cache_ttl: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        retry: v.optional(v.string()),
        invisible_to_owner: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getWWorkspaceJobsRunWaitResultPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/run_wait_result/p/{path}',
      tags: ['job'],
      summary: 'run script by path with get',
      successDescription: 'job result',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tag: v.optional(v.string()),
        cache_ttl: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        include_header: v.optional(v.string()),
        queue_limit: v.optional(v.string()),
        payload: v.optional(v.string()),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.any()),
  postWWorkspaceJobsRunWaitResultPPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_wait_result/p/{path}',
      tags: ['job'],
      summary: 'run script by path',
      successDescription: 'job result',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tag: v.optional(v.string()),
        cache_ttl: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        include_header: v.optional(v.string()),
        queue_limit: v.optional(v.string()),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.any()),
  postWWorkspaceJobsRunWaitResultFPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_wait_result/f/{path}',
      tags: ['job'],
      summary: 'run flow by path and wait until completion',
      successDescription: 'job result',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        include_header: v.optional(v.string()),
        queue_limit: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        memory_id: v.optional(v.string()),
        take_over: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.any()),
  getWWorkspaceJobsRunWaitResultFvVersion: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/run_wait_result/fv/{version}',
      tags: ['job'],
      summary: 'run flow by version with GET and wait until completion',
      successDescription: 'job result',
    })
    .input(
      v.object({
        workspace: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include_header: v.optional(v.string()),
        queue_limit: v.optional(v.string()),
        payload: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        memory_id: v.optional(v.string()),
        take_over: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.any()),
  postWWorkspaceJobsRunWaitResultFvVersion: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_wait_result/fv/{version}',
      tags: ['job'],
      summary: 'run flow by version and wait until completion',
      successDescription: 'job result',
    })
    .input(
      v.object({
        workspace: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include_header: v.optional(v.string()),
        queue_limit: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        memory_id: v.optional(v.string()),
        take_over: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.any()),
  getWWorkspaceJobsRunAndStreamFPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/run_and_stream/f/{path}',
      tags: ['job'],
      summary: 'run flow by path with GET and stream updates via SSE',
      successDescription: 'server-sent events stream of job updates',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        include_header: v.optional(v.string()),
        queue_limit: v.optional(v.string()),
        payload: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        memory_id: v.optional(v.string()),
        take_over: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        poll_delay_ms: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  postWWorkspaceJobsRunAndStreamFPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_and_stream/f/{path}',
      tags: ['job'],
      summary: 'run flow by path and stream updates via SSE',
      successDescription: 'server-sent events stream of job updates',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        include_header: v.optional(v.string()),
        queue_limit: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        memory_id: v.optional(v.string()),
        take_over: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        poll_delay_ms: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  getWWorkspaceJobsRunAndStreamFvVersion: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/run_and_stream/fv/{version}',
      tags: ['job'],
      summary: 'run flow by version with GET and stream updates via SSE',
      successDescription: 'server-sent events stream of job updates',
    })
    .input(
      v.object({
        workspace: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include_header: v.optional(v.string()),
        queue_limit: v.optional(v.string()),
        payload: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        memory_id: v.optional(v.string()),
        take_over: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        poll_delay_ms: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  postWWorkspaceJobsRunAndStreamFvVersion: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_and_stream/fv/{version}',
      tags: ['job'],
      summary: 'run flow by version and stream updates via SSE',
      successDescription: 'server-sent events stream of job updates',
    })
    .input(
      v.object({
        workspace: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        include_header: v.optional(v.string()),
        queue_limit: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        memory_id: v.optional(v.string()),
        take_over: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        poll_delay_ms: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  getWWorkspaceJobsRunAndStreamPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/run_and_stream/p/{path}',
      tags: ['job'],
      summary: 'run script by path with GET and stream updates via SSE',
      successDescription: 'server-sent events stream of job updates',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tag: v.optional(v.string()),
        cache_ttl: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        include_header: v.optional(v.string()),
        queue_limit: v.optional(v.string()),
        payload: v.optional(v.string()),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        poll_delay_ms: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  postWWorkspaceJobsRunAndStreamPPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_and_stream/p/{path}',
      tags: ['job'],
      summary: 'run script by path and stream updates via SSE',
      successDescription: 'server-sent events stream of job updates',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tag: v.optional(v.string()),
        cache_ttl: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        include_header: v.optional(v.string()),
        queue_limit: v.optional(v.string()),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        poll_delay_ms: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  getWWorkspaceJobsRunAndStreamHHash: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/run_and_stream/h/{hash}',
      tags: ['job'],
      summary: 'run script by hash with GET and stream updates via SSE',
      successDescription: 'server-sent events stream of job updates',
    })
    .input(
      v.object({
        workspace: v.string(),
        hash: v.string(),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tag: v.optional(v.string()),
        cache_ttl: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        include_header: v.optional(v.string()),
        queue_limit: v.optional(v.string()),
        payload: v.optional(v.string()),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        poll_delay_ms: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  postWWorkspaceJobsRunAndStreamHHash: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_and_stream/h/{hash}',
      tags: ['job'],
      summary: 'run script by hash and stream updates via SSE',
      successDescription: 'server-sent events stream of job updates',
    })
    .input(
      v.object({
        workspace: v.string(),
        hash: v.string(),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tag: v.optional(v.string()),
        cache_ttl: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        include_header: v.optional(v.string()),
        queue_limit: v.optional(v.string()),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        poll_delay_ms: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
  getWWorkspaceJobsResultByIdFlowJobIdNodeId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/result_by_id/{flow_job_id}/{node_id}',
      tags: ['job'],
      summary: 'get job result by id',
      successDescription: 'job result',
    })
    .input(v.object({ workspace: v.string(), flow_job_id: v.string(), node_id: v.string() }))
    .output(v.any()),
  getWWorkspaceJobsFlowNestedApprovalsJobId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/flow/nested_approvals/{job_id}',
      tags: ['job'],
      summary: 'list the approvals given in runs nested under a flow run',
      description:
        "List the approval steps that runs nested under a flow run (subflows, branch and loop runs, at any depth) went past, with who approved or rejected each and when. The flow run's own approval steps are not listed: they are in its flow status. Only the runs started by a step that can hold an approval step are read: a subflow, or a loop or branch whose steps hold one.\n",
      successDescription: 'the nested approval steps, oldest first',
    })
    .input(
      v.object({
        workspace: v.string(),
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.object({
        approvals: v.array(
          v.object({
            job_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('the nested run the step belongs to'),
            ),
            subflows: v.pipe(
              v.array(v.string()),
              v.description(
                "ids of the subflow steps leading to the nested run, outermost first. Step ids are unique across a flow, loop and branch steps included, so the first one (or the step itself) is a step of the flow run's own graph\n",
              ),
            ),
            step_id: v.string(),
            step_summary: v.optional(v.string()),
            required_events: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'approvals the step required; fewer approvers means it timed out and the flow continued\n',
              ),
            ),
            approvers: v.array(
              v.object({
                resume_id: v.pipe(v.number(), v.integer()),
                approver: v.string(),
                approved_at: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                approved: v.optional(v.boolean()),
              }),
            ),
          }),
        ),
        more: v.pipe(
          v.boolean(),
          v.description(
            "more nested runs than are read, typically a loop with an approval in every iteration: their approvals are on those runs' own pages\n",
          ),
        ),
      }),
    ),
  getWWorkspaceJobsFlowApprovalStepDetailJobIdStepId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/flow/approval_step_detail/{job_id}/{step_id}',
      tags: ['job'],
      summary: 'get the approval detail of one step of a flow run',
      description:
        "Get the approval state of an approval (suspend) step of a flow run, by the flow run id and the step id, in a single query: where the step stands, its approval settings, the approvals received and, while it waits, whether the caller can approve. Only the run's own steps are searched: for a step inside a branch or loop, pass the id of the branch's or iteration's run.\n",
      successDescription: 'approval step detail',
    })
    .input(
      v.object({
        workspace: v.string(),
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        step_id: v.string(),
      }),
    )
    .output(
      v.object({
        flow_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        step_id: v.string(),
        status: v.pipe(
          v.picklist(['not_reached', 'skipped', 'failed', 'waiting', 'resumed', 'not_resumed']),
          v.description(
            "not_reached: the step's own script has not finished yet. failed: the step failed before asking for approval. waiting: the run is suspended on this step. resumed: the run moved past this step. not_resumed: the run ended while waiting (denied, timed out or cancelled).\n",
          ),
        ),
        step_job: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('the job of the approval step, once it ran'),
          ),
        ),
        step_summary: v.optional(v.string()),
        required_events: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('number of approvals required to resume'),
        ),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('seconds the run waits for approvals'),
          ),
        ),
        suspended_until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('when the wait times out, while waiting'),
          ),
        ),
        form_schema: v.optional(
          v.pipe(v.any(), v.description('form schema for the approval step')),
        ),
        hide_cancel: v.boolean(),
        continue_on_disapprove_timeout: v.boolean(),
        skin: v.picklist(['detailed', 'minimal']),
        approval_conditions: v.optional(
          v.object({
            user_auth_required: v.boolean(),
            user_groups_required: v.array(v.string()),
            self_approval_disabled: v.boolean(),
          }),
        ),
        can_approve: v.optional(
          v.pipe(
            v.boolean(),
            v.description('whether the caller can approve, set only while waiting'),
          ),
        ),
        description: v.optional(
          v.pipe(v.any(), v.description("description returned by the approval step's script")),
        ),
        default_args: v.optional(
          v.pipe(
            v.any(),
            v.description("default form values returned by the approval step's script"),
          ),
        ),
        enums: v.optional(
          v.pipe(v.any(), v.description("form enums returned by the approval step's script")),
        ),
        approvals: v.pipe(
          v.array(
            v.object({
              resume_id: v.pipe(v.number(), v.integer()),
              approver: v.string(),
              approved: v.optional(v.boolean()),
              value: v.optional(v.any()),
              created_at: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            }),
          ),
          v.description(
            'approvals received. approved and value are known only while the run is live; a finished run keeps approver names and, for approvals recorded since it was kept, created_at.\n',
          ),
        ),
        error: v.optional(
          v.pipe(v.any(), v.description("the run's error, when status is not_resumed")),
        ),
      }),
    ),
  getWWorkspaceJobsApprovalsWaiting: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/approvals/waiting',
      tags: ['job'],
      summary: 'list the runs waiting for an approval the caller can give',
      description:
        'Runs suspended on an approval step the caller can approve, by the same check the approval itself runs, newest first, excluding steps the caller already approved. A step that does not require login is listed only to callers who can read its run.\n',
      successDescription: "runs waiting for the caller's approval",
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.object({
        approvals: v.pipe(
          v.array(
            v.object({
              job_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description(
                  'the suspended flow run, the one its approval page takes: the root run, or the branch, loop or subflow run holding the approval step\n',
                ),
              ),
              flow_path: v.optional(v.string()),
              flow_summary: v.optional(v.string()),
              step_summary: v.optional(v.string()),
              started_by: v.string(),
              created_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              approvals: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('approvals received so far'),
              ),
              required_approvals: v.pipe(v.number(), v.integer()),
            }),
          ),
          v.description('the most recent of the listed runs, at most 100'),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('how many runs are listed in all'),
        ),
      }),
    ),
  getWWorkspaceJobsJobViewTokenId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/job_view_token/{id}',
      tags: ['job'],
      summary: 'mint a read-only share token for a job',
      description:
        'Returns a stateless `{job_id}.{hmac}` token that grants an authenticated workspace member read access to this job (and its flow subtree) via a `view_token` query param or `X-View-Token` header. Only callable by a user who can already read the job.\n',
      successDescription: 'the share read token',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getWWorkspaceJobsJobPublicViewTokenId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/job_public_view_token/{id}',
      tags: ['job'],
      summary: 'mint a public read-only share token for a job',
      description:
        'Returns a stateless `{job_id}.{hmac}` token that grants anyone holding it — including logged-out visitors, who land on the minimal public run page — read access to this job (and its flow subtree) via a `view_token` query param or `X-View-Token` header. Only callable by a user who can already read the job.\n',
      successDescription: 'the public share read token',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getWWorkspaceFlowsListPaths: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/list_paths',
      tags: ['flow'],
      summary: 'list all flow paths',
      successDescription: 'list of flow paths',
    })
    .input(v.object({ workspace: v.string() })),
  getWWorkspaceFlowsListSearch: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/list_search',
      tags: ['flow'],
      summary: 'list flows for search',
      successDescription: 'flow list',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.object({ path: v.string(), value: v.any() }))),
  getWWorkspaceRunnablesList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/runnables/list',
      tags: ['script'],
      summary: 'list runnables (scripts, flows, apps, agents) merged, ordered and keyset-paginated',
      successDescription: 'a page of merged, ordered runnables',
    })
    .input(
      v.object({
        workspace: v.string(),
        order_by: v.optional(v.picklist(['updated', 'name'])),
        order_desc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        kinds: v.optional(v.string()),
        show_archived: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_without_main: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path_start: v.optional(v.string()),
        paths: v.optional(v.string()),
        label: v.optional(v.string()),
        search: v.optional(v.string()),
        search_any_order: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.object({ items: v.array(RunnableItemSchema), next_cursor: v.optional(v.string()) })),
  getWWorkspaceRunnablesCounts: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/runnables/counts',
      tags: ['script'],
      summary: 'count runnables per owner (folder or user space)',
      successDescription:
        "number of runnables per owner prefix, empty owners omitted. Excludes data-pipeline member scripts, which are listed as their folder's single pipeline entry rather than as runnables.",
    })
    .input(
      v.object({
        workspace: v.string(),
        kinds: v.optional(v.string()),
        include_without_main: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.object({
        counts: v.pipe(
          v.record(v.string(), v.pipe(v.number(), v.integer())),
          v.description('owner prefix (f/<folder> or u/<user>) to count'),
        ),
      }),
    ),
  getWWorkspaceFlowsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/list',
      tags: ['flow'],
      summary: 'list all flows',
      successDescription: 'All flow',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        order_desc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        created_by: v.optional(v.string()),
        path_start: v.optional(v.string()),
        path_exact: v.optional(v.string()),
        show_archived: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        starred_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        with_deployment_msg: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        without_description: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dedicated_worker: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        label: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.intersect([
          FlowSchema,
          v.partial(
            v.object({
              draft_only: v.boolean(),
              chat_input_enabled: v.pipe(
                v.boolean(),
                v.description(
                  "`chat_input_enabled` of the flow's value,\nprojected so the list can mark flows that open\nas a chat. Omitted when the value has no such\nfield.\n",
                ),
              ),
              is_draft: v.pipe(
                v.boolean(),
                v.description(
                  'True when the authed user has a draft for this\nflow — either no deployed row exists at this\npath (draft-only) or the user saved a per-user\ndraft on top of the deployed row.\n',
                ),
              ),
              draft_path: v.pipe(
                v.string(),
                v.description(
                  "User-typed path the editor has staged but not\nyet deployed. Sourced from the draft JSON's\n`draft_path` field (the editor only writes it\nwhen the typed path differs from the deployed\none). Lets the home list render the meaningful\nname instead of the autogenerated\n`u/{user}/draft_{uuid}` URL path. Omitted when\nunchanged.\n",
                ),
              ),
              draft_users: v.pipe(
                v.array(v.partial(v.object({ username: v.nullable(v.string()) }))),
                v.description(
                  "Workspace users (including the authed user, and\nthe legacy NULL-email row if any) who have a\nper-user draft at this path. Drives the home\npage's user-avatar circles inside the Draft\nbadge. Omitted when no drafts exist.\n",
                ),
              ),
            }),
          ),
        ]),
      ),
    ),
  getWWorkspaceFlowsHistoryPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/history/p/{path}',
      tags: ['flow'],
      summary: 'get flow history by path',
      successDescription: 'Flow history',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(FlowVersionSchema)),
  getWWorkspaceFlowsGetLatestVersionPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/get_latest_version/{path}',
      tags: ['flow'],
      summary: "get flow's latest version",
      successDescription: 'Flow version',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(FlowVersionSchema),
  getWWorkspaceFlowsListPathsFromWorkspaceRunnableRunnableKindPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/list_paths_from_workspace_runnable/{runnable_kind}/{path}',
      tags: ['flow'],
      summary: 'list flow paths from workspace runnable',
      successDescription: 'list of flow paths',
    })
    .input(
      v.object({
        workspace: v.string(),
        runnable_kind: v.picklist(['script', 'flow']),
        path: v.string(),
        match_path_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(v.string())),
  getWWorkspaceFlowsListPathsLinkingAgentPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/list_paths_linking_agent/{path}',
      tags: ['flow'],
      summary: 'list flow paths with a step linked to a saved agent',
      successDescription:
        'paths of the flows linking the `ai_agent` resource, as of their last deploy',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(v.string())),
  getWWorkspaceFlowsGetVVersion: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/get/v/{version}',
      tags: ['flow'],
      summary: 'get flow version',
      successDescription: 'flow details',
    })
    .input(
      v.object({
        workspace: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    )
    .output(FlowSchema),
  postWWorkspaceFlowsHistoryUpdateVVersion: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/flows/history_update/v/{version}',
      tags: ['flow'],
      summary: 'update flow history',
      successDescription: 'success',
    })
    .input(
      v.object({
        workspace: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        deployment_msg: v.string(),
      }),
    ),
  getWWorkspaceFlowsGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/get/{path}',
      tags: ['flow'],
      summary: 'get flow by path',
      successDescription: 'flow details',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        with_starred_info: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([FlowSchema, UserDraftOverlaySchema])),
  getWWorkspaceFlowsDeploymentStatusPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/deployment_status/p/{path}',
      tags: ['flow'],
      summary: 'get flow deployment status',
      successDescription: 'flow status',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(
      v.partial(
        v.object({
          lock_error_logs: v.string(),
          job_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
  getWWorkspaceFlowsGetTriggersCountPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/get_triggers_count/{path}',
      tags: ['flow'],
      summary: 'get triggers count of flow',
      successDescription: 'triggers count',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(TriggersCountSchema),
  getWWorkspaceFlowsListTokensPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/list_tokens/{path}',
      tags: ['flow'],
      summary: 'get tokens with flow scope',
      successDescription: 'tokens list',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(TruncatedTokenSchema)),
  postWWorkspaceFlowsToggleWorkspaceErrorHandlerPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/flows/toggle_workspace_error_handler/{path}',
      tags: ['flow'],
      summary: 'Toggle ON and OFF the workspace error handler for a given flow',
      successDescription: 'error handler toggled',
    })
    .input(v.object({ workspace: v.string(), path: v.string(), muted: v.optional(v.boolean()) })),
  getWWorkspaceFlowsExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/exists/{path}',
      tags: ['flow'],
      summary: 'exists flow by path',
      successDescription: 'flow details',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  postWWorkspaceFlowsCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/flows/create',
      tags: ['flow'],
      summary: 'create flow',
      successStatus: 201,
      successDescription: 'flow created',
    })
    .input(
      v.object({
        workspace: v.string(),
        skip_ci_tests: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  postWWorkspaceFlowsUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/flows/update/{path}',
      tags: ['flow'],
      summary: 'update flow',
      successDescription: 'flow updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        skip_ci_tests: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  postWWorkspaceFlowsArchivePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/flows/archive/{path}',
      tags: ['flow'],
      summary: 'archive flow by path',
      successDescription: 'flow archived',
    })
    .input(
      v.object({ workspace: v.string(), path: v.string(), archived: v.optional(v.boolean()) }),
    ),
  deleteWWorkspaceFlowsDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/flows/delete/{path}',
      tags: ['flow'],
      summary: 'delete flow by path',
      successDescription: 'flow delete',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        keep_captures: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getWWorkspaceFlowConversationsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flow_conversations/list',
      tags: ['flow_conversations'],
      summary: 'list flow conversations',
      successDescription: 'flow conversations list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        flow_path: v.optional(v.string()),
        kind: v.optional(v.picklist(['test', 'deployed', 'all'])),
        mine: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(FlowConversationSchema)),
  getWWorkspaceSlackAgentsChannels: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/slack_agents/channels',
      tags: ['slack_agents'],
      summary: "list the Slack channels this workspace's agents are shared in",
      successDescription:
        "each agent shared in a channel, with whether it is the channel's default",
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(SlackAgentChannelSchema)),
  getWWorkspaceSlackAgentsAvailableChannels: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/slack_agents/available_channels',
      tags: ['slack_agents'],
      summary: "list the connected Slack workspace's public channels",
      successDescription: 'a page of public channels',
    })
    .input(v.object({ workspace: v.string(), cursor: v.optional(v.string()) }))
    .output(
      v.object({
        channels: v.array(v.object({ id: v.string(), name: v.string() })),
        next_cursor: v.optional(v.string()),
      }),
    ),
  getWWorkspaceSlackAgentsStatus: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/slack_agents/status',
      tags: ['slack_agents'],
      summary: 'whether agents can answer in Slack on this instance',
      successDescription: "the instance's readiness for agents in Slack",
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.object({
        signing_secret_set: v.pipe(
          v.boolean(),
          v.description(
            "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
          ),
        ),
      }),
    ),
  getWWorkspaceSlackAgentsAgentChannelsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/slack_agents/agent_channels/{path}',
      tags: ['slack_agents'],
      summary: 'the Slack channels an agent is shared in, and whether the caller can share it',
      successDescription: "the agent's Slack channels",
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(
      v.object({
        slack_team_name: v.optional(
          v.pipe(
            v.string(),
            v.description('the connected Slack workspace; absent when Slack is not connected'),
          ),
        ),
        signing_secret_set: v.pipe(
          v.boolean(),
          v.description(
            "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
          ),
        ),
        bot_name: v.optional(
          v.pipe(
            v.string(),
            v.description("the bot's Slack handle; absent when Slack can't be reached"),
          ),
        ),
        missing_scopes: v.pipe(
          v.array(v.string()),
          v.description(
            "agent scopes the workspace's Slack connection lacks, so it must be reconnected with AI agents enabled",
          ),
        ),
        runs_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'who the agent runs as (its on_behalf_of); absent unless it runs on behalf of someone',
            ),
          ),
        ),
        anyone: v.pipe(
          v.boolean(),
          v.description(
            'whether anyone in its channels can ask it (its slack_anyone, kept only while it runs on behalf of someone), rather than workspace members only',
          ),
        ),
        can_share: v.pipe(
          v.boolean(),
          v.description(
            "whether the caller can change the agent's channels, as anyone who can edit it can",
          ),
        ),
        channels: v.array(SlackAgentChannelSchema),
      }),
    ),
  postWWorkspaceSlackAgentsAgentChannelsPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/slack_agents/agent_channels/{path}',
      tags: ['slack_agents'],
      summary: 'share an agent in a Slack channel, or change how it answers there',
      description:
        "the workspace members in the channel whose Slack email matches and who can read the agent can then ask it, or anyone there when its settings say so (slack_anyone, with run_on_behalf_of). Needs edit access to the agent; making it the channel's default takes an admin.",
      successDescription: 'agent shared',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        channel_id: v.string(),
        channel_name: v.string(),
        is_default: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'whether the agent answers bot mentions in the channel that name no agent',
            ),
          ),
        ),
      }),
    ),
  deleteWWorkspaceSlackAgentsAgentChannelsPath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/slack_agents/agent_channels/{path}',
      tags: ['slack_agents'],
      summary: 'stop sharing an agent in a Slack channel',
      successDescription: 'agent no longer shared there',
    })
    .input(v.object({ workspace: v.string(), path: v.string(), channel_id: v.string() })),
  postWWorkspaceFlowConversationsUpdateConversationId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/flow_conversations/update/{conversation_id}',
      tags: ['flow_conversations'],
      summary: 'rename flow conversation',
      successDescription: 'flow conversation updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        title: v.pipe(v.string(), v.description("the chat's name")),
      }),
    ),
  deleteWWorkspaceFlowConversationsDeleteConversationId: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/flow_conversations/delete/{conversation_id}',
      tags: ['flow_conversations'],
      summary: 'delete flow conversation',
      successDescription: 'flow conversation deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getWWorkspaceFlowConversationsConversationIdMessages: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flow_conversations/{conversation_id}/messages',
      tags: ['flow_conversations'],
      summary: 'list conversation messages',
      successDescription: 'conversation messages',
    })
    .input(
      v.object({
        workspace: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        after_seq: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(v.array(FlowConversationMessageSchema)),
  postWWorkspaceAiComplete: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai/complete',
      tags: ['ai'],
      summary: "one text completion with the workspace's AI config",
      description:
        "Sends a system and a user message to the configured provider and returns the text of the answer, with no tools and no streaming. For callers that do not speak a provider's own API through the proxy, such as the CLI and jobs.\n",
      successDescription: 'the answer, and the model that wrote it',
    })
    .input(
      v.object({
        workspace: v.string(),
        system: v.string(),
        user: v.string(),
        model: v.optional(AIProviderModelSchema),
        max_tokens: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.object({ text: v.string(), model: AIProviderModelSchema })),
  postWWorkspaceAiWebSearch: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai/web_search',
      tags: ['ai'],
      summary: "search the web through the workspace's web search API",
      description:
        "Runs a query against the search API (Exa, Tavily, Linkup or DeepSeek) set in the workspace's AI settings, with the key of its resource. The AI chat uses it when the model's provider has no built-in web search.\n",
      successDescription: 'the results, each with an excerpt of its page',
    })
    .input(
      v.object({
        workspace: v.string(),
        query: v.string(),
        max_results: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10))),
      }),
    )
    .output(
      v.object({
        results: v.array(
          v.object({
            title: v.string(),
            url: v.string(),
            published_date: v.optional(v.string()),
            content: v.string(),
          }),
        ),
      }),
    ),
  postWWorkspaceAiWebFetch: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai/web_fetch',
      tags: ['ai'],
      summary: "read a web page through the workspace's web search API",
      description:
        "Has the search API set in the workspace's AI settings fetch a page and returns its text as markdown. The page is fetched from the search API's servers, not Windmill's.\n",
      successDescription: "the page's text",
    })
    .input(v.object({ workspace: v.string(), url: v.string() }))
    .output(
      v.object({
        url: v.string(),
        title: v.optional(v.string()),
        content: v.string(),
        truncated: v.boolean(),
      }),
    ),
  getWWorkspaceAiEvalsDatasetsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai_evals/datasets/list',
      tags: ['ai_evals'],
      summary: 'list eval datasets',
      successDescription: 'eval datasets list',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(EvalDatasetSchema)),
  postWWorkspaceAiEvalsDatasetsCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai_evals/datasets/create',
      tags: ['ai_evals'],
      summary: 'create an eval dataset',
      successDescription: 'eval dataset created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.pipe(v.string(), v.maxCodePoints(255)),
        summary: v.optional(v.pipe(v.string(), v.maxCodePoints(1000))),
        scorers: v.optional(v.pipe(v.array(ScorerSchema), v.maxLength(20))),
        cases: v.optional(
          v.pipe(
            v.pipe(v.array(NewEvalCaseSchema), v.maxLength(1000)),
            v.description(
              'The cases to create the dataset holding, so one can be assembled in a single act rather than created empty and filled in afterwards.',
            ),
          ),
        ),
      }),
    ),
  getWWorkspaceAiEvalsDatasetsGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai_evals/datasets/get/{path}',
      tags: ['ai_evals'],
      summary: 'get an eval dataset',
      successDescription: 'eval dataset',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(EvalDatasetSchema),
  postWWorkspaceAiEvalsDatasetsUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai_evals/datasets/update/{path}',
      tags: ['ai_evals'],
      summary: 'update an eval dataset',
      successDescription: 'eval dataset updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        summary: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description('Left out to keep the stored summary; sent as "" to clear it.'),
          ),
        ),
        scorers: v.optional(
          v.pipe(
            v.pipe(v.array(ScorerSchema), v.maxLength(20)),
            v.description(
              "Left out to keep the dataset's columns as they are; sent to replace them wholesale.\n",
            ),
          ),
        ),
        cases: v.optional(
          v.pipe(
            v.pipe(v.array(SaveEvalCaseSchema), v.maxLength(1000)),
            v.description(
              'The cases as they should stand afterwards: all of them, each carrying its id if the dataset already has it. Sent with the rest of an edit so that a rename the dataset refuses refuses the case edits with it.\n',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceAiEvalsDatasetsDeletePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai_evals/datasets/delete/{path}',
      tags: ['ai_evals'],
      summary: 'delete an eval dataset and all its cases',
      description:
        'The cases, the runs and their recorded case sets go with it through the foreign keys; the jobs those runs produced are left alone.\n',
      successDescription: 'eval dataset deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceAiEvalsCasesListPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai_evals/cases/list/{path}',
      tags: ['ai_evals'],
      summary: 'list the cases of an eval dataset',
      successDescription: 'eval cases',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.object({ cases: v.array(EvalCaseSchema) })),
  getWWorkspaceAiEvalsSubjectState: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai_evals/subject_state',
      tags: ['ai_evals'],
      summary: 'what the agent under test is right now',
      description:
        'The version it is deployed at. Small on purpose: the results endpoint reports the same thing but harvests scores and reads every job to do it, so it is not something to ask for on its own.\n',
      successDescription: 'the subject as it is now',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(
      v.partial(
        v.object({
          version: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
  getWWorkspaceAiEvalsRunPayload: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai_evals/run_payload',
      tags: ['ai_evals'],
      summary: 'the run one iteration of an eval run answered, as its scorers read it',
      description:
        "Called by the step a run's flow places between the agent and its scorers. Every tool call is enriched with the arguments, result, status and duration of the job that ran it, and with the schema of the script version it ran, none of which the flow itself can read.\n",
      successDescription: 'the run and its rendering',
    })
    .input(
      v.object({
        workspace: v.string(),
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.object({
        run: v.pipe(
          v.object({}),
          v.description('The case, the answer, and every tool call the agent made.'),
        ),
        rendered: v.pipe(v.string(), v.description('The same run as a judge agent is shown it.')),
      }),
    ),
  getWWorkspaceAiEvalsScorerDefaults: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai_evals/scorer_defaults',
      tags: ['ai_evals'],
      summary: 'what a new judge agent and a new script scorer are created from',
      successDescription: 'scorer defaults',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.object({
        judge_prompt: v.pipe(
          v.string(),
          v.description('The system prompt a judge agent is created with.'),
        ),
        script_template: v.string(),
      }),
    ),
  getWWorkspaceAiEvalsScorersRecent: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai_evals/scorers/recent',
      tags: ['ai_evals'],
      summary: 'list the scorers already in use in this workspace, most recent first',
      description:
        'Filtered twice, both times by what the caller can read: the datasets they come from, and the runnables themselves. A scorer they could not run does not appear.\n',
      successDescription: 'recently used scorers',
    })
    .input(v.object({ workspace: v.string(), kind: v.optional(v.picklist(['script', 'agent'])) }))
    .output(
      v.array(
        v.intersect([
          ScorerSchema,
          v.object({
            dataset: v.pipe(v.string(), v.description('The dataset it is a column of.')),
          }),
        ]),
      ),
    ),
  postWWorkspaceAiEvalsExperimentsRun: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai_evals/experiments/run',
      tags: ['ai_evals'],
      summary: 'run every case of a dataset as one immutable experiment',
      successDescription: 'id of the created experiment',
    })
    .input(v.object({ workspace: v.string(), dataset: v.string(), subject: EvalSubjectSchema })),
  postWWorkspaceAiEvalsExperimentsCollect: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai_evals/experiments/collect',
      tags: ['ai_evals'],
      summary: 'record what a run produced, so it outlives the jobs that produced it',
      description:
        "Called by a run's own flow as its last step. The answers and scores a run produced live in its jobs, which have their own retention; this copies them onto the run's rows. Reading a run does the same, so this is what covers a run nobody opened.\n",
      successDescription: "how many of the run's cases are recorded",
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.pipe(v.number(), v.integer())),
  getWWorkspaceAiEvalsExperimentsListAll: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai_evals/experiments/list_all',
      tags: ['ai_evals'],
      summary: 'list every experiment, across datasets',
      successDescription:
        'The 100 newest experiments, each naming the dataset it is of. Restricted to datasets the caller can read.\n',
    })
    .input(v.object({ workspace: v.string(), subject_path: v.optional(v.string()) }))
    .output(v.array(EvalExperimentSchema)),
  getWWorkspaceAiEvalsExperimentsResultsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai_evals/experiments/results/{path}',
      tags: ['ai_evals'],
      summary: "read an experiment's results, one row per case",
      successDescription: 'experiment results',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        baseline: v.optional(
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
      v.object({
        experiment: EvalExperimentSchema,
        baseline: v.optional(EvalExperimentSchema),
        scorers: v.pipe(
          v.array(ScorerSchema),
          v.description('The columns, which belong to the dataset rather than the experiment.'),
        ),
        rows: v.array(ExperimentRowSchema),
        means: v.array(ScorerMeanSchema),
        regressed: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Cells scoring lower than the baseline, across every column.'),
        ),
        subject_current_version: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The version the subject is on now. A row that ran against an earlier one describes an agent that no longer exists.\n',
            ),
          ),
        ),
        subject_deployed_hash: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'What the agent hashes to as deployed. A run of unsaved edits carrying this hash ran exactly what is deployed now — the edits were saved — so it is a run of that version rather than of edits.\n',
            ),
          ),
        ),
      }),
    ),
  getWWorkspacePathAutocompleteListPaths: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/path_autocomplete/list_paths',
      tags: ['path_autocomplete'],
      summary: 'list all paths in a workspace for client-side autocomplete',
      description:
        'Returns the flat list of all item paths visible to the caller across\nscripts, flows, apps, raw apps, variables, and resources. Intended to\nfeed an entirely client-side path autocomplete UI: the frontend fetches\nonce (server caches per caller for 60s) and performs all prefix/segment\ncomputation locally. Capped at 20,000 paths (5,000 per table).\n',
      successDescription: 'deduplicated path list, sorted lexicographically',
    })
    .input(
      v.object({
        workspace: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.object({ paths: v.array(v.string()) })),
  getWWorkspaceRawAppsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/raw_apps/list',
      tags: ['raw_app'],
      summary: 'list all raw apps',
      successDescription: 'All raw apps',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        order_desc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        created_by: v.optional(v.string()),
        path_start: v.optional(v.string()),
        path_exact: v.optional(v.string()),
        starred_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(ListableRawAppSchema)),
  getWWorkspaceSharedUiGet: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/shared_ui/get',
      tags: ['workspace'],
      summary: 'get the workspace shared UI folder (full content)',
      successDescription: 'shared UI content',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.object({
        files: v.record(v.string(), v.string()),
        version: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        edited_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        edited_by: v.string(),
      }),
    ),
  getWWorkspaceSharedUiList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/shared_ui/list',
      tags: ['workspace'],
      summary: 'list paths/sizes of the workspace shared UI folder',
      successDescription: 'shared UI listing',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.object({
        paths: v.array(v.string()),
        sizes: v.record(
          v.string(),
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        version: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        edited_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        edited_by: v.string(),
      }),
    ),
  getWWorkspaceSharedUiVersion: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/shared_ui/version',
      tags: ['workspace'],
      summary: 'get the current version of the workspace shared UI folder',
      successDescription: 'shared UI version',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.object({
        version: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putWWorkspaceSharedUi: oc
    .route({
      method: 'PUT',
      path: '/w/{workspace}/shared_ui',
      tags: ['workspace'],
      summary: 'replace the workspace shared UI folder (admin only)',
      successDescription: 'updated',
    })
    .input(v.object({ workspace: v.string(), files: v.record(v.string(), v.string()) })),
  getWWorkspaceAiUsage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai/usage',
      tags: ['ai'],
      summary: 'list aggregated AI token usage',
      successDescription: 'usage buckets',
    })
    .input(
      v.object({
        workspace: v.string(),
        days: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 365 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(365),
          ),
        ),
        group_by: v.optional(v.picklist(['day', 'user', 'model'])),
        scope: v.optional(v.picklist(['workspace', 'self'])),
      }),
    )
    .output(
      v.object({
        buckets: v.array(AITokenUsageBucketSchema),
        truncated: v.pipe(
          v.boolean(),
          v.description('more buckets matched than were returned, so summing them under-reports'),
        ),
      }),
    ),
  postWWorkspaceAiUsage: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai/usage',
      tags: ['ai'],
      summary: 'record AI token usage for the calling user',
      successStatus: 204,
      successDescription: 'usage recorded',
    })
    .input(v.object({ workspace: v.string(), events: v.array(AITokenUsageEventSchema) })),
  postWWorkspaceAiSessionToolsName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai_session_tools/{name}',
      tags: ['ai'],
      summary: "run one of the AI session's tools as the calling user",
      description:
        "The in-app chat's entry to the session toolset the MCP server also serves. Refused for job tokens and scoped tokens.",
      successDescription: 'what the model reads, and what the chat applies',
    })
    .input(
      v.object({
        workspace: v.string(),
        name: v.string(),
        args: v.optional(
          v.pipe(v.any(), v.description("the tool's arguments, as the model sent them")),
        ),
        context: v.optional(
          v.pipe(
            v.partial(
              v.looseObject({
                live_editors: v.array(
                  v.object({
                    kind: v.string(),
                    storage_path: v.string(),
                    effective_path: v.optional(v.string()),
                  }),
                ),
                cells: v.array(
                  v.object({ kind: v.string(), storage_path: v.string(), value: v.any() }),
                ),
              }),
            ),
            v.description('browser-held state the tool reads'),
          ),
        ),
      }),
    )
    .output(v.object({ text: v.string(), is_error: v.boolean(), effects: v.array(v.any()) })),
  postWWorkspaceAiSessionToolsSecretRequestOpen: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai_session_tools/secret_request/open',
      tags: ['ai'],
      summary: 'read the secret request a request_secret link carries',
      description:
        "The page an MCP client's request_secret link opens reads the card to draw from the link's signed token. Refused when the token is invalid, expired, or made for another user or workspace.",
      successDescription: "the card's request",
    })
    .input(v.object({ workspace: v.string(), token: v.string() }))
    .output(v.any()),
  getWWorkspaceAiSessionsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai/sessions/list',
      tags: ['ai'],
      summary: "list the calling user's AI session backups in the workspace object storage",
      successDescription:
        'backups, newest first; `enabled` is false when the workspace has no storage for them',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.object({
        enabled: v.boolean(),
        storage_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'names the storage answered from; sync state recorded against another one is void',
            ),
          ),
        ),
        backup_generation: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'bumped by every workspace key rotation; sync state recorded under another one is void',
            ),
          ),
        ),
        fallback: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "the storage answered from is the instance object store, standing in for a workspace without storage of its own; a removal owed to it is retired by any answer from the workspace's own storage",
            ),
          ),
        ),
        sessions: v.pipe(
          v.array(AISessionBackupListingSchema),
          v.description('the newest 500 at most'),
        ),
        truncated: v.optional(
          v.pipe(v.boolean(), v.description('the user has more sessions than the answer names')),
        ),
      }),
    ),
  postWWorkspaceAiSessionsPull: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai/sessions/pull',
      tags: ['ai'],
      summary: 'fetch whole AI session backups',
      successDescription:
        'the backups found; `deferred` lists ids that did not fit the response budget',
    })
    .input(
      v.object({
        workspace: v.string(),
        ids: v.pipe(v.array(v.string()), v.maxLength(20)),
        resume: v.optional(AISessionBackupCursorSchema),
      }),
    )
    .output(
      v.object({
        enabled: v.boolean(),
        storage_id: v.optional(v.string()),
        backup_generation: v.optional(v.pipe(v.number(), v.integer())),
        fallback: v.optional(v.boolean()),
        sessions: v.array(AISessionBackupSchema),
        deferred: v.array(v.string()),
      }),
    ),
  postWWorkspaceAiSessionsPush: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai/sessions/push',
      tags: ['ai'],
      summary: 'write changed pieces of AI sessions to their backups, and remove deleted ones',
      successDescription: 'one result per session written or removed, in request order',
    })
    .input(
      v.object({
        workspace: v.string(),
        owner: v.pipe(
          v.string(),
          v.description(
            "the email the push was prepared for; refused with a 409 when it is not the caller's",
          ),
        ),
        sessions: v.optional(v.array(AISessionBackupPushSchema)),
        removed: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.object({
        enabled: v.boolean(),
        storage_id: v.optional(v.string()),
        backup_generation: v.optional(v.pipe(v.number(), v.integer())),
        fallback: v.optional(v.boolean()),
        results: v.array(
          v.object({
            id: v.string(),
            error: v.optional(v.string()),
            needs_whole: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'nothing was written and the session must be pushed whole again; an incremental part found no listed session to ride on (the backup was removed, or a push split over parts is in progress or was abandoned), or a later part of a push split over parts found another push had superseded it',
                ),
              ),
            ),
          }),
        ),
      }),
    ),
  postWWorkspaceAiSharedArtifactsShare: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai/shared_artifacts/share',
      tags: ['ai'],
      summary: 'share an AI session artifact with the workspace',
      description:
        'Stores a read-only copy that any member of the workspace can open by id. Sharing the same artifact again updates that copy, keeps its id, and restarts its retention window.\n',
      successDescription: 'the shared copy',
    })
    .input(
      v.object({
        workspace: v.string(),
        artifact_id: v.pipe(v.string(), v.description("the artifact's id in the author's session")),
        name: v.string(),
        kind: v.picklist(['md', 'html']),
        version: v.pipe(v.number(), v.integer(), v.minValue(1)),
        content: v.string(),
      }),
    )
    .output(SharedAiArtifactInfoSchema),
  getWWorkspaceAiSharedArtifactsStatus: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai/shared_artifacts/status',
      tags: ['ai'],
      summary: "get the calling user's share of one of their AI session artifacts",
      successDescription: 'the live share, if any, and how long shares last',
    })
    .input(v.object({ workspace: v.string(), artifact_id: v.string() }))
    .output(
      v.object({
        retention_secs: v.pipe(v.number(), v.integer()),
        share: v.optional(SharedAiArtifactInfoSchema),
      }),
    ),
  getWWorkspaceAiSharedArtifactsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai/shared_artifacts/list',
      tags: ['ai'],
      summary: "list the workspace's live shared AI session artifacts",
      description:
        'Every share still inside its retention window, newest first, without its content. Capped at 500.\n',
      successDescription: 'the live shares',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(SharedAiArtifactInfoSchema)),
  getWWorkspaceAiSharedArtifactsGetId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai/shared_artifacts/get/{id}',
      tags: ['ai'],
      summary: 'get a shared AI session artifact',
      successDescription: 'the shared artifact',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        SharedAiArtifactInfoSchema,
        v.object({
          content: v.string(),
          can_unshare: v.pipe(
            v.boolean(),
            v.description('whether the caller authored the share or is a workspace admin'),
          ),
        }),
      ]),
    ),
  deleteWWorkspaceAiSharedArtifactsDeleteId: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/ai/shared_artifacts/delete/{id}',
      tags: ['ai'],
      summary: 'stop sharing an AI session artifact',
      successDescription: 'share deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postWWorkspaceAiSharedSessionsShare: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai/shared_sessions/share',
      tags: ['ai'],
      summary: 'share an AI session transcript by link',
      description:
        'Stores a read-only snapshot of the session that members of the workspace can open by id, or anyone with the link once it is public. Sharing the same session again updates that snapshot and keeps its id.\n',
      successDescription: 'the shared snapshot',
    })
    .input(
      v.object({
        workspace: v.string(),
        session_id: v.pipe(v.string(), v.description("the session's id in the author's browser")),
        name: v.string(),
        is_public: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'left as it is on an existing share when absent; a new share starts private',
            ),
          ),
        ),
        message_count: v.pipe(v.number(), v.integer(), v.minValue(0)),
        snapshot: v.any(),
      }),
    )
    .output(SharedAiSessionInfoSchema),
  getWWorkspaceAiSharedSessionsStatus: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai/shared_sessions/status',
      tags: ['ai'],
      summary: "get the calling user's share of one of their AI sessions",
      successDescription: 'the share, if any',
    })
    .input(v.object({ workspace: v.string(), session_id: v.string() }))
    .output(v.partial(v.object({ share: SharedAiSessionInfoSchema }))),
  getWWorkspaceAiSharedSessionsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai/shared_sessions/list',
      tags: ['ai'],
      summary: "list the caller's shared AI sessions",
      description:
        "The caller's own shares and the ones they opened by link, most recently shared or opened first, without their snapshot. Capped at 500. `session_id` is set on the caller's own shares only, `opened_at` on the others.\n",
      successDescription: 'the shares',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.array(
        v.intersect([
          SharedAiSessionInfoSchema,
          v.object({
            mine: v.boolean(),
            session_id: v.optional(v.string()),
            opened_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('when the caller last opened this share by link'),
              ),
            ),
          }),
        ]),
      ),
    ),
  postWWorkspaceAiSharedSessionsSetPublicId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai/shared_sessions/set_public/{id}',
      tags: ['ai'],
      summary: 'make a shared AI session public, or reserve it to workspace members',
      successDescription: 'the updated share',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        is_public: v.boolean(),
      }),
    )
    .output(SharedAiSessionInfoSchema),
  getWWorkspaceAiUSharedSessionsGetId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai_u/shared_sessions/get/{id}',
      tags: ['ai'],
      summary: 'get a shared AI session',
      description:
        'A public share is served without authentication; any other one only to a member of the workspace.\n',
      successDescription: 'the shared session',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        SharedAiSessionInfoSchema,
        v.object({
          snapshot: v.any(),
          can_unshare: v.pipe(
            v.boolean(),
            v.description('whether the caller authored the share or is a workspace admin'),
          ),
          mine: v.pipe(v.boolean(), v.description('whether the caller authored the share')),
        }),
      ]),
    ),
  deleteWWorkspaceAiSharedSessionsOpenedId: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/ai/shared_sessions/opened/{id}',
      tags: ['ai'],
      summary: "remove a shared AI session from the caller's list",
      description: 'The share stays readable by link; opening it again lists it again.\n',
      successDescription: 'removed from the list',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  deleteWWorkspaceAiSharedSessionsDeleteId: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/ai/shared_sessions/delete/{id}',
      tags: ['ai'],
      summary: 'stop sharing an AI session',
      successDescription: 'share deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getWWorkspaceAppsGetDataVSecretWithExtension: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/get_data/v/{secretWithExtension}',
      tags: ['app'],
      summary: 'get raw app data by',
      successDescription: 'app details',
    })
    .input(v.object({ workspace: v.string(), secretWithExtension: v.string() })),
  getWWorkspaceAppsListSearch: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/list_search',
      tags: ['app'],
      summary: 'list apps for search',
      successDescription: 'app list',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.object({ path: v.string(), value: v.any() }))),
  getWWorkspaceAppsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/list',
      tags: ['app'],
      summary: 'list all apps',
      successDescription: 'All apps',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        order_desc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        created_by: v.optional(v.string()),
        path_start: v.optional(v.string()),
        path_exact: v.optional(v.string()),
        starred_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        with_deployment_msg: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        label: v.optional(v.string()),
      }),
    )
    .output(v.array(ListableAppSchema)),
  postWWorkspaceAppsCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps/create',
      tags: ['app'],
      summary: 'create app',
      successStatus: 201,
      successDescription: 'app created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        value: v.any(),
        summary: v.string(),
        policy: PolicySchema,
        deployment_message: v.optional(v.string()),
        custom_path: v.optional(v.string()),
        preserve_on_behalf_of: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
        skip_draft_deletion: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceAppsCreateRaw: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps/create_raw',
      tags: ['app'],
      summary: 'create app raw',
      successStatus: 201,
      successDescription: 'app created',
    })
    .input(v.object({ workspace: v.string() })),
  getWWorkspaceAppsExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/exists/{path}',
      tags: ['app'],
      summary: 'does an app exisst at path',
      successDescription: 'app exists',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  getWWorkspaceAppsGetPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/get/p/{path}',
      tags: ['app'],
      summary: 'get app by path',
      successDescription: 'app details',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        with_starred_info: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        raw_app: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([AppWithLastVersionSchema, UserDraftOverlaySchema])),
  postWWorkspaceAppsPreviewSdkToken: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps/preview_sdk_token',
      tags: ['app'],
      summary: "mint a frontend SDK token for the raw app editor's preview",
      successDescription: 'the token',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.pipe(v.string(), v.description('App being edited; may not be deployed yet.')),
        scopes: v.pipe(
          v.array(v.string()),
          v.description(
            "Scopes from the policy being edited. Capped by the curated allowlist and by the caller's own scopes, and minted as the caller, so it grants nothing they could not mint themselves.\n",
          ),
        ),
      }),
    ),
  getWWorkspaceAppsEmbedTokenPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/embed_token/p/{path}',
      tags: ['app'],
      summary: 'get app embed token by path',
      successDescription: 'embed token',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        sdk_consent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(EmbedTokenResponseSchema),
  getWWorkspaceAppsGetLitePath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/get/lite/{path}',
      tags: ['app'],
      summary: 'get app lite by path',
      successDescription: 'app lite details',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(AppWithLastVersionSchema),
  getWWorkspaceAppsHistoryPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/history/p/{path}',
      tags: ['app'],
      summary: 'get app history by path',
      successDescription: 'app history',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(AppHistorySchema)),
  getWWorkspaceAppsGetLatestVersionPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/get_latest_version/{path}',
      tags: ['app'],
      summary: "get apps's latest version",
      successDescription: 'App version',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(AppHistorySchema),
  getWWorkspaceAppsListPathsFromWorkspaceRunnableRunnableKindPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/list_paths_from_workspace_runnable/{runnable_kind}/{path}',
      tags: ['app'],
      summary: 'list app paths from workspace runnable',
      successDescription: 'list of app paths',
    })
    .input(
      v.object({
        workspace: v.string(),
        runnable_kind: v.picklist(['script', 'flow']),
        path: v.string(),
      }),
    )
    .output(v.array(v.string())),
  postWWorkspaceAppsHistoryUpdateAIdVVersion: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps/history_update/a/{id}/v/{version}',
      tags: ['app'],
      summary: 'update app history',
      successDescription: 'success',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        deployment_msg: v.optional(v.string()),
      }),
    ),
  getWWorkspaceAppsUGuestEntryPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps_u/guest_entry/{path}',
      tags: ['app'],
      summary: 'whether the app behind a share secret admits guests',
      description:
        "Unauthenticated: what a signed-out visitor reads to learn that signing in would let them in. 404 unless the app's execution mode is `guest`, and never on a deployment where guests are unavailable (the shared cloud), so it says nothing about apps that are not open to guests. Discloses only the app path, to a caller already holding the share secret.",
      successDescription: 'the app is open to guests',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(GuestEntrySchema),
  getWWorkspaceAppsUPublicAppPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps_u/public_app/{path}',
      tags: ['app'],
      summary: 'get public app by secret',
      successDescription: 'app details',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(AppWithLastVersionSchema),
  getWWorkspaceAppsUEmbedTokenSecret: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps_u/embed_token/{secret}',
      tags: ['app'],
      summary: 'get app embed token by secret',
      successDescription: 'embed token',
    })
    .input(
      v.object({
        workspace: v.string(),
        secret: v.string(),
        sdk_consent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(EmbedTokenResponseSchema),
  getWWorkspaceAppsUPublicResourcePath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps_u/public_resource/{path}',
      tags: ['app'],
      summary: 'get public resource',
      successDescription: 'resource value',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.any()),
  getWWorkspaceAppsSecretOfPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/secret_of/{path}',
      tags: ['app'],
      summary: 'get public secret of app',
      successDescription: 'app secret',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceAppsSecretOfLatestVersionPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/secret_of_latest_version/{path}',
      tags: ['app'],
      summary: 'get public secret of latest version of an app bundle',
      successDescription: 'app secret',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceAppsGetVId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/get/v/{id}',
      tags: ['app'],
      summary: 'get app by version',
      successDescription: 'app details',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(AppWithLastVersionSchema),
  deleteWWorkspaceAppsDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/apps/delete/{path}',
      tags: ['app'],
      summary: 'delete app',
      successDescription: 'app deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  postWWorkspaceAppsUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps/update/{path}',
      tags: ['app'],
      summary: 'update app',
      successDescription: 'app updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        summary: v.optional(v.string()),
        value: v.optional(v.any()),
        policy: v.optional(PolicySchema),
        execution_mode: v.optional(
          v.pipe(
            v.picklist(['viewer', 'publisher', 'guest', 'anonymous']),
            v.description(
              "Changes who may open the app and leaves the rest of the deployed policy, its run-as user included, as it is. Applied under the same lock as a deploy, so neither overwrites the other. Cannot be sent with `policy`, which states its own mode. When the app runs as another user, refused to a caller who is neither an admin nor in 'wm_deployers', and to an operator with builder rights even in 'wm_deployers'; they change the mode by deploying.",
            ),
          ),
        ),
        deployment_message: v.optional(v.string()),
        custom_path: v.optional(v.string()),
        preserve_on_behalf_of: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
        skip_draft_deletion: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            ),
          ),
        ),
        allow_kind_change: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
            ),
          ),
        ),
      }),
    )
    .output(AppDeployedSchema),
  postWWorkspaceAppsCreateRawSource: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps/create_raw_source',
      tags: ['app'],
      summary:
        "create a raw app from its sources, compiling them on a worker (which runs the app's own dependencies to do so)",
      successStatus: 201,
      successDescription: 'app created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        summary: v.string(),
        value: v.pipe(
          v.object({
            files: v.record(v.string(), v.string()),
            runnables: v.optional(v.object({})),
            data: v.optional(v.object({})),
          }),
          v.description(
            "The raw app's value. `files` maps each source path to its content and must contain an entry point; `runnables` and `data` are carried through unchanged.",
          ),
        ),
        policy: PolicySchema,
        deployment_message: v.optional(v.string()),
        custom_path: v.optional(v.string()),
        preserve_on_behalf_of: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
        skip_draft_deletion: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceAppsUpdateRawSourcePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps/update_raw_source/{path}',
      tags: ['app'],
      summary:
        "update a raw app from its sources, compiling them on a worker (which runs the app's own dependencies to do so)",
      successDescription: 'app updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        summary: v.optional(v.string()),
        value: v.pipe(
          v.object({
            files: v.record(v.string(), v.string()),
            runnables: v.optional(v.object({})),
            data: v.optional(v.object({})),
          }),
          v.description(
            "The raw app's value. `files` maps each source path (e.g. `/index.tsx`, `/App.tsx`, `/package.json`) to its content and must contain an entry point (`/index.tsx`, `/index.ts` or `/index.js`); `runnables` and `data` are carried through unchanged.",
          ),
        ),
        policy: v.optional(PolicySchema),
        deployment_message: v.optional(v.string()),
        custom_path: v.optional(v.string()),
        preserve_on_behalf_of: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
        skip_draft_deletion: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            ),
          ),
        ),
        allow_kind_change: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
            ),
          ),
        ),
      }),
    )
    .output(AppDeployedSchema),
  postWWorkspaceAppsUpdateRawPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps/update_raw/{path}',
      tags: ['app'],
      summary: 'update app',
      successDescription: 'app updated',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(AppDeployedSchema),
  getWWorkspaceAppsCustomPathExistsCustomPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/custom_path_exists/{custom_path}',
      tags: ['app'],
      summary: 'check if custom path exists',
      successDescription: 'custom path exists',
    })
    .input(v.object({ workspace: v.string(), custom_path: v.string() }))
    .output(v.boolean()),
  postWWorkspaceAppsSignS3Objects: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps/sign_s3_objects',
      tags: ['app'],
      summary:
        'sign s3 objects (caller must have S3 read permission on each key); the signed URLs can then be used by anonymous users in public apps',
      successDescription: 'signed s3 objects',
    })
    .input(
      v.object({
        workspace: v.string(),
        s3_objects: v.array(S3ObjectSchema),
        expiry_secs: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'how long the signature stays valid, in seconds. Defaults to 43200 (12h) and is clamped server-side to [60, 604800] (1 minute to 7 days).',
            ),
          ),
        ),
      }),
    )
    .output(v.array(S3ObjectSchema)),
  postWWorkspaceAppsUExecuteComponentPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps_u/execute_component/{path}',
      tags: ['app'],
      summary: 'executeComponent',
      successDescription: 'job uuid',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        component: v.string(),
        version: v.optional(v.pipe(v.number(), v.integer())),
        args: v.any(),
        raw_code: v.optional(
          v.object({
            content: v.string(),
            language: v.string(),
            path: v.optional(v.string()),
            lock: v.optional(v.string()),
            cache_ttl: v.optional(v.pipe(v.number(), v.integer())),
            tag: v.optional(v.string()),
            modules: v.optional(
              v.pipe(
                v.nullable(v.record(v.string(), ScriptModuleSchema)),
                v.description(
                  'Additional modules keyed by relative file path. Honored in preview only: a deployed app runs the modules stored with its runnable.',
                ),
              ),
            ),
          }),
        ),
        id: v.optional(v.pipe(v.number(), v.integer())),
        force_viewer_static_fields: v.optional(v.object({})),
        force_viewer_one_of_fields: v.optional(v.object({})),
        force_viewer_allow_user_resources: v.optional(v.array(v.string())),
        force_viewer_sensitive_inputs: v.optional(v.array(v.string())),
        force_viewer_delete_after_secs: v.optional(v.pipe(v.number(), v.integer())),
        run_query_params: v.optional(
          v.pipe(v.object({}), v.description('Runnable query parameters')),
        ),
        temp_script_refs: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description(
              'Map of relative-import script path -> temp storage hash. Only honored for inline-script (raw_code) execution so app dev resolves those imports from not-yet-deployed local content.',
            ),
          ),
        ),
        on_behalf_of: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Preview mode (force_viewer_static_fields set) only: run as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
            ),
          ),
        ),
        viewer_data_access: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "Preview mode only: the inline runnable's viewer_data_access policy setting (run mode reads it from the deployed policy).",
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceAppsUUploadS3FilePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps_u/upload_s3_file/{path}',
      tags: ['app'],
      summary: 'upload s3 file from app',
      successDescription: 'file uploaded',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        file_key: v.optional(v.string()),
        file_extension: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
        resource_type: v.optional(v.string()),
        storage: v.optional(v.string()),
        content_type: v.optional(v.string()),
        content_disposition: v.optional(v.string()),
      }),
    )
    .output(v.object({ file_key: v.string(), delete_token: v.string() })),
  deleteWWorkspaceAppsUDeleteS3File: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/apps_u/delete_s3_file',
      tags: ['app'],
      summary: 'delete s3 file from app',
      successDescription: 'file deleted',
    })
    .input(v.object({ workspace: v.string(), delete_token: v.string() })),
  getWWorkspaceAppsULoadFileMetadataPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps_u/load_file_metadata/{path}',
      tags: ['app'],
      summary: 'Load metadata of an s3 file on-behalf of the app author (deployed app)',
      successDescription: 'FileMetadata',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        file_key: v.string(),
        storage: v.optional(v.string()),
        sig: v.optional(v.string()),
        exp: v.optional(v.string()),
      }),
    )
    .output(WindmillFileMetadataSchema),
  getWWorkspaceAppsULoadFilePreviewPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps_u/load_file_preview/{path}',
      tags: ['app'],
      summary: 'Load a preview of an s3 file on-behalf of the app author (deployed app)',
      successDescription: 'FilePreview',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        file_key: v.string(),
        file_size_in_bytes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        file_mime_type: v.optional(v.string()),
        csv_separator: v.optional(v.string()),
        csv_has_header: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        read_bytes_from: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        read_bytes_length: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        storage: v.optional(v.string()),
        sig: v.optional(v.string()),
        exp: v.optional(v.string()),
      }),
    )
    .output(WindmillFilePreviewSchema),
  getWWorkspaceAppsULoadParquetPreviewPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps_u/load_parquet_preview/{path}',
      tags: ['app'],
      summary: 'Load a preview of a parquet file on-behalf of the app author (deployed app)',
      successDescription: 'Parquet Preview',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        file_key: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sort_col: v.optional(v.string()),
        sort_desc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        search_col: v.optional(v.string()),
        search_term: v.optional(v.string()),
        storage: v.optional(v.string()),
        filters: v.optional(v.string()),
        sig: v.optional(v.string()),
        exp: v.optional(v.string()),
      }),
    ),
  getWWorkspaceAppsULoadCsvPreviewPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps_u/load_csv_preview/{path}',
      tags: ['app'],
      summary: 'Load a preview of a csv file on-behalf of the app author (deployed app)',
      successDescription: 'Csv Preview',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        file_key: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sort_col: v.optional(v.string()),
        sort_desc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        search_col: v.optional(v.string()),
        search_term: v.optional(v.string()),
        storage: v.optional(v.string()),
        csv_separator: v.optional(v.string()),
        csv_has_header: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        filters: v.optional(v.string()),
        sig: v.optional(v.string()),
        exp: v.optional(v.string()),
      }),
    ),
  getWWorkspaceAppsULoadTableCountPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps_u/load_table_count/{path}',
      tags: ['app'],
      summary: 'Load the table row count on-behalf of the app author (deployed app)',
      successDescription: 'Table count',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        file_key: v.string(),
        search_col: v.optional(v.string()),
        search_term: v.optional(v.string()),
        storage: v.optional(v.string()),
        csv_separator: v.optional(v.string()),
        csv_has_header: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        filters: v.optional(v.string()),
        sig: v.optional(v.string()),
        exp: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ count: v.number() }))),
  getWWorkspaceAppsUDownloadS3ParquetFileAsCsvPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps_u/download_s3_parquet_file_as_csv/{path}',
      tags: ['app'],
      summary: 'Download a parquet s3 file as csv on-behalf of the app author (deployed app)',
      successDescription: 'The downloaded file',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        file_key: v.string(),
        storage: v.optional(v.string()),
        sig: v.optional(v.string()),
        exp: v.optional(v.string()),
      }),
    ),
  postWWorkspaceJobsRunFPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run/f/{path}',
      tags: ['job'],
      summary: 'run flow by path',
      successStatus: 201,
      successDescription: 'job created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        scheduled_for: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        scheduled_in_secs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tag: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        include_header: v.optional(v.string()),
        invisible_to_owner: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        memory_id: v.optional(v.string()),
        take_over: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  postWWorkspaceJobsRunFvVersion: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run/fv/{version}',
      tags: ['job'],
      summary: 'run flow by version',
      successStatus: 201,
      successDescription: 'job created',
    })
    .input(
      v.object({
        workspace: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        scheduled_for: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        scheduled_in_secs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tag: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        include_header: v.optional(v.string()),
        invisible_to_owner: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        memory_id: v.optional(v.string()),
        take_over: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  postWWorkspaceJobsRunBatchRerunJobs: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run/batch_rerun_jobs',
      tags: ['job'],
      summary: 're-run multiple jobs',
      description:
        "Re-runs each job and marks every failed or canceled original that was re-run as resolved, with the new job's id in its note. Operators re-run without resolving.",
      successStatus: 201,
      successDescription:
        "stream of created job uuids separated by \\n. Lines may start with 'Error:'",
    })
    .input(
      v.object({
        workspace: v.string(),
        job_ids: v.array(v.string()),
        script_options_by_path: v.record(
          v.string(),
          v.partial(
            v.object({
              input_transforms: v.record(v.string(), InputTransformSchema),
              use_latest_version: v.boolean(),
            }),
          ),
        ),
        flow_options_by_path: v.record(
          v.string(),
          v.partial(
            v.object({
              input_transforms: v.record(v.string(), InputTransformSchema),
              use_latest_version: v.boolean(),
            }),
          ),
        ),
      }),
    ),
  postWWorkspaceJobsRestartFId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/restart/f/{id}',
      tags: ['job'],
      summary: 'restart a completed flow at a given step',
      successStatus: 201,
      successDescription: 'job created',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        scheduled_for: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        scheduled_in_secs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tag: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        include_header: v.optional(v.string()),
        invisible_to_owner: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        step_id: v.pipe(
          v.string(),
          v.description(
            'top-level step id to restart the flow from (or the outermost container when restarting at a nested step)',
          ),
        ),
        branch_or_iteration_n: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'for branchall or loop at the top level, the iteration at which the flow should restart (optional)',
            ),
          ),
        ),
        flow_version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'specific flow version to use for restart (optional, uses current version if not specified)',
            ),
          ),
        ),
        failed_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'for a parallel for-loop or branch-all at the restart point (`step_id`, or the last `nested_path` entry), keep the iterations (branches) that succeeded and rerun only the others from their first step, each in its original position. Cannot be combined with an iteration to restart at on that same step.',
            ),
          ),
        ),
        from_failed_step: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'with `failed_only`, resume each failed iteration (branch) at the step where it failed, keeping the steps before it, rather than rerunning it from its first step.',
            ),
          ),
        ),
        nested_path: v.optional(
          v.pipe(
            v.array(
              v.object({
                step_id: v.pipe(v.string(), v.description('step id at this nesting level')),
                branch_or_iteration_n: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'for ForLoop containers, the iteration to restart at (0-based; iterations 0..n-1 are preserved)',
                    ),
                  ),
                ),
              }),
            ),
            v.description(
              "path of additional steps to descend into AFTER `step_id`. Each entry represents one level of nesting inside the spawned child of the previous level's container (BranchOne / sequential ForLoop iteration / Subflow). When non-empty, the actual restart point is the LAST entry's step_id.",
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceJobsRunHHash: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run/h/{hash}',
      tags: ['job'],
      summary: 'run script by hash',
      successStatus: 201,
      successDescription: 'job created',
    })
    .input(
      v.object({
        workspace: v.string(),
        hash: v.string(),
        scheduled_for: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        scheduled_in_secs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        skip_preprocessor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        tag: v.optional(v.string()),
        cache_ttl: v.optional(v.string()),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        retry: v.optional(v.string()),
        include_header: v.optional(v.string()),
        invisible_to_owner: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  postWWorkspaceJobsRunPreview: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run/preview',
      tags: ['job'],
      summary: 'run script preview',
      successStatus: 201,
      successDescription: 'job created',
    })
    .input(
      v.object({
        workspace: v.string(),
        include_header: v.optional(v.string()),
        invisible_to_owner: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        content: v.optional(v.pipe(v.string(), v.description('The code to run'))),
        path: v.optional(v.pipe(v.string(), v.description('The path to the script'))),
        script_hash: v.optional(v.pipe(v.string(), v.description('The hash of the script'))),
        args: ScriptArgsSchema,
        language: v.optional(ScriptLangSchema),
        tag: v.optional(v.string()),
        kind: v.optional(v.picklist(['code', 'identity', 'http'])),
        dedicated_worker: v.optional(v.boolean()),
        lock: v.optional(v.string()),
        flow_path: v.optional(v.string()),
        modules: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), ScriptModuleSchema)),
            v.description('Additional script modules keyed by relative file path'),
          ),
        ),
        temp_script_refs: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description(
              'Map of relative-import script path -> temp storage hash so the preview job resolves those imports from not-yet-deployed local content instead of the deployed script',
            ),
          ),
        ),
        on_behalf_of: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
            ),
          ),
        ),
        viewer_data_access: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "Data table and object storage access as the caller rather than as the job's identity, as a full-code app's inline runnable flagged viewer_data_access does for its viewer.",
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceJobsRunInlinePreview: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_inline/preview',
      tags: ['job'],
      summary: 'run script preview without starting a new job',
      successDescription: 'script result',
    })
    .input(
      v.object({
        workspace: v.string(),
        content: v.pipe(v.string(), v.description('The code to run')),
        args: ScriptArgsSchema,
        language: ScriptLangSchema,
      }),
    )
    .output(v.any()),
  postWWorkspaceJobsRunInlinePPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_inline/p/{path}',
      tags: ['job'],
      summary: 'run script by path without starting a new job',
      successDescription: 'script result',
    })
    .input(
      v.object({ workspace: v.string(), path: v.string(), args: v.optional(ScriptArgsSchema) }),
    )
    .output(v.any()),
  postWWorkspaceJobsRunInlineHHash: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_inline/h/{hash}',
      tags: ['job'],
      summary: 'run script by hash without starting a new job',
      successDescription: 'script result',
    })
    .input(
      v.object({ workspace: v.string(), hash: v.string(), args: v.optional(ScriptArgsSchema) }),
    )
    .output(v.any()),
  postWWorkspaceJobsRunWaitResultPreview: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_wait_result/preview',
      tags: ['job'],
      summary: 'run script preview and wait for result',
      successDescription: 'job result',
    })
    .input(
      v.object({
        workspace: v.string(),
        content: v.optional(v.pipe(v.string(), v.description('The code to run'))),
        path: v.optional(v.pipe(v.string(), v.description('The path to the script'))),
        script_hash: v.optional(v.pipe(v.string(), v.description('The hash of the script'))),
        args: ScriptArgsSchema,
        language: v.optional(ScriptLangSchema),
        tag: v.optional(v.string()),
        kind: v.optional(v.picklist(['code', 'identity', 'http'])),
        dedicated_worker: v.optional(v.boolean()),
        lock: v.optional(v.string()),
        flow_path: v.optional(v.string()),
        modules: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), ScriptModuleSchema)),
            v.description('Additional script modules keyed by relative file path'),
          ),
        ),
        temp_script_refs: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description(
              'Map of relative-import script path -> temp storage hash so the preview job resolves those imports from not-yet-deployed local content instead of the deployed script',
            ),
          ),
        ),
        on_behalf_of: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
            ),
          ),
        ),
        viewer_data_access: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "Data table and object storage access as the caller rather than as the job's identity, as a full-code app's inline runnable flagged viewer_data_access does for its viewer.",
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
  postWWorkspaceJobsWorkflowAsCodeJobIdEntrypoint: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/workflow_as_code/{job_id}/{entrypoint}',
      tags: ['job'],
      summary: 'run code-workflow task',
      successStatus: 201,
      successDescription: 'job created',
    })
    .input(
      v.object({
        workspace: v.string(),
        job_id: v.string(),
        entrypoint: v.string(),
        args: ScriptArgsSchema,
      }),
    ),
  postWWorkspaceJobsRunDependencies: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run/dependencies',
      tags: ['job'],
      summary: 'run a one-off dependencies job',
      successStatus: 201,
      successDescription: 'dependency job result',
    })
    .input(
      v.object({
        workspace: v.string(),
        raw_scripts: v.array(RawScriptForDependenciesSchema),
        entrypoint: v.string(),
      }),
    )
    .output(v.object({ lock: v.string() })),
  postWWorkspaceJobsRunDependenciesAsync: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run/dependencies_async',
      tags: ['job'],
      summary: 'queue a one-off dependencies job and return the job uuid',
      successStatus: 201,
      successDescription: 'dependency job created',
    })
    .input(
      v.object({
        workspace: v.string(),
        raw_scripts: v.array(RawScriptForDependenciesSchema),
        entrypoint: v.string(),
      }),
    ),
  postWWorkspaceJobsRunFlowDependenciesAsync: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run/flow_dependencies_async',
      tags: ['job'],
      summary: 'queue a one-off flow dependencies job and return the job uuid',
      successStatus: 201,
      successDescription: 'flow dependencies job created',
    })
    .input(v.object({ workspace: v.string(), path: v.string(), flow_value: FlowValueSchema })),
  postWWorkspaceJobsRunFlowTestPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run/flow_test/{path}',
      tags: ['job'],
      summary: 'run a deployed flow with some steps overridden, for tests',
      description:
        'Runs the latest deployed version of the flow as a flow preview, with each step named in `steps` either mocked (`{"return_value": ...}`) or replaced by a function of the code of `caller_job_id` (`{"function": "<name>"}`), called with the step\'s inputs. Needs the same rights as a flow preview.',
      successStatus: 201,
      successDescription: 'job created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        args: v.optional(ScriptArgsSchema),
        steps: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.partial(
                v.object({
                  return_value: v.pipe(
                    v.any(),
                    v.description('the step is skipped and returns this value'),
                  ),
                  function: v.pipe(
                    v.string(),
                    v.description(
                      'name of a function of the code of `caller_job_id` that runs instead of the step (exported, in TypeScript)',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'step id -> override. A step inside a subflow is named by the path of step ids to it, `sub:inner` for step `inner` of the subflow that step `sub` calls.',
            ),
          ),
        ),
        caller_job_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'the job whose code defines the replacing functions, usually the calling test; a script run or a script preview. Required with a `function` override.',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceJobsRunPreviewFlow: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run/preview_flow',
      tags: ['job'],
      summary: 'run flow preview',
      successStatus: 201,
      successDescription: 'job created',
    })
    .input(
      v.object({
        workspace: v.string(),
        include_header: v.optional(v.string()),
        invisible_to_owner: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        memory_id: v.optional(v.string()),
        take_over: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        value: FlowValueSchema,
        path: v.optional(v.string()),
        args: ScriptArgsSchema,
        tag: v.optional(v.string()),
        restarted_from: v.optional(RestartedFromSchema),
        temp_script_refs: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description(
              'Map of relative-import script path -> temp storage hash, propagated to each flow step so inline-script relative imports resolve from not-yet-deployed local content instead of the deployed script',
            ),
          ),
        ),
        on_behalf_of: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceJobsRunAgentPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run/agent/{path}',
      tags: ['job'],
      summary: 'run a saved AI agent',
      description:
        "Runs the `ai_agent` resource at `path` as stored, for any caller who can read it\n(operators included). The run is the caller's, or the agent's `on_behalf_of` when its\n`run_on_behalf_of` is set; the caller's inputs may then not reference variables or\nresources. With `memory_id`, the run is a turn\nof the caller's conversation with the agent; without, a single run.\n",
      successStatus: 201,
      successDescription: 'job created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        memory_id: v.optional(v.string()),
        take_over: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        user_message: v.optional(v.string()),
        user_attachments: v.optional(v.array(v.any())),
        previous_messages: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              "The history to answer from, as chat messages, when the agent's memory is off.\nAn agent with managed memory reads its conversation instead and ignores this.\n",
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceJobsRunWaitResultPreviewFlow: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_wait_result/preview_flow',
      tags: ['job'],
      summary: 'run flow preview and wait for result',
      successDescription: 'job result',
    })
    .input(
      v.object({
        workspace: v.string(),
        memory_id: v.optional(v.string()),
        take_over: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        value: FlowValueSchema,
        path: v.optional(v.string()),
        args: ScriptArgsSchema,
        tag: v.optional(v.string()),
        restarted_from: v.optional(RestartedFromSchema),
        temp_script_refs: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description(
              'Map of relative-import script path -> temp storage hash, propagated to each flow step so inline-script relative imports resolve from not-yet-deployed local content instead of the deployed script',
            ),
          ),
        ),
        on_behalf_of: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
  postWWorkspaceJobsRunDynamicSelect: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run/dynamic_select',
      tags: ['job'],
      summary: 'run dynamic select helper function',
      successStatus: 201,
      successDescription: 'dynamic select job created',
    })
    .input(
      v.object({
        workspace: v.string(),
        entrypoint_function: v.pipe(
          v.string(),
          v.description('Name of the function to execute for dynamic select'),
        ),
        args: v.optional(v.pipe(v.object({}), v.description('Arguments to pass to the function'))),
        runnable_ref: v.union([
          v.object({
            source: v.literal('deployed'),
            path: v.pipe(v.string(), v.description('Path to the deployed script or flow')),
            runnable_kind: RunnableKindSchema,
          }),
          v.object({
            source: v.literal('inline'),
            code: v.pipe(v.string(), v.description('Code content for inline execution')),
            language: v.optional(ScriptLangSchema),
          }),
        ]),
      }),
    ),
  getWWorkspaceJobsQueueList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/queue/list',
      tags: ['job'],
      summary: 'list all queued jobs',
      successDescription: 'All queued jobs',
    })
    .input(
      v.object({
        workspace: v.string(),
        order_desc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        created_by: v.optional(v.string()),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        worker: v.optional(v.string()),
        script_path_exact: v.optional(v.string()),
        script_path_start: v.optional(v.string()),
        schedule_path: v.optional(v.string()),
        trigger_path: v.optional(v.string()),
        trigger_kind: v.optional(v.string()),
        script_hash: v.optional(v.string()),
        started_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        started_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        success: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        scheduled_for_before_now: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        job_kinds: v.optional(v.string()),
        suspended: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        running: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        args: v.optional(v.string()),
        result: v.optional(v.string()),
        allow_wildcards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        tag: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        all_workspaces: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_not_schedule: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(QueuedJobSchema)),
  getWWorkspaceJobsQueueCount: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/queue/count',
      tags: ['job'],
      summary: 'get queue count',
      successDescription: 'queue count',
    })
    .input(
      v.object({
        workspace: v.string(),
        all_workspaces: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.object({
        database_length: v.pipe(v.number(), v.integer()),
        suspended: v.optional(v.pipe(v.number(), v.integer())),
      }),
    ),
  getWWorkspaceJobsOldest: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/oldest',
      tags: ['job'],
      summary: 'get the creation date of the oldest job',
      successDescription: 'creation date of the oldest job, absent when there is none',
    })
    .input(
      v.object({
        workspace: v.string(),
        all_workspaces: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          created_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
  getWWorkspaceJobsCompletedCount: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/completed/count',
      tags: ['job'],
      summary: 'get completed count',
      successDescription: 'completed count',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.object({ database_length: v.pipe(v.number(), v.integer()) })),
  getWWorkspaceJobsCompletedCountJobs: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/completed/count_jobs',
      tags: ['job'],
      summary: 'count number of completed jobs with filter',
      successDescription: 'Count of completed jobs',
    })
    .input(
      v.object({
        workspace: v.string(),
        completed_after_s_ago: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        success: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        tags: v.optional(v.string()),
        all_workspaces: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.pipe(v.number(), v.integer())),
  getWWorkspaceJobsListFilteredUuids: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/list_filtered_uuids',
      tags: ['job'],
      summary: 'get the ids of all jobs matching the given filters',
      successDescription: 'uuids of jobs',
    })
    .input(
      v.object({
        workspace: v.string(),
        order_desc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        created_by: v.optional(v.string()),
        label: v.optional(v.string()),
        worker: v.optional(v.string()),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        script_path_exact: v.optional(v.string()),
        script_path_start: v.optional(v.string()),
        schedule_path: v.optional(v.string()),
        script_hash: v.optional(v.string()),
        started_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        started_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        completed_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        completed_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_before_queue: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_after_queue: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        running: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        scheduled_for_before_now: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        job_kinds: v.optional(v.string()),
        suspended: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        args: v.optional(v.string()),
        tag: v.optional(v.string()),
        result: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        is_skipped: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        resolved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_flow_step: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        has_null_parent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        success: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        status: v.optional(v.picklist(['success', 'failure', 'canceled', 'skipped'])),
        all_workspaces: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_not_schedule: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(v.string())),
  getWWorkspaceJobsQueueListFilteredUuids: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/queue/list_filtered_uuids',
      tags: ['job'],
      summary: 'get the ids of all queued jobs matching the given filters',
      successDescription: 'uuids of jobs',
    })
    .input(
      v.object({
        workspace: v.string(),
        order_desc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        created_by: v.optional(v.string()),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        script_path_exact: v.optional(v.string()),
        script_path_start: v.optional(v.string()),
        schedule_path: v.optional(v.string()),
        script_hash: v.optional(v.string()),
        started_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        started_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        success: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        scheduled_for_before_now: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        job_kinds: v.optional(v.string()),
        suspended: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        running: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        args: v.optional(v.string()),
        result: v.optional(v.string()),
        allow_wildcards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        tag: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        concurrency_key: v.optional(v.string()),
        has_null_parent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        all_workspaces: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_not_schedule: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(v.string())),
  postWWorkspaceJobsQueueRunNowId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/queue/run_now/{id}',
      tags: ['job'],
      summary: 'start a queued job scheduled for later now',
      description:
        "Moves the start of a queued job that is waiting for a future time (scheduled, debounced,\nre-scheduled by a concurrency limit, or a flow step waiting on a sleep or a retry delay)\nto now, keeping the same job id. A job with a\nconcurrency limit is still checked against its limit when it is pulled. A schedule's\nupcoming tick is refused, since the schedule would queue that tick again.\n",
      successDescription: 'job id',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postWWorkspaceJobsQueueCancelSelection: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/queue/cancel_selection',
      tags: ['job'],
      summary: 'cancel jobs based on the given uuids',
      successDescription: 'uuids of canceled jobs',
    })
    .input(
      v.object({
        workspace: v.string(),
        force_cancel: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        all_workspaces: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(v.string())),
  getWWorkspaceJobsGetOtelTracesId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/get_otel_traces/{id}',
      tags: ['job'],
      summary: 'get OpenTelemetry traces for a job',
      successDescription: 'list of OTEL Span objects (compatible with OpenTelemetry Span proto)',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(v.object({}))),
  postWWorkspaceTriggerTriggerKindResumeSuspendedTriggerJobsTriggerPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/trigger/{trigger_kind}/resume_suspended_trigger_jobs/{trigger_path}',
      tags: ['trigger'],
      summary: 'resume all suspended jobs for a specific trigger',
      successDescription: 'confirmation message',
    })
    .input(
      v.object({
        workspace: v.string(),
        trigger_kind: JobTriggerKindSchema,
        trigger_path: v.string(),
        job_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Optional list of specific job UUIDs to reassign. If not provided, all suspended jobs for the trigger will be reassigned.',
            ),
          ),
        ),
      }),
    )
    .output(v.string()),
  postWWorkspaceTriggerTriggerKindCancelSuspendedTriggerJobsTriggerPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/trigger/{trigger_kind}/cancel_suspended_trigger_jobs/{trigger_path}',
      tags: ['trigger'],
      summary: 'cancel all suspended jobs for a specific trigger',
      successDescription: 'confirmation message',
    })
    .input(
      v.object({
        workspace: v.string(),
        trigger_kind: JobTriggerKindSchema,
        trigger_path: v.string(),
        job_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Optional list of specific job UUIDs to cancel. If not provided, all suspended jobs for the trigger will be canceled.',
            ),
          ),
        ),
      }),
    )
    .output(v.string()),
  getWWorkspaceJobsCompletedList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/completed/list',
      tags: ['job'],
      summary: 'list all completed jobs',
      successDescription: 'All completed jobs',
    })
    .input(
      v.object({
        workspace: v.string(),
        order_desc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        created_by: v.optional(v.string()),
        label: v.optional(v.string()),
        worker: v.optional(v.string()),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        script_path_exact: v.optional(v.string()),
        script_path_start: v.optional(v.string()),
        schedule_path: v.optional(v.string()),
        script_hash: v.optional(v.string()),
        started_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        started_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        success: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        status: v.optional(v.picklist(['success', 'failure', 'canceled', 'skipped'])),
        job_kinds: v.optional(v.string()),
        args: v.optional(v.string()),
        result: v.optional(v.string()),
        allow_wildcards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        tag: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        is_skipped: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        resolved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_flow_step: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        has_null_parent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_not_schedule: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(CompletedJobSchema)),
  getWWorkspaceJobsCompletedExport: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/completed/export',
      tags: ['job'],
      summary: 'export all completed jobs for backup/migration',
      successDescription: 'All completed jobs exported',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(ExportableCompletedJobSchema)),
  postWWorkspaceJobsCompletedImport: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/completed/import',
      tags: ['job'],
      summary: 'import completed jobs from backup/migration',
      successDescription: 'Successfully imported completed jobs',
    })
    .input(v.object({ workspace: v.string() })),
  getWWorkspaceJobsQueueExport: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/queue/export',
      tags: ['job'],
      summary: 'export all queued jobs for backup/migration',
      successDescription: 'All queued jobs exported',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(ExportableQueuedJobSchema)),
  postWWorkspaceJobsQueueImport: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/queue/import',
      tags: ['job'],
      summary: 'import queued jobs from backup/migration',
      successDescription: 'Successfully imported queued jobs',
    })
    .input(v.object({ workspace: v.string() })),
  postWWorkspaceJobsDelete: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/delete',
      tags: ['job'],
      summary: 'delete jobs by IDs from all related tables',
      successDescription: 'Successfully deleted jobs',
    })
    .input(v.object({ workspace: v.string() })),
  getWWorkspaceJobsRecentRuns: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/recent_runs',
      tags: ['job'],
      summary: 'list what ran recently, one entry per script, flow or agent',
      successDescription:
        'runs that completed in the window or are running, grouped by item, newest run first',
    })
    .input(
      v.object({
        workspace: v.string(),
        folder: v.optional(v.string()),
        failed_ids_kind: v.optional(v.picklist(['script', 'flow', 'agent'])),
        failed_ids_path: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        window_hours: v.pipe(v.number(), v.integer()),
        capped: v.pipe(
          v.boolean(),
          v.description(
            'the window holds more runs than were read, so counts cover the newest ones only',
          ),
        ),
        total_runs: v.pipe(v.number(), v.integer()),
        failed_runs: v.pipe(v.number(), v.integer()),
        failing_items: v.pipe(v.number(), v.integer()),
        running_items: v.pipe(v.number(), v.integer()),
        items: v.array(
          v.object({
            path: v.string(),
            kind: v.picklist(['script', 'flow', 'agent']),
            summary: v.optional(v.string()),
            status: RecentRunStatusSchema,
            failed_runs: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'unresolved failed runs of the item over the whole window, not only those in runs',
              ),
            ),
            failed_run_ids: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                ),
                v.description(
                  'the ids of those failed runs, only for the item named by failed_ids_kind and failed_ids_path',
                ),
              ),
            ),
            runs: v.array(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                status: RecentRunStatusSchema,
                ran_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'when the run started, or was created for one that has not reported a start',
                  ),
                ),
                duration_ms: v.optional(v.pipe(v.number(), v.integer())),
              }),
            ),
          }),
        ),
        hidden_items: v.pipe(
          v.array(RecentRunHiddenItemSchema),
          v.description(
            'the items the caller hid, within the folder, whether or not they ran in the window; their runs are left out of items and of every count',
          ),
        ),
      }),
    ),
  postWWorkspaceJobsRecentRunsHide: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/recent_runs/hide',
      tags: ['job'],
      summary: "hide items from the caller's recently run list",
      successDescription: 'items hidden',
    })
    .input(
      v.object({
        workspace: v.string(),
        items: v.array(
          v.object({ kind: v.picklist(['script', 'flow', 'agent']), path: v.string() }),
        ),
      }),
    ),
  postWWorkspaceJobsRecentRunsUnhide: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/recent_runs/unhide',
      tags: ['job'],
      summary: "bring items back to the caller's recently run list",
      successDescription: 'items brought back',
    })
    .input(
      v.object({
        workspace: v.string(),
        items: v.array(
          v.object({ kind: v.picklist(['script', 'flow', 'agent']), path: v.string() }),
        ),
      }),
    ),
  getWWorkspaceJobsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/list',
      tags: ['job'],
      summary: 'list all jobs',
      successDescription: 'All jobs',
    })
    .input(
      v.object({
        workspace: v.string(),
        created_by: v.optional(v.string()),
        label: v.optional(v.string()),
        worker: v.optional(v.string()),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        script_path_exact: v.optional(v.string()),
        script_path_start: v.optional(v.string()),
        schedule_path: v.optional(v.string()),
        script_hash: v.optional(v.string()),
        started_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        started_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        completed_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        completed_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_before_queue: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_after_queue: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        running: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        scheduled_for_before_now: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        job_kinds: v.optional(v.string()),
        suspended: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        args: v.optional(v.string()),
        tag: v.optional(v.string()),
        result: v.optional(v.string()),
        allow_wildcards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        trigger_kind: v.optional(v.string()),
        is_skipped: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        resolved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_flow_step: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        has_null_parent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        success: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        status: v.optional(v.picklist(['success', 'failure', 'canceled', 'skipped'])),
        all_workspaces: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_not_schedule: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        excludes_entrypoint_override: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        broad_filter: v.optional(v.string()),
      }),
    )
    .output(v.array(JobSchema)),
  getJobsDbClock: oc
    .route({
      method: 'GET',
      path: '/jobs/db_clock',
      tags: ['job'],
      summary: 'get db clock',
      successDescription: 'the timestamp of the db that can be used to compute the drift',
    })
    .output(v.pipe(v.number(), v.integer())),
  getJobsCompletedCountByTag: oc
    .route({
      method: 'GET',
      path: '/jobs/completed/count_by_tag',
      tags: ['job'],
      summary: 'Count jobs by tag',
      successDescription: 'Job counts by tag',
    })
    .input(
      v.object({
        horizon_secs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        workspace_id: v.optional(v.string()),
      }),
    )
    .output(v.array(v.object({ tag: v.string(), count: v.pipe(v.number(), v.integer()) }))),
  getWWorkspaceJobsUGetId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get/{id}',
      tags: ['job'],
      summary: 'get job',
      successDescription: 'job details',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        no_logs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        no_code: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        approval_token: v.optional(v.string()),
      }),
    )
    .output(JobSchema),
  getWWorkspaceJobsUGetRootJobIdId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get_root_job_id/{id}',
      tags: ['job'],
      summary: 'get root job id',
      successDescription: 'get root job id',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.string()),
  getWWorkspaceJobsWorkerIsDrainingId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/worker_is_draining/{id}',
      tags: ['job'],
      summary: 'whether the worker running this job is draining',
      description:
        'True once the worker running the job has received its shutdown signal. The worker\nstill waits for the job to finish, so a long-running job can poll this to exit early.\nFalse when the job is not currently running on a worker.\n',
      successDescription: 'whether the worker running this job is draining',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.boolean()),
  getWWorkspaceJobsUGetLogsId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get_logs/{id}',
      tags: ['job'],
      summary: 'get job logs',
      successDescription: 'job details',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        remove_ansi_warnings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getWWorkspaceJobsUGetFlowAllLogsId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get_flow_all_logs/{id}',
      tags: ['job'],
      summary: 'get all logs for a flow job',
      successDescription: 'concatenated logs of all flow steps',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getWWorkspaceJobsUGetFlowAllLogsStructuredId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get_flow_all_logs_structured/{id}',
      tags: ['job'],
      summary: 'get all logs for a flow job in a structured format',
      successDescription: 'structured logs of all flow steps, one entry per job',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.object({
          job_id: v.string(),
          label: v.pipe(
            v.string(),
            v.description("human-readable label describing the job's position in the flow tree"),
          ),
          kind: v.pipe(v.string(), v.description('job kind (script, flow, forloopflow, ...)')),
          flow_step_id: v.optional(v.nullable(v.string())),
          step_path: v.optional(
            v.pipe(v.nullable(v.string()), v.description('materialized step path (e.g. "a/b")')),
          ),
          depth: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('depth in the flow tree (0 for the root flow job)'),
          ),
          parent_module_type: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('parent module type (forloopflow, branchall, ...)'),
            ),
          ),
          sibling_index: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('1-based index of this job among siblings sharing the same step'),
          ),
          sibling_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('total number of siblings sharing the same step'),
          ),
          logs: v.string(),
        }),
      ),
    ),
  getWWorkspaceJobsUGetFlowAllResultsId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get_flow_all_results/{id}',
      tags: ['job'],
      summary: "get statuses and truncated results for all jobs of a flow job's execution tree",
      successDescription:
        "per-job statuses and truncated results of the flow's execution tree, or the single resolved entry when step is provided",
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        max_result_len: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        step: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        enclosing_job: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'set when the requested job is itself a step of a larger flow run; id of the flow run directly enclosing it',
            ),
          ),
        ),
        entries: v.array(
          v.object({
            job_id: v.string(),
            label: v.pipe(
              v.string(),
              v.description("human-readable label describing the job's position in the flow tree"),
            ),
            kind: v.pipe(v.string(), v.description('job kind (script, flow, forloopflow, ...)')),
            flow_step_id: v.optional(v.nullable(v.string())),
            step_path: v.optional(
              v.pipe(v.nullable(v.string()), v.description('materialized step path (e.g. "a/b")')),
            ),
            depth: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('depth in the flow tree (0 for the root flow job)'),
            ),
            parent_module_type: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('parent module type (forloopflow, branchall, ...)'),
              ),
            ),
            sibling_index: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('1-based index of this job among siblings sharing the same step'),
            ),
            sibling_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('total number of siblings sharing the same step'),
            ),
            status: v.picklist([
              'success',
              'failure',
              'canceled',
              'skipped',
              'suspended',
              'running',
              'queued',
            ]),
            success: v.optional(v.boolean()),
            duration_ms: v.optional(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            started_at: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            result_prefix: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'result JSON text truncated to the per-entry budget; absent until the job has completed',
                ),
              ),
            ),
            result_length: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'full length in characters of the result JSON text (greater than the prefix length when truncated)',
                ),
              ),
            ),
          }),
        ),
        truncated: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'true when the tree has more jobs than the entry cap; entries then hold the depth-first prefix',
            ),
          ),
        ),
        scope_filtered: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "true when the caller's token is tag-scoped; steps running on other tags are omitted",
            ),
          ),
        ),
        step_error: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'set when step was provided but could not be resolved; a diagnostic listing available step ids or iteration statuses',
            ),
          ),
        ),
      }),
    ),
  getWWorkspaceJobsUGetCompletedLogsTailId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get_completed_logs_tail/{id}',
      tags: ['job'],
      summary: 'get completed job logs tail',
      successDescription: 'completed job logs tail',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getWWorkspaceJobsUGetArgsId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get_args/{id}',
      tags: ['job'],
      summary: 'get job args',
      successDescription: 'job args',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.any()),
  postWWorkspaceJobsUQueueGetStartedAtByIds: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs_u/queue/get_started_at_by_ids',
      tags: ['job'],
      summary: 'get started at by ids',
      successDescription: 'started at by ids',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  getWWorkspaceJobsUGetupdateId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/getupdate/{id}',
      tags: ['job'],
      summary: 'get job updates',
      successDescription: 'job details',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        running: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        log_offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        stream_offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        get_progress: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        no_logs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          running: v.boolean(),
          completed: v.boolean(),
          new_logs: v.string(),
          log_offset: v.pipe(v.number(), v.integer()),
          mem_peak: v.pipe(v.number(), v.integer()),
          progress: v.pipe(v.number(), v.integer()),
          stream_offset: v.pipe(v.number(), v.integer()),
          new_result_stream: v.string(),
          flow_status: FlowStatusSchema,
          workflow_as_code_status: WorkflowStatusSchema,
        }),
      ),
    ),
  getWWorkspaceJobsUGetupdateSseId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/getupdate_sse/{id}',
      tags: ['job'],
      summary: 'get job updates via server-sent events',
      successDescription: 'server-sent events stream of job updates',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        running: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        log_offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        stream_offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        get_progress: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        only_result: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        no_logs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fast: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getWWorkspaceJobsUGetLogFilePath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get_log_file/{path}',
      tags: ['job'],
      summary: 'get log file from object store',
      successDescription: 'job log',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceJobsUGetFlowDebugInfoId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get_flow_debug_info/{id}',
      tags: ['job'],
      summary: 'get flow debug info',
      successDescription: 'flow debug info details',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.any()),
  getWWorkspaceJobsUCompletedGetId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/completed/get/{id}',
      tags: ['job'],
      summary: 'get completed job',
      successDescription: 'job details',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CompletedJobSchema),
  getWWorkspaceJobsUCompletedGetResultId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/completed/get_result/{id}',
      tags: ['job'],
      summary: 'get completed job result',
      successDescription: 'result',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        suspended_job: v.optional(v.string()),
        resume_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        secret: v.optional(v.string()),
        approver: v.optional(v.string()),
      }),
    )
    .output(v.any()),
  getWWorkspaceJobsUCompletedGetResultShapeId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/completed/get_result_shape/{id}',
      tags: ['job'],
      summary: "get the outline of a completed job's result",
      description:
        "The JSON length and keys of a completed job's result, or of the value at `json_path`\nin it, and the same for each of the first 100 elements of a list. Lets a viewer offer\nthe parts of a result too large to send inline without reading all of it.\n",
      successDescription: 'result outline',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        json_path: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        type: v.pipe(
          v.string(),
          v.description('the JSON type of the value (object, array, string, ...)'),
        ),
        length: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("characters in the value's JSON text"),
        ),
        keys: v.optional(
          v.pipe(v.array(v.string()), v.description('up to 20 of the keys, for an object')),
        ),
        item_count: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('the number of elements, for a list'),
          ),
        ),
        items: v.optional(
          v.pipe(
            v.array(
              v.object({
                length: v.pipe(v.number(), v.integer()),
                keys: v.optional(v.array(v.string())),
              }),
            ),
            v.description('the first 100 elements, for a list'),
          ),
        ),
      }),
    ),
  getWWorkspaceJobsUCompletedGetResultMaybeId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/completed/get_result_maybe/{id}',
      tags: ['job'],
      summary: 'get completed job result if job is completed',
      successDescription: 'result',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        get_started: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        wait_for_child: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.object({
        completed: v.boolean(),
        result: v.any(),
        success: v.optional(v.boolean()),
        started: v.optional(v.boolean()),
        is_skipped: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'set when the job is completed; true if it ended as skipped (also counted as success)',
            ),
          ),
        ),
      }),
    ),
  getWWorkspaceJobsUCompletedGetTimingId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/completed/get_timing/{id}',
      tags: ['job'],
      summary: 'get completed job timing',
      successDescription: 'job timing details',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.object({
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        started_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        duration_ms: v.optional(v.pipe(v.number(), v.integer())),
      }),
    ),
  getWWorkspaceJobsUDispatchEventsId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/dispatch_events/{id}',
      tags: ['job'],
      summary: 'list asset-trigger dispatch events for a producer job',
      description:
        "Returns the chronological log of decisions the asset-trigger dispatcher made after this producer job completed. Each row is one (subscriber, asset write) decision: `dispatched` (with `child_job_id`), `join_pending` (with `received_inputs` / `required_inputs` / `partition`), or `skipped` (with `reason`). Rows are reaped automatically when the producer's `v2_job` row is deleted by the retention sweep.\n",
      successDescription: 'dispatch events for this producer job',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.object({
          subscriber_path: v.string(),
          asset_kind: v.picklist([
            's3object',
            'resource',
            'variable',
            'ducklake',
            'datatable',
            'volume',
            'dbt',
          ]),
          asset_path: v.string(),
          outcome: v.picklist(['dispatched', 'join_pending', 'skipped']),
          child_job_id: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          partition: v.optional(v.string()),
          received_inputs: v.optional(v.pipe(v.number(), v.integer())),
          required_inputs: v.optional(v.pipe(v.number(), v.integer())),
          debounce_s: v.optional(v.pipe(v.number(), v.integer())),
          reason: v.optional(v.string()),
          created_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
  getWWorkspaceJobsAssetDispatchEdges: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/asset_dispatch_edges',
      tags: ['job'],
      summary: 'list asset-cascade producer→child job edges for a folder',
      description:
        "Returns the `dispatched` asset-trigger edges (producer job → child job) whose subscriber lives under `path_start`. Lets a pipeline view reconstruct the cascade tree of a folder by job id and group connected runs. Visibility follows the producer job's RLS.\n",
      successDescription: 'asset-cascade edges for the folder',
    })
    .input(
      v.object({
        workspace: v.string(),
        path_start: v.string(),
        created_after: v.optional(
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
      v.array(
        v.object({
          producer_job_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          child_job_id: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Set for `dispatched`; absent for `join_pending` inputs.'),
            ),
          ),
          subscriber_path: v.string(),
          outcome: v.picklist(['dispatched', 'join_pending']),
          asset_kind: v.picklist([
            's3object',
            'resource',
            'variable',
            'ducklake',
            'datatable',
            'volume',
            'dbt',
          ]),
          asset_path: v.string(),
          created_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
  postWWorkspaceJobsCompletedDeleteId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/completed/delete/{id}',
      tags: ['job'],
      summary: 'delete completed job (erase content but keep run id)',
      successDescription: 'job details',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CompletedJobSchema),
  postWWorkspaceJobsCompletedResolve: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/completed/resolve',
      tags: ['job'],
      summary: 'mark failed or canceled jobs as resolved',
      description:
        'Marks failed or canceled jobs as handled so triage surfaces stop showing them as unhandled. The job status itself is unchanged. Returns the ids actually resolved: ids that are not visible to the caller or neither failed nor were canceled are silently skipped.',
      successDescription: 'ids of the jobs that were resolved',
    })
    .input(
      v.object({
        workspace: v.string(),
        job_ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.maxLength(1000),
        ),
        note: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2000)),
            v.description(
              "a person's explanation of why the failure is considered handled. Enterprise-only: ignored outside enterprise",
            ),
          ),
        ),
        superseded_by: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "id of a later successful run of the same runnable that supersedes the failure. Verified server-side, and the resulting note is the server's own wording, so it is recorded regardless of licence. A claim that cannot be verified resolves nothing",
            ),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
  postWWorkspaceJobsCompletedUnresolve: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/completed/unresolve',
      tags: ['job'],
      summary: 'remove the resolution of failed jobs',
      successDescription: 'ids of the jobs that were unresolved',
    })
    .input(
      v.object({
        workspace: v.string(),
        job_ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.maxLength(1000),
        ),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
  postWWorkspaceJobsUQueueCancelId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs_u/queue/cancel/{id}',
      tags: ['job'],
      summary: 'cancel queued or running job',
      successDescription: 'job canceled',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        reason: v.optional(v.string()),
      }),
    ),
  postWWorkspaceJobsUQueueCancelPersistentPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs_u/queue/cancel_persistent/{path}',
      tags: ['job'],
      summary: 'cancel all queued jobs for persistent script',
      successDescription: 'persistent job scaled down to zero',
    })
    .input(v.object({ workspace: v.string(), path: v.string(), reason: v.optional(v.string()) })),
  postWWorkspaceJobsUQueueForceCancelId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs_u/queue/force_cancel/{id}',
      tags: ['job'],
      summary: 'force cancel queued job',
      successDescription: 'job canceled',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        reason: v.optional(v.string()),
      }),
    ),
  getWWorkspaceJobsQueuePositionScheduledFor: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/queue/position/{scheduled_for}',
      tags: ['job'],
      summary: 'get queue position for a job',
      successDescription: 'queue position information',
    })
    .input(
      v.object({
        workspace: v.string(),
        scheduled_for: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('The scheduled for timestamp in milliseconds'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          position: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The position in queue (1-based), null if not in queue or already running',
            ),
          ),
        }),
      ),
    ),
  getWWorkspaceJobsQueueScheduledForId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/queue/scheduled_for/{id}',
      tags: ['job'],
      summary: 'get scheduled for timestamp for a job',
      successDescription: 'scheduled for timestamp',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.pipe(v.number(), v.integer())),
  getWWorkspaceJobsJobSignatureIdResumeId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/job_signature/{id}/{resume_id}',
      tags: ['job'],
      summary: 'create an HMac signature given a job id and a resume id',
      successDescription: 'job signature',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resume_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        approver: v.optional(v.string()),
      }),
    ),
  getWWorkspaceJobsResumeUrlsIdResumeId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/resume_urls/{id}/{resume_id}',
      tags: ['job'],
      summary: 'get resume urls given a job_id, resume_id and a nonce to resume a flow',
      successDescription: 'url endpoints',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resume_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        approver: v.optional(v.string()),
        flow_level: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.object({ approvalPage: v.string(), resume: v.string(), cancel: v.string() })),
  getWWorkspaceJobsWacApprovalUrlsIdStepKey: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/wac_approval_urls/{id}/{step_key}',
      tags: ['job'],
      summary:
        'get the resume urls bound to a specific wait_for_approval step of a workflow-as-code job',
      successDescription: 'url endpoints',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        step_key: v.string(),
        approver: v.optional(v.string()),
      }),
    )
    .output(v.object({ approvalPage: v.string(), resume: v.string(), cancel: v.string() })),
  getWWorkspaceJobsSlackApprovalId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/slack_approval/{id}',
      tags: ['job'],
      summary: 'generate interactive slack approval for suspended job',
      successDescription: 'Interactive slack approval message sent successfully',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        approver: v.optional(v.string()),
        message: v.optional(v.string()),
        slack_resource_path: v.string(),
        channel_id: v.string(),
        flow_step_id: v.string(),
        default_args_json: v.optional(v.string()),
        dynamic_enums_json: v.optional(v.string()),
        resume_button_text: v.optional(v.string()),
        cancel_button_text: v.optional(v.string()),
      }),
    ),
  getWWorkspaceJobsTeamsApprovalId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/teams_approval/{id}',
      tags: ['job'],
      summary: 'generate interactive teams approval for suspended job',
      successDescription: 'Interactive slack approval message sent successfully',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        approver: v.optional(v.string()),
        message: v.optional(v.string()),
        team_name: v.string(),
        channel_name: v.string(),
        flow_step_id: v.string(),
        default_args_json: v.optional(v.string()),
        dynamic_enums_json: v.optional(v.string()),
        resume_button_text: v.optional(v.string()),
        cancel_button_text: v.optional(v.string()),
      }),
    ),
  postWWorkspaceJobsUFlowResumeSuspendedJobId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs_u/flow/resume_suspended/{job_id}',
      tags: ['job'],
      summary: 'resume or cancel a suspended flow/WAC job',
      description:
        'Resume or cancel a suspended flow/WAC job. Uses approval rules to determine authorization. Either a valid approval_token or an authenticated session is required.\n',
      successStatus: 201,
      successDescription: 'job resumed',
    })
    .input(
      v.object({
        workspace: v.string(),
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "payload to send to the resumed job. On a denial, a string `reason` in it is shown in the step's error and the audit log.\n",
            ),
          ),
        ),
        approval_token: v.optional(
          v.pipe(v.string(), v.description('approval token for unauthenticated access')),
        ),
        approved: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('whether to approve (true) or cancel (false) the job'),
          ),
        ),
      }),
    ),
  getWWorkspaceJobsUFlowApprovalInfoJobId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/flow/approval_info/{job_id}',
      tags: ['job'],
      summary: 'get approval info for a suspended flow/WAC job',
      description:
        'Get approval info for a suspended flow/WAC job. Returns form schema, approval rules, and whether the current user can approve. Either a valid token query parameter or an authenticated session is required.\n',
      successDescription: 'approval info',
    })
    .input(
      v.object({
        workspace: v.string(),
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        token: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        flow_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        form_schema: v.optional(
          v.pipe(v.any(), v.description('form schema for the approval step')),
        ),
        description: v.optional(v.pipe(v.any(), v.description('description of the approval step'))),
        approval_conditions: v.optional(
          v.object({
            user_auth_required: v.boolean(),
            user_groups_required: v.array(v.string()),
            self_approval_disabled: v.boolean(),
          }),
        ),
        can_approve: v.pipe(
          v.boolean(),
          v.description('whether the current user/token holder can approve'),
        ),
        user_auth_required: v.pipe(
          v.boolean(),
          v.description('whether user authentication is required to approve'),
        ),
        hide_cancel: v.optional(
          v.pipe(v.boolean(), v.description('whether to hide the cancel button in the UI')),
        ),
        skin: v.pipe(
          v.picklist(['detailed', 'minimal']),
          v.description('how the approval page presents the request'),
        ),
        step_summary: v.optional(
          v.pipe(v.string(), v.description('summary of the approval step, for the page title')),
        ),
        flow_summary: v.optional(
          v.pipe(
            v.string(),
            v.description('summary of the flow or workflow the approval belongs to'),
          ),
        ),
        required_events: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('approvals the step requires; absent for a workflow as code'),
          ),
        ),
        approvers: v.array(
          v.object({
            resume_id: v.pipe(v.number(), v.integer()),
            approver: v.string(),
            approved_at: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            approved: v.optional(v.boolean()),
          }),
        ),
        view_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Share-read-link token for the flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
            ),
          ),
        ),
      }),
    ),
  getWWorkspaceJobsUResumeIdResumeIdSignature: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/resume/{id}/{resume_id}/{signature}',
      tags: ['job'],
      summary: 'resume a job for a suspended flow',
      successStatus: 201,
      successDescription: 'job resumed',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resume_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        signature: v.string(),
        payload: v.optional(v.string()),
        approver: v.optional(v.string()),
      }),
    ),
  postWWorkspaceJobsUResumeIdResumeIdSignature: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs_u/resume/{id}/{resume_id}/{signature}',
      tags: ['job'],
      summary: 'resume a job for a suspended flow',
      successStatus: 201,
      successDescription: 'job resumed',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resume_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        signature: v.string(),
        approver: v.optional(v.string()),
      }),
    ),
  getWWorkspaceJobsFlowUserStatesIdKey: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/flow/user_states/{id}/{key}',
      tags: ['job'],
      summary: 'get flow user state at a given key',
      successDescription: 'flow user state updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        key: v.string(),
      }),
    )
    .output(v.any()),
  postWWorkspaceJobsFlowUserStatesIdKey: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/flow/user_states/{id}/{key}',
      tags: ['job'],
      summary: 'set flow user state at a given key',
      successDescription: 'flow user state updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        key: v.string(),
      }),
    ),
  postWWorkspaceJobsFlowResumeId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/flow/resume/{id}',
      tags: ['job'],
      summary: 'resume a job for a suspended flow as an owner',
      successStatus: 201,
      successDescription: 'job resumed',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getWWorkspaceJobsUCancelIdResumeIdSignature: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/cancel/{id}/{resume_id}/{signature}',
      tags: ['job'],
      summary: 'cancel a job for a suspended flow',
      successStatus: 201,
      successDescription: 'job canceled',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resume_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        signature: v.string(),
        approver: v.optional(v.string()),
      }),
    ),
  postWWorkspaceJobsUCancelIdResumeIdSignature: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs_u/cancel/{id}/{resume_id}/{signature}',
      tags: ['job'],
      summary: 'cancel a job for a suspended flow',
      successStatus: 201,
      successDescription: 'job canceled',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resume_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        signature: v.string(),
        approver: v.optional(v.string()),
      }),
    ),
  getWWorkspaceJobsUGetFlowIdResumeIdSignature: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get_flow/{id}/{resume_id}/{signature}',
      tags: ['job'],
      summary: 'get parent flow job of suspended job',
      successDescription: 'parent flow details',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resume_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        signature: v.string(),
        approver: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        job: JobSchema,
        approvers: v.array(
          v.object({
            resume_id: v.pipe(v.number(), v.integer()),
            approver: v.string(),
            approved_at: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            approved: v.optional(v.boolean()),
          }),
        ),
        view_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Share-read-link token for the parent flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
            ),
          ),
        ),
      }),
    ),
  postSchedulesPreview: oc
    .route({
      method: 'POST',
      path: '/schedules/preview',
      tags: ['schedule'],
      summary: 'preview schedule',
      successDescription: 'List of 5 estimated upcoming execution events (in UTC)',
    })
    .input(
      v.object({
        schedule: v.string(),
        timezone: v.string(),
        cron_version: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  postWWorkspaceSchedulesCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/schedules/create',
      tags: ['schedule'],
      summary: 'create schedule',
      successStatus: 201,
      successDescription: 'schedule created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.pipe(
          v.string(),
          v.description(
            'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
          ),
        ),
        schedule: v.pipe(
          v.string(),
          v.description(
            "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
          ),
        ),
        timezone: v.pipe(
          v.string(),
          v.description(
            "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
          ),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when triggered'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        args: ScriptArgsSchema,
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the schedule is currently active and will trigger jobs'),
          ),
        ),
        on_failure: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Path to a script or flow to run when the scheduled job fails'),
          ),
        ),
        on_failure_times: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Number of consecutive failures before the on_failure handler is triggered (default 1)',
            ),
          ),
        ),
        on_failure_exact: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
            ),
          ),
        ),
        on_failure_extra_args: v.optional(ScriptArgsSchema),
        on_recovery: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Path to a script or flow to run when the schedule recovers after failures',
            ),
          ),
        ),
        on_recovery_times: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
            ),
          ),
        ),
        on_recovery_extra_args: v.optional(ScriptArgsSchema),
        on_success: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Path to a script or flow to run after each successful execution'),
          ),
        ),
        on_success_extra_args: v.optional(ScriptArgsSchema),
        ws_error_handler_muted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If true, the workspace-level error handler will not be triggered for this schedule's failures",
            ),
          ),
        ),
        retry: v.optional(RetrySchema),
        no_flow_overlap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
            ),
          ),
        ),
        summary: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Short summary describing the purpose of this schedule'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Detailed description of what this schedule does'),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Worker tag to route jobs to specific worker groups'),
          ),
        ),
        paused_until: v.optional(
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
              'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
            ),
          ),
        ),
        cron_version: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Cron parser version. Use 'v2' for extended syntax with additional features",
            ),
          ),
        ),
        dynamic_skip: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
            ),
          ),
        ),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this schedule runs as. Used during deployment to preserve the original schedule owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  postWWorkspaceSchedulesUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/schedules/update/{path}',
      tags: ['schedule'],
      summary: 'update schedule',
      successDescription: 'schedule updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        schedule: v.pipe(
          v.string(),
          v.description(
            "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
          ),
        ),
        timezone: v.pipe(
          v.string(),
          v.description(
            "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
          ),
        ),
        args: ScriptArgsSchema,
        on_failure: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Path to a script or flow to run when the scheduled job fails'),
          ),
        ),
        on_failure_times: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Number of consecutive failures before the on_failure handler is triggered (default 1)',
            ),
          ),
        ),
        on_failure_exact: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
            ),
          ),
        ),
        on_failure_extra_args: v.optional(ScriptArgsSchema),
        on_recovery: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Path to a script or flow to run when the schedule recovers after failures',
            ),
          ),
        ),
        on_recovery_times: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
            ),
          ),
        ),
        on_recovery_extra_args: v.optional(ScriptArgsSchema),
        on_success: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Path to a script or flow to run after each successful execution'),
          ),
        ),
        on_success_extra_args: v.optional(ScriptArgsSchema),
        ws_error_handler_muted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If true, the workspace-level error handler will not be triggered for this schedule's failures",
            ),
          ),
        ),
        retry: v.optional(RetrySchema),
        no_flow_overlap: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
            ),
          ),
        ),
        summary: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Short summary describing the purpose of this schedule'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Detailed description of what this schedule does'),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Worker tag to route jobs to specific worker groups'),
          ),
        ),
        paused_until: v.optional(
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
              'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
            ),
          ),
        ),
        cron_version: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Cron parser version. Use 'v2' for extended syntax with additional features",
            ),
          ),
        ),
        dynamic_skip: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
            ),
          ),
        ),
        permissioned_as: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup'). Only admins and wm_deployers can set this via preserve_permissioned_as.",
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "If true and user is admin/wm_deployers, preserve the provided permissioned_as instead of using the deploying user's identity",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  postWWorkspaceSchedulesSetenabledPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/schedules/setenabled/{path}',
      tags: ['schedule'],
      summary: 'set enabled schedule',
      successDescription: 'schedule enabled set',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        enabled: v.boolean(),
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Bypass the parent-state conflict warning when enabling a schedule in a fork whose parent has the same path enabled.\n',
            ),
          ),
        ),
      }),
    ),
  deleteWWorkspaceSchedulesDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/schedules/delete/{path}',
      tags: ['schedule'],
      summary: 'delete schedule',
      successDescription: 'schedule deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceSchedulesGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/schedules/get/{path}',
      tags: ['schedule'],
      summary: 'get schedule',
      successDescription: 'schedule deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([ScheduleSchema, UserDraftOverlaySchema])),
  getWWorkspaceSchedulesExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/schedules/exists/{path}',
      tags: ['schedule'],
      summary: 'does schedule exists',
      successDescription: 'schedule exists',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  getWWorkspaceSchedulesList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/schedules/list',
      tags: ['schedule'],
      summary: 'list schedules',
      successDescription: 'schedule list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        args: v.optional(v.string()),
        path: v.optional(v.string()),
        is_flow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path_start: v.optional(v.string()),
        schedule_path: v.optional(v.string()),
        description: v.optional(v.string()),
        summary: v.optional(v.string()),
        broad_filter: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(ScheduleSchema)),
  getWWorkspaceSchedulesListWithJobs: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/schedules/list_with_jobs',
      tags: ['schedule'],
      summary: 'list schedules with last 20 jobs',
      successDescription: 'schedule list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(ScheduleWJobsSchema)),
  postWWorkspaceSchedulesSetdefaulthandler: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/schedules/setdefaulthandler',
      tags: ['schedule'],
      summary: 'Set default error or recoevery handler',
      successStatus: 201,
      successDescription: 'default error handler set',
    })
    .input(
      v.object({
        workspace: v.string(),
        handler_type: v.picklist(['error', 'recovery', 'success']),
        override_existing: v.boolean(),
        path: v.optional(v.string()),
        extra_args: v.optional(v.object({})),
        number_of_occurence: v.optional(v.pipe(v.number(), v.integer())),
        number_of_occurence_exact: v.optional(v.boolean()),
        workspace_handler_muted: v.optional(v.boolean()),
      }),
    ),
  postWWorkspaceOpenapiGenerate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/openapi/generate',
      tags: ['openapi'],
      summary: 'generate openapi spec from http routes/webhook',
      successDescription: 'openapi spec',
    })
    .input(
      v.object({
        workspace: v.string(),
        info: v.optional(OpenapiV3InfoSchema),
        url: v.optional(v.string()),
        openapi_spec_format: v.optional(OpenapiSpecFormatSchema),
        http_route_filters: v.optional(v.array(OpenapiHttpRouteFiltersSchema)),
        webhook_filters: v.optional(v.array(WebhookFiltersSchema)),
      }),
    ),
  postWWorkspaceOpenapiDownload: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/openapi/download',
      tags: ['openapi'],
      summary: 'Download the OpenAPI v3.1 spec as a file',
      successDescription: 'Downloaded OpenAPI spec',
    })
    .input(
      v.object({
        workspace: v.string(),
        info: v.optional(OpenapiV3InfoSchema),
        url: v.optional(v.string()),
        openapi_spec_format: v.optional(OpenapiSpecFormatSchema),
        http_route_filters: v.optional(v.array(OpenapiHttpRouteFiltersSchema)),
        webhook_filters: v.optional(v.array(WebhookFiltersSchema)),
      }),
    ),
  postWWorkspaceHttpTriggersCreateMany: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/http_triggers/create_many',
      tags: ['http_trigger'],
      summary: 'create many HTTP triggers',
      successStatus: 201,
      successDescription: 'http trigger created',
    })
    .input(v.object({ workspace: v.string() })),
  postWWorkspaceHttpTriggersCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/http_triggers/create',
      tags: ['http_trigger'],
      summary: 'create http trigger',
      successStatus: 201,
      successDescription: 'http trigger created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.pipe(
          v.string(),
          v.description(
            'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          ),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when triggered'),
        ),
        route_path: v.pipe(
          v.string(),
          v.description(
            "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
          ),
        ),
        workspaced_route: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, the route includes the workspace ID in the path'),
          ),
        ),
        summary: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Short summary describing the purpose of this trigger'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Detailed description of what this trigger does'),
          ),
        ),
        static_asset_config: v.optional(
          v.pipe(
            v.nullable(
              v.object({
                s3: v.pipe(v.string(), v.description('S3 bucket path for static assets')),
                storage: v.optional(
                  v.pipe(v.string(), v.description('Storage path for static assets')),
                ),
                filename: v.optional(
                  v.pipe(v.string(), v.description('Filename for the static asset')),
                ),
              }),
            ),
            v.description(
              'Configuration for serving static assets (s3 bucket, storage path, filename)',
            ),
          ),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        http_method: HttpMethodSchema,
        authentication_resource_path: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
            ),
          ),
        ),
        is_async: v.optional(
          v.pipe(v.boolean(), v.description('Deprecated, use request_type instead')),
        ),
        request_type: v.optional(HttpRequestTypeSchema),
        authentication_method: AuthenticationMethodSchema,
        is_static_website: v.pipe(
          v.boolean(),
          v.description('If true, serves static files from S3/storage instead of running a script'),
        ),
        wrap_body: v.optional(
          v.pipe(
            v.boolean(),
            v.description("If true, wraps the request body in a 'body' parameter"),
          ),
        ),
        mode: v.optional(TriggerModeSchema),
        raw_string: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, passes the request body as a raw string instead of parsing as JSON',
            ),
          ),
        ),
        allowed_origins: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(256))), v.maxLength(100))),
            v.description(
              "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
            ),
          ),
        ),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  postWWorkspaceHttpTriggersUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/http_triggers/update/{path}',
      tags: ['http_trigger'],
      summary: 'update http trigger',
      successDescription: 'http trigger updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when triggered'),
        ),
        route_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
            ),
          ),
        ),
        summary: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Short summary describing the purpose of this trigger'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Detailed description of what this trigger does'),
          ),
        ),
        workspaced_route: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, the route includes the workspace ID in the path'),
          ),
        ),
        static_asset_config: v.optional(
          v.pipe(
            v.nullable(
              v.object({
                s3: v.pipe(v.string(), v.description('S3 bucket path for static assets')),
                storage: v.optional(
                  v.pipe(v.string(), v.description('Storage path for static assets')),
                ),
                filename: v.optional(
                  v.pipe(v.string(), v.description('Filename for the static asset')),
                ),
              }),
            ),
            v.description(
              'Configuration for serving static assets (s3 bucket, storage path, filename)',
            ),
          ),
        ),
        authentication_resource_path: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
            ),
          ),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        http_method: HttpMethodSchema,
        is_async: v.optional(
          v.pipe(v.boolean(), v.description('Deprecated, use request_type instead')),
        ),
        request_type: v.optional(HttpRequestTypeSchema),
        authentication_method: AuthenticationMethodSchema,
        is_static_website: v.pipe(
          v.boolean(),
          v.description('If true, serves static files from S3/storage instead of running a script'),
        ),
        wrap_body: v.optional(
          v.pipe(
            v.boolean(),
            v.description("If true, wraps the request body in a 'body' parameter"),
          ),
        ),
        raw_string: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, passes the request body as a raw string instead of parsing as JSON',
            ),
          ),
        ),
        allowed_origins: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(256))), v.maxLength(100))),
            v.description(
              "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
            ),
          ),
        ),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  deleteWWorkspaceHttpTriggersDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/http_triggers/delete/{path}',
      tags: ['http_trigger'],
      summary: 'delete http trigger',
      successDescription: 'http trigger deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceHttpTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/http_triggers/get/{path}',
      tags: ['http_trigger'],
      summary: 'get http trigger',
      successDescription: 'http trigger deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([HttpTriggerSchema, UserDraftOverlaySchema])),
  getWWorkspaceHttpTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/http_triggers/list',
      tags: ['http_trigger'],
      summary: 'list http triggers',
      successDescription: 'http trigger list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        path: v.optional(v.string()),
        is_flow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(HttpTriggerSchema)),
  getWWorkspaceHttpTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/http_triggers/exists/{path}',
      tags: ['http_trigger'],
      summary: 'does http trigger exists',
      successDescription: 'http trigger exists',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  postWWorkspaceHttpTriggersRouteExists: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/http_triggers/route_exists',
      tags: ['http_trigger'],
      summary: 'does route exists',
      successDescription: 'route exists',
    })
    .input(
      v.object({
        workspace: v.string(),
        route_path: v.string(),
        http_method: HttpMethodSchema,
        trigger_path: v.optional(v.string()),
        workspaced_route: v.optional(v.boolean()),
      }),
    )
    .output(v.boolean()),
  postWWorkspaceHttpTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/http_triggers/setmode/{path}',
      tags: ['http_trigger'],
      summary: 'enable/disable http trigger',
      successDescription: 'http trigger enable/disable',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        mode: TriggerModeSchema,
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceWebsocketTriggersCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/websocket_triggers/create',
      tags: ['websocket_trigger'],
      summary: 'create websocket trigger',
      successStatus: 201,
      successDescription: 'websocket trigger created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.pipe(
          v.string(),
          v.description(
            'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          ),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when a message is received'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
          ),
        ),
        mode: v.optional(TriggerModeSchema),
        filters: v.pipe(
          v.array(TriggerFilterSchema),
          v.description(
            'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          ),
        ),
        filter_logic: v.optional(
          v.pipe(
            v.optional(v.picklist(['and', 'or']), 'and'),
            v.description(
              "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
            ),
          ),
        ),
        run_on_filter_error: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
            ),
          ),
        ),
        initial_messages: v.optional(
          v.pipe(
            v.nullable(v.array(WebsocketTriggerInitialMessageSchema)),
            v.description(
              'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
            ),
          ),
        ),
        url_runnable_args: v.optional(ScriptArgsSchema),
        can_return_message: v.pipe(
          v.boolean(),
          v.description(
            'If true, the script can return a message to send back through the WebSocket',
          ),
        ),
        can_return_error_result: v.pipe(
          v.boolean(),
          v.description('If true, error results are sent back through the WebSocket'),
        ),
        heartbeat: v.optional(WebsocketHeartbeatSchema),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  postWWorkspaceWebsocketTriggersUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/websocket_triggers/update/{path}',
      tags: ['websocket_trigger'],
      summary: 'update websocket trigger',
      successDescription: 'websocket trigger updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        url: v.pipe(
          v.string(),
          v.description(
            'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
          ),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when a message is received'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        filters: v.pipe(
          v.array(TriggerFilterSchema),
          v.description(
            'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          ),
        ),
        filter_logic: v.optional(
          v.pipe(
            v.optional(v.picklist(['and', 'or']), 'and'),
            v.description(
              "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
            ),
          ),
        ),
        run_on_filter_error: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
            ),
          ),
        ),
        initial_messages: v.optional(
          v.pipe(
            v.nullable(v.array(WebsocketTriggerInitialMessageSchema)),
            v.description(
              'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
            ),
          ),
        ),
        url_runnable_args: v.optional(ScriptArgsSchema),
        can_return_message: v.pipe(
          v.boolean(),
          v.description(
            'If true, the script can return a message to send back through the WebSocket',
          ),
        ),
        can_return_error_result: v.pipe(
          v.boolean(),
          v.description('If true, error results are sent back through the WebSocket'),
        ),
        heartbeat: v.optional(WebsocketHeartbeatSchema),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  deleteWWorkspaceWebsocketTriggersDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/websocket_triggers/delete/{path}',
      tags: ['websocket_trigger'],
      summary: 'delete websocket trigger',
      successDescription: 'websocket trigger deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceWebsocketTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/websocket_triggers/get/{path}',
      tags: ['websocket_trigger'],
      summary: 'get websocket trigger',
      successDescription: 'websocket trigger deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([WebsocketTriggerSchema, UserDraftOverlaySchema])),
  getWWorkspaceWebsocketTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/websocket_triggers/list',
      tags: ['websocket_trigger'],
      summary: 'list websocket triggers',
      successDescription: 'websocket trigger list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        path: v.optional(v.string()),
        is_flow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(WebsocketTriggerSchema)),
  getWWorkspaceWebsocketTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/websocket_triggers/exists/{path}',
      tags: ['websocket_trigger'],
      summary: 'does websocket trigger exists',
      successDescription: 'websocket trigger exists',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  postWWorkspaceWebsocketTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/websocket_triggers/setmode/{path}',
      tags: ['websocket_trigger'],
      summary: 'set enabled websocket trigger',
      successDescription: 'websocket trigger enabled set',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        mode: TriggerModeSchema,
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceWebsocketTriggersTest: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/websocket_triggers/test',
      tags: ['websocket_trigger'],
      summary: 'test websocket connection',
      successDescription: 'successfuly connected to websocket',
    })
    .input(
      v.object({
        workspace: v.string(),
        url: v.string(),
        url_runnable_args: v.optional(ScriptArgsSchema),
        can_return_message: v.boolean(),
      }),
    ),
  postWWorkspaceKafkaTriggersCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/kafka_triggers/create',
      tags: ['kafka_trigger'],
      summary: 'create kafka trigger',
      successStatus: 201,
      successDescription: 'kafka trigger created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.pipe(
          v.string(),
          v.description(
            'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          ),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when a message is received'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        kafka_resource_path: v.pipe(
          v.string(),
          v.description('Path to the Kafka resource containing connection configuration'),
        ),
        group_id: v.pipe(v.string(), v.description('Kafka consumer group ID for this trigger')),
        topics: v.pipe(
          v.array(v.string()),
          v.description('Array of Kafka topic names to subscribe to'),
        ),
        filters: v.pipe(
          v.array(TriggerFilterSchema),
          v.description(
            'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          ),
        ),
        filter_logic: v.optional(
          v.pipe(
            v.optional(v.picklist(['and', 'or']), 'and'),
            v.description(
              "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
            ),
          ),
        ),
        run_on_filter_error: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
            ),
          ),
        ),
        auto_offset_reset: v.optional(
          v.pipe(
            v.optional(v.picklist(['latest', 'earliest']), 'latest'),
            v.description('Initial offset behavior when consumer group has no committed offset.'),
          ),
        ),
        auto_commit: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
            ),
          ),
        ),
        mode: v.optional(TriggerModeSchema),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  postWWorkspaceKafkaTriggersUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/kafka_triggers/update/{path}',
      tags: ['kafka_trigger'],
      summary: 'update kafka trigger',
      successDescription: 'kafka trigger updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        kafka_resource_path: v.pipe(
          v.string(),
          v.description('Path to the Kafka resource containing connection configuration'),
        ),
        group_id: v.pipe(v.string(), v.description('Kafka consumer group ID for this trigger')),
        topics: v.pipe(
          v.array(v.string()),
          v.description('Array of Kafka topic names to subscribe to'),
        ),
        filters: v.pipe(
          v.array(TriggerFilterSchema),
          v.description(
            'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          ),
        ),
        filter_logic: v.optional(
          v.pipe(
            v.optional(v.picklist(['and', 'or']), 'and'),
            v.description(
              "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
            ),
          ),
        ),
        run_on_filter_error: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
            ),
          ),
        ),
        auto_offset_reset: v.optional(
          v.pipe(
            v.optional(v.picklist(['latest', 'earliest']), 'latest'),
            v.description('Initial offset behavior when consumer group has no committed offset.'),
          ),
        ),
        auto_commit: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
            ),
          ),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when a message is received'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  deleteWWorkspaceKafkaTriggersDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/kafka_triggers/delete/{path}',
      tags: ['kafka_trigger'],
      summary: 'delete kafka trigger',
      successDescription: 'kafka trigger deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceKafkaTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/kafka_triggers/get/{path}',
      tags: ['kafka_trigger'],
      summary: 'get kafka trigger',
      successDescription: 'kafka trigger deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([KafkaTriggerSchema, UserDraftOverlaySchema])),
  getWWorkspaceKafkaTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/kafka_triggers/list',
      tags: ['kafka_trigger'],
      summary: 'list kafka triggers',
      successDescription: 'kafka trigger list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        path: v.optional(v.string()),
        is_flow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(KafkaTriggerSchema)),
  getWWorkspaceKafkaTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/kafka_triggers/exists/{path}',
      tags: ['kafka_trigger'],
      summary: 'does kafka trigger exists',
      successDescription: 'kafka trigger exists',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  postWWorkspaceKafkaTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/kafka_triggers/setmode/{path}',
      tags: ['kafka_trigger'],
      summary: 'set enabled kafka trigger',
      successDescription: 'kafka trigger enabled set',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        mode: TriggerModeSchema,
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceKafkaTriggersTest: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/kafka_triggers/test',
      tags: ['kafka_trigger'],
      summary: 'test kafka connection',
      successDescription: 'successfuly connected to kafka brokers',
    })
    .input(v.object({ workspace: v.string(), connection: v.object({}) })),
  postWWorkspaceKafkaTriggersResetOffsetsPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/kafka_triggers/reset_offsets/{path}',
      tags: ['kafka_trigger'],
      summary: 'reset kafka trigger offsets to earliest',
      successDescription: 'kafka trigger offsets reset successfully',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  postWWorkspaceKafkaTriggersCommitOffsetsPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/kafka_triggers/commit_offsets/{path}',
      tags: ['kafka_trigger'],
      summary: 'commit kafka offsets for a specific trigger',
      successDescription: 'kafka offsets committed successfully',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        topic: v.string(),
        partition: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        offset: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postWWorkspaceNatsTriggersCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/nats_triggers/create',
      tags: ['nats_trigger'],
      summary: 'create nats trigger',
      successStatus: 201,
      successDescription: 'nats trigger created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.pipe(
          v.string(),
          v.description(
            'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          ),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when a message is received'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        nats_resource_path: v.pipe(
          v.string(),
          v.description('Path to the NATS resource containing connection configuration'),
        ),
        use_jetstream: v.pipe(
          v.boolean(),
          v.description('If true, uses NATS JetStream for durable message delivery'),
        ),
        stream_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('JetStream stream name (required when use_jetstream is true)'),
          ),
        ),
        consumer_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('JetStream consumer name (required when use_jetstream is true)'),
          ),
        ),
        subjects: v.pipe(
          v.array(v.string()),
          v.description('Array of NATS subjects to subscribe to'),
        ),
        mode: v.optional(TriggerModeSchema),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  postWWorkspaceNatsTriggersUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/nats_triggers/update/{path}',
      tags: ['nats_trigger'],
      summary: 'update nats trigger',
      successDescription: 'nats trigger updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        nats_resource_path: v.pipe(
          v.string(),
          v.description('Path to the NATS resource containing connection configuration'),
        ),
        use_jetstream: v.pipe(
          v.boolean(),
          v.description('If true, uses NATS JetStream for durable message delivery'),
        ),
        stream_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('JetStream stream name (required when use_jetstream is true)'),
          ),
        ),
        consumer_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('JetStream consumer name (required when use_jetstream is true)'),
          ),
        ),
        subjects: v.pipe(
          v.array(v.string()),
          v.description('Array of NATS subjects to subscribe to'),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when a message is received'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  deleteWWorkspaceNatsTriggersDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/nats_triggers/delete/{path}',
      tags: ['nats_trigger'],
      summary: 'delete nats trigger',
      successDescription: 'nats trigger deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceNatsTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/nats_triggers/get/{path}',
      tags: ['nats_trigger'],
      summary: 'get nats trigger',
      successDescription: 'nats trigger deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([NatsTriggerSchema, UserDraftOverlaySchema])),
  getWWorkspaceNatsTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/nats_triggers/list',
      tags: ['nats_trigger'],
      summary: 'list nats triggers',
      successDescription: 'nats trigger list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        path: v.optional(v.string()),
        is_flow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(NatsTriggerSchema)),
  getWWorkspaceNatsTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/nats_triggers/exists/{path}',
      tags: ['nats_trigger'],
      summary: 'does nats trigger exists',
      successDescription: 'nats trigger exists',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  postWWorkspaceNatsTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/nats_triggers/setmode/{path}',
      tags: ['nats_trigger'],
      summary: 'set enabled nats trigger',
      successDescription: 'nats trigger enabled set',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        mode: TriggerModeSchema,
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceNatsTriggersTest: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/nats_triggers/test',
      tags: ['nats_trigger'],
      summary: 'test NATS connection',
      successDescription: 'successfuly connected to NATS servers',
    })
    .input(v.object({ workspace: v.string(), connection: v.object({}) })),
  postWWorkspaceSqsTriggersCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/sqs_triggers/create',
      tags: ['sqs_trigger'],
      summary: 'create sqs trigger',
      successStatus: 201,
      successDescription: 'sqs trigger created',
    })
    .input(
      v.object({
        workspace: v.string(),
        queue_url: v.pipe(
          v.string(),
          v.description('The full URL of the AWS SQS queue to poll for messages'),
        ),
        aws_auth_resource_type: AwsAuthResourceTypeSchema,
        aws_resource_path: v.pipe(
          v.string(),
          v.description('Path to the AWS resource containing credentials or OIDC configuration'),
        ),
        message_attributes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Array of SQS message attribute names to include with each message'),
          ),
        ),
        path: v.pipe(
          v.string(),
          v.description(
            'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          ),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when a message is received'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        mode: v.optional(TriggerModeSchema),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  postWWorkspaceSqsTriggersUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/sqs_triggers/update/{path}',
      tags: ['sqs_trigger'],
      summary: 'update sqs trigger',
      successDescription: 'sqs trigger updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        queue_url: v.pipe(
          v.string(),
          v.description('The full URL of the AWS SQS queue to poll for messages'),
        ),
        aws_auth_resource_type: AwsAuthResourceTypeSchema,
        aws_resource_path: v.pipe(
          v.string(),
          v.description('Path to the AWS resource containing credentials or OIDC configuration'),
        ),
        message_attributes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Array of SQS message attribute names to include with each message'),
          ),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when a message is received'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        mode: v.optional(TriggerModeSchema),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  deleteWWorkspaceSqsTriggersDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/sqs_triggers/delete/{path}',
      tags: ['sqs_trigger'],
      summary: 'delete sqs trigger',
      successDescription: 'sqs trigger deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceSqsTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/sqs_triggers/get/{path}',
      tags: ['sqs_trigger'],
      summary: 'get sqs trigger',
      successDescription: 'sqs trigger deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([SqsTriggerSchema, UserDraftOverlaySchema])),
  getWWorkspaceSqsTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/sqs_triggers/list',
      tags: ['sqs_trigger'],
      summary: 'list sqs triggers',
      successDescription: 'sqs trigger list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        path: v.optional(v.string()),
        is_flow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(SqsTriggerSchema)),
  getWWorkspaceSqsTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/sqs_triggers/exists/{path}',
      tags: ['sqs_trigger'],
      summary: 'does sqs trigger exists',
      successDescription: 'sqs trigger exists',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  postWWorkspaceSqsTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/sqs_triggers/setmode/{path}',
      tags: ['sqs_trigger'],
      summary: 'set enabled sqs trigger',
      successDescription: 'sqs trigger enabled set',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        mode: TriggerModeSchema,
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceSqsTriggersTest: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/sqs_triggers/test',
      tags: ['sqs_trigger'],
      summary: 'test sqs connection',
      successDescription: 'successfuly connected to sqs',
    })
    .input(v.object({ workspace: v.string(), connection: v.object({}) })),
  getWWorkspaceNativeTriggersIntegrationsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/integrations/list',
      tags: ['workspace_integration'],
      summary: 'list available native trigger services',
      successDescription: 'native trigger services list',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(WorkspaceIntegrationsSchema)),
  getWWorkspaceNativeTriggersIntegrationsWorkspaceApps: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/integrations/workspace_apps',
      tags: ['workspace_integration'],
      summary: 'list the services this workspace has its own OAuth app for',
      successDescription: 'services with a workspace OAuth app',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(NativeServiceNameSchema)),
  getWWorkspaceNativeTriggersIntegrationsServiceNameRequiredScopes: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/required_scopes',
      tags: ['workspace_integration'],
      summary: "list the scopes the service's triggers need",
      successDescription: "scopes a connection made for the service's triggers requests",
    })
    .input(v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }))
    .output(v.array(v.string())),
  getWWorkspaceNativeTriggersIntegrationsServiceNameExists: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/exists',
      tags: ['workspace_integration'],
      summary: 'check if integrations for a particular service exists',
      successDescription: 'integration exists',
    })
    .input(v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }))
    .output(v.boolean()),
  postWWorkspaceNativeTriggersIntegrationsServiceNameCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/create',
      tags: ['workspace_integration'],
      summary: 'create native trigger service',
      successStatus: 201,
      successDescription: 'native trigger service created',
    })
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        client_id: v.pipe(v.string(), v.description('The OAuth client ID for the workspace')),
        client_secret: v.pipe(
          v.string(),
          v.description('The OAuth client secret for the workspace'),
        ),
        base_url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The base URL of the workspace'),
        ),
        redirect_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The redirect URI registered on the OAuth app. Absent for an app saved before it was stored, which uses the workspace settings page.',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceNativeTriggersIntegrationsServiceNameGenerateConnectUrl: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/generate_connect_url',
      tags: ['workspace_integration'],
      summary: 'generate the authorize url of a connect made with the workspace OAuth app',
      successDescription: 'native trigger service connect url',
    })
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        scopes: v.optional(v.array(v.string())),
      }),
    )
    .output(v.string()),
  getWWorkspaceNativeTriggersIntegrationsServiceNameInstanceSharingAvailable: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/instance_sharing_available',
      tags: ['workspace_integration'],
      summary: 'check if instance-level credential sharing is available for a service',
      successDescription: 'whether instance sharing is available',
    })
    .input(v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }))
    .output(v.boolean()),
  getWWorkspaceNativeTriggersIntegrationsServiceNameConnections: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/connections',
      tags: ['workspace_integration'],
      summary: 'list the native trigger connections of a service the caller can use',
      successDescription: 'connections',
    })
    .input(v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }))
    .output(v.array(NativeTriggerConnectionSchema)),
  deleteWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsDelete: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/connections/delete',
      tags: ['workspace_integration'],
      summary: 'disconnect a native trigger connection and delete the triggers using it',
      successDescription: 'connection deleted',
    })
    .input(
      v.object({ workspace: v.string(), service_name: NativeServiceNameSchema, path: v.string() }),
    )
    .output(v.string()),
  postWWorkspaceNativeTriggersIntegrationsServiceNameWorkspaceConnection: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/workspace_connection',
      tags: ['workspace_integration'],
      summary:
        'share a connection of this service with every member of the workspace (admin only), or stop sharing',
      successDescription: 'workspace connection updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        path: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The connection to share, or null to stop sharing'),
          ),
        ),
      }),
    )
    .output(v.string()),
  deleteWWorkspaceNativeTriggersIntegrationsServiceNameDelete: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/delete',
      tags: ['workspace_integration'],
      summary: 'delete native trigger service',
      successDescription: 'native trigger service deleted',
    })
    .input(v.object({ workspace: v.string(), service_name: NativeServiceNameSchema })),
  postWWorkspaceNativeTriggersIntegrationsServiceNameCallback: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/callback',
      tags: ['workspace_integration'],
      summary: 'exchange the code of a connect made with the workspace OAuth app',
      successDescription: 'the token, to save like any connected resource',
    })
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        code: v.string(),
        state: v.string(),
      }),
    )
    .output(TokenResponseSchema),
  postWWorkspaceNativeTriggersServiceNameCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/native_triggers/{service_name}/create',
      tags: ['native_trigger'],
      summary: 'create native trigger',
      description:
        'Creates a new native trigger for the specified service.\nRequires write access to the script or flow that the trigger will be associated with.\n',
      successStatus: 201,
      successDescription: 'native trigger created',
    })
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        script_path: v.pipe(
          v.string(),
          v.description('The path to the script or flow that will be triggered'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('Whether the trigger targets a flow (true) or a script (false)'),
        ),
        service_config: v.pipe(
          v.any(),
          v.description('Service-specific configuration (e.g., event types, filters)'),
        ),
        summary: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Short summary to be displayed when listed'),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the trigger starts a job when it fires. Honoured on create only, so a trigger can be registered already paused; an update ignores it and setenabled is the only way to change an existing trigger's state. Defaults to true.",
            ),
          ),
        ),
        connection_path: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Path of the connection the trigger acts through. Honoured on create only; an update keeps the trigger's connection. When omitted on create, the caller's only usable connection for the service is used.",
            ),
          ),
        ),
      }),
    )
    .output(CreateTriggerResponseSchema),
  postWWorkspaceNativeTriggersServiceNameUpdateExternalId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/native_triggers/{service_name}/update/{external_id}',
      tags: ['native_trigger'],
      summary: 'update native trigger',
      description:
        'Updates an existing native trigger.\nRequires write access to the script or flow that the trigger is associated with.\n',
      successDescription: 'native trigger updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        external_id: v.string(),
        script_path: v.pipe(
          v.string(),
          v.description('The path to the script or flow that will be triggered'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('Whether the trigger targets a flow (true) or a script (false)'),
        ),
        service_config: v.pipe(
          v.any(),
          v.description('Service-specific configuration (e.g., event types, filters)'),
        ),
        summary: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Short summary to be displayed when listed'),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the trigger starts a job when it fires. Honoured on create only, so a trigger can be registered already paused; an update ignores it and setenabled is the only way to change an existing trigger's state. Defaults to true.",
            ),
          ),
        ),
        connection_path: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Path of the connection the trigger acts through. Honoured on create only; an update keeps the trigger's connection. When omitted on create, the caller's only usable connection for the service is used.",
            ),
          ),
        ),
      }),
    ),
  getWWorkspaceNativeTriggersServiceNameGetExternalId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/{service_name}/get/{external_id}',
      tags: ['native_trigger'],
      summary: 'get native trigger',
      description:
        'Retrieves a native trigger by its external ID.\nRequires write access to the script or flow that the trigger is associated with.\n',
      successDescription: 'native trigger with external configuration',
    })
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        external_id: v.string(),
      }),
    )
    .output(NativeTriggerWithExternalSchema),
  deleteWWorkspaceNativeTriggersServiceNameDeleteExternalId: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/native_triggers/{service_name}/delete/{external_id}',
      tags: ['native_trigger'],
      summary: 'delete native trigger',
      description:
        'Deletes a native trigger by its external ID.\nRequires write access to the script or flow that the trigger is associated with.\n',
      successDescription: 'native trigger deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        external_id: v.string(),
      }),
    ),
  postWWorkspaceNativeTriggersServiceNameSetenabledExternalId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/native_triggers/{service_name}/setenabled/{external_id}',
      tags: ['native_trigger'],
      summary: 'set enabled state of native trigger',
      description:
        'Enables or disables a native trigger. A disabled trigger stays registered on the\nexternal service but starts no job when it fires.\nRequires write access to the script or flow that the trigger is associated with.\n',
      successDescription: 'native trigger enabled state updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        external_id: v.string(),
        enabled: v.boolean(),
      }),
    ),
  getWWorkspaceNativeTriggersServiceNameList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/{service_name}/list',
      tags: ['native_trigger'],
      summary: 'list native triggers',
      description: 'Lists all native triggers for the specified service in the workspace.',
      successDescription: 'native triggers list',
    })
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        path: v.optional(v.string()),
        is_flow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(NativeTriggerSchema)),
  getWWorkspaceNativeTriggersServiceNameExistsExternalId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/{service_name}/exists/{external_id}',
      tags: ['native_trigger'],
      summary: 'check if native trigger exists',
      description: 'Checks if a native trigger with the given external ID exists.',
      successDescription: 'whether the native trigger exists',
    })
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        external_id: v.string(),
      }),
    )
    .output(v.boolean()),
  postWWorkspaceNativeTriggersServiceNameSync: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/native_triggers/{service_name}/sync',
      tags: ['native_trigger'],
      summary: 'sync native triggers with external service',
      successDescription: 'sync completed successfully',
    })
    .input(v.object({ workspace: v.string(), service_name: NativeServiceNameSchema })),
  getWWorkspaceNativeTriggersNextcloudEvents: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/nextcloud/events',
      tags: ['native_trigger'],
      summary: 'list available NextCloud events',
      successDescription: 'list of available NextCloud events',
    })
    .input(v.object({ workspace: v.string(), connection_path: v.optional(v.string()) }))
    .output(v.array(NextCloudEventTypeSchema)),
  getWWorkspaceNativeTriggersGoogleCalendars: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/google/calendars',
      tags: ['native_trigger'],
      summary: 'list Google Calendars for the authenticated user',
      successDescription: 'list of Google Calendars',
    })
    .input(v.object({ workspace: v.string(), connection_path: v.optional(v.string()) }))
    .output(v.array(GoogleCalendarEntrySchema)),
  getWWorkspaceNativeTriggersGoogleDriveFiles: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/google/drive/files',
      tags: ['native_trigger'],
      summary: 'list or search Google Drive files',
      successDescription: 'list of Google Drive files',
    })
    .input(
      v.object({
        workspace: v.string(),
        connection_path: v.optional(v.string()),
        q: v.optional(v.string()),
        parent_id: v.optional(v.string()),
        page_token: v.optional(v.string()),
        shared_with_me: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(GoogleDriveFilesResponseSchema),
  getWWorkspaceNativeTriggersGoogleDriveSharedDrives: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/google/drive/shared_drives',
      tags: ['native_trigger'],
      summary: 'list shared drives accessible to the user',
      successDescription: 'list of shared drives',
    })
    .input(v.object({ workspace: v.string(), connection_path: v.optional(v.string()) }))
    .output(v.array(SharedDriveEntrySchema)),
  getWWorkspaceNativeTriggersGithubRepos: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/github/repos',
      tags: ['native_trigger'],
      summary: 'list GitHub repositories accessible to the user',
      successDescription: 'list of GitHub repositories',
    })
    .input(v.object({ workspace: v.string(), connection_path: v.optional(v.string()) }))
    .output(v.array(GithubRepoEntrySchema)),
  postNativeTriggersServiceNameWWorkspaceIdWebhookInternalId: oc
    .route({
      method: 'POST',
      path: '/native_triggers/{service_name}/w/{workspace_id}/webhook/{internal_id}',
      tags: ['native_trigger'],
      summary: 'receive webhook from external native trigger service',
      successDescription: 'webhook received successfully',
    })
    .input(
      v.object({
        service_name: NativeServiceNameSchema,
        workspace_id: v.string(),
        internal_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postWWorkspaceMqttTriggersCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/mqtt_triggers/create',
      tags: ['mqtt_trigger'],
      summary: 'create mqtt trigger',
      successStatus: 201,
      successDescription: 'mqtt trigger created',
    })
    .input(
      v.object({
        workspace: v.string(),
        mqtt_resource_path: v.pipe(
          v.string(),
          v.description('Path to the MQTT resource containing broker connection configuration'),
        ),
        subscribe_topics: v.pipe(
          v.array(MqttSubscribeTopicSchema),
          v.description('Array of MQTT topics to subscribe to, each with topic name and QoS level'),
        ),
        client_id: v.optional(
          v.pipe(v.nullable(v.string()), v.description('MQTT client ID for this connection')),
        ),
        v3_config: v.optional(MqttV3ConfigSchema),
        v5_config: v.optional(MqttV5ConfigSchema),
        client_version: v.optional(MqttClientVersionSchema),
        path: v.pipe(
          v.string(),
          v.description(
            'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          ),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when a message is received'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        mode: v.optional(TriggerModeSchema),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  postWWorkspaceMqttTriggersUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/mqtt_triggers/update/{path}',
      tags: ['mqtt_trigger'],
      summary: 'update mqtt trigger',
      successDescription: 'mqtt trigger updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        mqtt_resource_path: v.pipe(
          v.string(),
          v.description('Path to the MQTT resource containing broker connection configuration'),
        ),
        subscribe_topics: v.pipe(
          v.array(MqttSubscribeTopicSchema),
          v.description('Array of MQTT topics to subscribe to, each with topic name and QoS level'),
        ),
        client_id: v.optional(
          v.pipe(v.nullable(v.string()), v.description('MQTT client ID for this connection')),
        ),
        v3_config: v.optional(MqttV3ConfigSchema),
        v5_config: v.optional(MqttV5ConfigSchema),
        client_version: v.optional(MqttClientVersionSchema),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when a message is received'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        mode: v.optional(TriggerModeSchema),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  deleteWWorkspaceMqttTriggersDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/mqtt_triggers/delete/{path}',
      tags: ['mqtt_trigger'],
      summary: 'delete mqtt trigger',
      successDescription: 'mqtt trigger deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceMqttTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/mqtt_triggers/get/{path}',
      tags: ['mqtt_trigger'],
      summary: 'get mqtt trigger',
      successDescription: 'mqtt trigger deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([MqttTriggerSchema, UserDraftOverlaySchema])),
  getWWorkspaceMqttTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/mqtt_triggers/list',
      tags: ['mqtt_trigger'],
      summary: 'list mqtt triggers',
      successDescription: 'mqtt trigger list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        path: v.optional(v.string()),
        is_flow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(MqttTriggerSchema)),
  getWWorkspaceMqttTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/mqtt_triggers/exists/{path}',
      tags: ['mqtt_trigger'],
      summary: 'does mqtt trigger exists',
      successDescription: 'mqtt trigger exists',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  postWWorkspaceMqttTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/mqtt_triggers/setmode/{path}',
      tags: ['mqtt_trigger'],
      summary: 'set enabled mqtt trigger',
      successDescription: 'mqtt trigger enabled set',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        mode: TriggerModeSchema,
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceMqttTriggersTest: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/mqtt_triggers/test',
      tags: ['mqtt_trigger'],
      summary: 'test mqtt connection',
      successDescription: 'successfully connected to mqtt',
    })
    .input(v.object({ workspace: v.string(), connection: v.object({}) })),
  postWWorkspaceAmqpTriggersCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/amqp_triggers/create',
      tags: ['amqp_trigger'],
      summary: 'create amqp trigger',
      successStatus: 201,
      successDescription: 'amqp trigger created',
    })
    .input(
      v.object({
        workspace: v.string(),
        amqp_resource_path: v.pipe(
          v.string(),
          v.description('Path to the AMQP resource containing broker connection configuration'),
        ),
        queue_name: v.pipe(v.string(), v.description('Name of the queue to consume messages from')),
        exchange: v.optional(AmqpExchangeSchema),
        options: v.optional(AmqpOptionsSchema),
        path: v.pipe(
          v.string(),
          v.description(
            'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
          ),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when a message is received'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        mode: v.optional(TriggerModeSchema),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  postWWorkspaceAmqpTriggersUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/amqp_triggers/update/{path}',
      tags: ['amqp_trigger'],
      summary: 'update amqp trigger',
      successDescription: 'amqp trigger updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        amqp_resource_path: v.pipe(
          v.string(),
          v.description('Path to the AMQP resource containing broker connection configuration'),
        ),
        queue_name: v.pipe(v.string(), v.description('Name of the queue to consume messages from')),
        exchange: v.optional(AmqpExchangeSchema),
        options: v.optional(AmqpOptionsSchema),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when a message is received'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        mode: v.optional(TriggerModeSchema),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  deleteWWorkspaceAmqpTriggersDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/amqp_triggers/delete/{path}',
      tags: ['amqp_trigger'],
      summary: 'delete amqp trigger',
      successDescription: 'amqp trigger deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceAmqpTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/amqp_triggers/get/{path}',
      tags: ['amqp_trigger'],
      summary: 'get amqp trigger',
      successDescription: 'amqp trigger retrieved',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([AmqpTriggerSchema, UserDraftOverlaySchema])),
  getWWorkspaceAmqpTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/amqp_triggers/list',
      tags: ['amqp_trigger'],
      summary: 'list amqp triggers',
      successDescription: 'amqp trigger list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        path: v.optional(v.string()),
        is_flow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(AmqpTriggerSchema)),
  getWWorkspaceAmqpTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/amqp_triggers/exists/{path}',
      tags: ['amqp_trigger'],
      summary: 'does amqp trigger exists',
      successDescription: 'amqp trigger exists',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  postWWorkspaceAmqpTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/amqp_triggers/setmode/{path}',
      tags: ['amqp_trigger'],
      summary: 'set enabled amqp trigger',
      successDescription: 'amqp trigger enabled set',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        mode: TriggerModeSchema,
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceAmqpTriggersTest: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/amqp_triggers/test',
      tags: ['amqp_trigger'],
      summary: 'test amqp connection',
      successDescription: 'successfully connected to amqp',
    })
    .input(
      v.object({
        workspace: v.string(),
        amqp_resource_path: v.pipe(
          v.string(),
          v.description('Path to the AMQP resource containing broker connection configuration'),
        ),
      }),
    ),
  postWWorkspaceGcpTriggersCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/gcp_triggers/create',
      tags: ['gcp_trigger'],
      summary: 'create gcp trigger',
      successStatus: 201,
      successDescription: 'gcp trigger created',
    })
    .input(
      v.object({
        workspace: v.string(),
        gcp_resource_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Path to the GCP resource containing service account credentials for authentication. Omit to authenticate with the instance's application default credentials, which only workspace admins may select.",
            ),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'GCP project the client operates in. Defaults to the project of the credentials. Topics and subscriptions given as fully qualified names are reached whatever it is.',
            ),
          ),
        ),
        subscription_mode: SubscriptionModeSchema,
        topic_id: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Pub/Sub topic ID to subscribe to. Accepts a bare ID or a fully qualified name (projects/<project>/topics/<id>).',
          ),
        ),
        subscription_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Google Cloud Pub/Sub subscription ID. Accepts a bare ID or a fully qualified name (projects/<project>/subscriptions/<id>).',
            ),
          ),
        ),
        base_endpoint: v.optional(
          v.pipe(v.string(), v.description('Base URL for push delivery endpoint.')),
        ),
        delivery_type: v.optional(DeliveryTypeSchema),
        delivery_config: v.optional(PushConfigSchema),
        path: v.pipe(
          v.string(),
          v.description(
            'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          ),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when a message is received.'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script.'),
        ),
        mode: v.optional(TriggerModeSchema),
        auto_acknowledge_msg: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, automatically acknowledge messages after processing.'),
          ),
        ),
        ack_deadline: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(10),
              v.maxValue(600),
            ),
            v.description(
              "Time in seconds within which the message must be acknowledged. If not provided, defaults to the subscription's acknowledgment deadline (600 seconds).",
            ),
          ),
        ),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description('Path to a script or flow to run when the triggered job fails.'),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  postWWorkspaceGcpTriggersUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/gcp_triggers/update/{path}',
      tags: ['gcp_trigger'],
      summary: 'update gcp trigger',
      successDescription: 'gcp trigger updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        gcp_resource_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Path to the GCP resource containing service account credentials for authentication. Omit to authenticate with the instance's application default credentials, which only workspace admins may select.",
            ),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'GCP project the client operates in. Defaults to the project of the credentials. Topics and subscriptions given as fully qualified names are reached whatever it is.',
            ),
          ),
        ),
        subscription_mode: SubscriptionModeSchema,
        topic_id: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Pub/Sub topic ID to subscribe to. Accepts a bare ID or a fully qualified name (projects/<project>/topics/<id>).',
          ),
        ),
        subscription_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Google Cloud Pub/Sub subscription ID. Accepts a bare ID or a fully qualified name (projects/<project>/subscriptions/<id>).',
            ),
          ),
        ),
        base_endpoint: v.optional(
          v.pipe(v.string(), v.description('Base URL for push delivery endpoint.')),
        ),
        delivery_type: v.optional(DeliveryTypeSchema),
        delivery_config: v.optional(PushConfigSchema),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when a message is received.'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script.'),
        ),
        mode: v.optional(TriggerModeSchema),
        auto_acknowledge_msg: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, automatically acknowledge messages after processing.'),
          ),
        ),
        ack_deadline: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(10),
              v.maxValue(600),
            ),
            v.description(
              "Time in seconds within which the message must be acknowledged. If not provided, defaults to the subscription's acknowledgment deadline (600 seconds).",
            ),
          ),
        ),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description('Path to a script or flow to run when the triggered job fails.'),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  deleteWWorkspaceGcpTriggersDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/gcp_triggers/delete/{path}',
      tags: ['gcp_trigger'],
      summary: 'delete gcp trigger',
      successDescription: 'gcp trigger deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceGcpTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/gcp_triggers/get/{path}',
      tags: ['gcp_trigger'],
      summary: 'get gcp trigger',
      successDescription: 'gcp trigger deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([GcpTriggerSchema, UserDraftOverlaySchema])),
  getWWorkspaceGcpTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/gcp_triggers/list',
      tags: ['gcp_trigger'],
      summary: 'list gcp triggers',
      successDescription: 'gcp trigger list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        path: v.optional(v.string()),
        is_flow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(GcpTriggerSchema)),
  getWWorkspaceGcpTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/gcp_triggers/exists/{path}',
      tags: ['gcp_trigger'],
      summary: 'does gcp trigger exists',
      successDescription: 'gcp trigger exists',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  postWWorkspaceGcpTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/gcp_triggers/setmode/{path}',
      tags: ['gcp_trigger'],
      summary: 'set enabled gcp trigger',
      successDescription: 'gcp trigger enabled set',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        mode: TriggerModeSchema,
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceGcpTriggersTest: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/gcp_triggers/test',
      tags: ['gcp_trigger'],
      summary: 'test gcp connection',
      successDescription: 'try to connect to a gcp broker',
    })
    .input(v.object({ workspace: v.string(), connection: v.object({}) })),
  deleteWWorkspaceGcpTriggersSubscriptionsDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/gcp_triggers/subscriptions/delete/{path}',
      tags: ['gcp_trigger'],
      summary: 'delete gcp trigger',
      successDescription: 'gcp trigger deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        subscription_id: v.string(),
        project_id: v.optional(v.string()),
      }),
    ),
  deleteWWorkspaceGcpTriggersSubscriptionsDelete: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/gcp_triggers/subscriptions/delete',
      tags: ['gcp_trigger'],
      summary:
        "delete a subscription reachable with the instance's application default credentials",
      successDescription: 'gcp trigger deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        subscription_id: v.string(),
        project_id: v.optional(v.string()),
      }),
    ),
  getWWorkspaceGcpTriggersTopicsListPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/gcp_triggers/topics/list/{path}',
      tags: ['gcp_trigger'],
      summary: 'list all topics of google cloud service',
      successDescription: 'get all google topics',
    })
    .input(
      v.object({ workspace: v.string(), path: v.string(), project_id: v.optional(v.string()) }),
    )
    .output(v.array(v.string())),
  getWWorkspaceGcpTriggersTopicsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/gcp_triggers/topics/list',
      tags: ['gcp_trigger'],
      summary: "list all topics reachable with the instance's application default credentials",
      successDescription: 'get all google topics',
    })
    .input(v.object({ workspace: v.string(), project_id: v.optional(v.string()) }))
    .output(v.array(v.string())),
  postWWorkspaceGcpTriggersSubscriptionsListPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/gcp_triggers/subscriptions/list/{path}',
      tags: ['gcp_trigger'],
      summary: 'list all subscription of a give topic from google cloud service',
      successDescription: 'get all google topic subscriptions name',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        topic_id: v.string(),
        project_id: v.optional(v.string()),
      }),
    )
    .output(v.array(v.string())),
  postWWorkspaceGcpTriggersSubscriptionsList: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/gcp_triggers/subscriptions/list',
      tags: ['gcp_trigger'],
      summary:
        "list all subscriptions of a topic reachable with the instance's application default credentials",
      successDescription: 'get all google topic subscriptions name',
    })
    .input(
      v.object({ workspace: v.string(), topic_id: v.string(), project_id: v.optional(v.string()) }),
    )
    .output(v.array(v.string())),
  postWWorkspaceAzureTriggersCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/azure_triggers/create',
      tags: ['azure_trigger'],
      summary: 'create an Azure Event Grid trigger',
      successStatus: 201,
      successDescription: 'azure trigger created',
    })
    .input(
      v.object({
        workspace: v.string(),
        azure_resource_path: v.string(),
        azure_mode: AzureModeSchema,
        scope_resource_id: v.string(),
        topic_name: v.optional(v.nullable(v.string())),
        subscription_name: v.string(),
        base_endpoint: v.optional(
          v.pipe(
            v.string(),
            v.description('Base URL for push delivery endpoints (push modes only).'),
          ),
        ),
        event_type_filters: v.optional(v.array(v.string())),
        path: v.pipe(
          v.string(),
          v.description(
            'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          ),
        ),
        script_path: v.string(),
        is_flow: v.boolean(),
        mode: v.optional(TriggerModeSchema),
        error_handler_path: v.optional(v.string()),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(v.string()),
        preserve_permissioned_as: v.optional(v.boolean()),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  postWWorkspaceAzureTriggersUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/azure_triggers/update/{path}',
      tags: ['azure_trigger'],
      summary: 'update an Azure Event Grid trigger',
      successDescription: 'azure trigger updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        azure_resource_path: v.string(),
        azure_mode: AzureModeSchema,
        scope_resource_id: v.string(),
        topic_name: v.optional(v.nullable(v.string())),
        subscription_name: v.string(),
        base_endpoint: v.optional(
          v.pipe(
            v.string(),
            v.description('Base URL for push delivery endpoints (push modes only).'),
          ),
        ),
        event_type_filters: v.optional(v.array(v.string())),
        script_path: v.string(),
        is_flow: v.boolean(),
        mode: v.optional(TriggerModeSchema),
        error_handler_path: v.optional(v.string()),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(v.string()),
        preserve_permissioned_as: v.optional(v.boolean()),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  deleteWWorkspaceAzureTriggersDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/azure_triggers/delete/{path}',
      tags: ['azure_trigger'],
      summary: 'delete an Azure Event Grid trigger',
      successDescription: 'azure trigger deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceAzureTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/azure_triggers/get/{path}',
      tags: ['azure_trigger'],
      summary: 'get an Azure Event Grid trigger',
      successDescription: 'azure trigger',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([AzureTriggerSchema, UserDraftOverlaySchema])),
  getWWorkspaceAzureTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/azure_triggers/list',
      tags: ['azure_trigger'],
      summary: 'list azure triggers',
      successDescription: 'azure trigger list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        path: v.optional(v.string()),
        is_flow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path_start: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(AzureTriggerSchema)),
  getWWorkspaceAzureTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/azure_triggers/exists/{path}',
      tags: ['azure_trigger'],
      summary: 'check whether an azure trigger exists',
      successDescription: 'true/false',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  postWWorkspaceAzureTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/azure_triggers/setmode/{path}',
      tags: ['azure_trigger'],
      summary: 'set azure trigger mode',
      successDescription: 'trigger mode updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        mode: TriggerModeSchema,
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            ),
          ),
        ),
      }),
    ),
  postWWorkspaceAzureTriggersTest: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/azure_triggers/test',
      tags: ['azure_trigger'],
      summary: 'test Azure service principal connection',
      successDescription: 'connection successful',
    })
    .input(v.object({ workspace: v.string(), azure_resource_path: v.string() })),
  postWWorkspaceAzureTriggersNamespacesTopicsListPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/azure_triggers/namespaces/topics/list/{path}',
      tags: ['azure_trigger'],
      summary: 'list topics under an Event Grid Namespace',
      successDescription: 'topic list',
    })
    .input(v.object({ workspace: v.string(), path: v.string(), scope_resource_id: v.string() }))
    .output(v.array(v.object({}))),
  postWWorkspaceAzureTriggersNamespacesSubscriptionsListPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/azure_triggers/namespaces/subscriptions/list/{path}',
      tags: ['azure_trigger'],
      summary: 'list subscriptions under a Namespace topic',
      successDescription: 'subscription list',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        scope_resource_id: v.string(),
        topic_name: v.string(),
      }),
    )
    .output(v.array(v.object({}))),
  deleteWWorkspaceAzureTriggersSubscriptionsDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/azure_triggers/subscriptions/delete/{path}',
      tags: ['azure_trigger'],
      summary: 'delete an Event Grid subscription on Azure',
      successDescription: 'subscription deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        azure_mode: AzureModeSchema,
        scope_resource_id: v.string(),
        topic_name: v.optional(v.nullable(v.string())),
        subscription_name: v.string(),
      }),
    ),
  postWWorkspaceAzureTriggersNamespacesListPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/azure_triggers/namespaces/list/{path}',
      tags: ['azure_trigger'],
      summary: 'list Event Grid Namespaces the service principal can access',
      successDescription: 'namespace list',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(AzureArmResourceSchema)),
  postWWorkspaceAzureTriggersBasicTopicsListPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/azure_triggers/basic/topics/list/{path}',
      tags: ['azure_trigger'],
      summary: 'list Basic Event Grid topics + system topics the service principal can access',
      successDescription: 'topic list',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(AzureArmResourceSchema)),
  getWWorkspacePostgresTriggersPostgresVersionPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/postgres/version/{path}',
      tags: ['postgres_trigger'],
      summary: 'get postgres version',
      successDescription: 'postgres version',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.string()),
  getWWorkspacePostgresTriggersIsValidPostgresConfigurationPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/is_valid_postgres_configuration/{path}',
      tags: ['postgres_trigger'],
      summary: 'check if postgres configuration is set to logical',
      successDescription: 'boolean that indicates if postgres is set to logical level or not',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  postWWorkspacePostgresTriggersCreateTemplateScript: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/postgres_triggers/create_template_script',
      tags: ['postgres_trigger'],
      summary: 'create template script',
      successDescription: 'custom id to retrieve template script',
    })
    .input(
      v.object({
        workspace: v.string(),
        postgres_resource_path: v.string(),
        relations: v.array(RelationsSchema),
        language: LanguageSchema,
      }),
    ),
  getWWorkspacePostgresTriggersGetTemplateScriptId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/get_template_script/{id}',
      tags: ['postgres_trigger'],
      summary: 'get template script',
      successDescription: 'template script',
    })
    .input(v.object({ workspace: v.string(), id: v.string() })),
  getWWorkspacePostgresTriggersSlotListPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/slot/list/{path}',
      tags: ['postgres_trigger'],
      summary: 'list postgres replication slot',
      successDescription: 'list postgres slot',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(SlotListSchema)),
  postWWorkspacePostgresTriggersSlotCreatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/postgres_triggers/slot/create/{path}',
      tags: ['postgres_trigger'],
      summary: 'create replication slot for postgres',
      successStatus: 201,
      successDescription: 'slot created',
    })
    .input(v.object({ workspace: v.string(), path: v.string(), name: v.optional(v.string()) })),
  deleteWWorkspacePostgresTriggersSlotDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/postgres_triggers/slot/delete/{path}',
      tags: ['postgres_trigger'],
      summary: 'delete postgres replication slot',
      successDescription: 'postgres replication slot deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string(), name: v.optional(v.string()) })),
  getWWorkspacePostgresTriggersPublicationListPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/publication/list/{path}',
      tags: ['postgres_trigger'],
      summary: 'list postgres publication',
      successDescription: 'database publication list',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(v.string())),
  getWWorkspacePostgresTriggersPublicationGetPublicationPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/publication/get/{publication}/{path}',
      tags: ['postgres_trigger'],
      summary: 'get postgres publication',
      successDescription: 'postgres publication get',
    })
    .input(v.object({ workspace: v.string(), path: v.string(), publication: v.string() }))
    .output(PublicationDataSchema),
  postWWorkspacePostgresTriggersPublicationCreatePublicationPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/postgres_triggers/publication/create/{publication}/{path}',
      tags: ['postgres_trigger'],
      summary: 'create publication for postgres',
      successStatus: 201,
      successDescription: 'publication created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        publication: v.string(),
        table_to_track: v.optional(v.array(RelationsSchema)),
        transaction_to_track: v.array(v.string()),
      }),
    ),
  postWWorkspacePostgresTriggersPublicationUpdatePublicationPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/postgres_triggers/publication/update/{publication}/{path}',
      tags: ['postgres_trigger'],
      summary: 'update publication for postgres',
      successStatus: 201,
      successDescription: 'publication updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        publication: v.string(),
        table_to_track: v.optional(v.array(RelationsSchema)),
        transaction_to_track: v.array(v.string()),
      }),
    ),
  deleteWWorkspacePostgresTriggersPublicationDeletePublicationPath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/postgres_triggers/publication/delete/{publication}/{path}',
      tags: ['postgres_trigger'],
      summary: 'delete postgres publication',
      successDescription: 'postgres publication deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string(), publication: v.string() })),
  postWWorkspacePostgresTriggersCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/postgres_triggers/create',
      tags: ['postgres_trigger'],
      summary: 'create postgres trigger',
      successStatus: 201,
      successDescription: 'postgres trigger created',
    })
    .input(
      v.object({
        workspace: v.string(),
        replication_slot_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the PostgreSQL logical replication slot to use'),
          ),
        ),
        publication_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the PostgreSQL publication to subscribe to for change data capture',
            ),
          ),
        ),
        path: v.pipe(
          v.string(),
          v.description(
            'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          ),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when database changes are detected'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        mode: v.optional(TriggerModeSchema),
        postgres_resource_path: v.pipe(
          v.string(),
          v.description('Path to the PostgreSQL resource containing connection configuration'),
        ),
        publication: v.optional(PublicationDataSchema),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  postWWorkspacePostgresTriggersUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/postgres_triggers/update/{path}',
      tags: ['postgres_trigger'],
      summary: 'update postgres trigger',
      successDescription: 'postgres trigger updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        replication_slot_name: v.pipe(
          v.string(),
          v.description('Name of the PostgreSQL logical replication slot to use'),
        ),
        publication_name: v.pipe(
          v.string(),
          v.description(
            'Name of the PostgreSQL publication to subscribe to for change data capture',
          ),
        ),
        script_path: v.pipe(
          v.string(),
          v.description('Path to the script or flow to execute when database changes are detected'),
        ),
        is_flow: v.pipe(
          v.boolean(),
          v.description('True if script_path points to a flow, false if it points to a script'),
        ),
        mode: v.optional(TriggerModeSchema),
        postgres_resource_path: v.pipe(
          v.string(),
          v.description('Path to the PostgreSQL resource containing connection configuration'),
        ),
        publication: v.optional(PublicationDataSchema),
        error_handler_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            ),
          ),
        ),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  deleteWWorkspacePostgresTriggersDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/postgres_triggers/delete/{path}',
      tags: ['postgres_trigger'],
      summary: 'delete postgres trigger',
      successDescription: 'postgres trigger deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspacePostgresTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/get/{path}',
      tags: ['postgres_trigger'],
      summary: 'get postgres trigger',
      successDescription: 'get postgres trigger',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([PostgresTriggerSchema, UserDraftOverlaySchema])),
  getWWorkspacePostgresTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/list',
      tags: ['postgres_trigger'],
      summary: 'list postgres triggers',
      successDescription: 'postgres trigger list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        path: v.optional(v.string()),
        is_flow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(PostgresTriggerSchema)),
  getWWorkspacePostgresTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/exists/{path}',
      tags: ['postgres_trigger'],
      summary: 'does postgres trigger exists',
      successDescription: 'postgres trigger exists',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  postWWorkspacePostgresTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/postgres_triggers/setmode/{path}',
      tags: ['postgres_trigger'],
      summary: 'set enabled postgres trigger',
      successDescription: 'postgres trigger enabled set',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        mode: TriggerModeSchema,
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            ),
          ),
        ),
      }),
    ),
  postWWorkspacePostgresTriggersTest: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/postgres_triggers/test',
      tags: ['postgres_trigger'],
      summary: 'test postgres connection',
      successDescription: 'successfuly connected to postgres',
    })
    .input(v.object({ workspace: v.string(), database: v.string() })),
  postWWorkspaceEmailTriggersCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/email_triggers/create',
      tags: ['email_trigger'],
      summary: 'create email trigger',
      successStatus: 201,
      successDescription: 'email trigger created',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        script_path: v.string(),
        local_part: v.string(),
        workspaced_local_part: v.optional(v.boolean()),
        is_flow: v.boolean(),
        error_handler_path: v.optional(v.string()),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        mode: v.optional(TriggerModeSchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  postWWorkspaceEmailTriggersUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/email_triggers/update/{path}',
      tags: ['email_trigger'],
      summary: 'update email trigger',
      successDescription: 'email trigger updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        script_path: v.string(),
        local_part: v.optional(v.string()),
        workspaced_local_part: v.optional(v.boolean()),
        is_flow: v.boolean(),
        error_handler_path: v.optional(v.string()),
        error_handler_args: v.optional(ScriptArgsSchema),
        retry: v.optional(RetrySchema),
        permissioned_as: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            ),
          ),
        ),
        preserve_permissioned_as: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            ),
          ),
        ),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  deleteWWorkspaceEmailTriggersDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/email_triggers/delete/{path}',
      tags: ['email_trigger'],
      summary: 'delete email trigger',
      successDescription: 'email trigger deleted',
    })
    .input(v.object({ workspace: v.string(), path: v.string() })),
  getWWorkspaceEmailTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/email_triggers/get/{path}',
      tags: ['email_trigger'],
      summary: 'get email trigger',
      successDescription: 'email trigger retrieved',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        get_draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([EmailTriggerSchema, UserDraftOverlaySchema])),
  getWWorkspaceEmailTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/email_triggers/list',
      tags: ['email_trigger'],
      summary: 'list email triggers',
      successDescription: 'email trigger list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        path: v.optional(v.string()),
        is_flow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(EmailTriggerSchema)),
  getWWorkspaceEmailTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/email_triggers/exists/{path}',
      tags: ['email_trigger'],
      summary: 'does email trigger exists',
      successDescription: 'email trigger exists',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean()),
  postWWorkspaceEmailTriggersLocalPartExists: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/email_triggers/local_part_exists',
      tags: ['email_trigger'],
      summary: 'does email local part exists',
      successDescription: 'email local part exists',
    })
    .input(
      v.object({
        workspace: v.string(),
        local_part: v.string(),
        workspaced_local_part: v.optional(v.boolean()),
        trigger_path: v.optional(v.string()),
      }),
    )
    .output(v.boolean()),
  postWWorkspaceEmailTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/email_triggers/setmode/{path}',
      tags: ['email_trigger'],
      summary: 'enable/disable email trigger',
      successDescription: 'email trigger enable/disable',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        mode: TriggerModeSchema,
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            ),
          ),
        ),
      }),
    ),
  getGroupsList: oc
    .route({
      method: 'GET',
      path: '/groups/list',
      tags: ['group'],
      summary: 'list instance groups',
      successDescription: 'instance group list',
    })
    .output(v.array(InstanceGroupSchema)),
  getGroupsListWithWorkspaces: oc
    .route({
      method: 'GET',
      path: '/groups/list_with_workspaces',
      tags: ['group'],
      summary: 'list instance groups with workspace information',
      successDescription: 'instance group list with workspaces',
    })
    .output(v.array(InstanceGroupWithWorkspacesSchema)),
  getGroupsGetName: oc
    .route({
      method: 'GET',
      path: '/groups/get/{name}',
      tags: ['group'],
      summary: 'get instance group',
      successDescription: 'instance group',
    })
    .input(v.object({ name: v.string() }))
    .output(InstanceGroupWithWorkspacesSchema),
  postGroupsCreate: oc
    .route({
      method: 'POST',
      path: '/groups/create',
      tags: ['group'],
      summary: 'create instance group',
      successDescription: 'instance group created',
    })
    .input(
      v.object({
        name: v.string(),
        summary: v.optional(v.string()),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
            ),
          ),
        ),
      }),
    ),
  postGroupsUpdateName: oc
    .route({
      method: 'POST',
      path: '/groups/update/{name}',
      tags: ['group'],
      summary: 'update instance group',
      successDescription: 'instance group updated',
    })
    .input(
      v.object({
        name: v.string(),
        new_summary: v.string(),
        instance_role: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
            ),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
            ),
          ),
        ),
      }),
    ),
  deleteGroupsDeleteName: oc
    .route({
      method: 'DELETE',
      path: '/groups/delete/{name}',
      tags: ['group'],
      summary: 'delete instance group',
      successDescription: 'instance group deleted',
    })
    .input(v.object({ name: v.string() })),
  postGroupsAdduserName: oc
    .route({
      method: 'POST',
      path: '/groups/adduser/{name}',
      tags: ['group'],
      summary: 'add user to instance group',
      successDescription: 'user added to instance group',
    })
    .input(v.object({ name: v.string(), email: v.string() })),
  postGroupsRemoveuserName: oc
    .route({
      method: 'POST',
      path: '/groups/removeuser/{name}',
      tags: ['group'],
      summary: 'remove user from instance group',
      successDescription: 'user removed from instance group',
    })
    .input(v.object({ name: v.string(), email: v.string() })),
  getGroupsExport: oc
    .route({
      method: 'GET',
      path: '/groups/export',
      tags: ['group'],
      summary: 'export instance groups',
      successDescription: 'exported instance groups',
    })
    .output(v.array(ExportedInstanceGroupSchema)),
  postGroupsOverwrite: oc
    .route({
      method: 'POST',
      path: '/groups/overwrite',
      tags: ['group'],
      summary: 'overwrite instance groups',
      successDescription: 'success message',
    })
    .input(v.array(ExportedInstanceGroupSchema)),
  getWWorkspaceGroupsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/groups/list',
      tags: ['group'],
      summary: 'list groups',
      successDescription: 'group list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(GroupSchema)),
  getWWorkspaceGroupsListnames: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/groups/listnames',
      tags: ['group'],
      summary: 'list group names',
      successDescription: 'group list',
    })
    .input(
      v.object({
        workspace: v.string(),
        only_member_of: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(v.string())),
  postWWorkspaceGroupsCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/groups/create',
      tags: ['group'],
      summary: 'create group',
      successDescription: 'group created',
    })
    .input(v.object({ workspace: v.string(), name: v.string(), summary: v.optional(v.string()) })),
  postWWorkspaceGroupsUpdateName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/groups/update/{name}',
      tags: ['group'],
      summary: 'update group',
      successDescription: 'group updated',
    })
    .input(v.object({ workspace: v.string(), name: v.string(), summary: v.optional(v.string()) })),
  deleteWWorkspaceGroupsDeleteName: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/groups/delete/{name}',
      tags: ['group'],
      summary: 'delete group',
      successDescription: 'group deleted',
    })
    .input(v.object({ workspace: v.string(), name: v.string() })),
  getWWorkspaceGroupsGetName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/groups/get/{name}',
      tags: ['group'],
      summary: 'get group',
      successDescription: 'group',
    })
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .output(GroupSchema),
  postWWorkspaceGroupsAdduserName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/groups/adduser/{name}',
      tags: ['group'],
      summary: 'add user to group',
      successDescription: 'user added to group',
    })
    .input(v.object({ workspace: v.string(), name: v.string(), username: v.optional(v.string()) })),
  postWWorkspaceGroupsRemoveuserName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/groups/removeuser/{name}',
      tags: ['group'],
      summary: 'remove user to group',
      successDescription: 'user removed from group',
    })
    .input(v.object({ workspace: v.string(), name: v.string(), username: v.optional(v.string()) })),
  getWWorkspaceGroupsHistoryGetName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/groups_history/get/{name}',
      tags: ['group'],
      summary: 'get group permission history',
      successDescription: 'group permission history',
    })
    .input(
      v.object({
        workspace: v.string(),
        name: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            changed_by: v.string(),
            changed_at: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            change_type: v.string(),
            member_affected: v.nullable(v.string()),
          }),
        ),
      ),
    ),
  getWWorkspaceTriggersHistoryList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/triggers_history/list',
      tags: ['trigger'],
      summary: 'list the history of schedule and trigger modifications',
      successDescription: 'trigger history',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        trigger_kind: v.optional(v.string()),
        path: v.optional(v.string()),
      }),
    )
    .output(v.array(TriggerHistoryEntrySchema)),
  getWWorkspaceFoldersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/folders/list',
      tags: ['folder'],
      summary: 'list folders',
      successDescription: 'folder list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(FolderSchema)),
  getWWorkspaceFoldersListnames: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/folders/listnames',
      tags: ['folder'],
      summary: 'list folder names',
      successDescription: 'folder list',
    })
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        only_member_of: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(v.string())),
  postWWorkspaceFoldersCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/folders/create',
      tags: ['folder'],
      summary: 'create folder',
      successDescription: 'folder created',
    })
    .input(
      v.object({
        workspace: v.string(),
        name: v.string(),
        display_name: v.optional(v.pipe(v.string(), v.description('Defaults to the name.'))),
        summary: v.optional(v.string()),
        owners: v.optional(v.array(v.string())),
        extra_perms: v.optional(v.record(v.string(), v.boolean())),
        default_permissioned_as: v.optional(FolderDefaultPermissionedAsSchema),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  postWWorkspaceFoldersUpdateName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/folders/update/{name}',
      tags: ['folder'],
      summary: 'update folder',
      successDescription: 'folder updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        name: v.string(),
        summary: v.optional(v.string()),
        display_name: v.optional(v.string()),
        owners: v.optional(v.array(v.string())),
        extra_perms: v.optional(v.record(v.string(), v.boolean())),
        default_permissioned_as: v.optional(FolderDefaultPermissionedAsSchema),
        labels: v.optional(v.array(v.string())),
      }),
    ),
  deleteWWorkspaceFoldersDeleteName: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/folders/delete/{name}',
      tags: ['folder'],
      summary: 'delete folder',
      successDescription: 'folder deleted',
    })
    .input(v.object({ workspace: v.string(), name: v.string() })),
  getWWorkspaceFoldersGetName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/folders/get/{name}',
      tags: ['folder'],
      summary: 'get folder',
      successDescription: 'folder',
    })
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .output(FolderSchema),
  getWWorkspaceFoldersExistsName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/folders/exists/{name}',
      tags: ['folder'],
      summary: 'exists folder',
      successDescription: 'folder exists',
    })
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .output(v.boolean()),
  getWWorkspaceFoldersGetusageName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/folders/getusage/{name}',
      tags: ['folder'],
      summary: 'get folder usage',
      successDescription: 'folder',
    })
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .output(
      v.object({
        scripts: v.number(),
        flows: v.number(),
        apps: v.number(),
        resources: v.pipe(v.number(), v.description('resources other than AI agents')),
        agents: v.pipe(v.number(), v.description('saved AI agents (resources of type `ai_agent`)')),
        variables: v.number(),
        schedules: v.number(),
      }),
    ),
  postWWorkspaceFoldersAddownerName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/folders/addowner/{name}',
      tags: ['folder'],
      summary: 'add owner to folder',
      successDescription: 'owner added to folder',
    })
    .input(v.object({ workspace: v.string(), name: v.string(), owner: v.string() })),
  postWWorkspaceFoldersRemoveownerName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/folders/removeowner/{name}',
      tags: ['folder'],
      summary: 'remove owner to folder',
      successDescription: 'owner removed from folder',
    })
    .input(
      v.object({
        workspace: v.string(),
        name: v.string(),
        owner: v.string(),
        write: v.optional(v.boolean()),
      }),
    ),
  getWWorkspaceFoldersHistoryGetName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/folders_history/get/{name}',
      tags: ['folder'],
      summary: 'get folder permission history',
      successDescription: 'folder permission history',
    })
    .input(
      v.object({
        workspace: v.string(),
        name: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            changed_by: v.string(),
            changed_at: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            change_type: v.string(),
            affected: v.nullable(v.string()),
          }),
        ),
      ),
    ),
  getWorkersList: oc
    .route({
      method: 'GET',
      path: '/workers/list',
      tags: ['worker'],
      summary: 'list workers',
      successDescription: 'a list of workers',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ping_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(WorkerPingSchema)),
  getWorkersExistsWorkersWithTags: oc
    .route({
      method: 'GET',
      path: '/workers/exists_workers_with_tags',
      tags: ['worker'],
      summary: 'exists workers with tags',
      successDescription: 'map of tags to whether at least one worker with the tag exists',
    })
    .input(v.object({ tags: v.string(), workspace: v.optional(v.string()) }))
    .output(v.record(v.string(), v.boolean())),
  getWorkersQueueMetrics: oc
    .route({
      method: 'GET',
      path: '/workers/queue_metrics',
      tags: ['worker'],
      summary: 'get queue metrics',
      successDescription: 'metrics',
    })
    .output(
      v.array(
        v.object({
          id: v.string(),
          values: v.array(v.object({ created_at: v.string(), value: v.number() })),
        }),
      ),
    ),
  getWorkersRunnableStats: oc
    .route({
      method: 'GET',
      path: '/workers/runnable_stats',
      tags: ['worker'],
      summary:
        'get resource usage per runnable and worker group over a time window (require devops role)',
      successDescription: 'resource usage per runnable and worker group, heaviest first',
    })
    .input(
      v.object({
        window_secs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        worker_group: v.optional(v.string()),
        workspace: v.optional(v.string()),
        order_by: v.optional(v.picklist(['total_duration', 'max_memory', 'cpu'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(RunnableStatsSchema)),
  getWorkersQueueMetricsSeries: oc
    .route({
      method: 'GET',
      path: '/workers/queue_metrics_series',
      tags: ['worker'],
      summary: 'get the queue metrics of a time window, as a bounded line per tag',
      successDescription:
        'jobs waiting and queue delay per tag, as the vertices of lines joined by straight segments',
    })
    .input(
      v.object({
        window_secs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        from: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('start of the window, in epoch milliseconds'),
        ),
        to: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('end of the window, in epoch milliseconds'),
        ),
        tags: v.array(
          v.object({
            tag: v.string(),
            count: v.pipe(
              v.array(v.array(v.number())),
              v.description('[epoch ms, jobs waiting more than 3 seconds] vertices'),
            ),
            delay: v.pipe(
              v.array(v.array(v.number())),
              v.description('[epoch ms, seconds the next job has waited] vertices'),
            ),
          }),
        ),
      }),
    ),
  getWorkersQueueStatus: oc
    .route({
      method: 'GET',
      path: '/workers/queue_status',
      tags: ['worker'],
      summary: 'get the live queue status of every tag with jobs waiting or running',
      successDescription: 'queue status per tag',
    })
    .output(
      v.array(
        v.object({
          tag: v.string(),
          waiting: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('jobs due for more than 3 seconds that no worker has picked up'),
          ),
          delay: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'seconds the job the next pull would take has been waiting, absent when none is',
              ),
            ),
          ),
          running: v.pipe(v.number(), v.integer()),
          workers: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('workers that pinged in the last minute and pull this tag'),
          ),
        }),
      ),
    ),
  getWorkersQueueCounts: oc
    .route({
      method: 'GET',
      path: '/workers/queue_counts',
      tags: ['worker'],
      summary: 'get counts of jobs waiting for an executor per tag',
      successDescription: 'queue counts',
    })
    .output(v.record(v.string(), v.pipe(v.number(), v.integer()))),
  getWorkersQueueRunningCounts: oc
    .route({
      method: 'GET',
      path: '/workers/queue_running_counts',
      tags: ['worker'],
      summary: 'get counts of currently running jobs per tag',
      successDescription: 'queue running counts',
    })
    .output(v.record(v.string(), v.pipe(v.number(), v.integer()))),
  getWorkersWorkspaceFairnessEvents: oc
    .route({
      method: 'GET',
      path: '/workers/workspace_fairness_events',
      tags: ['worker'],
      summary: 'list last 100 workspace-fairness cap/uncap events (cloud-only)',
      successDescription: 'workspace fairness events (empty on non-cloud)',
    })
    .output(
      v.array(
        v.object({
          timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          operation: v.string(),
          workspace_id: v.optional(v.nullable(v.string())),
          parameters: v.optional(v.nullable(v.any())),
        }),
      ),
    ),
  getConfigsListWorkerGroups: oc
    .route({
      method: 'GET',
      path: '/configs/list_worker_groups',
      tags: ['config'],
      summary: 'list worker groups',
      successDescription: 'a list of worker group configs',
    })
    .output(v.array(v.object({ name: v.string(), config: v.any() }))),
  getConfigsGetName: oc
    .route({
      method: 'GET',
      path: '/configs/get/{name}',
      tags: ['config'],
      summary: 'get config',
      successDescription: 'a config',
    })
    .input(v.object({ name: v.string() }))
    .output(ConfigsSchema),
  postConfigsUpdateName: oc
    .route({
      method: 'POST',
      path: '/configs/update/{name}',
      tags: ['config'],
      summary: 'Update config',
      successDescription: 'Update a worker group',
    })
    .input(v.object({ name: v.string() })),
  deleteConfigsUpdateName: oc
    .route({
      method: 'DELETE',
      path: '/configs/update/{name}',
      tags: ['config'],
      summary: 'Delete Config',
      successDescription: 'Delete config',
    })
    .input(v.object({ name: v.string() })),
  getConfigsList: oc
    .route({
      method: 'GET',
      path: '/configs/list',
      tags: ['config'],
      summary: 'list configs',
      successDescription: 'list of configs',
    })
    .output(v.array(ConfigSchema)),
  getConfigsListAutoscalingEventsWorkerGroup: oc
    .route({
      method: 'GET',
      path: '/configs/list_autoscaling_events/{worker_group}',
      tags: ['config'],
      summary: 'List autoscaling events',
      successDescription: 'List of autoscaling events',
    })
    .input(
      v.object({
        worker_group: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(AutoscalingEventSchema)),
  getConfigsAutoscalingDiagnosticsWorkerGroup: oc
    .route({
      method: 'GET',
      path: '/configs/autoscaling_diagnostics/{worker_group}',
      tags: ['config'],
      summary:
        'Get the recorded autoscaling decisions of a worker group, and whether a recording is running',
      successDescription: 'The recording state and the recorded decisions, oldest first',
    })
    .input(
      v.object({
        worker_group: v.string(),
        include_decisions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(AutoscalingDiagnosticsSchema),
  postConfigsAutoscalingRecordingWorkerGroup: oc
    .route({
      method: 'POST',
      path: '/configs/autoscaling_recording/{worker_group}',
      tags: ['config'],
      summary: 'Start recording the autoscaling decisions of a worker group for 24 hours, or stop',
      successDescription: 'Recording started or stopped',
    })
    .input(v.object({ worker_group: v.string(), record: v.boolean() })),
  postConfigsTestAutoscalingWorkerGroup: oc
    .route({
      method: 'POST',
      path: '/configs/test_autoscaling/{worker_group}',
      tags: ['config'],
      summary:
        'Run an autoscaling integration once for a worker group, without recording an autoscaling event',
      successDescription: 'The job queued for a script integration',
    })
    .input(
      v.object({
        worker_group: v.string(),
        desired_workers: v.pipe(v.number(), v.integer(), v.minValue(0)),
        integration: v.pipe(
          v.object({
            type: v.picklist(['script', 'kubernetes', 'dryrun']),
            path: v.optional(v.string()),
            tag: v.optional(v.string()),
          }),
          v.description("The integration to run, as in the worker group's autoscaling config"),
        ),
      }),
    )
    .output(v.partial(v.object({ job_id: v.nullable(v.string()) }))),
  getConfigsNativeKubernetesAutoscalingHealthcheck: oc.route({
    method: 'GET',
    path: '/configs/native_kubernetes_autoscaling_healthcheck',
    tags: ['config'],
    summary: 'Check Kubernetes autoscaling health for a worker group',
    successDescription: 'Kubernetes autoscaling is healthy',
  }),
  getConfigsListAvailablePythonVersions: oc
    .route({
      method: 'GET',
      path: '/configs/list_available_python_versions',
      tags: ['config'],
      summary: 'Get currently available python versions provided by UV.',
      successDescription: 'List of python versions',
    })
    .output(v.array(v.string())),
  getConfigsListAllWorkspaceDependencies: oc
    .route({
      method: 'GET',
      path: '/configs/list_all_workspace_dependencies',
      tags: ['config'],
      summary: 'list all workspace dependencies',
      successDescription: 'a list of workspace dependency summaries',
    })
    .output(
      v.array(
        v.object({
          workspace_id: v.string(),
          name: v.optional(v.string()),
          language: ScriptLangSchema,
        }),
      ),
    ),
  getConfigsListAllDedicatedWithDeps: oc
    .route({
      method: 'GET',
      path: '/configs/list_all_dedicated_with_deps',
      tags: ['config'],
      summary: 'list all dedicated scripts with their dependencies',
      successDescription: 'a list of dedicated scripts with workspace dependencies',
    })
    .output(
      v.array(
        v.object({
          workspace_id: v.string(),
          path: v.string(),
          language: ScriptLangSchema,
          workspace_dep_names: v.array(v.string()),
        }),
      ),
    ),
  postAgentWorkersCreateAgentToken: oc
    .route({
      method: 'POST',
      path: '/agent_workers/create_agent_token',
      tags: ['agent_workers'],
      summary: 'create agent token',
      successDescription: 'agent token created',
    })
    .input(
      v.object({
        worker_group: v.string(),
        tags: v.array(v.string()),
        exp: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.string()),
  postAgentWorkersBlacklistToken: oc
    .route({
      method: 'POST',
      path: '/agent_workers/blacklist_token',
      tags: ['agent_workers'],
      summary: 'blacklist agent token (requires super admin)',
      successDescription: 'token blacklisted successfully',
    })
    .input(
      v.object({
        token: v.pipe(v.string(), v.description('The agent token to blacklist')),
        expires_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Optional expiration date for the blacklist entry'),
          ),
        ),
      }),
    ),
  postAgentWorkersRemoveBlacklistToken: oc
    .route({
      method: 'POST',
      path: '/agent_workers/remove_blacklist_token',
      tags: ['agent_workers'],
      summary: 'remove agent token from blacklist (requires super admin)',
      successDescription: 'token removed from blacklist successfully',
    })
    .input(
      v.object({
        token: v.pipe(v.string(), v.description('The agent token to remove from blacklist')),
      }),
    ),
  getAgentWorkersListBlacklistedTokens: oc
    .route({
      method: 'GET',
      path: '/agent_workers/list_blacklisted_tokens',
      tags: ['agent_workers'],
      summary: 'list blacklisted agent tokens (requires super admin)',
      successDescription: 'list of blacklisted tokens',
    })
    .input(
      v.object({
        include_expired: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.object({
          token: v.pipe(v.string(), v.description('The blacklisted token (without prefix)')),
          expires_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the blacklist entry expires'),
          ),
          blacklisted_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the token was blacklisted'),
          ),
          blacklisted_by: v.pipe(
            v.string(),
            v.description('Email of the user who blacklisted the token'),
          ),
        }),
      ),
    ),
  getAgentWorkersGetMinVersion: oc
    .route({
      method: 'GET',
      path: '/agent_workers/get_min_version',
      tags: ['agent_workers'],
      summary: 'get minimum worker version across all workers',
      successDescription: 'minimum worker version',
    })
    .output(
      v.pipe(
        v.string(),
        v.description('Minimum semantic version across all workers (e.g. "1.583.0")'),
      ),
    ),
  getWWorkspaceAccessGet: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/access/get',
      tags: ['granular_acl'],
      summary: 'list what a workspace member or group can reach, and why',
      description:
        'Workspace admins can query any principal; other members only themselves and the groups\nthey belong to. An admin principal reaches everything, so `items` is empty.\n',
      successDescription: "the principal's access",
    })
    .input(v.object({ workspace: v.string(), principal: v.string() }))
    .output(PrincipalAccessSchema),
  getWWorkspaceAclsGetKindPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/acls/get/{kind}/{path}',
      tags: ['granular_acl'],
      summary: 'get granular acls',
      successDescription: 'acls',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        kind: v.picklist([
          'script',
          'group_',
          'resource',
          'schedule',
          'variable',
          'flow',
          'folder',
          'app',
          'raw_app',
          'http_trigger',
          'websocket_trigger',
          'kafka_trigger',
          'nats_trigger',
          'postgres_trigger',
          'mqtt_trigger',
          'amqp_trigger',
          'gcp_trigger',
          'azure_trigger',
          'sqs_trigger',
          'email_trigger',
          'volume',
        ]),
      }),
    )
    .output(v.record(v.string(), v.boolean())),
  postWWorkspaceAclsAddKindPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/acls/add/{kind}/{path}',
      tags: ['granular_acl'],
      summary: 'add granular acls',
      successDescription: 'granular acl added',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        kind: v.picklist([
          'script',
          'group_',
          'resource',
          'schedule',
          'variable',
          'flow',
          'folder',
          'app',
          'raw_app',
          'http_trigger',
          'websocket_trigger',
          'kafka_trigger',
          'nats_trigger',
          'postgres_trigger',
          'mqtt_trigger',
          'amqp_trigger',
          'gcp_trigger',
          'azure_trigger',
          'sqs_trigger',
          'email_trigger',
          'volume',
        ]),
        owner: v.string(),
        write: v.optional(v.boolean()),
      }),
    ),
  postWWorkspaceAclsRemoveKindPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/acls/remove/{kind}/{path}',
      tags: ['granular_acl'],
      summary: 'remove granular acls',
      successDescription: 'granular acl removed',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        kind: v.picklist([
          'script',
          'group_',
          'resource',
          'schedule',
          'variable',
          'flow',
          'folder',
          'app',
          'raw_app',
          'http_trigger',
          'websocket_trigger',
          'kafka_trigger',
          'nats_trigger',
          'postgres_trigger',
          'mqtt_trigger',
          'amqp_trigger',
          'gcp_trigger',
          'azure_trigger',
          'sqs_trigger',
          'email_trigger',
          'volume',
        ]),
        owner: v.string(),
      }),
    ),
  postWWorkspaceCaptureSetConfig: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/capture/set_config',
      tags: ['capture'],
      summary: 'set capture config',
      successDescription: 'capture config set',
    })
    .input(
      v.object({
        workspace: v.string(),
        trigger_kind: CaptureTriggerKindSchema,
        path: v.string(),
        is_flow: v.boolean(),
        trigger_config: v.optional(v.object({})),
      }),
    )
    .output(v.object({})),
  postWWorkspaceCapturePingConfigTriggerKindRunnableKindPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/capture/ping_config/{trigger_kind}/{runnable_kind}/{path}',
      tags: ['capture'],
      summary: 'ping capture config',
      successDescription: 'capture config pinged',
    })
    .input(
      v.object({
        workspace: v.string(),
        trigger_kind: CaptureTriggerKindSchema,
        runnable_kind: v.picklist(['script', 'flow']),
        path: v.string(),
      }),
    ),
  getWWorkspaceCaptureGetConfigsRunnableKindPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/capture/get_configs/{runnable_kind}/{path}',
      tags: ['capture'],
      summary: 'get capture configs for a script or flow',
      successDescription: 'capture configs for a script or flow',
    })
    .input(
      v.object({
        workspace: v.string(),
        runnable_kind: v.picklist(['script', 'flow']),
        path: v.string(),
      }),
    )
    .output(v.array(CaptureConfigSchema)),
  getWWorkspaceCaptureListRunnableKindPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/capture/list/{runnable_kind}/{path}',
      tags: ['capture'],
      summary: 'list captures for a script or flow',
      successDescription: 'list of captures for a script or flow',
    })
    .input(
      v.object({
        workspace: v.string(),
        runnable_kind: v.picklist(['script', 'flow']),
        path: v.string(),
        trigger_kind: v.optional(CaptureTriggerKindSchema),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(CaptureSchema)),
  postWWorkspaceCaptureMoveRunnableKindPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/capture/move/{runnable_kind}/{path}',
      tags: ['capture'],
      summary: 'move captures and configs for a script or flow',
      successDescription: 'captures and configs moved',
    })
    .input(
      v.object({
        workspace: v.string(),
        runnable_kind: v.picklist(['script', 'flow']),
        path: v.string(),
        new_path: v.optional(v.string()),
      }),
    ),
  getWWorkspaceCaptureId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/capture/{id}',
      tags: ['capture'],
      summary: 'get a capture',
      successDescription: 'capture',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(CaptureSchema),
  deleteWWorkspaceCaptureId: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/capture/{id}',
      tags: ['capture'],
      summary: 'delete a capture',
      successDescription: 'capture deleted',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  postWWorkspaceFavoritesStar: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/favorites/star',
      tags: ['favorite'],
      summary: 'star item',
      successDescription: 'star item',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.optional(v.string()),
        favorite_kind: v.optional(
          v.picklist(['flow', 'app', 'script', 'raw_app', 'asset', 'agent']),
        ),
      }),
    ),
  postWWorkspaceFavoritesUnstar: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/favorites/unstar',
      tags: ['favorite'],
      summary: 'unstar item',
      successDescription: 'unstar item',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.optional(v.string()),
        favorite_kind: v.optional(
          v.picklist(['flow', 'app', 'script', 'raw_app', 'asset', 'agent']),
        ),
      }),
    ),
  getWWorkspaceInputsHistory: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/inputs/history',
      tags: ['input'],
      summary: 'List Inputs used in previously completed jobs',
      successDescription: 'Input history for completed jobs',
    })
    .input(
      v.object({
        workspace: v.string(),
        runnable_id: v.optional(v.string()),
        runnable_type: v.optional(RunnableTypeSchema),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        args: v.optional(v.string()),
        include_preview: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(InputSchema)),
  getWWorkspaceInputsJobOrInputIdArgs: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/inputs/{jobOrInputId}/args',
      tags: ['input'],
      summary: 'Get args from history or saved input',
      successDescription: 'args',
    })
    .input(
      v.object({
        workspace: v.string(),
        jobOrInputId: v.string(),
        input: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        allow_large: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.any()),
  getWWorkspaceInputsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/inputs/list',
      tags: ['input'],
      summary: 'List saved Inputs for a Runnable',
      successDescription: 'Saved Inputs for a Runnable',
    })
    .input(
      v.object({
        workspace: v.string(),
        runnable_id: v.optional(v.string()),
        runnable_type: v.optional(RunnableTypeSchema),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(InputSchema)),
  postWWorkspaceInputsCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/inputs/create',
      tags: ['input'],
      summary: 'Create an Input for future use in a script or flow',
      successStatus: 201,
      successDescription: 'Input created',
    })
    .input(
      v.object({
        workspace: v.string(),
        runnable_id: v.optional(v.string()),
        runnable_type: v.optional(RunnableTypeSchema),
        name: v.string(),
        args: v.object({}),
      }),
    ),
  postWWorkspaceInputsUpdate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/inputs/update',
      tags: ['input'],
      summary: 'Update an Input',
      successStatus: 201,
      successDescription: 'Input updated',
    })
    .input(
      v.object({ workspace: v.string(), id: v.string(), name: v.string(), is_public: v.boolean() }),
    ),
  postWWorkspaceInputsDeleteInput: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/inputs/delete/{input}',
      tags: ['input'],
      summary: 'Delete a Saved Input',
      successDescription: 'Input deleted',
    })
    .input(v.object({ workspace: v.string(), input: v.string() })),
  postWWorkspaceJobHelpersDuckdbConnectionSettings: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/job_helpers/duckdb_connection_settings',
      tags: ['helpers'],
      summary:
        'Converts an S3 resource to the set of instructions necessary to connect DuckDB to an S3 bucket',
      successDescription: 'Connection settings',
    })
    .input(v.object({ workspace: v.string(), s3_resource: v.optional(S3ResourceSchema) }))
    .output(v.partial(v.object({ connection_settings_str: v.string() }))),
  postWWorkspaceJobHelpersV2DuckdbConnectionSettings: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/job_helpers/v2/duckdb_connection_settings',
      tags: ['helpers'],
      summary:
        'Converts an S3 resource to the set of instructions necessary to connect DuckDB to an S3 bucket',
      successDescription: 'Connection settings',
    })
    .input(v.object({ workspace: v.string(), s3_resource_path: v.optional(v.string()) }))
    .output(
      v.object({
        connection_settings_str: v.string(),
        azure_container_path: v.optional(v.string()),
      }),
    ),
  postWWorkspaceJobHelpersPolarsConnectionSettings: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/job_helpers/polars_connection_settings',
      tags: ['helpers'],
      summary:
        'Converts an S3 resource to the set of arguments necessary to connect Polars to an S3 bucket',
      successDescription: 'Connection settings',
    })
    .input(v.object({ workspace: v.string(), s3_resource: v.optional(S3ResourceSchema) }))
    .output(
      v.object({
        endpoint_url: v.string(),
        key: v.optional(v.string()),
        secret: v.optional(v.string()),
        use_ssl: v.boolean(),
        cache_regions: v.boolean(),
        client_kwargs: PolarsClientKwargsSchema,
      }),
    ),
  postWWorkspaceJobHelpersV2PolarsConnectionSettings: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/job_helpers/v2/polars_connection_settings',
      tags: ['helpers'],
      summary:
        'Converts an S3 resource to the set of arguments necessary to connect Polars to an S3 bucket',
      successDescription: 'Connection settings',
    })
    .input(v.object({ workspace: v.string(), s3_resource_path: v.optional(v.string()) }))
    .output(
      v.object({
        s3fs_args: v.object({
          endpoint_url: v.string(),
          key: v.optional(v.string()),
          secret: v.optional(v.string()),
          use_ssl: v.boolean(),
          cache_regions: v.boolean(),
          client_kwargs: PolarsClientKwargsSchema,
        }),
        storage_options: v.object({
          aws_endpoint_url: v.string(),
          aws_access_key_id: v.optional(v.string()),
          aws_secret_access_key: v.optional(v.string()),
          aws_region: v.string(),
          aws_allow_http: v.string(),
        }),
      }),
    ),
  postWWorkspaceJobHelpersV2S3ResourceInfo: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/job_helpers/v2/s3_resource_info',
      tags: ['helpers'],
      summary:
        'Returns the s3 resource associated to the provided path, or the workspace default S3 resource',
      successDescription: 'Connection settings',
    })
    .input(v.object({ workspace: v.string(), s3_resource_path: v.optional(v.string()) }))
    .output(S3ResourceSchema),
  getWWorkspaceJobHelpersV2S3ProxyBucket: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/v2/s3_proxy_bucket',
      tags: ['helpers'],
      summary:
        'Returns the bucket S3 clients name to reach a workspace storage through the S3 proxy, or null when that storage is not S3',
      successDescription: "The storage's bucket",
    })
    .input(v.object({ workspace: v.string(), storage: v.optional(v.string()) }))
    .output(v.partial(v.object({ bucket: v.nullable(v.string()) }))),
  getWWorkspaceJobHelpersTestConnection: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/test_connection',
      tags: ['helpers'],
      summary: 'Test connection to the workspace object storage',
      successDescription: 'Connection settings',
    })
    .input(
      v.object({
        workspace: v.string(),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
      }),
    )
    .output(v.any()),
  getWWorkspaceJobHelpersStorageUsage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/storage_usage',
      tags: ['helpers'],
      summary:
        'Get the storage usage of the workspace object storage, per configured storage. On Community Edition, also returns the workspace storage quota.',
      successDescription: 'Storage usage',
    })
    .input(
      v.object({
        workspace: v.string(),
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.object({
        total_bytes: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        quota_bytes: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('only present on Community Edition, where workspace storage is capped'),
          ),
        ),
        storages: v.array(
          v.object({
            storage: v.string(),
            bytes: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            computed_at: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
      }),
    ),
  getWWorkspaceJobHelpersListStoredFiles: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/list_stored_files',
      tags: ['helpers'],
      summary: 'List the file keys available in a workspace object storage',
      successDescription: 'List of file keys',
    })
    .input(
      v.object({
        workspace: v.string(),
        max_keys: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        marker: v.optional(v.string()),
        prefix: v.optional(v.string()),
        search: v.optional(v.string()),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        next_marker: v.optional(v.string()),
        windmill_large_files: v.array(WindmillLargeFileSchema),
        restricted_access: v.optional(v.boolean()),
      }),
    ),
  getWWorkspaceJobHelpersListStoredFilesPaged: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/list_stored_files_paged',
      tags: ['helpers'],
      summary: 'List one page of a single folder level in a workspace object storage',
      successDescription: 'One page of folders and files at this level',
    })
    .input(
      v.object({
        workspace: v.string(),
        prefix: v.optional(v.string()),
        max_keys: v.optional(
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
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page_token: v.optional(v.string()),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        folders: v.array(StorageFolderSchema),
        files: v.array(StorageFileSchema),
        next_page_token: v.optional(
          v.pipe(v.string(), v.description('When set, more entries remain at this level')),
        ),
        restricted_access: v.boolean(),
      }),
    ),
  getWWorkspaceJobHelpersLoadFileMetadata: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/load_file_metadata',
      tags: ['helpers'],
      summary: 'Load metadata of the file',
      successDescription: 'FileMetadata',
    })
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.string(),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
      }),
    )
    .output(WindmillFileMetadataSchema),
  getWWorkspaceJobHelpersLoadFilePreview: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/load_file_preview',
      tags: ['helpers'],
      summary: 'Load a preview of the file',
      successDescription: 'FilePreview',
    })
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.string(),
        file_size_in_bytes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        file_mime_type: v.optional(v.string()),
        csv_separator: v.optional(v.string()),
        csv_has_header: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        read_bytes_from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        read_bytes_length: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
      }),
    )
    .output(WindmillFilePreviewSchema),
  getWWorkspaceJobHelpersListGitRepoFiles: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/list_git_repo_files',
      tags: ['helpers'],
      summary:
        'List the file keys available in instance object storage with resource-based access control',
      successDescription: 'List of file keys',
    })
    .input(
      v.object({
        workspace: v.string(),
        max_keys: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        marker: v.optional(v.string()),
        prefix: v.optional(
          v.pipe(
            v.string(),
            v.description('Must follow format gitrepos/{workspace_id}/{resource_path}/...'),
          ),
        ),
        storage: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        next_marker: v.optional(v.string()),
        windmill_large_files: v.array(WindmillLargeFileSchema),
        restricted_access: v.optional(v.boolean()),
      }),
    ),
  getWWorkspaceJobHelpersLoadGitRepoFilePreview: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/load_git_repo_file_preview',
      tags: ['helpers'],
      summary: 'Load a preview of a file from instance storage with resource-based access control',
      successDescription: 'FilePreview',
    })
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.pipe(
          v.string(),
          v.description('Must follow format gitrepos/{workspace_id}/{resource_path}/...'),
        ),
        file_size_in_bytes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        file_mime_type: v.optional(v.string()),
        csv_separator: v.optional(v.string()),
        csv_has_header: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        read_bytes_from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        read_bytes_length: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        storage: v.optional(v.string()),
      }),
    )
    .output(WindmillFilePreviewSchema),
  getWWorkspaceJobHelpersLoadGitRepoFileMetadata: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/load_git_repo_file_metadata',
      tags: ['helpers'],
      summary: 'Load file metadata from instance storage with resource-based access control',
      successDescription: 'FileMetadata',
    })
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.pipe(
          v.string(),
          v.description('Must follow format gitrepos/{workspace_id}/{resource_path}/...'),
        ),
        storage: v.optional(v.string()),
      }),
    )
    .output(WindmillFileMetadataSchema),
  getWWorkspaceJobHelpersCheckS3FolderExists: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/check_s3_folder_exists',
      tags: ['helpers'],
      summary: 'Check if S3 path exists and is a folder',
      successDescription: 'S3 folder existence check result',
    })
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.string(),
        marker_file: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        exists: v.pipe(v.boolean(), v.description('Whether the path exists')),
        is_folder: v.pipe(
          v.boolean(),
          v.description('Whether the path is a folder (true) or file (false)'),
        ),
      }),
    ),
  getWWorkspaceJobHelpersLoadParquetPreviewPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/load_parquet_preview/{path}',
      tags: ['helpers'],
      summary: 'Load a preview of a parquet file',
      successDescription:
        'Parquet Preview: `columns`, `column_types` (Arrow type names) and `rows`.\n',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sort_col: v.optional(v.string()),
        sort_desc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        search_col: v.optional(v.string()),
        search_term: v.optional(v.string()),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
        filters: v.optional(v.string()),
      }),
    ),
  getWWorkspaceJobHelpersLoadTableCountPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/load_table_count/{path}',
      tags: ['helpers'],
      summary: 'Load the table row count',
      successDescription: 'Table count',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        search_col: v.optional(v.string()),
        search_term: v.optional(v.string()),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
        csv_separator: v.optional(v.string()),
        csv_has_header: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        filters: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ count: v.number() }))),
  getWWorkspaceJobHelpersLoadCsvPreviewPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/load_csv_preview/{path}',
      tags: ['helpers'],
      summary: 'Load a preview of a csv file',
      successDescription:
        'Csv Preview: `columns`, `column_types` (Arrow type names), `rows`, and the `csv_separator` the file was read with, guessed from its first bytes when none is given. A `.jsonl` or `.ndjson` file is read as newline-delimited JSON.\n',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sort_col: v.optional(v.string()),
        sort_desc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        search_col: v.optional(v.string()),
        search_term: v.optional(v.string()),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
        csv_separator: v.optional(v.string()),
        csv_has_header: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        filters: v.optional(v.string()),
      }),
    ),
  deleteWWorkspaceJobHelpersDeleteS3File: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/job_helpers/delete_s3_file',
      tags: ['helpers'],
      summary: 'Permanently delete file from S3',
      successDescription: 'Confirmation',
    })
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.string(),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
      }),
    )
    .output(v.any()),
  getWWorkspaceJobHelpersMoveS3File: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/move_s3_file',
      tags: ['helpers'],
      summary: 'Move a S3 file from one path to the other within the same bucket',
      successDescription: 'Confirmation',
    })
    .input(
      v.object({
        workspace: v.string(),
        src_file_key: v.string(),
        dest_file_key: v.string(),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
      }),
    )
    .output(v.any()),
  postWWorkspaceJobHelpersUploadS3File: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/job_helpers/upload_s3_file',
      tags: ['helpers'],
      summary: 'Upload file to S3 bucket',
      successDescription: 'File upload status',
    })
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.optional(v.string()),
        file_extension: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
        resource_type: v.optional(v.string()),
        storage: v.optional(v.string()),
        content_type: v.optional(v.string()),
        content_disposition: v.optional(v.string()),
      }),
    )
    .output(v.object({ file_key: v.string() })),
  postWWorkspaceJobHelpersUploadGitRepoFileToInstanceStorage: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/job_helpers/upload_git_repo_file_to_instance_storage',
      tags: ['helpers'],
      summary: 'Upload a file to the instance storage gitrepos section for viewing',
      successDescription: 'File upload status',
    })
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.optional(v.string()),
        file_extension: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
        resource_type: v.optional(v.string()),
        storage: v.optional(v.string()),
        content_type: v.optional(v.string()),
        content_disposition: v.optional(v.string()),
      }),
    )
    .output(v.object({ file_key: v.string() })),
  getWWorkspaceJobHelpersDownloadS3File: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/download_s3_file',
      tags: ['helpers'],
      summary: 'Download file from S3 bucket',
      successDescription: 'Chunk of the downloaded file',
    })
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.string(),
        s3_resource_path: v.optional(v.string()),
        resource_type: v.optional(v.string()),
        storage: v.optional(v.string()),
      }),
    ),
  getWWorkspaceJobHelpersDownloadS3ParquetFileAsCsv: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/download_s3_parquet_file_as_csv',
      tags: ['helpers'],
      summary: 'Download file to S3 bucket',
      successDescription: 'The downloaded file',
    })
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.string(),
        s3_resource_path: v.optional(v.string()),
        resource_type: v.optional(v.string()),
      }),
    ),
  postWWorkspaceJobMetricsGetId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/job_metrics/get/{id}',
      tags: ['metrics'],
      summary: 'get job metrics',
      successDescription: 'job details',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        timeseries_max_datapoints: v.optional(v.pipe(v.number(), v.integer())),
        from_timestamp: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        to_timestamp: v.optional(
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
          metrics_metadata: v.array(MetricMetadataSchema),
          scalar_metrics: v.array(ScalarMetricSchema),
          timeseries_metrics: v.array(TimeseriesMetricSchema),
        }),
      ),
    ),
  postWWorkspaceJobMetricsSetProgressId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/job_metrics/set_progress/{id}',
      tags: ['metrics'],
      summary: 'set job metrics',
      successDescription: 'Job progress updated',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        percent: v.optional(v.pipe(v.number(), v.integer())),
        flow_job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
  getWWorkspaceJobMetricsGetProgressId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_metrics/get_progress/{id}',
      tags: ['metrics'],
      summary: 'get job progress',
      successDescription: 'job progress between 0 and 99',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.pipe(v.number(), v.integer())),
  getServiceLogsListFiles: oc
    .route({
      method: 'GET',
      path: '/service_logs/list_files',
      tags: ['service_logs'],
      summary: 'list log files ordered by timestamp',
      successDescription: 'time',
    })
    .input(
      v.object({
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        with_error: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.object({
          hostname: v.string(),
          mode: v.string(),
          worker_group: v.optional(v.string()),
          log_ts: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          file_path: v.string(),
          ok_lines: v.optional(v.pipe(v.number(), v.integer())),
          err_lines: v.optional(v.pipe(v.number(), v.integer())),
          json_fmt: v.boolean(),
        }),
      ),
    ),
  getServiceLogsGetLogFilePath: oc
    .route({
      method: 'GET',
      path: '/service_logs/get_log_file/{path}',
      tags: ['service_logs'],
      summary: 'get log file by path',
      successDescription: 'log stream',
    })
    .input(v.object({ path: v.string() })),
  getConcurrencyGroupsList: oc
    .route({
      method: 'GET',
      path: '/concurrency_groups/list',
      tags: ['concurrencyGroups'],
      summary: 'List all concurrency groups',
      successDescription: 'all concurrency groups',
    })
    .output(v.array(ConcurrencyGroupSchema)),
  deleteConcurrencyGroupsPruneConcurrencyId: oc
    .route({
      method: 'DELETE',
      path: '/concurrency_groups/prune/{concurrency_id}',
      tags: ['concurrencyGroups'],
      summary: 'Delete concurrency group',
      successDescription: 'concurrency group removed',
    })
    .input(v.object({ concurrency_id: v.string() }))
    .output(v.partial(v.object({}))),
  getConcurrencyGroupsIdKey: oc
    .route({
      method: 'GET',
      path: '/concurrency_groups/{id}/key',
      tags: ['concurrencyGroups'],
      summary: 'Get the concurrency key for a job that has concurrency limits enabled',
      description:
        "Requires read access to the job, the same as reading the run itself. Returns 403 for a workspace member who cannot see the run, and 404 when the caller is not a member of the job's workspace.",
      successDescription: 'concurrency key for given job',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.string()),
  getConcurrencyGroupsIdKeyStatus: oc
    .route({
      method: 'GET',
      path: '/concurrency_groups/{id}/key_status',
      tags: ['concurrencyGroups'],
      summary: "Get a job's concurrency key and whether its limit held it back",
      description:
        'Requires read access to the job, the same as reading the run itself. Returns null when the job has no concurrency key.',
      successDescription: 'concurrency key and deferral of the given job',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.nullable(
        v.object({
          key: v.string(),
          deferred_from: v.optional(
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
                'When the job was first due. Set the first time its concurrency limit held it back, and kept after it ran.',
              ),
            ),
          ),
          released_at: v.optional(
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
                'When the concurrency limit let in a job it had held back, as the time the job was last due. The rest until it started is queue time.',
              ),
            ),
          ),
        }),
      ),
    ),
  getWWorkspaceConcurrencyGroupsListJobs: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/concurrency_groups/list_jobs',
      tags: ['concurrencyGroups', 'job'],
      summary: 'Get intervals of job runtime concurrency',
      successDescription: 'time',
    })
    .input(
      v.object({
        workspace: v.string(),
        concurrency_key: v.optional(v.string()),
        row_limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        created_by: v.optional(v.string()),
        label: v.optional(v.string()),
        parent_job: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        script_path_exact: v.optional(v.string()),
        script_path_start: v.optional(v.string()),
        schedule_path: v.optional(v.string()),
        script_hash: v.optional(v.string()),
        started_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        started_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        running: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        scheduled_for_before_now: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        completed_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        completed_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_before_queue: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_after_queue: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        job_kinds: v.optional(v.string()),
        args: v.optional(v.string()),
        tag: v.optional(v.string()),
        result: v.optional(v.string()),
        allow_wildcards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        trigger_kind: v.optional(v.string()),
        is_skipped: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        resolved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_flow_step: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        has_null_parent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        success: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        status: v.optional(v.picklist(['success', 'failure', 'canceled', 'skipped'])),
        all_workspaces: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_not_schedule: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ExtendedJobsSchema),
  getSrchWWorkspaceIndexSearchJob: oc
    .route({
      method: 'GET',
      path: '/srch/w/{workspace}/index/search/job',
      tags: ['indexSearch'],
      summary: 'Search through jobs with a string query',
      successDescription: 'search results',
    })
    .input(
      v.object({
        workspace: v.string(),
        search_query: v.string(),
        pagination_offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          query_parse_errors: v.pipe(
            v.array(v.string()),
            v.description("a list of the terms that couldn't be parsed (and thus ignored)"),
          ),
          hits: v.pipe(
            v.array(JobSearchHitSchema),
            v.description('the jobs that matched the query'),
          ),
          hit_count: v.pipe(v.number(), v.description('how many jobs matched in total')),
          index_metadata: v.pipe(
            v.partial(
              v.object({
                indexed_until: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Datetime of the most recently indexed job'),
                ),
                lost_lock_ownership: v.pipe(
                  v.boolean(),
                  v.description('Is the current indexer service being replaced'),
                ),
                max_index_time_window_secs: v.pipe(
                  v.number(),
                  v.description('Maximum time window in seconds for indexing'),
                ),
              }),
            ),
            v.description('Metadata about the index current state'),
          ),
        }),
      ),
    ),
  getSrchIndexSearchServiceLogs: oc
    .route({
      method: 'GET',
      path: '/srch/index/search/service_logs',
      tags: ['indexSearch'],
      summary: 'Search through service logs with a string query',
      successDescription: 'search results',
    })
    .input(
      v.object({
        search_query: v.string(),
        mode: v.string(),
        worker_group: v.optional(v.string()),
        hostname: v.string(),
        min_ts: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        max_ts: v.optional(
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
          query_parse_errors: v.pipe(
            v.array(v.string()),
            v.description("a list of the terms that couldn't be parsed (and thus ignored)"),
          ),
          hits: v.pipe(
            v.array(LogSearchHitSchema),
            v.description('the log lines that matched the query, newest first'),
          ),
        }),
      ),
    ),
  getSrchIndexSearchCountServiceLogs: oc
    .route({
      method: 'GET',
      path: '/srch/index/search/count_service_logs',
      tags: ['indexSearch'],
      summary: 'Search and count the log line hits on every provided host',
      successDescription: 'search results',
    })
    .input(
      v.object({
        search_query: v.string(),
        min_ts: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        max_ts: v.optional(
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
          query_parse_errors: v.pipe(
            v.array(v.string()),
            v.description("a list of the terms that couldn't be parsed (and thus ignored)"),
          ),
          count_per_host: v.pipe(
            v.object({}),
            v.description('count of log lines that matched the query per hostname'),
          ),
        }),
      ),
    ),
  getSrchIndexStorageDisk: oc
    .route({
      method: 'GET',
      path: '/srch/index/storage/disk',
      tags: ['indexSearch'],
      summary: 'Get index disk storage sizes from the indexer.',
      successDescription: 'disk storage sizes for each index',
    })
    .output(
      v.partial(
        v.object({
          job_index_disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
          log_index_disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
        }),
      ),
    ),
  deleteIndexerDeleteIdxName: oc
    .route({
      method: 'DELETE',
      path: '/indexer/delete/{idx_name}',
      tags: ['indexSearch'],
      summary: 'Clear an index and restart the indexer.',
      successDescription: 'idx to be deleted and indexer restarting',
    })
    .input(v.object({ idx_name: v.picklist(['JobIndex', 'ServiceLogIndex']) })),
  getIndexerStorage: oc
    .route({
      method: 'GET',
      path: '/indexer/storage',
      tags: ['indexSearch'],
      summary: 'Get index storage sizes (disk and S3).',
      successDescription: 'storage sizes for each index',
    })
    .output(
      v.partial(
        v.object({
          job_index: v.partial(
            v.object({
              disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
              s3_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
            }),
          ),
          service_log_index: v.partial(
            v.object({
              disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
              s3_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
            }),
          ),
        }),
      ),
    ),
  getIndexerStatus: oc
    .route({
      method: 'GET',
      path: '/indexer/status',
      tags: ['indexSearch'],
      summary: 'Get indexer status including liveness and storage sizes.',
      successDescription: 'indexer status for each index',
    })
    .output(
      v.partial(
        v.object({
          job_indexer: v.partial(
            v.object({
              is_alive: v.boolean(),
              state: v.picklist(['running', 'stale', 'never_started']),
              last_locked_at: v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              owner: v.nullable(v.string()),
              storage: v.partial(
                v.object({
                  disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
                  s3_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
                }),
              ),
            }),
          ),
          log_indexer: v.partial(
            v.object({
              is_alive: v.boolean(),
              state: v.picklist(['running', 'stale', 'never_started']),
              last_locked_at: v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              owner: v.nullable(v.string()),
              storage: v.partial(
                v.object({
                  disk_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
                  s3_size_bytes: v.nullable(v.pipe(v.number(), v.integer())),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
  getWWorkspaceAssetsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/assets/list',
      tags: ['asset'],
      summary: 'List all assets in the workspace with cursor pagination',
      successDescription: 'paginated assets in the workspace',
    })
    .input(
      v.object({
        workspace: v.string(),
        per_page: v.optional(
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
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        cursor_created_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        cursor_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        asset_path: v.optional(v.string()),
        usage_path: v.optional(v.string()),
        asset_kinds: v.optional(v.string()),
        path: v.optional(v.string()),
        columns: v.optional(v.string()),
        broad_filter: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        assets: v.array(
          v.object({
            path: v.string(),
            kind: AssetKindSchema,
            usages: v.array(
              v.object({
                path: v.string(),
                kind: AssetUsageKindSchema,
                access_type: v.optional(AssetUsageAccessTypeSchema),
                columns: v.optional(
                  v.pipe(
                    v.record(v.string(), AssetUsageAccessTypeSchema),
                    v.description('The columns used (for tables)'),
                  ),
                ),
                created_at: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('When the asset was detected'),
                  ),
                ),
                metadata: v.optional(
                  v.partial(
                    v.object({
                      runnable_path: v.pipe(
                        v.string(),
                        v.description(
                          "The path of the script/flow that was run (only present when kind is 'job')",
                        ),
                      ),
                      job_kind: v.pipe(
                        v.string(),
                        v.description(
                          "The kind of job (script, flow, preview, etc.) (only present when kind is 'job')",
                        ),
                      ),
                    }),
                  ),
                ),
              }),
            ),
            metadata: v.optional(
              v.partial(
                v.object({
                  resource_type: v.pipe(
                    v.string(),
                    v.description(
                      "The type of the resource (only present when kind is 'resource')",
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
        next_cursor: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  created_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Timestamp to use for next page'),
                  ),
                  id: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('ID to use for next page'),
                  ),
                }),
              ),
            ),
            v.description('Cursor for the next page (null if no more pages)'),
          ),
        ),
      }),
    ),
  postWWorkspaceAssetsListByUsages: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/assets/list_by_usages',
      tags: ['asset'],
      summary: 'List all assets used by given usages paths',
      successDescription: 'all assets used by the given usage paths, in the same order',
    })
    .input(
      v.object({
        workspace: v.string(),
        usages: v.array(v.object({ path: v.string(), kind: AssetUsageKindSchema })),
      }),
    )
    .output(
      v.array(
        v.array(
          v.object({
            path: v.string(),
            kind: AssetKindSchema,
            access_type: v.optional(AssetUsageAccessTypeSchema),
          }),
        ),
      ),
    ),
  getWWorkspaceAssetsListFavorites: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/assets/list_favorites',
      tags: ['asset'],
      summary: 'List all favorite assets for the authenticated user',
      successDescription: 'list of favorite assets',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.object({ path: v.pipe(v.string(), v.description('The asset path')) }))),
  getWWorkspaceAssetsGraph: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/assets/graph',
      tags: ['asset'],
      summary: 'Get the workspace-wide asset <-> runnable graph',
      successDescription: 'asset graph nodes, lineage edges and trigger edges',
    })
    .input(
      v.object({
        workspace: v.string(),
        asset_kinds: v.optional(v.string()),
        folder: v.optional(v.string()),
        dbt_script_hash: v.optional(v.string()),
      }),
    )
    .output(AssetGraphSchema),
  getWWorkspaceAssetsColumnLineage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/assets/column_lineage',
      tags: ['asset'],
      summary: 'Column-level lineage of a set of dbt relations',
      description:
        "The direct (`copy` / `mod`) column-to-column lineage the given relations' columns sit in — the connected component around them, from the engine's static analysis. Not their own edges, which would stop one hop out since a column trace walks transitively, and not a whole project's, which carries model families the selection cannot reach.\nSeveral relations, answered as one union, because one selection reaches several: a script's output column can derive from columns of several dbt models. Unpinned, the component crosses projects — a relation one project produces is another's source — and the caller's access is decided again for every project it reaches, so a trace ends where their grants do. A pinned answer, by version here or by job on the run route, is one project's.\nIts own endpoint rather than a field on the asset graph: the graph is folder-wide and polled by a run page, while this is rendered for one selection at a time. Empty for projects that did not opt into the analysis pass (`column_lineage: true`), which is the ordinary case. The indirect `scan` kind is stored but never served: it reaches every output column of its model.\n",
      successDescription: "the relations' column-level lineage",
    })
    .input(
      v.object({
        workspace: v.string(),
        asset_path: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(1),
          v.maxLength(1000),
        ),
        dbt_script_hash: v.optional(v.string()),
      }),
    )
    .output(DbtColumnLineageSchema),
  getWWorkspaceAssetsMacros: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/assets/macros',
      tags: ['asset'],
      summary: 'List every workspace DuckDB macro (deployed `// macros` libraries)',
      successDescription: 'all registry macros, ordered by provider then name',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.array(
        v.object({
          name: v.string(),
          params: v.pipe(v.string(), v.description('verbatim parameter list')),
          body: v.pipe(v.string(), v.description('verbatim body after AS [TABLE]')),
          is_table: v.boolean(),
          provider_path: v.pipe(
            v.string(),
            v.description('path of the `// macros` library script'),
          ),
        }),
      ),
    ),
  getWWorkspaceAssetsPipelines: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/assets/pipelines',
      tags: ['asset'],
      summary: 'List folders that contain at least one pipeline-member script',
      successDescription: 'folders containing pipeline scripts, with their script counts',
    })
    .input(v.object({ workspace: v.string() }))
    .output(
      v.array(
        v.object({
          folder: v.pipe(v.string(), v.description('The folder name (without the `f/` prefix)')),
          script_count: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of pipeline-member scripts in the folder'),
          ),
        }),
      ),
    ),
  getWWorkspaceAssetsPartitions: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/assets/partitions',
      tags: ['asset'],
      summary: 'List materialized partitions for a ducklake asset',
      successDescription: 'per-partition materialization status',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(MaterializedPartitionSchema)),
  getWWorkspaceJobsDbtResumableId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/dbt_resumable/{id}',
      tags: ['job'],
      summary: 'Whether a dbt retry by this caller would resume this run',
      description:
        "One failed run is saved per script per execution principal, so a `retry` resumes that one — not necessarily the run being looked at. Answers about THIS run alone: its own id when a retry submitted by this caller would resume it, null otherwise (a later run holds the state, the run left nothing to rebuild, or the caller's runs execute as another principal). Authorized through the job, like `run_progress`.\n",
      successDescription: "this job's id when a retry would resume it, or null",
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
  getWWorkspaceJobsDbtResumableScriptPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/dbt_resumable_script/p/{path}',
      tags: ['job'],
      summary: 'Which run a dbt retry of this script would resume for the caller',
      description:
        "A `retry` requires `dbt_retry_job`, and the run form has no job id to hand. Returns the one the caller's own retry would land on — the saved failure for the principal the run would execute as, which is the script's author for an `on_behalf_of` script and the caller otherwise — and only when that run is one the caller may read. Null when there is nothing to resume, or nothing this caller may be told about.\n",
      successDescription: 'the job id a retry would resume, or null',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
  getWWorkspaceJobsDbtGraphId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/dbt_graph/{id}',
      tags: ['job'],
      summary: 'Get the asset graph as one run saw it',
      description:
        "The workspace asset graph with its dbt half pinned to what a single run built. Only a dynamic descriptor (a `{{ }}` placeholder in `vars`) leaves a per-run snapshot; without one for this job the pinned version's own graph answers, so a run page may use this route unconditionally. Authorized through the job, the same gate as `run_progress` — pinning to a run is job-scoped, which is why `assets/graph` cannot do it.\n",
      successDescription: 'asset graph nodes, lineage edges and trigger edges',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        asset_kinds: v.optional(v.string()),
        folder: v.optional(v.string()),
        dbt_script_hash: v.optional(v.string()),
      }),
    )
    .output(AssetGraphSchema),
  getWWorkspaceJobsDbtColumnLineageId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/dbt_column_lineage/{id}',
      tags: ['job'],
      summary: "Get relations' project column lineage as one run saw it",
      description:
        "The same answer as `assets/column_lineage`, for the project version a single job ran — including the dbt editor's parse of its own buffer, whose graph belongs to that job and is reachable no other way. One project answers here, the one the run is of, since the graph this annotates is that project's too. Authorized through the job, the same gate as `dbt_graph`. Reaching the run is not on its own enough to read the project: a caller with no access to the script gets its relations and `ref()` edges from `dbt_graph` and an empty answer here, exactly as that endpoint redacts the model's SQL.\n",
      successDescription: "the relations' column-level lineage",
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        asset_path: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.minLength(1),
          v.maxLength(1000),
        ),
      }),
    )
    .output(DbtColumnLineageSchema),
  getWWorkspaceJobsRunProgressId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/run_progress/{id}',
      tags: ['job'],
      summary: 'List the per-relation progress one job has recorded so far',
      description:
        'Live materialization state for the relations a single job writes, keyed by relation. Polled while a run is in flight so a graph can move a node as its model completes. Authorized through the job, so a caller who may not read it is refused rather than told the run has no progress. An empty list means the job exists and has recorded nothing yet, or is unknown to this workspace.\n',
      successDescription: 'per-relation status for this run',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(AssetProgressSchema)),
  getWWorkspaceJobsRunAssetsId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/run_assets/{id}',
      tags: ['job'],
      summary: 'List the assets a run touched at runtime',
      description:
        'Assets detected while the run executed (SDK S3 calls, resources passed as arguments), aggregated over the job and all of its child jobs so a flow or workflow-as-code run reports what its steps and tasks touched. Authorized through the job, the same gate as `run_progress`. Recording is asynchronous, so an asset can take a few minutes after the run to appear, and only the most recent runs that touched an asset keep that record. A run that fans out can touch more assets than one response should carry, so the list is capped and `truncated` says when it was cut.\n',
      successDescription: 'assets this run and its child jobs touched',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.object({
        truncated: v.pipe(
          v.boolean(),
          v.description('whether the run touched more assets than are listed'),
        ),
        assets: v.array(
          v.object({
            path: v.string(),
            kind: AssetKindSchema,
            access_type: v.optional(AssetUsageAccessTypeSchema),
          }),
        ),
      }),
    ),
  getWWorkspaceAssetsPartitionsInRange: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/assets/partitions_in_range',
      tags: ['asset'],
      summary:
        'List expected partitions of a ducklake asset in a date range with their materialization status (enterprise)',
      successDescription:
        'expected partitions in range with per-slice status — the missing/failed subset is the backfill worklist',
    })
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .output(PartitionsInRangeSchema),
  getWWorkspaceAssetsAssetSchemas: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/assets/asset_schemas',
      tags: ['asset'],
      summary: 'List captured output-schema versions for a ducklake asset',
      successDescription: 'captured schema versions, newest first',
    })
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(AssetSchemaVersionSchema)),
  getWWorkspaceVolumesList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/volumes/list',
      tags: ['volume'],
      summary: 'List all volumes in the workspace',
      successDescription: 'list of volumes',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(VolumeSchema)),
  getWWorkspaceVolumesStorage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/volumes/storage',
      tags: ['volume'],
      summary: 'Get the volume storage name (secondary storage) or null for primary',
      successDescription: 'volume storage name or null',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.nullable(v.string())),
  postWWorkspaceVolumesCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/volumes/create',
      tags: ['volume'],
      summary: 'Create a new volume',
      successDescription: 'volume created',
    })
    .input(v.object({ workspace: v.string(), name: v.string() })),
  deleteWWorkspaceVolumesDeleteName: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/volumes/delete/{name}',
      tags: ['volume'],
      summary: 'Delete a volume (admin only)',
      successDescription: 'volume deleted',
    })
    .input(v.object({ workspace: v.string(), name: v.string() })),
  getMcpWWorkspaceListTools: oc
    .route({
      method: 'GET',
      path: '/mcp/w/{workspace}/list_tools',
      tags: ['mcp'],
      summary: 'list available MCP tools',
      successDescription: 'list of MCP tools available for the workspace',
    })
    .input(v.object({ workspace: v.string() }))
    .output(v.array(EndpointToolSchema)),
  getMcpGatewayOauthServerClientClientId: oc
    .route({
      method: 'GET',
      path: '/mcp/gateway/oauth/server/client/{client_id}',
      tags: ['mcp_oauth'],
      summary: "get an MCP client registered with Windmill's OAuth server",
      description:
        'The name and redirect URIs a client registered itself with, for the consent page to\nshow from the server rather than from the authorization URL.\n',
      successDescription: 'the registered client',
    })
    .input(v.object({ client_id: v.string() }))
    .output(
      v.object({
        client_id: v.string(),
        client_name: v.pipe(
          v.string(),
          v.description('The name the client chose when it registered, unverified.'),
        ),
        redirect_uris: v.array(v.string()),
        created_at: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
  postMcpOauthDiscover: oc
    .route({
      method: 'POST',
      path: '/mcp/oauth/discover',
      tags: ['mcp_oauth'],
      summary: 'discover MCP server OAuth metadata',
      successDescription: 'OAuth metadata from MCP server',
    })
    .input(
      v.object({
        mcp_server_url: v.pipe(
          v.string(),
          v.description('URL of the MCP server to discover OAuth metadata from'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          scopes_supported: v.array(v.string()),
          authorization_endpoint: v.string(),
          token_endpoint: v.string(),
          registration_endpoint: v.string(),
          supports_dynamic_registration: v.boolean(),
        }),
      ),
    ),
  getMcpOauthStart: oc
    .route({
      method: 'GET',
      path: '/mcp/oauth/start',
      tags: ['mcp_oauth'],
      summary: 'start MCP OAuth popup flow',
      description:
        'Opens in a popup, discovers OAuth metadata, registers client, and redirects to OAuth provider',
    })
    .input(v.object({ mcp_server_url: v.string(), scopes: v.optional(v.string()) })),
  getMcpOauthCallback: oc
    .route({
      method: 'GET',
      path: '/mcp/oauth/callback',
      tags: ['mcp_oauth'],
      summary: 'MCP OAuth callback',
      description:
        'Handles OAuth callback, exchanges code for tokens, returns HTML that posts message to opener',
      successDescription: 'HTML page with JavaScript that posts tokens to opener window and closes',
    })
    .input(v.object({ code: v.string(), state: v.string() })),
  postWWorkspaceHubPublishDraft: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/publish_draft',
      tags: ['hubPublish'],
      summary: 'create or update a hub project draft',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        folder: v.string(),
        slug: HubProjectSlugSchema,
        name: v.string(),
        summary: v.string(),
        readme: v.optional(v.string()),
      }),
    ),
  postWWorkspaceHubScripts: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/scripts',
      tags: ['hubPublish'],
      summary: 'publish a script to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        folder: v.string(),
        summary: v.string(),
        app: v.string(),
        description: v.optional(v.string()),
        kind: v.optional(v.string()),
        content: v.string(),
        language: v.string(),
        schema: v.optional(v.object({})),
        lockfile: v.optional(v.string()),
        path: v.optional(v.string()),
        source_path: v.optional(v.string()),
        project_slug: HubProjectSlugSchema,
      }),
    ),
  postWWorkspaceHubFlows: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/flows',
      tags: ['hubPublish'],
      summary: 'publish a flow to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        folder: v.string(),
        flow: PublishFlowInnerSchema,
        apps: v.array(v.string()),
        path: v.optional(v.string()),
        source_path: v.optional(v.string()),
        project_slug: HubProjectSlugSchema,
      }),
    ),
  postWWorkspaceHubApps: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/apps',
      tags: ['hubPublish'],
      summary: 'publish an app to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        folder: v.string(),
        app: v.object({}),
        apps: v.array(v.string()),
        description: v.optional(v.string()),
        summary: v.string(),
        path: v.optional(v.string()),
        source_path: v.optional(v.string()),
        project_slug: HubProjectSlugSchema,
      }),
    ),
  postWWorkspaceHubRawApps: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/raw_apps',
      tags: ['hubPublish'],
      summary: 'publish a raw app to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        folder: v.string(),
        raw: v.string(),
        apps: v.array(v.string()),
        description: v.optional(v.string()),
        summary: v.string(),
        path: v.optional(v.string()),
        source_path: v.optional(v.string()),
        project_slug: HubProjectSlugSchema,
      }),
    ),
  postWWorkspaceHubRawAppsIdRecording: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/raw_apps/{id}/recording',
      tags: ['hubPublish'],
      summary: 'attach a recorded session to a hub raw app',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        folder: v.string(),
        recording: v.optional(v.object({})),
        project_slug: HubProjectSlugSchema,
      }),
    ),
  postWWorkspaceHubScriptsAskIdRecording: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/scripts/{ask_id}/recording',
      tags: ['hubPublish'],
      summary: 'attach a recording to a hub script',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        ask_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        folder: v.string(),
        recording: v.optional(v.object({})),
        project_slug: HubProjectSlugSchema,
      }),
    ),
  postWWorkspaceHubFlowsFlowIdRecording: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/flows/{flow_id}/recording',
      tags: ['hubPublish'],
      summary: 'attach a recording to a hub flow',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        flow_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        folder: v.string(),
        recording: v.optional(v.object({})),
        project_slug: HubProjectSlugSchema,
      }),
    ),
  postWWorkspaceHubProjectsSlugPipelineRecording: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/projects/{slug}/pipeline_recording',
      tags: ['hubPublish'],
      summary: 'attach a data-pipeline recording to a hub project',
      description:
        "Requires the caller to be a workspace admin. A data-pipeline recording is\nscoped to the whole project (a folder cascade), not a single item. Forwards\nthe request to the configured Hub scoped to the `{workspace}:{folder}`\nsource and returns the Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        slug: HubProjectSlugSchema,
        folder: v.string(),
        recording: v.optional(v.object({})),
      }),
    ),
  postWWorkspaceHubResourceTypes: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/resource_types',
      tags: ['hubPublish'],
      summary: 'publish a resource type to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        folder: v.string(),
        name: v.string(),
        schema: v.optional(v.object({})),
        description: v.optional(v.string()),
        project_slug: HubProjectSlugSchema,
      }),
    ),
  postWWorkspaceHubResources: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/resources',
      tags: ['hubPublish'],
      summary: 'publish resource placeholders to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        folder: v.string(),
        resources: v.array(PublishResourceBodySchema),
        project_slug: HubProjectSlugSchema,
      }),
    ),
  postWWorkspaceHubTriggers: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/triggers',
      tags: ['hubPublish'],
      summary: 'publish triggers to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        folder: v.string(),
        triggers: v.array(PublishTriggerBodySchema),
        project_slug: HubProjectSlugSchema,
      }),
    ),
  postWWorkspaceHubMigrations: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/migrations',
      tags: ['hubPublish'],
      summary: 'publish data table migrations to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        folder: v.string(),
        migrations: v.array(PublishMigrationBodySchema),
        project_slug: HubProjectSlugSchema,
      }),
    ),
  getWWorkspaceHubProjectsSlugExport: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/hub/projects/{slug}/export',
      tags: ['hubPublish'],
      summary: 'export a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub and returns the Hub's status code and raw response body.\nThe folder scope is only needed to re-export the caller's own draft;\napproved projects are public, so it is optional here.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        slug: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
          v.minCodePoints(3),
          v.maxCodePoints(50),
        ),
        folder: v.optional(v.string()),
        version: v.optional(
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
    ),
  postWWorkspaceHubProjectsSlugLogo: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/projects/{slug}/logo',
      tags: ['hubPublish'],
      summary: "set or clear a hub project's custom logo",
      description:
        "Requires the caller to be a workspace admin. Sets the project's custom\nlogo (base64 png/svg, decoded size max 512KB) or clears it when `logo`\nis null; the `logo` field itself is required so an empty body cannot\nclear the logo by accident. Forwards the request to the configured Hub\nscoped to the `{workspace}:{folder}` source and returns the Hub's\nstatus code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        slug: HubProjectSlugSchema,
        folder: v.string(),
        logo: v.pipe(
          v.nullable(
            v.object({
              b64: v.pipe(
                v.string(),
                v.description('base64-encoded image bytes (decoded size max 512KB)'),
              ),
              mime: v.picklist(['image/png', 'image/svg+xml']),
            }),
          ),
          v.description("the logo to set, or null to clear the project's current logo"),
        ),
      }),
    ),
  postWWorkspaceHubProjectsSlugSubmit: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/projects/{slug}/submit',
      tags: ['hubPublish'],
      summary: 'submit a hub project draft for review',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        slug: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
          v.minCodePoints(3),
          v.maxCodePoints(50),
        ),
        folder: v.string(),
      }),
    ),
  postWWorkspaceHubProjectsSlugWithdraw: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/projects/{slug}/withdraw',
      tags: ['hubPublish'],
      summary: 'take a hub project submission back out of review',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body. Everything pushed for the\nsubmission is kept, so it can be fixed and submitted again.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        slug: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
          v.minCodePoints(3),
          v.maxCodePoints(50),
        ),
        folder: v.string(),
      }),
    ),
  postWWorkspaceHubProjectsSlugDiscardUpdate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/hub/projects/{slug}/discard_update',
      tags: ['hubPublish'],
      summary: 'discard the pending update to a published hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body. The published project is\nleft untouched.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(
      v.object({
        workspace: v.string(),
        slug: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
          v.minCodePoints(3),
          v.maxCodePoints(50),
        ),
        folder: v.string(),
      }),
    ),
  getWWorkspaceHubProjects: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/hub/projects',
      tags: ['hubPublish'],
      summary: "list the hub's published projects",
      description:
        "Forwards to the configured Hub's public project catalogue and returns its\nstatus code and raw response body. Readable by any workspace member: the\nlisting is not workspace-scoped, and it is proxied only because the Hub's\nlisting endpoint sends no CORS header. Refused with 400 when the instance\nhas the Hub disabled, in which case no outbound request is made.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(v.object({ workspace: v.string() })),
  getWWorkspaceHubProject: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/hub/project',
      tags: ['hubPublish'],
      summary: 'get the hub project linked to a workspace folder',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      successDescription: 'raw Hub response body (status code is passed through from the Hub)',
    })
    .input(v.object({ workspace: v.string(), folder: v.string() })),
}
